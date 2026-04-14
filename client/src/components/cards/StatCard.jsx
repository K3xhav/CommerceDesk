function StatCard({ label, value, hint }) {
  return (
    <article className='stat-card'>
      <p className='stat-card__label'>{label}</p>
      <strong className='stat-card__value'>{value}</strong>
      <p className='stat-card__hint'>{hint}</p>
    </article>
  );
}

export default StatCard;
