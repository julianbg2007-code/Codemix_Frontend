
import api from './api';

export async function probarConexion() {
  try {
    const response = await api.get('/v1/auth/me');

    console.log('Conexión exitosa con Laravel:', response.data);

    return response.data;
  } catch (error) {
    console.error(
      'Error de conexión:',
      error.response?.status,
      error.response?.data || error.message
    );

    throw error;
  }
}
