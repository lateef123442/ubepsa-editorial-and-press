import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Public Pages
import Home from './pages/public/Home';
import About from './pages/public/About';
import Articles from './pages/public/Articles';
import ArticleDetail from './pages/public/ArticleDetail';
import Gallery from './pages/public/Gallery';
import Contact from './pages/public/Contact';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminArticles from './pages/admin/Articles';
import AdminWriters from './pages/admin/Writers';
import AdminCategories from './pages/admin/Categories';
import AdminGallery from './pages/admin/Gallery';

// Writer Pages
import WriterDashboard from './pages/writer/Dashboard';
import WriterArticles from './pages/writer/Articles';
import CreateArticle from './pages/writer/CreateArticle';
import EditArticle from './pages/writer/EditArticle';

import './styles/global.css';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" />;
  }

  return children;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/articles" element={<Articles />} />
      <Route path="/article/:slug" element={<ArticleDetail />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/articles"
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminArticles />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/writers"
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminWriters />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/categories"
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminCategories />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/gallery"
        element={
          <ProtectedRoute allowedRoles={['ADMIN']}>
            <AdminGallery />
          </ProtectedRoute>
        }
      />

      {/* Writer Routes */}
      <Route
        path="/writer"
        element={
          <ProtectedRoute allowedRoles={['WRITER', 'ADMIN']}>
            <WriterDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/writer/articles"
        element={
          <ProtectedRoute allowedRoles={['WRITER', 'ADMIN']}>
            <WriterArticles />
          </ProtectedRoute>
        }
      />
      <Route
        path="/writer/create"
        element={
          <ProtectedRoute allowedRoles={['WRITER', 'ADMIN']}>
            <CreateArticle />
          </ProtectedRoute>
        }
      />
      <Route
        path="/writer/edit/:id"
        element={
          <ProtectedRoute allowedRoles={['WRITER', 'ADMIN']}>
            <EditArticle />
          </ProtectedRoute>
        }
      />

      {/* 404 */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Toaster position="top-right" />
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
