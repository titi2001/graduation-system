import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { thesesAPI, applicationsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Theses = () => {
  const [theses, setTheses] = useState([]);
  const [applications, setApplications] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showGradeModal, setShowGradeModal] = useState(false);
  const [selectedThesis, setSelectedThesis] = useState(null);
  const [grade, setGrade] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    applicationId: '',
  });
  const { isTeacher } = useAuth();

  useEffect(() => {
    loadTheses();
    loadApplications();
  }, []);

  const loadTheses = async () => {
    try {
      const response = await thesesAPI.getAll();
      setTheses(response.data);
    } catch (error) {
      console.error('Error loading theses:', error);
    }
  };

  const loadApplications = async () => {
    try {
      const response = await applicationsAPI.getAll();
      const approved = response.data.filter(app => app.status === 'APPROVED');
      setApplications(approved);
    } catch (error) {
      console.error('Error loading applications:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await thesesAPI.create(formData);
      setShowModal(false);
      resetForm();
      loadTheses();
    } catch (error) {
      console.error('Error saving thesis:', error);
      alert('Failed to save thesis');
    }
  };

  const handleGradeSubmit = async (e) => {
    e.preventDefault();
    try {
      await thesesAPI.setGrade(selectedThesis.id, parseFloat(grade));
      setShowGradeModal(false);
      setGrade('');
      setSelectedThesis(null);
      loadTheses();
    } catch (error) {
      console.error('Error setting grade:', error);
      alert('Failed to set grade');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      applicationId: '',
    });
  };

  return (
    <Layout>
      <div className="page-container">
        <div className="page-header">
          <h1>Theses</h1>
          {!isTeacher() && (
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              + Upload Thesis
            </button>
          )}
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Application Topic</th>
                <th>Uploaded</th>
                <th>Grade</th>
                {isTeacher() && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {theses.map((thesis) => (
                <tr key={thesis.id}>
                  <td>{thesis.id}</td>
                  <td>{thesis.title}</td>
                  <td>{thesis.applicationTopic}</td>
                  <td>{new Date(thesis.uploadedAt).toLocaleDateString()}</td>
                  <td>{thesis.grade || '-'}</td>
                  {isTeacher() && (
                    <td>
                      {!thesis.grade && (
                        <button
                          className="btn btn-success"
                          onClick={() => {
                            setSelectedThesis(thesis);
                            setShowGradeModal(true);
                          }}
                        >
                          Set Grade
                        </button>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Upload Thesis</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Application *</label>
                <select
                  value={formData.applicationId}
                  onChange={(e) => setFormData({ ...formData, applicationId: e.target.value })}
                  required
                >
                  <option value="">Select an approved application</option>
                  {applications.map((app) => (
                    <option key={app.id} value={app.id}>
                      {app.topic}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Content *</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  required
                  rows="10"
                  placeholder="Enter your thesis content..."
                />
              </div>

              <div className="modal-buttons">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Upload
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showGradeModal && (
        <div className="modal-overlay" onClick={() => setShowGradeModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '400px' }}>
            <h2>Set Grade</h2>
            <p><strong>Thesis:</strong> {selectedThesis?.title}</p>
            <form onSubmit={handleGradeSubmit}>
              <div className="form-group">
                <label>Grade (2.00 - 6.00) *</label>
                <input
                  type="number"
                  step="0.01"
                  min="2"
                  max="6"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  required
                />
              </div>

              <div className="modal-buttons">
                <button type="button" className="btn btn-secondary" onClick={() => setShowGradeModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Set Grade
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Theses;
