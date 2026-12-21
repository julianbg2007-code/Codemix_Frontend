function StatCard({
  title,
  value,
  description,
  icon,
}) {
  return (
    <article className="stat-card">
      <div className="stat-card-header">
        <span>{title}</span>

        <div className="stat-card-icon">
          {icon}
        </div>
      </div>

      <strong className="stat-card-value">
        {value}
      </strong>

      <p className="stat-card-description">
        {description}
      </p>
    </article>
  );
}

export default StatCard;