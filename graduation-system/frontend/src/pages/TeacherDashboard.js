import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { studentsAPI, teachersAPI, applicationsAPI, thesesAPI } from '../services/api';

const TeacherDashboard = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    pendingApplications: 0,
    totalTheses: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [students, teachers, applications, theses] = await Promise.all([
        studentsAPI.getAll(),
        teachersAPI.getAll(),
        applicationsAPI.getAll(),
        thesesAPI.getAll(),
      ]);

      const pending = applications.data.filter(app => app.status === 'PENDING').length;

      setStats({
        totalStudents: students.data.length,
        totalTeachers: teachers.data.length,
        pendingApplications: pending,
        totalTheses: theses.data.length,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  return (
    <Layout>
      <div className="dashboard">
        <h1>Teacher Dashboard</h1>
        
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Students</h3>
            <div className="number">{stats.totalStudents}</div>
          </div>
          
          <div className="stat-card">
            <h3>Total Teachers</h3>
            <div className="number">{stats.totalTeachers}</div>
          </div>
          
          <div className="stat-card">
            <h3>Pending Applications</h3>
            <div className="number">{stats.pendingApplications}</div>
          </div>
          
          <div className="stat-card">
            <h3>Total Theses</h3>
            <div className="number">{stats.totalTheses}</div>
          </div>
        </div>

        <div className="page-container">
          <h2>Quick Actions</h2>
          <p style={{ marginTop: '15px', color: '#666' }}>
            Use the sidebar menu to manage students, teachers, applications, theses, reviews, and defenses.
          </p>
          <ul style={{ marginTop: '20px', lineHeight: '2' }}>
            <li>📝 Review and approve thesis applications</li>
            <li>✍️ Create reviews for submitted theses</li>
            <li>🎯 Schedule and manage defense sessions</li>
            <li>📊 Generate various reports and statistics</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default TeacherDashboard;
