import React, { useEffect, useState } from 'react';
import { getDernieresAlertes } from '../services/alerteServices';

function DernieresAlertes() {
  const [alertes, setAlertes] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getDernieresAlertes();
      setAlertes(data);
    };
    fetchData();
  }, []);

  return (
    <div className="mt-8">
      <h3 className="text-xl font-semibold mb-3">📋 Dernières alertes</h3>
      <table className="min-w-full border rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="px-4 py-2 text-left">ID</th>
            <th className="px-4 py-2 text-left">Message</th>
            <th className="px-4 py-2 text-left">Poubelle</th>
            <th className="px-4 py-2 text-left">Date</th>
          </tr>
        </thead>
        <tbody>
          {alertes.map((a) => (
            <tr key={a.id} className="border-t">
              <td className="px-4 py-2">{a.id}</td>
              <td className="px-4 py-2">{a.message}</td>
              <td className="px-4 py-2">{a.poubelle_id}</td>
              <td className="px-4 py-2">{new Date(a.date_alerte).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DernieresAlertes;
