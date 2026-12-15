
import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const { user, role } = useAuth();

  return (
    <main>
      <h1>Dashboard</h1>

      <h2>Bienvenido, {user?.nombre}</h2>

      <p>Rol: {role}</p>

      <p>
        Has iniciado sesión correctamente en Las 4 Barajas.
      </p>
    </main>
  );
}

export default Dashboard;
