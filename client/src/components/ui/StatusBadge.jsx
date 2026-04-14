function StatusBadge({ status }) {
  const normalizedStatus = String(status).toLowerCase();

  return (
    <span className={`status-badge status-badge--${normalizedStatus}`}>
      {status}
    </span>
  );
}

export default StatusBadge;
