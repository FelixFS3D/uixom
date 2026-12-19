import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import { LogoMark } from '../../components/common/Logo';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isAuthenticated, error, clearError } = useAuthStore();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    return () => clearError();
  }, [clearError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await login(formData.email, formData.password);

    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="grid min-h-screen bg-white text-ink md:grid-cols-2">
      <div className="hidden flex-col justify-between bg-ink p-12 text-white md:flex">
        <Link to="/" aria-label="UIXOM home">
          <LogoMark className="h-12 w-12" circle="#ffffff" glyph="#111111" />
        </Link>
        <p className="max-w-sm font-display text-4xl leading-tight">
          Software made to measure, <em>never off the peg.</em>
        </p>
      </div>

      <div className="flex items-center px-5 py-16 sm:px-12">
        <div className="mx-auto w-full max-w-sm">
          <Link to="/" aria-label="UIXOM home" className="md:hidden">
            <LogoMark className="mb-10 h-12 w-12" />
          </Link>
          <p className="eyebrow mb-4">Admin panel</p>
          <h1 className="text-4xl">Sign in</h1>
          <p className="mt-3 text-ink/65">Exclusive access for administrators.</p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-7">
            {error && (
              <p role="alert" className="border border-ink px-4 py-3 text-sm">
                {error}
              </p>
            )}

            <div>
              <label htmlFor="email" className="field-label">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="field"
                placeholder="admin@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="field-label">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={formData.password}
                onChange={handleChange}
                className="field"
              />
            </div>

            <button type="submit" disabled={loading} className="btn btn-solid w-full">
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
