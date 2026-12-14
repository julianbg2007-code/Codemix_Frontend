import axios from 'axios';

// Creamos una instancia de Axios para comunicarnos con Laravel.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,

  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

// Interceptor: se ejecuta antes de enviar cada petición.
api.interceptors.request.use((config) => {
  // Buscamos el token guardado cuando el usuario inició sesión.
  const token = localStorage.getItem('token');

  // Si existe un token, lo enviamos en la cabecera.
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Exportamos Axios para utilizarlo en los demás archivos.
export default api;
