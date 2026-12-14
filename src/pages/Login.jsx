
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    setError('');
    setLoading(true);

    try {
      await login(email, password);

      navigate('/dashboard');
    } catch (error) {
  console.log('ERROR COMPLETO:', error);

  if (error.response) {
    // Laravel sí respondió, pero devolvió un error.
    console.log('Código:', error.response.status);
    console.log('Respuesta Laravel:', error.response.data);

    setError(
      error.response.data.message ||
      'Laravel rechazó la solicitud.'
    );

  } else if (error.request) {
    // Se envió la petición, pero no llegó una respuesta.
    setError(
      'No se pudo recibir respuesta del servidor Laravel.'
    );

  } else {
    // Error al preparar la solicitud.
    setError(error.message);
  }
 }finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit}>
        <h1>Las 4 Barajas</h1>
        <p>Ingresa a tu cuenta</p>

        <label>Correo electrónico</label>

        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label>Contraseña</label>

        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Ingresando...' : 'Iniciar sesión'}
        </button>
      </form>
    </div>
  );
}

export default Login;
