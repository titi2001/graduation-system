import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
  const { user, logout, isTeacher } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="layout">
      <div className="sidebar">
        <h2>Graduation System</h2>
        <nav>
          <Link to="/dashboard" className={isActive('/dashboard') ? 'active' : ''}>
            📊 Dashboard
          </Link>
          
          {isTeacher() && (
            <>
              <Link to="/students" className={isActive('/students') ? 'active' : ''}>
                👨‍🎓 Students
              </Link>
              <Link to="/teachers" className={isActive('/teachers') ? 'active' : ''}>
                👨‍🏫 Teachers
              </Link>
            </>
          )}
          
          <Link to="/applications" className={isActive('/applications') ? 'active' : ''}>
            📝 Applications
          </Link>
          
          <Link to="/theses" className={isActive('/theses') ? 'active' : ''}>
            📄 Theses
          </Link>
          
          {isTeacher() && (
            <>
              <Link to="/reviews" className={isActive('/reviews') ? 'active' : ''}>
                ✍️ Reviews
              </Link>
              <Link to="/defenses" className={isActive('/defenses') ? 'active' : ''}>
                🎯 Defenses
              </Link>
            </>
          )}
          
          <Link to="/reports" className={isActive('/reports') ? 'active' : ''}>
            📈 Reports
          </Link>
        </nav>
        
        <div className="user-info">
          <p><strong>{user?.username}</strong></p>
          <p style={{ fontSize: '0.875rem', color: '#95a5a6' }}>
            {user?.role === 'ROLE_TEACHER' ? 'Teacher' : 'Student'}
          </p>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
      
      <div className="main-content">
        {children}
      </div>
    </div>
  );
};

export default Layout;
