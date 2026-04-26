import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, ActivityIndicator } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { theme } from '../../theme';

export default function ClinicFinderScreen() {
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
    })();
  }, []);

  const mockClinics = location ? [
    { id: 1, title: 'Rural PHC Anna Nagar', latitude: location.coords.latitude + 0.01, longitude: location.coords.longitude + 0.01 },
    { id: 2, title: 'District Hospital', latitude: location.coords.latitude - 0.02, longitude: location.coords.longitude - 0.01 },
  ] : [];

  if (!location) {
    return (
      <View style={styles.loadingContainer}>
        {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : <ActivityIndicator size="large" color={theme.colors.primary} />}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView 
        style={styles.map} 
        initialRegion={{
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        showsUserLocation={true}
      >
        {mockClinics.map(clinic => (
          <Marker
            key={clinic.id}
            coordinate={{ latitude: clinic.latitude, longitude: clinic.longitude }}
            title={clinic.title}
            pinColor={theme.colors.error}
          />
        ))}
      </MapView>
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Nearest Clinics</Text>
        {mockClinics.map(c => (
          <Text key={c.id} style={styles.infoText}>• {c.title}</Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  errorText: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.error,
  },
  infoBox: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    right: 20,
    backgroundColor: 'white',
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.medium,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  infoTitle: {
    fontSize: theme.typography.sizes.h3,
    fontWeight: theme.typography.weights.bold,
    marginBottom: theme.spacing.s,
  },
  infoText: {
    fontSize: theme.typography.sizes.body,
    marginBottom: theme.spacing.xs,
  }
});
