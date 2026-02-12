import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { applicationsAPI, studentsAPI, teachersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    topic: '',
    goal: '',
    tasks: '',
    technologies: '',
    studentId: '',
    supervisorId: '',
  });
  const { isTeacher } = useAuth();

  useEffect(() => {
    loadApplications();
    loadStudents();
    loadTeachers();
  }, []);

  const loadApplications = async () => {
    try {
      const response = await applicationsAPI.getAll();
      setApplications(response.data);
    } catch (error) {
      console.error('Error loading applications:', error);
    }
  };

  const loadStudents = async () => {
    try {
      const response = await studentsAPI.getAll();
      setStudents(response.data);
    } catch (error) {
      console.error('Error loading students:', error);
    }
  };

  const loadTeachers = async () => {
    try {
      const response = await teachersAPI.getAll();
      setTeachers(response.data);
    } catch (error) {
      console.error('Error loading teachers:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await applicationsAPI.create(formData);
      setShowModal(false);
      resetForm();
      loadApplications();
    } catch (error) {
      console.error('Error saving application:', error);
      alert('Failed to save application');
    }
  };

  const handleApprove = async (id) => {
    try {
      await applicationsAPI.approve(id);
      loadApplications();
    } catch (error) {
      console.error('Error approving application:', error);
      alert('Failed to approve application');
    }
  };

  const handleReject = async (id) => {
    if (window.confirm('Are you sure you want to reject this application?')) {
      try {
        await applicationsAPI.reject(id);
        loadApplications();
      } catch (error) {
        console.error('Error rejecting application:', error);
        alert('Failed to reject application');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      topic: '',
      goal: '',
      tasks: '',
      technologies: '',
      studentId: '',
      supervisorId: '',
    });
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
      <div className="page-container">
        <div className="page-header">
          <h1>Thesis Applications</h1>
          {isTeacher() && (
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              + Create Application
            </button>
          )}
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Topic</th>
                <th>Student</th>
                <th>Supervisor</th>
                <th>Status</th>
                <th>Submitted</th>
                {isTeacher() && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id}>
                  <td>{app.id}</td>
                  <td>{app.topic}</td>
                  <td>{app.studentName}</td>
                  <td>{app.supervisorName}</td>
                  <td>
                    <span className={`badge ${getStatusBadge(app.status)}`}>
                      {app.status}
                    </span>
                  </td>
                  <td>{new Date(app.submittedAt).toLocaleDateString()}</td>
                  {isTeacher() && (
                    <td>
                      <div className="action-buttons">
                        {app.status === 'PENDING' && (
                          <>
                            <button
                              className="btn btn-success"
                              onClick={() => handleApprove(app.id)}
                            >
                              Approve
                            </button>
                            <button
                              className="btn btn-danger"
                              onClick={() => handleReject(app.id)}
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </div>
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
            <h2>Create Thesis Application</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Student *</label>
                <select
                  value={formData.studentId}
                  onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                  required
                >
                  <option value="">Select a student</option>
                  {students.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.name} ({student.facultyNumber})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Supervisor *</label>
                <select
                  value={formData.supervisorId}
                  onChange={(e) => setFormData({ ...formData, supervisorId: e.target.value })}
                  required
                >
                  <option value="">Select a supervisor</option>
                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.id}>
                      {teacher.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Topic *</label>
                <input
                  type="text"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Goal *</label>
                <textarea
                  value={formData.goal}
                  onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Tasks *</label>
                <textarea
                  value={formData.tasks}
                  onChange={(e) => setFormData({ ...formData, tasks: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Technologies *</label>
                <textarea
                  value={formData.technologies}
                  onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                  required
                />
              </div>

              <div className="modal-buttons">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Applications;
