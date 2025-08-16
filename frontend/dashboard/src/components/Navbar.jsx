import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-gray-100 shadow px-6 py-4 flex justify-between items-center">
      {/* Liens de navigation à gauche */}
      <div className="flex space-x-6">
        <Link to="/" className="text-sm font-medium hover:text-blue-600">Accueil</Link>
        <Link to="/poubelles" className="text-sm font-medium hover:text-blue-600">Poubelles</Link>
        <Link to="/alertes" className="text-sm font-medium hover:text-blue-600">Alertes</Link>
        <Link to="/tournees" className="text-sm font-medium hover:text-blue-600">Tournées</Link>
        <Link to="/utilisateurs" className="text-sm font-medium hover:text-blue-600">Utilisateurs</Link>
        <Link to="/login" className="text-sm font-medium hover:text-blue-600">Login</Link>
      </div>

      {/* Titre à droite */}
      <div className="text-xl font-bold text-indigo-700">FouluSense</div>
    </nav>
  );
}

export default Navbar;
