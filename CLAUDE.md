# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16 landing page for "POCAPAY GO", a K-pop merchandise e-commerce platform. The project features:
- Modern minimalist design with micro-interactions
- Email capture form connected to Firebase Firestore
- Advanced animations using Framer Motion
- Procedural audio feedback using Web Audio API
- Gamification elements (digital ticket system)
- Responsive design with Tailwind CSS

## Architecture

### Tech Stack
- **Framework**: Next.js 16 (App Router) with React 19
- **Frontend**: TypeScript strict mode with comprehensive type definitions
- **Styling**: Tailwind CSS with custom CSS variables and utilities
- **Animations**: Framer Motion 12 with optimized motion values
- **Icons**: Lucide React with semantic icon usage
- **Database**: Firebase Firestore with structured data modeling
- **Linting**: ESLint with Next.js and TypeScript rules

### Key Components
- `src/app/page.tsx:283-639` - Main landing page with comprehensive UI logic and state management
- `src/app/page.tsx:22-66` - Enhanced email validation with RFC 5322 compliance
- `src/app/page.tsx:83-188` - AudioManager singleton class for optimized audio management
- `src/app/page.tsx:210-257` - SpotlightCard component with mouse-tracking effects
- `src/lib/firebase.ts:1-14` - Firebase configuration and Firestore connection
- `src/lib/utils.ts:1-6` - Utility functions (cn for className merging)

### File Structure
```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main landing page (640+ lines)
│   └── globals.css         # Global styles with CSS variables
└── lib/
    ├── firebase.ts         # Firebase configuration
    └── utils.ts            # Utility functions
```

### State Management
- **Form State**: email, status, queuePosition, emailError, isHovered
- **Animation State**: scrollYProgress, mouse tracking values
- **Audio State**: AudioManager singleton with volume control
- **Visual State**: Spotlight effects, ticket display, success animations

## Development Commands

### Essential Commands
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Project-Specific Notes
- Uses Next.js App Router (not Pages Router) with React Server Components
- Firebase environment variables required in `.env.local` for Firestore connection
- Comprehensive TypeScript implementation with strict mode and custom type definitions
- ESLint configured with Next.js core web vitals and TypeScript rules (see `eslint.config.js:1-12`)
- No test suite currently configured - consider adding Jest/Vitest for future development
- Production-ready with optimized bundle size and performance considerations

## Key Features & Implementation Details

### 1. Email Form & Firebase Integration
- **Enhanced validation**: RFC 5322 compliant email validation with comprehensive checks
- **Firestore integration**: Collection "waitlist" with structured data storage
- **Status management**: idle → loading → success/error states with user feedback
- **Gamification**: Random queue position (500-1500) for early access simulation
- **Form handling**: Manual reset functionality and real-time error display

### 2. Audio System (Web Audio API)
- **Optimized AudioManager**: Singleton pattern for efficient AudioContext reuse
- **Sound types**: hover (800Hz sine), click (200Hz square), success (A-major chord)
- **Memory management**: Automatic cleanup and resource management
- **Autoplay compliance**: Handles browser autoplay policies
- **Global volume control**: Configurable volume with safety limits

### 3. Animations & Micro-interactions
- **SpotlightCard component**: Mouse-tracking radial gradient effects
- **Framer Motion integration**: Smooth page transitions and scroll animations
- **Performance optimized**: React.memo usage and optimized motion values
- **Accessibility**: Respects prefers-reduced-motion browser settings
- **Interactive feedback**: Sound triggers on hover, click, and success events

### 4. Gamification System
- **Digital ticket display**: Visual ticket with position tracking after signup
- **Queue simulation**: Random position assignment with realistic range
- **Progressive disclosure**: Ticket reveals with spring animations
- **Status tracking**: Real-time position and confirmation status display

## Current Issues & Technical Debt

### High Priority Issues
1. **AudioContext Memory Management**: While improved with singleton pattern, consider audio context suspension on tab blur
2. **Form Validation Edge Cases**: Add validation for disposable email domains
3. **Animation Performance**: Some complex animations may benefit from CSS will-change optimization

### Medium Priority Issues
1. **Component Reusability**: Consider extracting form component for better reusability
2. **Error Handling**: Add network error retry logic for Firebase operations
3. **Internationalization**: Currently hardcoded Spanish text, consider i18n implementation

### Low Priority Issues
1. **TypeScript Strictness**: Could enable stricter TypeScript configuration
2. **Bundle Size**: Consider tree-shaking optimizations for production
3. **Service Worker**: Could implement for offline functionality

## Environment Variables

Required in `.env.local`:
```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

## Development Guidelines

### Code Style
- **TypeScript Excellence**: Leverage strict mode, comprehensive type definitions, and interfaces
- **Component Architecture**: Use React.memo for performance-critical components
- **Animation Patterns**: Follow Framer Motion best practices with optimized motion values
- **CSS Methodology**: Use Tailwind CSS with semantic class names and custom utilities
- **Audio Design**: Implement subtle, non-intrusive sound feedback with volume controls
- **Error Handling**: Provide user-friendly error messages with appropriate fallbacks

### Performance Considerations
- **AudioContext Optimization**: Singleton pattern prevents memory leaks from multiple contexts
- **Component Optimization**: React.memo usage for SpotlightCard and main component
- **Motion Value Efficiency**: Optimized Framer Motion usage with useMotionTemplate
- **Bundle Splitting**: Consider dynamic imports for heavy animation libraries
- **Image Optimization**: Use optimized SVG backgrounds and consider WebP for raster images
- **CSS Performance**: Leverage CSS transforms over layout-affecting properties

### Best Practices
- **Firebase Integration**: Use serverTimestamp for consistent time tracking
- **Error Handling**: Comprehensive try-catch blocks with user-friendly error messages
- **Accessibility**: ARIA labels, semantic HTML, and prefers-reduced-motion support
- **Security**: Environment variable usage for sensitive Firebase configuration
- **User Experience**: Progressive disclosure, immediate feedback, and clear success states
- **Code Organization**: Separation of concerns with dedicated AudioManager class