import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { applicationsAPI, thesesAPI } from '../services/api';

const StudentDashboard = () => {
  const [myApplication, setMyApplication] = useState(null);
  const [myThesis, setMyThesis] = useState(null);

  useEffect(() => {
    loadMyData();
  }, []);

  const loadMyData = async () => {
    try {
      const applications = await applicationsAPI.getAll();
      // In a real app, filter by current student ID
      if (applications.data.length > 0) {
        setMyApplication(applications.data[0]);
      }

      const theses = await thesesAPI.getAll();
      if (theses.data.length > 0) {
        setMyThesis(theses.data[0]);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      PENDING: 'badge-pending',
      APPROVED: 'badge-approved',
      REJECTED: 'badge-rejected',
    };
    return badges[status] || 'badge-pending';
  };

  return (
    <Layout>
      <div className="dashboard">
        <h1>Student Dashboard</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Application Status</h3>
            <div className="number">
              {myApplication ? (
                <span className={`badge ${getStatusBadge(myApplication.status)}`}>
                  {myApplication.status}
                </span>
              ) : (
                <span style={{ fontSize: '1rem' }}>No application</span>
              )}
            </div>
          </div>

          <div className="stat-card">
            <h3>Thesis Status</h3>
            <div className="number">
              {myThesis ? (
                <span style={{ fontSize: '1rem', color: '#27ae60' }}>✓ Submitted</span>
              ) : (
                <span style={{ fontSize: '1rem', color: '#95a5a6' }}>Not submitted</span>
              )}
            </div>
          </div>

          <div className="stat-card">
            <h3>Grade</h3>
            <div className="number">
              {myThesis?.grade || '-'}
            </div>
          </div>
        </div>

        {myApplication && (
          <div className="page-container" style={{ marginTop: '30px' }}>
            <h2>My Thesis Application</h2>
            <div style={{ marginTop: '20px' }}>
              <p><strong>Topic:</strong> {myApplication.topic}</p>
              <p style={{ marginTop: '10px' }}><strong>Supervisor:</strong> {myApplication.supervisorName}</p>
              <p style={{ marginTop: '10px' }}>
                <strong>Status:</strong>{' '}
                <span className={`badge ${getStatusBadge(myApplication.status)}`}>
                  {myApplication.status}
                </span>
              </p>
            </div>
          </div>
        )}

        <div className="page-container" style={{ marginTop: '30px' }}>
          <h2>Next Steps</h2>
          <ul style={{ marginTop: '15px', lineHeight: '2' }}>
            {!myApplication && (
              <li>⏳ Waiting for your supervisor to submit a thesis application</li>
            )}
            {myApplication?.status === 'PENDING' && (
              <li>⏳ Your application is pending approval</li>
            )}
            {myApplication?.status === 'APPROVED' && !myThesis && (
              <li>📝 Your application is approved. You can now upload your thesis!</li>
            )}
            {myThesis && !myThesis.grade && (
              <li>⏳ Your thesis is under review</li>
            )}
            {myThesis?.grade && (
              <li>✅ Congratulations! You have completed your graduation process.</li>
            )}
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default StudentDashboard;
