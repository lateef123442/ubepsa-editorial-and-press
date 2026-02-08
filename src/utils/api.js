import axios from 'axios';

axios.defaults.withCredentials = true;
axios.defaults.baseURL = '/api';

// Articles API
export const articlesAPI = {
  getAll: (params) => axios.get('/articles', { params }),
  getBySlug: (slug) => axios.get(`/articles/${slug}`),
  getMyArticles: (params) => axios.get('/articles/writer/my-articles', { params }),
  getAllAdmin: (params) => axios.get('/articles/admin/all', { params }),
  create: (formData) => axios.post('/articles', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update: (id, formData) => axios.put(`/articles/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  submit: (id) => axios.put(`/articles/${id}/submit`),
  approve: (id) => axios.put(`/articles/${id}/approve`),
  reject: (id, reason) => axios.put(`/articles/${id}/reject`, { reason }),
  publish: (id) => axios.put(`/articles/${id}/publish`),
  unpublish: (id) => axios.put(`/articles/${id}/unpublish`),
  toggleFeature: (id) => axios.put(`/articles/${id}/feature`),
  delete: (id) => axios.delete(`/articles/${id}`)
};

// Categories API
export const categoriesAPI = {
  getAll: () => axios.get('/categories'),
  getBySlug: (slug) => axios.get(`/categories/${slug}`),
  create: (data) => axios.post('/categories', data),
  update: (id, data) => axios.put(`/categories/${id}`, data),
  delete: (id) => axios.delete(`/categories/${id}`)
};

// Gallery API
export const galleryAPI = {
  getAll: (params) => axios.get('/gallery', { params }),
  getById: (id) => axios.get(`/gallery/${id}`),
  upload: (formData) => axios.post('/gallery', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update: (id, data) => axios.put(`/gallery/${id}`, data),
  delete: (id) => axios.delete(`/gallery/${id}`)
};

// Users API
export const usersAPI = {
  getAll: (params) => axios.get('/users', { params }),
  getById: (id) => axios.get(`/users/${id}`),
  createWriter: (data) => axios.post('/users/create-writer', data),
  update: (id, data) => axios.put(`/users/${id}`, data),
  suspend: (id) => axios.put(`/users/${id}/suspend`),
  activate: (id) => axios.put(`/users/${id}/activate`),
  delete: (id) => axios.delete(`/users/${id}`),
  getWriterStats: () => axios.get('/users/writer/stats'),
  getAdminAnalytics: () => axios.get('/users/admin/analytics')
};

// Contact API
export const contactAPI = {
  send: (data) => axios.post('/contact', data)
};
