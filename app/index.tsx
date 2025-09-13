import { Redirect, router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { useAuth } from "../context/auth";

export default function Index() {
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading) {
      if (user) {
        // Si el usuario está autenticado, redirigir a las pestañas
        router.replace("/(tabs)");
      } else {
        // Si no está autenticado, redirigir a login
        router.replace("/login");
      }
    }
  }, [user, isLoading]);

  // Mientras se verifica la autenticación, mostrar un loading
  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#F9FAFB",
        }}
      >
        <ActivityIndicator size="large" color="#FF4D00" />
        <Text style={{ marginTop: 16, color: "#6B7280" }}>
          Cargando TukuySimi...
        </Text>
      </View>
    );
  }

  // Esta pantalla no debería mostrarse, pero por si acaso, redirigimos
  return <Redirect href="/login" />;
}
