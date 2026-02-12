import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { teachersAPI } from '../services/api';

const Teachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    password: '',
    position: 'ASSISTANT',
  });

  const positions = [
    { value: 'ASSISTANT', label: 'Assistant' },
    { value: 'CHIEF_ASSISTANT', label: 'Chief Assistant' },
    { value: 'ASSOCIATE_PROFESSOR', label: 'Associate Professor' },
    { value: 'PROFESSOR', label: 'Professor' },
  ];

  useEffect(() => {
    loadTeachers();
  }, []);

  const loadTeachers = async () => {
    try {
      const response = await teachersAPI.getAll();
      setTeachers(response.data);
    } catch (error) {
      console.error('Error loading teachers:', error);
      alert('Failed to load teachers');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTeacher) {
        await teachersAPI.update(editingTeacher.id, formData);
      } else {
        await teachersAPI.create(formData);
      }
      setShowModal(false);
      resetForm();
      loadTeachers();
    } catch (error) {
      console.error('Error saving teacher:', error);
      alert('Failed to save teacher');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      try {
        await teachersAPI.delete(id);
        loadTeachers();
      } catch (error) {
        console.error('Error deleting teacher:', error);
        alert('Failed to delete teacher');
      }
    }
  };

  const handleEdit = (teacher) => {
    setEditingTeacher(teacher);
    setFormData({
      name: teacher.name,
      username: teacher.username,
      password: '',
      position: teacher.position,
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setEditingTeacher(null);
    setFormData({
      name: '',
      username: '',
      password: '',
      position: 'ASSISTANT',
    });
  };

  const handleCloseModal = () => {
    setShowModal(false);
    resetForm();
  };

  const getPositionLabel = (position) => {
    const pos = positions.find((p) => p.value === position);
    return pos ? pos.label : position;
  };

  return (
    <Layout>
      <div className="page-container">
        <div className="page-header">
          <h1>Teachers</h1>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            + Add Teacher
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Username</th>
                <th>Position</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((teacher) => (
                <tr key={teacher.id}>
                  <td>{teacher.id}</td>
                  <td>{teacher.name}</td>
                  <td>{teacher.username}</td>
                  <td>{getPositionLabel(teacher.position)}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn btn-warning"
                        onClick={() => handleEdit(teacher)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleDelete(teacher.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editingTeacher ? 'Edit Teacher' : 'Add Teacher'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Username *</label>
                <input
                  type="text"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  required
                  disabled={editingTeacher}
                />
              </div>

              <div className="form-group">
                <label>Password {!editingTeacher && '*'}</label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required={!editingTeacher}
                  placeholder={editingTeacher ? 'Leave blank to keep current password' : ''}
                />
              </div>

              <div className="form-group">
                <label>Position *</label>
                <select
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  required
                >
                  {positions.map((pos) => (
                    <option key={pos.value} value={pos.value}>
                      {pos.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="modal-buttons">
                <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingTeacher ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Teachers;
