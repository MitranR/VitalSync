import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { theme } from '../../theme';

export default function PrescriptionScreen() {
  const [facing, setFacing] = useState('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const cameraRef = useRef<any>(null);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      setPhoto(photo.uri);
      processImage(photo.uri);
    }
  };

  const processImage = async (uri: string) => {
    setIsProcessing(true);
    try {
      // In a real device we would read the file as base64, but since we are on web
      // we can fetch the blob and convert it to base64
      const response = await fetch(uri);
      const blob = await response.blob();
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64data = reader.result?.toString().split(',')[1];
        
        if (!base64data) throw new Error('Could not convert image to base64');

        const apiResponse = await fetch('http://localhost:5000/api/ocr/prescription', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageBase64: base64data })
        });
        
        const data = await apiResponse.json();
        setResult({
          medicines: data.medicines || []
        });
        setIsProcessing(false);
      };
    } catch (error) {
      console.error(error);
      setResult({
        medicines: [{ name: 'Error', dosage: 'N/A', timing: 'Failed to process image' }]
      });
      setIsProcessing(false);
    }
  };

  const reset = () => {
    setPhoto(null);
    setResult(null);
  };

  return (
    <View style={styles.container}>
      {!photo ? (
        <CameraView style={styles.camera} facing={facing} ref={cameraRef}>
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
              <View style={styles.captureInner} />
            </TouchableOpacity>
          </View>
        </CameraView>
      ) : (
        <View style={styles.previewContainer}>
          <Image source={{ uri: photo }} style={styles.previewImage} />
          
          {isProcessing ? (
            <View style={styles.processingOverlay}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
              <Text style={styles.processingText}>Reading prescription...</Text>
            </View>
          ) : (
            <View style={styles.resultContainer}>
              <Text style={styles.resultTitle}>Medicines Found</Text>
              {result?.medicines.map((med: any, index: number) => (
                <View key={index} style={styles.medBox}>
                  <Text style={styles.medName}>{med.name}</Text>
                  <Text style={styles.medDosage}>Dosage: {med.dosage}</Text>
                  <Text style={styles.medTiming}>{med.timing}</Text>
                </View>
              ))}
              <TouchableOpacity style={styles.retryButton} onPress={reset}>
                <Text style={styles.buttonText}>Scan Another</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
    fontSize: theme.typography.sizes.body,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'transparent',
    margin: 64,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  button: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.medium,
    alignSelf: 'center',
  },
  buttonText: {
    fontSize: theme.typography.sizes.body,
    fontWeight: 'bold',
    color: 'white',
  },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'white',
  },
  previewContainer: {
    flex: 1,
  },
  previewImage: {
    flex: 0.4,
    width: '100%',
  },
  processingOverlay: {
    flex: 0.6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  processingText: {
    marginTop: theme.spacing.m,
    fontSize: theme.typography.sizes.h3,
  },
  resultContainer: {
    flex: 0.6,
    padding: theme.spacing.l,
    backgroundColor: 'white',
  },
  resultTitle: {
    fontSize: theme.typography.sizes.h2,
    fontWeight: 'bold',
    marginBottom: theme.spacing.m,
  },
  medBox: {
    backgroundColor: theme.colors.secondary,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.medium,
    marginBottom: theme.spacing.s,
  },
  medName: {
    fontSize: theme.typography.sizes.h3,
    fontWeight: 'bold',
  },
  medDosage: {
    fontSize: theme.typography.sizes.body,
    marginTop: theme.spacing.xs,
  },
  medTiming: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
  },
  retryButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.medium,
    alignItems: 'center',
    marginTop: theme.spacing.l,
  }
});
