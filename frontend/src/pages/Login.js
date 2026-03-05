import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Lock, AlertTriangle, Loader2 } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(formData.email, formData.password);

    if (result.success) {
      const token = localStorage.getItem('token');
      if (token) {
        const payload = JSON.parse(atob(token.split('.')[1]));
        if (payload.role === 'student') navigate('/student-dashboard');
        else if (payload.role === 'professor') navigate('/professor-dashboard');
        else if (payload.role === 'admin') navigate('/admin-dashboard');
        else navigate('/');
      } else navigate('/');
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6 pt-32">
      <div className="w-full max-w-md">
        <div className="academic-card p-10 md:p-14 bg-white">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-gray-50 border border-gray-200 text-academic-navy mb-6">
              <Lock className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-serif text-academic-navy mb-3">Portal Authentication</h2>
            <p className="text-gray-500 font-medium">Access the Research Hub Archive</p>
          </div>

          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 rounded-lg text-sm flex items-center gap-3 animate-shake">
              <AlertTriangle className="w-4 h-4 shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Institutional Email</label>
              <input
                type="email"
                name="email"
                className="input-academic"
                placeholder="university.credential@edu"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Secure Password</label>
              <input
                type="password"
                name="password"
                className="input-academic"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <button
              type="submit"
              className="btn-academic w-full py-4 text-sm uppercase tracking-widest font-bold mt-4"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="animate-spin h-5 w-5" />
                  Verifying...
                </span>
              ) : 'Sign In'}
            </button>
          </form>

          <div className="mt-10 text-center pt-8 border-t border-gray-100">
            <p className="text-gray-500 font-medium text-sm">
              New to the Archive?{' '}
              <Link to="/register" className="text-academic-navy font-bold hover:underline">
                Register Portal
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link to="/" className="text-gray-400 text-xs font-bold uppercase tracking-widest hover:text-academic-navy transition-colors">
            &larr; Return to Institutional Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
