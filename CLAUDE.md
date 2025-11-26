# CLAUDE.md

## Project Overview
Next.js 15 + React 19 + Firebase Landing Page.
Optimized for performance and Firebase Hosting (Static Export).

## Commands
- `npm run dev`: Start development server
- `npm run build`: Build for production (output to `out/`)
- `npm run lint`: Run code quality checks

## Architecture
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State/Animations**: React Hooks + Framer Motion
- **Backend**: Firebase Firestore (Direct client-side access)

## Key Files
- `src/components/LandingPage.tsx`: Main entry point for the UI.
- `src/components/EmailForm.tsx`: Waitlist subscription form.
- `src/components/FeedbackForm.tsx`: User feedback form (triggered via FAB).
- `src/lib/firebase.ts`: Firestore configuration and helper functions.

## Deployment
This project is configured for **Firebase Hosting**.
The build output is a static export located in the `out/` directory.
