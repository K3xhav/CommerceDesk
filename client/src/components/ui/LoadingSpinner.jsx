function LoadingSpinner({ label = 'Loading data...' }) {
  return (
    <div className='loading-state' role='status' aria-live='polite'>
      <span className='loading-state__spinner' />
      <span>{label}</span>
    </div>
  );
}

export default LoadingSpinner;
