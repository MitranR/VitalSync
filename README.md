# VitalSync — Health For Bharat 🏥

A mobile-first, voice-driven rural health navigator built with **React Native (Expo)** and **Node.js (Express)**.

## Project Structure
```
/
├── client/     # React Native Expo app (web + mobile)
└── server/     # Node.js Express backend
```

## Features
- 🎙️ **Voice Symptom Checker** — Speak your symptoms, get instant triage (Emergency / Clinic / Home Care)
- 📍 **Clinic Finder** — Real GPS-based map to find nearby Primary Health Centers
- 💊 **Prescription Scanner** — Camera OCR to read and explain medicine prescriptions
- 🌐 **Multilingual** — English, Hindi, Tamil, Telugu

## Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React Native + Expo (Web + Mobile) |
| Navigation | React Navigation |
| i18n | i18next |
| Backend | Node.js + Express |
| OCR | Tesseract.js (free, local) |
| NLP | natural (Bayes Classifier) |
| Auth/DB | Firebase |
| Maps | OpenStreetMap (iframe embed) |

## Getting Started

### 1. Start the Backend
```bash
cd server
# Add your Firebase service account key as serviceAccountKey.json
node index.js
```

### 2. Start the Frontend
```bash
cd client
npx expo start --web
```
Open [http://localhost:8081](http://localhost:8081) in your browser, or scan the QR code with Expo Go on your phone.

## Environment / API Keys
- Place your Firebase Admin private key at `server/serviceAccountKey.json` (never commit this file)
- Update `client/firebase.ts` with your Firebase project config
