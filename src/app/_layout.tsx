import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />

      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: '#17141F',
          },
          animation: 'fade',
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="arsenal" />
      </Stack>
    </SafeAreaProvider>
  );
}