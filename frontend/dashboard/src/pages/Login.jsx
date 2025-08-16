import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { isAdmin } from '../utils/auth';
import { isAgent } from '../utils/auth';

function Login() {
  const [form, setForm] = useState({ email: '', mot_de_passe: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/utilisateurs/login', form);
      const user = res.data.user;

      // ✅ Tu peux stocker l'utilisateur dans le localStorage ou dans le contexte
      localStorage.setItem('user', JSON.stringify(user));

      // Redirection après login
      if(isAdmin()){
        navigate('/admin-dashboard');
      } else if (isAgent()){
        navigate('/agent-dashboard');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err.response?.data?.error || 'Erreur inconnue');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4 text-center">Connexion</h2>

        {error && <div className="text-red-500 mb-3 text-center">{error}</div>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full border border-gray-300 p-2 rounded mb-4"
          required
        />
        <input
          type="password"
          name="mot_de_passe"
          placeholder="Mot de passe"
          value={form.mot_de_passe}
          onChange={handleChange}
          className="w-full border border-gray-300 p-2 rounded mb-4"
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-2 rounded"
        >
          Se connecter
        </button>
      </form>
    </div>
  );
}

export default Login;
