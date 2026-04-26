# SevaSetu - Voice-First Rural Health Navigator

We are building a mobile-first application named "SevaSetu" to bridge the healthcare gap for rural, low-literacy, and elderly populations in India. The application will be built using React Native (with Expo for offline-first PWA architecture), Node.js (Express) for the backend, and Firebase for authentication and database management.

## User Review Required

> [!IMPORTANT]
> Please review the architecture and proposed technology stack below. I plan to use **Expo** to bootstrap the React Native app because it provides excellent support for PWA out-of-the-box and simplifies deployment.

> [!WARNING]
> This application relies on several Google Cloud APIs and external services (Firebase, Google Cloud Speech-to-Text, Vision/OCR, Maps). We will need to set up API keys and configure billing/free tiers for these services during execution. For now, I will create mock integrations to ensure the UI and logic work seamlessly. 

## Open Questions

1. **API Keys**: Do you currently have a Firebase project and a Google Cloud Console project set up with the required APIs enabled, or should I walk you through creating those later?
2. **Backend Hosting**: The plan is to set up the Node.js/Express backend locally first. Do you have a preference for where this will eventually be deployed (e.g., Render, Vercel, AWS)?
3. **Workspace Path**: Your currently active workspace is `c:\Users\admin\Desktop\whatdo`, but you have some files open in `c:\Users\admin\Desktop\AI intergated project\`. Should I initialize the new React Native and Express projects inside `c:\Users\admin\Desktop\whatdo`?

## Proposed Changes

We will divide the project into a mono-repo style folder structure or two separate folders in the current workspace:
- `client/` - React Native (Expo) app.
- `server/` - Node.js Express backend.

---

### Phase 1: Foundation & Setup
- Initialize the React Native Expo app with Web support.
- Initialize the Node.js Express server.
- Set up Firebase SDK in the client and backend.
- Configure localization (i18n) for English, Tamil, Hindi, and Telugu.
- Establish the base design system: high-contrast colors, large fonts (WCAG AA compliant).

### Phase 2: Core Frontend Modules
- **Voice Symptom Checker**: UI for mic input. We'll build a component that records audio and sends it to the backend for processing via Google Cloud Speech-to-Text.
- **Smart Triage System**: Navigation router that assesses urgency (Emergency, Clinic, Home Care).
- **Clinic Finder & Teleconsultation**: Google Maps UI to show nearby PHCs, and mock UI for booking/eSanjeevani integration.
- **Prescription Explainer**: UI for camera capture and displaying OCR results. Includes pill visualizations and reminders.

### Phase 3: Backend APIs
- **Auth & Realtime DB**: User endpoints and Firebase Admin SDK setup.
- **NLP & Speech APIs**: Endpoints to handle audio files, send to Google Speech-to-Text, and run a mock NLP symptom classifier.
- **OCR API**: Endpoints to process prescription images using Google Cloud Vision/OCR.
- **Maps API**: Endpoints to fetch local health facilities.

## Verification Plan

### Automated Tests
- Linting and basic component tests for React Native.
- API testing for the Node.js backend using Jest and Supertest.

### Manual Verification
- Verify the offline capabilities using browser dev tools (PWA offline mode) and React Native testing.
- Test voice recording and text-to-speech outputs in supported languages.
- Test camera functionality for the prescription explainer.
- Verify that the navigation is extremely simple (max 3 taps to reach any core function) and visually accessible.
