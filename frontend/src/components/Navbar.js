import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardPath = () => {
    if (!user) return '/login';
    switch (user.role) {
      case 'student':
        return '/student-dashboard';
      case 'professor':
        return '/professor-dashboard';
      case 'admin':
        return '/admin-dashboard';
      default:
        return '/';
    }
  };

  return (
    <nav className="bg-primary shadow-md">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
        <Link to="/" className="text-white text-xl font-bold hover:opacity-90">
          🎓 Collaborative Research Hub
        </Link>
        <div className="flex items-center gap-5">
          <Link to="/" className="text-white px-4 py-2 rounded-md font-semibold hover:bg-primary-dark transition">
            Home
          </Link>
          {user ? (
            <>
              <Link to={getDashboardPath()} className="text-white px-4 py-2 rounded-md font-semibold hover:bg-primary-dark transition">
                Dashboard
              </Link>
              <Link to="/forum" className="text-white px-4 py-2 rounded-md font-semibold hover:bg-primary-dark transition">
                Forum
              </Link>
              <span className="text-white text-sm font-medium">Welcome, {user.name}</span>
              <button onClick={handleLogout} className="bg-primary-dark text-white px-4 py-2 rounded-md font-semibold hover:bg-primary-darker transition">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-white px-4 py-2 rounded-md font-semibold hover:bg-primary-dark transition">
                Login
              </Link>
              <Link to="/register" className="bg-primary-dark text-white px-4 py-2 rounded-md font-semibold hover:bg-primary-darker transition">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
