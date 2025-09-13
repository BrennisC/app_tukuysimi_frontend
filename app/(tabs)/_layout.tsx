import { Ionicons } from '@expo/vector-icons';
import { Tabs, router } from 'expo-router';
import React, { useEffect } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../../context/auth';

// Componente que verifica si el usuario está autenticado
function AuthCheck() {
    const { user, isLoading } = useAuth();

    useEffect(() => {
        if (!isLoading && !user) {
            // Si no hay usuario autenticado, redirigir a la pantalla de login
            router.replace("/login");
        }
    }, [user, isLoading]);

    return null;
}

// Tipos para los componentes de la barra de navegación
interface TabBarIconProps {
    name: React.ComponentProps<typeof Ionicons>['name'];
    color: string;
    size: number;
    focused: boolean;
}

interface TabBarLabelProps {
    label: string;
    focused: boolean;
    color: string;
}

// Componente personalizado para los iconos de la barra de navegación
function TabBarIcon({ name, color, size, focused }: TabBarIconProps) {
    return (
        <View style={styles.iconContainer}>
            <Ionicons name={name} size={size} color={color} />
            {focused && <View style={styles.indicator} />}
        </View>
    );
}

// Componente personalizado para las etiquetas de la barra de navegación
function TabBarLabel({ label, focused, color }: TabBarLabelProps) {
    return (
        <Text style={[
            styles.label,
            { color: color, opacity: focused ? 1 : 0.7 }
        ]}>
            {label}
        </Text>
    );
}

export default function TabLayout() {
    return (
        <>
            <AuthCheck />
            <Tabs
                screenOptions={{
                    tabBarActiveTintColor: '#3949AB',
                    tabBarInactiveTintColor: '#9CA3AF',

                    headerShown: false,
                    headerStyle: {
                        backgroundColor: '#FFFFFF',
                        elevation: 0,
                        shadowOpacity: 0,
                        borderBottomWidth: 1,
                        borderBottomColor: '#F3F4F6',
                    },
                    headerTitleStyle: {
                        fontWeight: '600',
                        fontSize: 18,
                    },
                    tabBarStyle: {
                        backgroundColor: '#FFFFFF',
                        borderTopWidth: 0,
                        elevation: 8,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: -2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 3,
                        height: Platform.OS === 'ios' ? 90 : 70,
                        paddingBottom: Platform.OS === 'ios' ? 30 : 10,
                        paddingTop: 10,
                    },
                    tabBarItemStyle: {
                        paddingVertical: 5,
                    },
                    tabBarLabelPosition: 'below-icon',
                }}
            >
                <Tabs.Screen
                    name="index"
                    options={{
                        title: 'Inicio',
                        tabBarLabel: ({ focused, color }) => (
                            <TabBarLabel label="Inicio" focused={focused} color={color} />
                        ),
                        tabBarIcon: ({ color, size, focused }) => (
                            <TabBarIcon name="home-outline" color={color} size={size} focused={focused} />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="community"
                    options={{
                        title: 'Comunidad',
                        tabBarLabel: ({ focused, color }) => (
                            <TabBarLabel label="Comunidad" focused={focused} color={color} />
                        ),
                        tabBarIcon: ({ color, size, focused }) => (
                            <TabBarIcon name="people-outline" color={color} size={size} focused={focused} />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="games"
                    options={{
                        title: 'Juegos',
                        tabBarLabel: ({ focused, color }) => (
                            <TabBarLabel label="Juegos" focused={focused} color={color} />
                        ),
                        tabBarIcon: ({ color, size, focused }) => (
                            <TabBarIcon name="game-controller-outline" color={color} size={size} focused={focused} />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="achievements"
                    options={{
                        title: 'Logros',
                        tabBarLabel: ({ focused, color }) => (
                            <TabBarLabel label="Logros" focused={focused} color={color} />
                        ),
                        tabBarIcon: ({ color, size, focused }) => (
                            <TabBarIcon name="trophy-outline" color={color} size={size} focused={focused} />
                        ),
                    }}
                />
                <Tabs.Screen
                    name="profile"
                    options={{
                        title: 'Perfil',
                        tabBarLabel: ({ focused, color }) => (
                            <TabBarLabel label="Perfil" focused={focused} color={color} />
                        ),
                        tabBarIcon: ({ color, size, focused }) => (
                            <TabBarIcon name="person-outline" color={color} size={size} focused={focused} />
                        ),
                    }}
                />
            </Tabs>
        </>
    );
}

const styles = StyleSheet.create({
    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    indicator: {
        backgroundColor: '#FF4D00',
        height: 3,
        width: 10,
        borderRadius: 3,
        marginTop: 4,
    },
    label: {
        fontSize: 11,
        fontWeight: '500',
        marginTop: 2,
    },
});
