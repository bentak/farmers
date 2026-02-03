import { Redirect, Stack } from 'expo-router';
// Import from the correct path based on your structure
import { useAuth } from './context/AuthContext';
// OR if it's in a different location:
// import { useAuth } from '../../features/auth/context/AuthContext';
// import { useAuth } from '../../contexts/AuthContext';

export default function AuthLayout() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return null; // Or a loading screen
  }

  if (isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
    </Stack>
  );
}