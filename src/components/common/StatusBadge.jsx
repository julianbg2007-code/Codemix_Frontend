function StatusBadge({ status }) {
  const statusClasses = {
    Activo: "success",
    Inactivo: "danger",
    Pendiente: "warning",
    Pagado: "success",
    Recibido: "success",
    Anulado: "danger",
    "Bajo stock": "warning",
  };

  const className = statusClasses[status] || "neutral";

  return (
    <span className={`status-badge status-${className}`}>
      {status}
    </span>
  );
}

export default StatusBadge;