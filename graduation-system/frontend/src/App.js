import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';
import Students from './pages/Students';
import Teachers from './pages/Teachers';
import Applications from './pages/Applications';
import Theses from './pages/Theses';
import Reviews from './pages/Reviews';
import Defenses from './pages/Defenses';
import Reports from './pages/Reports';
import './App.css';

const PrivateRoute = ({ children, teacherOnly = false }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (teacherOnly && user.role !== 'ROLE_TEACHER') {
    return <Navigate to="/dashboard" />;
  }

  return children;
};

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
      
      <Route 
        path="/dashboard" 
        element={
          <PrivateRoute>
            {user?.role === 'ROLE_TEACHER' ? <TeacherDashboard /> : <StudentDashboard />}
          </PrivateRoute>
        } 
      />
      
      <Route 
        path="/students" 
        element={<PrivateRoute teacherOnly><Students /></PrivateRoute>} 
      />
      
      <Route 
        path="/teachers" 
        element={<PrivateRoute teacherOnly><Teachers /></PrivateRoute>} 
      />
      
      <Route 
        path="/applications" 
        element={<PrivateRoute><Applications /></PrivateRoute>} 
      />
      
      <Route 
        path="/theses" 
        element={<PrivateRoute><Theses /></PrivateRoute>} 
      />
      
      <Route 
        path="/reviews" 
        element={<PrivateRoute teacherOnly><Reviews /></PrivateRoute>} 
      />
      
      <Route 
        path="/defenses" 
        element={<PrivateRoute teacherOnly><Defenses /></PrivateRoute>} 
      />
      
      <Route 
        path="/reports" 
        element={<PrivateRoute><Reports /></PrivateRoute>} 
      />
      
      <Route path="/" element={<Navigate to="/dashboard" />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}

export default App;
