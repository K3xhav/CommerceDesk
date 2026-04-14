function ErrorState({ title = 'Something went wrong', message, action }) {
  return (
    <section className='error-state'>
      <h3>{title}</h3>
      <p>{message}</p>
      {action}
    </section>
  );
}

export default ErrorState;
