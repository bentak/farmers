import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from '../auth/context/AuthContext';
export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AuthProvider>
          <BottomSheetModalProvider>
            <StatusBar style="dark" />

            <Stack
              screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
                gestureEnabled: true,
                contentStyle: { backgroundColor: '#ffffff' },
              }}
            >
              {/* Index / Onboarding */}
              <Stack.Screen name="index" />

              {/* Auth Stack - REMOVE PARENTHESES */}
              <Stack.Screen name="auth" />

              
              {/* Main Tabs */}
              <Stack.Screen name="(tabs)" />

              {/* Marketplace */}
              <Stack.Screen name="marketplace/index" />
              <Stack.Screen name="listings" />
            </Stack>

          </BottomSheetModalProvider>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}