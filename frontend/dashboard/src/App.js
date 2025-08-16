import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Poubelles from './pages/Poubelles';
import Alertes from './pages/Alertes';
import Tournees from './pages/Tournees';
import Footer from './components/Footer';
import Utilisateurs from './pages/Utilisateurs';
import Login from './pages/Login';
import ProtectedRoute from './utils/ProtectedRoute';
import { isLoggedIn } from "./utils/auth";
import AdminDashboard from './pages/AdminDashboard';
import AgentDashboard from './pages/AgentDashboard';


function App() {
  const showNavbar = isLoggedIn(); // afficher navbar seulement si connecté
  return (
    <Router>
          {showNavbar && <Navbar />}
          <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />

      <Route path="/admin-dashboard" element={
        <ProtectedRoute>
          <AdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/agent-dashboard" element={
        <ProtectedRoute>
          <AgentDashboard />
        </ProtectedRoute>
      } />

      <Route path="/poubelles" element={
        <ProtectedRoute>
          <Poubelles />
        </ProtectedRoute>
      } />

      <Route path="/alertes" element={
        <ProtectedRoute>
          <Alertes />
        </ProtectedRoute>
      } />

      <Route path="/tournees" element={
        <ProtectedRoute>
          <Tournees />
        </ProtectedRoute>
      } />

      <Route path="/utilisateurs" element={
        <ProtectedRoute>
          <Utilisateurs />
        </ProtectedRoute>
      } />
      </Routes>

      {showNavbar && <Footer/>}
    </Router>

  );
}

export default App;
