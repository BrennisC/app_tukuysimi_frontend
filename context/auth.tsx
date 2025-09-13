import { router } from 'expo-router';
import { createContext, useContext, useEffect, useState } from 'react';

type User = {
    id: string;
    name: string;
    email: string;
};

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    signIn: (email: string, password: string) => Promise<void>;
    signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    useEffect(() => {
        setIsLoading(false);
    }, []);

    const signIn = async (email: string, password: string) => {
        setIsLoading(true);
        try {

            await new Promise(resolve => setTimeout(resolve, 1000));

            setUser({
                id: '1',
                name: 'Usuario de Prueba',
                email: email,
            });

            // Redirigir a la pantalla principal
            router.replace("/(tabs)");
        } catch (error) {
            console.error('Error de inicio de sesión:', error);
            // Aquí puedes manejar errores de autenticación
        } finally {
            setIsLoading(false);
        }
    };

    const signOut = () => {
        setUser(null);
        router.replace("/login");
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth debe ser usado dentro de un AuthProvider');
    }
    return context;
}
