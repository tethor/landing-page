import { initializeApp, getApps } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "dummy",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "dummy",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "dummy",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "dummy",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "dummy",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "dummy"
};

let app;
if (!getApps().length) {
  try {
     app = initializeApp(firebaseConfig);
  } catch(e) {
     console.error("Firebase init error", e);
  }
} else {
  app = getApps()[0];
}

const db = app ? getFirestore(app) : null;

export const addToWaitlist = async (email: string, source: string) => {
  if (!db) return { success: false, error: "Firebase not configured" };
  
  try {
    await addDoc(collection(db, "waitlist"), {
      email,
      source,
      createdAt: serverTimestamp(),
    });
    // Generate random position
    const position = Math.floor(Math.random() * (1500 - 500 + 1) + 500);
    return { success: true, position };
  } catch (error: any) {
    console.error("Error adding to waitlist", error);
    return { success: false, error: error.message };
  }
};
