import { useAuth } from '@/context/auth';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';



function ProfileScreen() {
    const { user, signOut } = useAuth();


    const nombreCompleto = user?.email.split('@')[0];


    console.log('Usuario actual:', user);
    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>

                <Text style={styles.name}>{nombreCompleto}</Text>
                <Text style={styles.email}>{user?.email}</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Cuenta</Text>

                <TouchableOpacity style={styles.menuItem}>
                    <Ionicons name="person-outline" size={24} color="#4B5563" />
                    <Text style={styles.menuItemText}>Editar Perfil</Text>
                    <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <Ionicons name="lock-closed-outline" size={24} color="#4B5563" />
                    <Text style={styles.menuItemText}>Cambiar Contraseña</Text>
                    <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <Ionicons name="notifications-outline" size={24} color="#4B5563" />
                    <Text style={styles.menuItemText}>Notificaciones</Text>
                    <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Preferencias</Text>

                <TouchableOpacity style={styles.menuItem}>
                    <Ionicons name="language-outline" size={24} color="#4B5563" />
                    <Text style={styles.menuItemText}>Idioma</Text>
                    <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <Ionicons name="moon-outline" size={24} color="#4B5563" />
                    <Text style={styles.menuItemText}>Tema</Text>
                    <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                </TouchableOpacity>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Información</Text>

                <TouchableOpacity style={styles.menuItem}>
                    <Ionicons name="help-circle-outline" size={24} color="#4B5563" />
                    <Text style={styles.menuItemText}>Ayuda y Soporte</Text>
                    <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem}>
                    <Ionicons name="information-circle-outline" size={24} color="#4B5563" />
                    <Text style={styles.menuItemText}>Acerca de</Text>
                    <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={styles.logoutButton}
                onPress={signOut}
            >
                <Ionicons name="log-out-outline" size={24} color="#FFFFFF" />
                <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    header: {
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        paddingVertical: 30,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },

    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 4,
    },
    email: {
        fontSize: 16,
        color: '#6B7280',
    },
    section: {
        backgroundColor: '#FFFFFF',
        marginTop: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#E5E7EB',
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 12,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6',
    },
    menuItemText: {
        flex: 1,
        fontSize: 16,
        color: '#4B5563',
        marginLeft: 12,
    },
    logoutButton: {
        flexDirection: 'row',
        backgroundColor: '#EF4444',
        marginHorizontal: 16,
        marginVertical: 24,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoutButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 8,
    },
});



export default ProfileScreen;