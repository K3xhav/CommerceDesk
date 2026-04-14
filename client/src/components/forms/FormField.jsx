function FormField({
  label,
  error,
  as = 'input',
  className = '',
  ...props
}) {
  const Component = as;

  return (
    <label className='form-field'>
      <span className='form-field__label'>{label}</span>
      <Component
        className={`input ${error ? 'input--error' : ''} ${className}`.trim()}
        {...props}
      />
      {error ? <span className='form-field__error'>{error}</span> : null}
    </label>
  );
}

export default FormField;
