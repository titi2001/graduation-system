import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
};

// Students API
export const studentsAPI = {
  getAll: () => api.get('/students'),
  getById: (id) => api.get(`/students/${id}`),
  create: (data) => api.post('/students', data),
  update: (id, data) => api.put(`/students/${id}`, data),
  delete: (id) => api.delete(`/students/${id}`),
};

// Teachers API
export const teachersAPI = {
  getAll: () => api.get('/teachers'),
  getById: (id) => api.get(`/teachers/${id}`),
  create: (data) => api.post('/teachers', data),
  update: (id, data) => api.put(`/teachers/${id}`, data),
  delete: (id) => api.delete(`/teachers/${id}`),
};

// Applications API
export const applicationsAPI = {
  getAll: () => api.get('/applications'),
  getById: (id) => api.get(`/applications/${id}`),
  create: (data) => api.post('/applications', data),
  update: (id, data) => api.put(`/applications/${id}`, data),
  delete: (id) => api.delete(`/applications/${id}`),
  approve: (id) => api.put(`/applications/${id}/approve`),
  reject: (id) => api.put(`/applications/${id}/reject`),
};

// Theses API
export const thesesAPI = {
  getAll: () => api.get('/theses'),
  getById: (id) => api.get(`/theses/${id}`),
  create: (data) => api.post('/theses', data),
  update: (id, data) => api.put(`/theses/${id}`, data),
  delete: (id) => api.delete(`/theses/${id}`),
  setGrade: (id, grade) => api.put(`/theses/${id}/grade?grade=${grade}`),
};

// Reviews API
export const reviewsAPI = {
  getAll: () => api.get('/reviews'),
  getById: (id) => api.get(`/reviews/${id}`),
  create: (data) => api.post('/reviews', data),
  update: (id, data) => api.put(`/reviews/${id}`, data),
  delete: (id) => api.delete(`/reviews/${id}`),
};

// Defenses API
export const defensesAPI = {
  getAll: () => api.get('/defenses'),
  getById: (id) => api.get(`/defenses/${id}`),
  create: (data) => api.post('/defenses', data),
  update: (id, data) => api.put(`/defenses/${id}`, data),
  delete: (id) => api.delete(`/defenses/${id}`),
};

// Reports API
export const reportsAPI = {
  getApprovedApplications: () => api.get('/reports/approved-applications'),
  searchByKeyword: (keyword) => api.get(`/reports/applications-by-keyword?keyword=${keyword}`),
  getBySupervisor: (id) => api.get(`/reports/applications-by-supervisor/${id}`),
  getGraduatedStudents: (startDate, endDate) => 
    api.get(`/reports/graduated-students?startDate=${startDate}&endDate=${endDate}`),
  getThesesByGrade: (min, max) => 
    api.get(`/reports/theses-by-grade?minGrade=${min}&maxGrade=${max}`),
  getNegativeReviewsCount: () => api.get('/reports/negative-reviews-count'),
  getAverageStudents: (startDate, endDate) => 
    api.get(`/reports/average-students-per-defense?startDate=${startDate}&endDate=${endDate}`),
  getSuccessfulDefenses: (id) => api.get(`/reports/successful-defenses-by-teacher/${id}`),
};

export default api;
