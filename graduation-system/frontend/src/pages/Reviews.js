import React, { useEffect, useState } from 'react';
import Layout from '../components/Layout';
import { reviewsAPI, thesesAPI, teachersAPI } from '../services/api';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [theses, setTheses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    reviewText: '',
    isPositive: true,
    thesisId: '',
    reviewerId: '',
  });

  useEffect(() => {
    loadReviews();
    loadTheses();
    loadTeachers();
  }, []);

  const loadReviews = async () => {
    try {
      const response = await reviewsAPI.getAll();
      setReviews(response.data);
    } catch (error) {
      console.error('Error loading reviews:', error);
    }
  };

  const loadTheses = async () => {
    try {
      const response = await thesesAPI.getAll();
      setTheses(response.data);
    } catch (error) {
      console.error('Error loading theses:', error);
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
      await reviewsAPI.create(formData);
      setShowModal(false);
      resetForm();
      loadReviews();
    } catch (error) {
      console.error('Error saving review:', error);
      alert('Failed to save review');
    }
  };

  const resetForm = () => {
    setFormData({
      reviewText: '',
      isPositive: true,
      thesisId: '',
      reviewerId: '',
    });
  };

  return (
    <Layout>
      <div className="page-container">
        <div className="page-header">
          <h1>Reviews</h1>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            + Create Review
          </button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Thesis ID</th>
                <th>Reviewer</th>
                <th>Conclusion</th>
                <th>Submitted</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((review) => (
                <tr key={review.id}>
                  <td>{review.id}</td>
                  <td>{review.thesisId}</td>
                  <td>{review.reviewerName}</td>
                  <td>
                    <span className={`badge ${review.isPositive ? 'badge-positive' : 'badge-negative'}`}>
                      {review.isPositive ? 'Positive' : 'Negative'}
                    </span>
                  </td>
                  <td>{new Date(review.submittedAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Create Review</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Thesis *</label>
                <select
                  value={formData.thesisId}
                  onChange={(e) => setFormData({ ...formData, thesisId: e.target.value })}
                  required
                >
                  <option value="">Select a thesis</option>
                  {theses.map((thesis) => (
                    <option key={thesis.id} value={thesis.id}>
                      {thesis.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Reviewer *</label>
                <select
                  value={formData.reviewerId}
                  onChange={(e) => setFormData({ ...formData, reviewerId: e.target.value })}
                  required
                >
                  <option value="">Select a reviewer</option>
                  {teachers.map((teacher) => (
                    <option key={teacher.id} value={teacher.id}>
                      {teacher.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Review Text *</label>
                <textarea
                  value={formData.reviewText}
                  onChange={(e) => setFormData({ ...formData, reviewText: e.target.value })}
                  required
                  rows="6"
                  placeholder="Enter your review..."
                />
              </div>

              <div className="form-group">
                <label>Conclusion *</label>
                <select
                  value={formData.isPositive}
                  onChange={(e) => setFormData({ ...formData, isPositive: e.target.value === 'true' })}
                  required
                >
                  <option value="true">Positive</option>
                  <option value="false">Negative</option>
                </select>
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

export default Reviews;
