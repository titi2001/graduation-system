import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { defensesAPI, teachersAPI } from '../services/api';

const Defenses = () => {
  const [defenses, setDefenses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    defenseDate: '',
    teacherIds: [],
  });

  useEffect(() => {
    loadDefenses();
    loadTeachers();
  }, []);

  const loadDefenses = async () => {
    try {
      const response = await defensesAPI.getAll();
      setDefenses(response.data);
    } catch (error) {
      console.error('Error loading defenses:', error);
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
      const data = {
        defenseDate: new Date(formData.defenseDate).toISOString(),
        teacherIds: formData.teacherIds.map(id => parseInt(id)),
      };
      await defensesAPI.create(data);
      setShowModal(false);
      resetForm();
      loadDefenses();
    } catch (error) {
      console.error('Error saving defense:', error);
      alert('Failed to save defense');
    }
  };

  const handleTeacherToggle = (teacherId) => {
    const id = parseInt(teacherId);
    setFormData(prev => ({
      ...prev,
      teacherIds: prev.teacherIds.includes(id)
        ? prev.teacherIds.filter(tid => tid !== id)
        : [...prev.teacherIds, id]
    }));
  };

  const resetForm = () => {
    setFormData({
      defenseDate: '',
      teacherIds: [],
    });
  };

  return (
    <Layout>
      <div className="page-container">
        <div className="page-header">
          <h1>Defenses</h1>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            + Schedule Defense
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Date & Time</th>
                <th>Teachers</th>
                <th>Students</th>
              </tr>
            </thead>
            <tbody>
              {defenses.map((defense) => (
                <tr key={defense.id}>
                  <td>{defense.id}</td>
                  <td>{new Date(defense.defenseDate).toLocaleString()}</td>
                  <td>
                    {defense.teacherNames?.length > 0 
                      ? defense.teacherNames.join(', ') 
                      : '-'}
                  </td>
                  <td>
                    {defense.thesisIds?.length || 0}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Schedule Defense</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Date & Time *</label>
                <input
                  type="datetime-local"
                  value={formData.defenseDate}
                  onChange={(e) => setFormData({ ...formData, defenseDate: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>Teachers (select multiple) *</label>
                <div style={{ maxHeight: '200px', overflowY: 'auto', border: '1px solid #ddd', borderRadius: '5px', padding: '10px' }}>
                  {teachers.map((teacher) => (
                    <div key={teacher.id} style={{ marginBottom: '8px' }}>
                      <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={formData.teacherIds.includes(teacher.id)}
                          onChange={() => handleTeacherToggle(teacher.id)}
                          style={{ marginRight: '8px' }}
                        />
                        {teacher.name}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-buttons">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Defenses;
