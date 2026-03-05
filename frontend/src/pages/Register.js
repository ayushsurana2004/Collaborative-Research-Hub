import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Rocket, AlertTriangle, Loader2, ChevronDown } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await register(formData.name, formData.email, formData.password, formData.role);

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
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6 pt-32 pb-20">
      <div className="w-full max-w-2xl">
        <div className="academic-card p-10 md:p-14 bg-white">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-gray-50 border border-gray-200 text-academic-navy mb-6">
              <Rocket className="w-8 h-8" />
            </div>
            <h2 className="text-3xl font-serif text-academic-navy mb-3">Institutional Enrollment</h2>
            <p className="text-gray-500 font-medium">Join the Collaborative Research Hub</p>
          </div>

          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-100 text-red-600 rounded-lg text-sm flex items-center gap-3 animate-shake">
              <AlertTriangle className="w-4 h-4 shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Scholar Name"
                  className="input-academic"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Academic Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="colleague@university.edu"
                  className="input-academic"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Secure Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="input-academic"
                  required
                  minLength="6"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 ml-1">Academic Role</label>
                <div className="relative">
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="input-academic appearance-none cursor-pointer pr-10 font-medium bg-white"
                  >
                    <option value="student">Student / Scholar</option>
                    <option value="professor">Professor / Faculty</option>
                    <option value="admin">Administrator</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="btn-academic w-full py-4 text-sm uppercase tracking-widest font-bold mt-6"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="animate-spin h-5 w-5" />
                  Processing Enrollment...
                </span>
              ) : 'Submit Application'}
            </button>
          </form>

          <div className="mt-12 text-center text-sm pt-8 border-t border-gray-100">
            <p className="text-gray-500 font-medium">
              Already have an account?{' '}
              <Link to="/login" className="text-academic-navy font-bold hover:underline">
                Sign In Instead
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

export default Register;
