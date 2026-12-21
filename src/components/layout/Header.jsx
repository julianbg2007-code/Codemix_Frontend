import { Bell, ChevronDown } from "lucide-react";
import { useLocation, Link } from "react-router-dom";

const pageNames = {
  "/dashboard": "Dashboard",
  "/usuarios": "Usuarios",
  "/proveedores": "Proveedores",
  "/categorias": "Categorías",
  "/productos": "Productos",
  "/compras": "Compras",
  "/movimientos": "Movimientos",
  "/ventas": "Facturación / Ventas",
  "/reportes": "Reportes",
  "/notificaciones": "Notificaciones",
  "/accesos": "Registro de accesos",
  "/roles": "Roles y permisos",
};

function Header() {
  const location = useLocation();

  const currentPage =
    pageNames[location.pathname] || "Dashboard";

  return (
    <header className="header">
      <div className="header-breadcrumb">
        <span>CodeMix</span>
        <span className="breadcrumb-separator">/</span>
        <strong>{currentPage}</strong>
      </div>

      <div className="header-actions">
        <Link
          to="/notificaciones"
          className="notification-button"
          aria-label="Ver notificaciones"
        >
          <Bell size={19} />
          <span className="notification-dot"></span>
        </Link>

        <div className="header-user">
          <div className="header-avatar">AD</div>

          <div className="header-user-info">
            <strong>Administrador</strong>
            <small>Panel de control</small>
          </div>

          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  );
}

export default Header;