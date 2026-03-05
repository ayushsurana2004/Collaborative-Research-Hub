import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import { GraduationCap, LogOut, LayoutDashboard, MessageSquare } from 'lucide-react';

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
    <nav className="fixed top-0 left-0 w-full h-16 bg-white border-b border-gray-200 z-50 flex items-center justify-center px-6 transition-all duration-300">
      <div className="max-w-7xl w-full flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-academic-navy">
            <GraduationCap className="w-8 h-8" />
          </div>
          <Link to="/" className="text-2xl font-bold font-serif text-academic-navy tracking-tight">
            Research<span className="text-gray-500 font-light">Hub</span>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-gray-600 hover:text-academic-navy font-medium transition-colors">Home</Link>
          {user ? (
            <>
              <Link 
                to={getDashboardPath()} 
                className="text-gray-600 hover:text-academic-navy font-medium transition-colors flex items-center gap-2"
              >
                <LayoutDashboard className="w-4 h-4" /> Dashboard
              </Link>
              <Link to="/forum" className="text-gray-600 hover:text-academic-navy font-medium transition-colors flex items-center gap-2">
                <MessageSquare className="w-4 h-4" /> Forum
              </Link>
              <div className="h-4 w-[1px] bg-gray-200 mx-2" />
              <button onClick={handleLogout} className="text-red-600 hover:text-red-700 font-medium transition-colors flex items-center gap-2">
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-600 hover:text-academic-navy font-medium transition-colors">Login</Link>
              <Link to="/register" className="btn-academic !py-2 !px-5 !text-sm">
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
