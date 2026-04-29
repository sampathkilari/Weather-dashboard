import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AuthPage from './pages/AuthPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminAuthPage from './pages/AdminAuthPage';
import { AuthContext } from './context/AuthContext';

function App() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300 text-slate-900 dark:text-slate-50">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route 
              path="/" 
              element={user ? (user.role === 'admin' ? <Navigate to="/admin" /> : <Dashboard />) : <Navigate to="/auth" />} 
            />
            <Route 
              path="/auth" 
              element={!user ? <AuthPage /> : (user.role === 'admin' ? <Navigate to="/admin" /> : <Navigate to="/" />)} 
            />
            <Route
              path="/admin/login"
              element={!user ? <AdminAuthPage /> : (user.role === 'admin' ? <Navigate to="/admin" /> : <Navigate to="/" />)}
            />
            <Route
              path="/admin"
              element={user && user.role === 'admin' ? <AdminDashboard /> : <Navigate to="/admin/login" />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
