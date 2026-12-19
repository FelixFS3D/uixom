const variants = {
  primary: 'border-ink bg-ink text-white hover:bg-white hover:text-ink',
  secondary: 'border-ink/30 text-ink hover:border-ink',
  danger: 'border-ink bg-white text-ink underline decoration-2 hover:bg-ink hover:text-white',
  success: 'border-ink bg-ink text-white hover:bg-white hover:text-ink',
  outline: 'border-ink text-ink hover:bg-ink hover:text-white',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-sm',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  loading = false,
  ...props
}) => (
  <button
    className={`inline-flex items-center justify-center gap-2 border font-semibold tracking-wide transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${
      fullWidth ? 'w-full' : ''
    }`}
    disabled={disabled || loading}
    {...props}
  >
    {loading ? 'Loading…' : children}
  </button>
);

export default Button;
