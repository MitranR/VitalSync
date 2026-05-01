const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const admin = require('./firebase');
const Tesseract = require('tesseract.js');
const natural = require('natural');

dotenv.config();

const app = express();
app.use(cors());
// Increase limit for base64 image uploads
app.use(express.json({ limit: '50mb' }));

// --- NLP Setup ---
const classifier = new natural.BayesClassifier();
// English
classifier.addDocument('fever and cough', 'clinic');
classifier.addDocument('fever', 'clinic');
classifier.addDocument('i have a fever', 'clinic');
classifier.addDocument('mild headache', 'home_care');
classifier.addDocument('headache', 'home_care');
classifier.addDocument('cough and cold', 'home_care');
classifier.addDocument('chest pain and shortness of breath', 'emergency');
classifier.addDocument('chest pain', 'emergency');
classifier.addDocument('heart attack', 'emergency');
classifier.addDocument('bleeding heavily', 'emergency');
classifier.addDocument('accident', 'emergency');
classifier.addDocument('stomach ache', 'clinic');
classifier.addDocument('stomach pain', 'clinic');

// Hindi (Devanagari)
classifier.addDocument('मुझे बुखार है', 'clinic');
classifier.addDocument('बुखार', 'clinic');
classifier.addDocument('सिरदर्द', 'home_care');
classifier.addDocument('खांसी', 'home_care');
classifier.addDocument('सीने में दर्द', 'emergency');
classifier.addDocument('पेट दर्द', 'clinic');

// Tamil
classifier.addDocument('காய்ச்சல்', 'clinic');
classifier.addDocument('தலைவலி', 'home_care');
classifier.addDocument('நெஞ்சு வலி', 'emergency');

// Telugu
classifier.addDocument('జ్వరం', 'clinic');
classifier.addDocument('తలనొప్పి', 'home_care');
classifier.addDocument('ఛాతీ నొప్పి', 'emergency');

classifier.train();

// Basic health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'healthy', service: 'VitalSync Backend' });
});

// Mock Auth API endpoint
app.post('/api/auth/verify', (req, res) => {
  res.status(200).json({
    user: { uid: 'mock-123', phoneNumber: '+919876543210' },
    token: 'mock-jwt-token'
  });
});

// NLP Triage API endpoint
app.post('/api/triage/voice', (req, res) => {
  // Instead of processing audio on backend, we expect the frontend to do STT
  // and send the transcribed text here for NLP triage.
  let { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: 'No transcription text provided' });
  }

  // Quick phonetic fix for common Indian accent SpeechRecognition mistake
  text = text.toLowerCase().replace(/reciver/g, 'fever');

  const urgency = classifier.classify(text);
  
  let suggestedAction = '';
  if (urgency === 'emergency') suggestedAction = 'Call Ambulance immediately!';
  else if (urgency === 'clinic') suggestedAction = 'Visit nearest Primary Health Center (PHC)';
  else suggestedAction = 'Rest and hydrate at home.';

  res.status(200).json({
    intent: 'symptom_report',
    urgency,
    transcription: text,
    suggestedAction,
  });
});

// Free OCR API endpoint using Tesseract
app.post('/api/ocr/prescription', async (req, res) => {
  try {
    const { imageBase64 } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ error: 'No imageBase64 provided' });
    }

    // Convert base64 back to buffer for Tesseract
    const buffer = Buffer.from(imageBase64, 'base64');
    
    // Run free local OCR
    const { data: { text } } = await Tesseract.recognize(buffer, 'eng');
    
    // In a real app, you'd use NLP to extract specific pill names from this text.
    // For now, we return the raw text and some mocked structure based on it.
    const detectedMedicines = [];
    if (text.toLowerCase().includes('paracetamol')) {
      detectedMedicines.push({ name: 'Paracetamol', dosage: '1-0-1', timing: 'After Meals' });
    }
    
    res.status(200).json({
      rawText: text,
      medicines: detectedMedicines.length > 0 ? detectedMedicines : [
        { name: 'Unknown Pill Found in Text', dosage: 'N/A', timing: 'Consult Doctor' }
      ]
    });
  } catch (error) {
    console.error("OCR Error:", error);
    res.status(500).json({ error: 'Failed to process image OCR' });
  }
});

// Mock Maps API endpoint
app.get('/api/facilities/nearby', (req, res) => {
  res.status(200).json({
    facilities: [
      { id: 1, name: 'Rural PHC Anna Nagar', distance: '2.5 km', type: 'Primary Health Center' },
      { id: 2, name: 'District Hospital', distance: '12 km', type: 'Hospital' }
    ]
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`SevaSetu Server running on port ${PORT}`);
});
