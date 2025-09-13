import { AuthProvider } from "@/context/auth";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        statusBarStyle: 'dark',
        statusBarTranslucent: true,
      }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </AuthProvider>
  );
}
