import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Truck,
  Tags,
  Package,
  ShoppingCart,
  ArrowLeftRight,
  Receipt,
  ChartNoAxesCombined,
  Bell,
  History,
  ShieldCheck,
} from "lucide-react";

const menuPrincipal = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Usuarios",
    path: "/usuarios",
    icon: Users,
  },
  {
    title: "Proveedores",
    path: "/proveedores",
    icon: Truck,
  },
  {
    title: "Categorías",
    path: "/categorias",
    icon: Tags,
  },
  {
    title: "Productos",
    path: "/productos",
    icon: Package,
  },
  {
    title: "Compras",
    path: "/compras",
    icon: ShoppingCart,
  },
  {
    title: "Movimientos",
    path: "/movimientos",
    icon: ArrowLeftRight,
  },
  {
    title: "Facturación / Ventas",
    path: "/ventas",
    icon: Receipt,
  },
];

const menuControl = [
  {
    title: "Reportes",
    path: "/reportes",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Notificaciones",
    path: "/notificaciones",
    icon: Bell,
  },
  {
    title: "Registro de accesos",
    path: "/accesos",
    icon: History,
  },
  {
    title: "Roles y permisos",
    path: "/roles",
    icon: ShieldCheck,
  },
];

function Sidebar() {
  const renderLinks = (items) =>
    items.map((item) => {
      const Icon = item.icon;

      return (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <Icon size={19} />
          <span>{item.title}</span>
        </NavLink>
      );
    });

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">CM</div>

        <div>
          <strong>CODEMIX</strong>
          <small>Gestión inteligente</small>
        </div>
      </div>

      <nav className="sidebar-navigation">
        <span className="sidebar-label">Principal</span>

        {renderLinks(menuPrincipal)}

        <span className="sidebar-label">
          Control y análisis
        </span>

        {renderLinks(menuControl)}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-avatar">AD</div>

        <div>
          <strong>Administrador</strong>
          <small>Sesión de demostración</small>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;