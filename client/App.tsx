import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import './i18n';
import './firebase';

import HomeScreen from './src/screens/HomeScreen';
import VoiceSymptomScreen from './src/screens/VoiceSymptomScreen';
import ClinicFinderScreen from './src/screens/ClinicFinderScreen';
import PrescriptionScreen from './src/screens/PrescriptionScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#0056b3' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'VitalSync 🏥' }} />
        <Stack.Screen name="VoiceSymptom" component={VoiceSymptomScreen} options={{ title: 'Symptom Checker' }} />
        <Stack.Screen name="ClinicFinder" component={ClinicFinderScreen} options={{ title: 'Find Clinic' }} />
        <Stack.Screen name="PrescriptionExplainer" component={PrescriptionScreen} options={{ title: 'Prescription Scanner' }} />
      </Stack.Navigator>
      <StatusBar style="light" />
    </NavigationContainer>
  );
}
