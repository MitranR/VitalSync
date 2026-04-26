import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { theme } from '../../theme';

export default function ClinicFinderScreen() {
  const [location, setLocation] = useState<any>(null);
  const [selectedClinic, setSelectedClinic] = useState<any>(null);
  const [locationStatus, setLocationStatus] = useState<'loading' | 'real' | 'fallback'>('loading');

  const fetchLocation = () => {
    setLocationStatus('loading');
    setLocation(null);

    if (!navigator.geolocation) {
      // Browser doesn't support geolocation at all
      setLocationStatus('fallback');
      setLocation({ coords: { latitude: 13.0827, longitude: 80.2707 } });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          coords: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          }
        });
        setLocationStatus('real');
      },
      (error) => {
        console.warn('Geolocation error:', error.message);
        // Fallback to Chennai coords
        setLocation({ coords: { latitude: 13.0827, longitude: 80.2707 } });
        setLocationStatus('fallback');
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0, // Always get a fresh reading, never use cached
      }
    );
  };

  useEffect(() => {
    fetchLocation();
  }, []);

  const mockClinics = location ? [
    { id: 1, title: 'Rural PHC (Nearby)', latitude: location.coords.latitude + 0.008, longitude: location.coords.longitude + 0.008 },
    { id: 2, title: 'District Hospital', latitude: location.coords.latitude - 0.015, longitude: location.coords.longitude - 0.010 },
  ] : [];

  if (locationStatus === 'loading') {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.loadingText}>Getting your exact location...</Text>
        <Text style={styles.loadingSubtext}>Please allow location access when prompted</Text>
      </View>
    );
  }

  const { latitude, longitude } = location.coords;
  // Use zoom=15 for a close-up street level view (more accurate-looking)
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 0.03},${latitude - 0.03},${longitude + 0.03},${latitude + 0.03}&layer=mapnik&marker=${latitude},${longitude}`;

  return (
    <View style={styles.container}>
      <iframe
        title="OpenStreetMap"
        width="100%"
        height="100%"
        frameBorder="0"
        scrolling="no"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, border: 'none' }}
        src={mapUrl}
      />

      {/* Status banner */}
      {locationStatus === 'fallback' && (
        <View style={styles.warningBanner}>
          <Text style={styles.warningText}>
            ⚠️ Could not get your location. Showing demo area.
          </Text>
          <TouchableOpacity onPress={fetchLocation} style={styles.retryButton}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      )}

      {locationStatus === 'real' && (
        <View style={styles.successBanner}>
          <Text style={styles.successText}>📍 Using your real location</Text>
        </View>
      )}

      {/* Clinic list card */}
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Nearest Clinics</Text>

        {selectedClinic ? (
          <View style={styles.selectedContainer}>
            <Text style={styles.selectedTitle}>🏥 {selectedClinic.title}</Text>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => alert(`Booking appointment at:\n${selectedClinic.title}`)}
            >
              <Text style={styles.actionButtonText}>📅 Book Appointment</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setSelectedClinic(null)}>
              <Text style={styles.cancelText}>← Back to list</Text>
            </TouchableOpacity>
          </View>
        ) : (
          mockClinics.map(c => (
            <TouchableOpacity key={c.id} style={styles.clinicItem} onPress={() => setSelectedClinic(c)}>
              <Text style={styles.infoText}>🏥 {c.title}</Text>
              <Text style={styles.selectText}>Select →</Text>
            </TouchableOpacity>
          ))
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  loadingText: {
    marginTop: 16,
    fontSize: theme.typography.sizes.h3,
    fontWeight: '700',
    color: theme.colors.text,
  },
  loadingSubtext: {
    marginTop: 8,
    fontSize: theme.typography.sizes.body,
    color: theme.colors.textLight,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  warningBanner: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    backgroundColor: '#fff3cd',
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.m,
    zIndex: 1000,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  warningText: {
    fontSize: theme.typography.sizes.small,
    color: '#856404',
    flex: 1,
  },
  retryButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: theme.borderRadius.small,
    marginLeft: 8,
  },
  retryText: {
    color: 'white',
    fontWeight: '700',
    fontSize: theme.typography.sizes.small,
  },
  successBanner: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    backgroundColor: '#d4edda',
    borderRadius: theme.borderRadius.medium,
    padding: theme.spacing.s,
    zIndex: 1000,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  successText: {
    fontSize: theme.typography.sizes.body,
    color: '#155724',
    fontWeight: '600',
  },
  infoBox: {
    position: 'absolute',
    bottom: 30,
    left: 16,
    right: 16,
    backgroundColor: 'white',
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.large,
    zIndex: 1000,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  infoTitle: {
    fontSize: theme.typography.sizes.h3,
    fontWeight: '700',
    marginBottom: theme.spacing.s,
    color: theme.colors.text,
  },
  clinicItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.s,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  infoText: {
    fontSize: theme.typography.sizes.body,
    color: theme.colors.text,
  },
  selectText: {
    color: theme.colors.primary,
    fontWeight: '700',
    fontSize: theme.typography.sizes.body,
  },
  selectedContainer: {
    alignItems: 'center',
    paddingTop: theme.spacing.s,
  },
  selectedTitle: {
    fontSize: theme.typography.sizes.h3,
    fontWeight: 'bold',
    marginBottom: theme.spacing.m,
    color: theme.colors.text,
    textAlign: 'center',
  },
  actionButton: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.m,
    borderRadius: theme.borderRadius.medium,
    width: '100%',
    alignItems: 'center',
    marginBottom: theme.spacing.s,
  },
  actionButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: theme.typography.sizes.body,
  },
  cancelText: {
    color: theme.colors.primary,
    fontWeight: '600',
    marginTop: theme.spacing.xs,
    fontSize: theme.typography.sizes.body,
  }
});
