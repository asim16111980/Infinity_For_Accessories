import { Link } from 'react-router-dom';

export default function EmptyState({
  icon,
  title,
  description,
  action,
}) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">{icon}</div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-description">{description}</p>
      {action && (
        <Link
          to={action.to}
          className={action.variant === 'primary' ? 'btn-primary btn-lg' : 'btn-secondary btn-lg'}
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
