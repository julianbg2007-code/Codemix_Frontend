
import api from './api';

export async function iniciarSesion(email, password) {
  const response = await api.post('/v1/auth/login', {
    email,
    password,
  });

  // Guardamos el token que devuelve Laravel.
  localStorage.setItem('token', response.data.access_token);

  // Devolvemos toda la respuesta.
  return response.data;
}

export async function obtenerUsuario() {
  const response = await api.get('/v1/auth/me');

  return response.data;
}

export async function cerrarSesion() {
  try {
    await api.post('/v1/auth/logout');
  } finally {
    localStorage.removeItem('token');
  }
}
