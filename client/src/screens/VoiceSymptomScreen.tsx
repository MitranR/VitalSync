import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import { useTranslation } from 'react-i18next';
import { theme } from '../../theme';

// Web Speech API types
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

type UrgencyLevel = 'emergency' | 'clinic' | 'home_care' | 'unknown' | null;

const URGENCY_COLORS: Record<string, string> = {
  emergency: '#cc0000',
  clinic: '#0056b3',
  home_care: '#007a00',
  unknown: '#888888',
};

const URGENCY_LABELS: Record<string, string> = {
  emergency: '🚨 EMERGENCY – Call Ambulance Now!',
  clinic: '🏥 Go to Nearest Clinic (PHC)',
  home_care: '🏠 Rest at Home',
  unknown: '❓ Could not assess – try again',
};

export default function VoiceSymptomScreen() {
  const { t, i18n } = useTranslation();
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);

  const startListening = () => {
    setError(null);
    setResult(null);
    setTranscript('');

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError('Speech recognition is not supported in this browser. Please use Google Chrome.');
      return;
    }

    const recognition = new SpeechRecognition();
    const langMap: Record<string, string> = {
      en: 'en-IN',
      hi: 'hi-IN',
      ta: 'ta-IN',
      te: 'te-IN'
    };
    recognition.lang = langMap[i18n.language] || 'en-IN';
    recognition.interimResults = true;
    recognition.continuous = false;
    recognitionRef.current = recognition;

    recognition.onstart = () => setIsListening(true);

    recognition.onresult = (event: any) => {
      const lastResult = event.results[event.results.length - 1];
      const text = lastResult[0].transcript;
      setTranscript(text);
    };

    recognition.onend = async () => {
      setIsListening(false);
      const finalTranscript = recognitionRef.current?.finalTranscript || transcript;
      if (transcript) {
        await processSymptoms(transcript);
      }
    };

    recognition.onerror = (e: any) => {
      setIsListening(false);
      setError(`Error: ${e.error}. Please try again.`);
    };

    recognition.start();
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const processSymptoms = async (text: string) => {
    setIsProcessing(true);
    try {
      const response = await fetch('http://localhost:5000/api/triage/voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError('Could not connect to server. Please make sure the backend is running.');
    } finally {
      setIsProcessing(false);
    }
  };

  const reset = () => {
    setTranscript('');
    setResult(null);
    setError(null);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{t('symptom_checker')}</Text>
      <Text style={styles.subtitle}>Tap the microphone and describe your symptoms in English</Text>

      {/* Mic Button */}
      <View style={styles.micContainer}>
        <TouchableOpacity
          style={[styles.micButton, isListening && styles.micButtonActive]}
          onPress={isListening ? stopListening : startListening}
          disabled={isProcessing}
          accessible={true}
          accessibilityLabel={isListening ? 'Stop recording' : 'Start recording'}
        >
          <Text style={styles.micIcon}>{isListening ? '⏹' : '🎙️'}</Text>
          <Text style={styles.micButtonText}>
            {isListening ? 'Tap to Stop' : 'Tap to Speak'}
          </Text>
        </TouchableOpacity>
        {isListening && (
          <View style={styles.pulseRing} />
        )}
      </View>

      {/* Live Transcript */}
      {transcript ? (
        <View style={styles.transcriptBox}>
          <Text style={styles.transcriptLabel}>You said:</Text>
          <Text style={styles.transcriptText}>"{transcript}"</Text>
        </View>
      ) : null}

      {/* Processing */}
      {isProcessing && (
        <View style={styles.processingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.processingText}>Analysing your symptoms...</Text>
        </View>
      )}

      {/* Error */}
      {error && (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {/* Result */}
      {result && (
        <View style={[styles.resultCard, { borderColor: URGENCY_COLORS[result.urgency] || '#888' }]}>
          <Text style={[styles.urgencyLabel, { color: URGENCY_COLORS[result.urgency] || '#888' }]}>
            {URGENCY_LABELS[result.urgency] || 'Unknown'}
          </Text>
          <Text style={styles.suggestionText}>{result.suggestedAction}</Text>
          <TouchableOpacity style={styles.resetButton} onPress={reset}>
            <Text style={styles.resetButtonText}>Check Again</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    padding: theme.spacing.l,
  },
  title: {
    fontSize: theme.typography.sizes.h2,
    fontWeight: '700',
    color: theme.colors.text,
    marginTop: theme.spacing.m,
    marginBottom: theme.spacing.s,
  },
  subtitle: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
  },
  micContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: theme.spacing.xl,
    position: 'relative',
  },
  micButton: {
    backgroundColor: theme.colors.primary,
    width: 180,
    height: 180,
    borderRadius: 90,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
  },
  micButtonActive: {
    backgroundColor: theme.colors.error,
  },
  micIcon: {
    fontSize: 48,
    marginBottom: theme.spacing.xs,
  },
  micButtonText: {
    color: 'white',
    fontSize: theme.typography.sizes.body,
    fontWeight: '700',
  },
  pulseRing: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 3,
    borderColor: theme.colors.error,
    opacity: 0.4,
  },
  transcriptBox: {
    backgroundColor: '#f0f4ff',
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.m,
    width: '100%',
    marginBottom: theme.spacing.m,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
  },
  transcriptLabel: {
    fontSize: theme.typography.sizes.small,
    color: theme.colors.textLight,
    marginBottom: 4,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  transcriptText: {
    fontSize: theme.typography.sizes.h3,
    color: theme.colors.text,
    fontStyle: 'italic',
  },
  processingContainer: {
    alignItems: 'center',
    marginVertical: theme.spacing.m,
  },
  processingText: {
    marginTop: theme.spacing.s,
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
  },
  errorBox: {
    backgroundColor: '#fff0f0',
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.m,
    width: '100%',
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.error,
    marginBottom: theme.spacing.m,
  },
  errorText: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.error,
  },
  resultCard: {
    width: '100%',
    borderRadius: theme.borderRadius.large,
    borderWidth: 2,
    padding: theme.spacing.l,
    alignItems: 'center',
    marginTop: theme.spacing.m,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  urgencyLabel: {
    fontSize: theme.typography.sizes.h2,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: theme.spacing.m,
  },
  suggestionText: {
    fontSize: theme.typography.sizes.body,
    textAlign: 'center',
    color: theme.colors.textLight,
    marginBottom: theme.spacing.l,
  },
  resetButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.m,
    paddingHorizontal: theme.spacing.xl,
    borderRadius: theme.borderRadius.round,
  },
  resetButtonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: theme.typography.sizes.body,
  }
});
