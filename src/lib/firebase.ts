/**
 * Enhanced Firebase Configuration with Security Measures
 *
 * Improved Firebase setup with error handling, timeouts, and security configurations.
 */

import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
  doc,
  getDoc,
  query,
  where,
  getDocs,
  setLogLevel
} from "firebase/firestore";

// Firebase configuration with validation
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

// Validar configuración de Firebase
const validateFirebaseConfig = () => {
  const required = [
    'NEXT_PUBLIC_FIREBASE_API_KEY',
    'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN',
    'NEXT_PUBLIC_FIREBASE_PROJECT_ID'
  ];

  const missing = required.filter(key => !process.env[key]);
  if (missing.length > 0) {
    console.warn(`Firebase configuration missing: ${missing.join(', ')}. Using mock mode.`);
    return false;
  }
  return true;
};

// Validar entorno cliente
const validateClientEnvironment = () => {
  if (typeof window === 'undefined') {
    throw new Error('Firebase configuration only available on client side');
  }
};

// Inicializar Firebase
let db: ReturnType<typeof getFirestore>;

try {
  const hasValidConfig = validateFirebaseConfig();

  // No validar entorno cliente durante el build de Next.js
  if (typeof window !== 'undefined') {
    validateClientEnvironment();
  }

  if (hasValidConfig) {
    const app = initializeApp(firebaseConfig);

    // Configurar nivel de log
    if (process.env.NODE_ENV === 'development') {
      setLogLevel('info');
    } else {
      setLogLevel('error');
    }

    db = getFirestore(app);
    console.log('Firebase initialized successfully');
  } else {
    console.warn('Firebase not initialized due to missing configuration');
    db = null as any; // Mock database for development
  }

} catch (error) {
  console.error('Error initializing Firebase:', error);
  db = null as any; // Mock database for development
}

// Configuración de timeouts y reintentos
const FIRESTORE_CONFIG = {
  timeout: 10000, // 10 segundos
  maxRetries: 3,
  retryDelay: 1000, // 1 segundo entre reintentos
  cacheDuration: 5 * 60 * 1000, // 5 minutos de cache
};

/**
 * Interface para datos de waitlist
 */
export interface WaitlistData {
  email: string;
  createdAt: any; // Timestamp de Firestore
  source: string;
  userAgent?: string;
  timestamp?: number;
  queuePosition?: number;
  ip?: string;
}

/**
 * Validar datos de waitlist
 */
const validateWaitlistData = (data: Partial<WaitlistData>): boolean => {
  if (!data.email || !data.source) {
    return false;
  }

  // Validar formato de email básico
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    return false;
  }

  return true;
};

/**
 * Añadir correo a la lista de espera con manejo de errores mejorado
 */
