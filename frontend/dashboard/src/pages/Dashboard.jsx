import React, { useEffect, useState } from 'react';
import axios from 'axios';
import DernieresAlertes from '../components/DernieresAlertes';

function Dashboard() {
  const [stats, setStats] = useState({
    totalPoubelles: 0,
    poubellesPleines: 0,
    alertesNonTraitees: 0,
    tourneesEnCours: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const poubellesRes = await axios.get('http://localhost:5000/api/poubelles');
      const alertesRes = await axios.get('http://localhost:5000/api/alertes');
      const tourneesRes = await axios.get('http://localhost:5000/api/tournees');

      const totalPoubelles = poubellesRes.data.length;
      const poubellesPleines = poubellesRes.data.filter(pb => pb.statut === 'PLEINE').length;
      const alertesNonTraitees = alertesRes.data.filter(a => !a.est_traitee).length;
      const tourneesEnCours = tourneesRes.data.filter(t => t.statut === 'EN_COURS').length;

      setStats({
        totalPoubelles,
        poubellesPleines,
        alertesNonTraitees,
        tourneesEnCours,
      });
    } catch (err) {
      console.error("Erreur lors du chargement des statistiques", err);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Tableau de Bord</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card
          title="Total Poubelles"
          value={stats.totalPoubelles}
          bgColor="bg-green-500"
          icon="🗑️"
          description="Toutes les poubelles enregistrées"
        />
        <Card
          title="Poubelles Pleines"
          value={stats.poubellesPleines}
          bgColor="bg-red-500"
          icon="❗"
          description="Remplies à 100% ou plus"
        />
        <Card
          title="Alertes non traitées"
          value={stats.alertesNonTraitees}
          bgColor="bg-yellow-500"
          icon="⚠️"
          description="Alertes en attente d'action"
        />
        <Card
          title="Tournées en cours"
          value={stats.tourneesEnCours}
          bgColor="bg-blue-500"
          icon="🚚"
          description="Collectes en cours"
        />
      </div>

      <DernieresAlertes />
    </div>
  );
}

function Card({ title, value, bgColor, icon, description }) {
  return (
    <div
      className={`text-white p-6 rounded-lg shadow-md flex flex-col items-center ${bgColor}`}
    >
      <span className="text-4xl">{icon}</span>
      <h3 className="font-bold text-lg mt-2">{title}</h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
      <p className="text-sm mt-2 text-white/90 text-center">{description}</p>
    </div>
  );
}

export default Dashboard;
