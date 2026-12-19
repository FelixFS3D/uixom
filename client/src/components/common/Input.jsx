const Input = ({ label, error, helperText, className = '', ...props }) => (
  <div className="w-full">
    {label && <label className="field-label">{label}</label>}
    <input className={`field ${error ? '!border-b-2 !border-ink' : ''} ${className}`} {...props} />
    {error && <p className="mt-1 text-sm font-medium">{error}</p>}
    {helperText && !error && <p className="mt-1 text-sm text-ink/60">{helperText}</p>}
  </div>
);

export default Input;
