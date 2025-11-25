# POCAPAY GO - Landing Page

Una página de aterrizaje moderna para POCAPAY GO, una tienda de merchandise K-Pop en México.

## 🚀 Características

- **Framework**: Next.js 16 con App Router
- **Estilos**: Tailwind CSS
- **UI/UX**: Framer Motion para animaciones
- **Base de datos**: Firebase Firestore
- **Hosting**: Firebase Hosting
- **Automatización**: GitHub Actions para CI/CD

## 📋 Configuración del Proyecto

### Prerrequisitos
- Node.js 16+ 
- npm o yarn
- Cuenta de Firebase
- Cuenta de GitHub

### Instalación Local

1. **Clonar el repositorio**
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   cd landingpage
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   Crear archivo `.env.local` con:
   ```env
   NEXT_PUBLIC_FIREBASE_API_KEY=tu_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=tu_proyecto_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=tu_proyecto.firebasestorage.app
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=tu_app_id
   ```

4. **Ejecutar en desarrollo**
   ```bash
   npm run dev
   ```

## 🔧 Scripts Disponibles

- `npm run dev` - Ejecutar en modo desarrollo
- `npm run build` - Construir para producción
- `npm run start` - Ejecutar en producción
- `npm run lint` - Ejecutar linter

## 🚀 Deployment

### Firebase Hosting

1. **Instalar Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login a Firebase**
   ```bash
   firebase login
   ```

3. **Inicializar proyecto Firebase** (si es necesario)
   ```bash
   firebase init
   ```

4. **Deploy**
   ```bash
   npm run build
   firebase deploy
   ```

### GitHub Actions CI/CD

El proyecto incluye configuración de GitHub Actions para deployment automático:
- ✅ Build automático en push a main
- ✅ Deploy automático a Firebase Hosting
- ✅ Linting y TypeScript checking

## 📁 Estructura del Proyecto

```
├── src/
│   ├── app/           # App Router pages
│   ├── components/    # React components
│   ├── lib/          # Utilities y configuración
│   └── ...
├── public/           # Archivos estáticos
├── .firebase/        # Firebase cache
├── .next/           # Build output (generado)
└── out/             # Static export (generado)
```

## 🛠️ Tecnologías Utilizadas

- **Frontend**: Next.js 16, React 19, TypeScript
- **Estilos**: Tailwind CSS, PostCSS
- **Animaciones**: Framer Motion
- **Base de datos**: Firebase Firestore
- **Autenticación**: Firebase Auth
- **Hosting**: Firebase Hosting
- **Linting**: ESLint, Stylelint

## 🔒 Seguridad

- ✅ Variables de entorno protegidas
- ✅ Headers de seguridad configurados
- ✅ Validación de formularios
- ✅ Sanitización de inputs
- ✅ Rate limiting en API calls

## 📝 Scripts de Git

```bash
# Conectar con GitHub (ejecutar solo una vez)
git remote add origin [URL_DEL_REPOSITORIO_GITHUB]
git branch -M main
git push -u origin main

# Para futuros commits
git add .
git commit -m "tu mensaje"
git push
```

## 🐛 Troubleshooting

### Problemas Comunes

1. **Error de build**: Verificar que todas las variables de entorno están configuradas
2. **Error de Firebase**: Verificar que la cuenta está autenticada y el proyecto existe
3. **Error de dependencies**: Ejecutar `npm install` nuevamente

### Logs de Debug
```bash
# Verificar estado de Git
git status

# Ver logs de Firebase
firebase debug

# Ver logs de build
npm run build --verbose
```

## 📞 Contacto

Para soporte técnico o consultas sobre el proyecto:
- 📧 Email: [tu-email]
- 🐛 Issues: [URL_DEL_REPOSITORIO]/issues
- 📖 Documentación: [URL_DEL_REPOSITORIO]/wiki

---

**Desarrollado con ❤️ para la comunidad K-Pop mexicana**