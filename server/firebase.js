const admin = require('firebase-admin');

const fs = require('fs');

// Attempt to load the private key file
const serviceAccountPath = './serviceAccountKey.json';

try {
  if (fs.existsSync(serviceAccountPath)) {
    const serviceAccount = require(serviceAccountPath);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
    console.log('Firebase Admin initialized with private key');
  } else {
    admin.initializeApp({
      credential: admin.credential.applicationDefault(),
    });
    console.log('Firebase Admin initialized with default credentials');
  }
} catch (error) {
  console.warn('Firebase Admin initialization failed:', error.message);
}

module.exports = admin;
