 
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import {
  iniciarSesion,
  obtenerUsuario,
  cerrarSesion,
} from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  // Comprobar si ya existe una sesión al abrir la aplicación.
  useEffect(() => {
    async function verificarSesion() {
      const token = localStorage.getItem('token');

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const data = await obtenerUsuario();
        setSession(data);
      } catch (error) {
        localStorage.removeItem('token');
        setSession(null);
      } finally {
        setLoading(false);
      }
    }

    verificarSesion();
  }, []);

  // Iniciar sesión y guardar los datos devueltos por Laravel.
  async function login(email, password) {
    const data = await iniciarSesion(email, password);

    setSession({
      user: data.user,
      role: data.user.role,
      permissions: data.user.permissions,
    });

    return data;
  }

  // Cerrar la sesión.
  async function logout() {
    try {
      await cerrarSesion();
    } finally {
      setSession(null);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        role: session?.role ?? null,
        permissions: session?.permissions ?? [],
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// Hook para utilizar la sesión desde cualquier componente.
export function useAuth() {
  return useContext(AuthContext);
}