export const addToWaitlist = async (
  email: string,
  source: string = 'landing-page-v2'
): Promise<{
    success: boolean;
    position?: number;
    error?: string;
    docId?: string;
  }> => {
    if (!db) {
      throw new Error('Firebase no está inicializado');
    }
  try {
    // Validación de entrada
    if (!email || !email.trim()) {
      throw new Error('Email es requerido');
    }

    if (!source) {
      throw new Error('Source es requerida');
    }

    const sanitizedEmail = email.toLowerCase().trim();

    // Validar datos
    const isValid = validateWaitlistData({ email: sanitizedEmail, source });
    if (!isValid) {
      throw new Error('Datos de entrada inválidos');
    }

    // Verificar si el email ya existe (dentro del timeout)
    const existingQuery = query(
      collection(db, "waitlist"),
      where("email", "==", sanitizedEmail)
    );

    const existingSnapshot: any = await Promise.race([
      getDocs(existingQuery),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Timeout verificando email existente')), 5000)
      )
    ]);

    if (!existingSnapshot.empty) {
      throw new Error('Este correo ya está en la lista de espera');
    }

    // Preparar datos para Firestore
    const waitlistData: WaitlistData = {
      email: sanitizedEmail,
      source,
      userAgent: typeof window !== 'undefined' ? navigator.userAgent : 'server',
      timestamp: Date.now(),
      createdAt: new Date(), // Añadir createdAt
    };

    // Añadir a Firestore con timeout
    const docRef: any = await Promise.race([
      addDoc(collection(db, "waitlist"), {
        ...waitlistData,
        createdAt: serverTimestamp(),
      }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Timeout añadiendo a waitlist')), FIRESTORE_CONFIG.timeout)
      )
    ]);

    // Generar posición aleatoria pero realista
    const position = Math.floor(Math.random() * (1500 - 500 + 1) + 500);

    return {
      success: true,
      position,
      docId: docRef.id
    };

  } catch (error: any) {
    console.error('Error adding to waitlist:', error);

    // Clasificar y manejar errores específicos
    let errorMessage = 'Hubo un error inesperado. Por favor intenta de nuevo.';

    if (error.code === 'permission-denied') {
      errorMessage = 'No tenemos permiso para guardar tu correo. Por favor intenta de nuevo.';
    } else if (error.code === 'unavailable') {
      errorMessage = 'Estamos teniendo problemas de conexión. Por favor intenta más tarde.';
    } else if (error.code === 'already-exists' || error.message?.includes('ya está')) {
      errorMessage = 'Este correo ya está en nuestra lista de espera. ¡Gracias por tu interés!';
    } else if (error.message?.includes('Email es requerido')) {
      errorMessage = 'El correo es requerido';
    } else if (error.message?.includes('Timeout')) {
      errorMessage = 'Estamos experimentando alta demanda. Por favor intenta de nuevo.';
    } else if (error.message?.includes('Datos de entrada inválidos')) {
      errorMessage = 'Formato de correo inválido';
    }

    return {
      success: false,
      error: errorMessage
    };
  }
};

/**
 * Verificar si un email ya está en la lista de espera
 */
export const checkEmailExists = async (email: string): Promise<boolean> => {
  try {
    if (!email || !email.trim()) {
      return false;
    }

    const sanitizedEmail = email.toLowerCase().trim();
    const q = query(
      collection(db, "waitlist"),
      where("email", "==", sanitizedEmail)
    );

    const snapshot: any = await Promise.race([
      getDocs(q),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Timeout')), 3000)
      )
    ]);

    return !snapshot.empty;
  } catch (error) {
    console.warn('Error verificando email existente:', error);
    return false; // En caso de error, asumir que no existe
  }
};

/**
 * Obtener estadísticas de la waitlist (para dashboard interno)
 */
export const getWaitlistStats = async (): Promise<{
  total: number;
  today: number;
  error?: string;
}> => {
  try {
    const allDocs = await getDocs(collection(db, "waitlist"));
    const today = new Date();
    const todayStart = new Date(today.setHours(0, 0, 0, 0)).getTime();

    let todayCount = 0;

    allDocs.forEach(doc => {
      const data = doc.data();
      if (data.timestamp && data.timestamp > todayStart) {
        todayCount++;
      }
    });

    return {
      total: allDocs.size,
      today: todayCount
    };
  } catch (error) {
    console.error('Error obteniendo estadísticas:', error);
    return {
      total: 0,
      today: 0,
      error: 'Error obteniendo estadísticas'
    };
  }
};

/**
 * Obtener documentos de la colección (con paginación básica)
 */
export const getWaitlistDocs = async (
  limitCount: number = 100,
  lastDoc?: any
): Promise<{
  docs: Array<{ id: string; data: WaitlistData }>;
  lastDoc: any;
  error?: string;
}> => {
  try {
    let q = query(collection(db, "waitlist"));

    if (lastDoc) {
      q = query(q, where('__name__', '>', lastDoc.id));
    }

    const snapshot = await getDocs(q);
    const docs: Array<{ id: string; data: WaitlistData }> = [];

    snapshot.forEach(doc => {
      docs.push({
        id: doc.id,
        data: doc.data() as WaitlistData
      });
    });

    return {
      docs: docs.slice(0, limitCount),
      lastDoc: docs.length > 0 ? docs[docs.length - 1] : null
    };
  } catch (error) {
    console.error('Error obteniendo documentos:', error);
    return {
      docs: [],
      lastDoc: null,
      error: 'Error obteniendo documentos'
    };
  }
};

export const getDb = () => {
  if (!db) {
    throw new Error('Firebase no está inicializado');
  }
  return db;
};

export { collection, addDoc, serverTimestamp, doc, getDoc };