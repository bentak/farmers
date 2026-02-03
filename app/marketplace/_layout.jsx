import { Stack } from 'expo-router';

export default function MarketplaceLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="index" />
      
      {/* You can also use groups for organization */}
      <Stack.Screen name="(listing)/[id]" />
      <Stack.Screen name="(listing)/create" />
      <Stack.Screen name="(listing)/edit/[id]" />
      
      <Stack.Screen name="(search)/results" />
      
      <Stack.Screen name="(category)/[category]" />
      
      <Stack.Screen name="(seller)/[id]" />
    </Stack>
  );
}