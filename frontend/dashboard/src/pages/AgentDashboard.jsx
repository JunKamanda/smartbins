import React from "react";

function AgentDashboard(){
    return (
        <div className="p-6">
            <h2 className="text-2x1 font-bold text-gray-800 mb-4">Tableau de Bord - Agent</h2>
            <p className="text-gray-600">Bienvenue dans votre interface agent. Vos taches principales</p>
            <ul className="list-disc pl-5 mt-4 text-gray-700">
                <li>Surveiller les alertes</li>
                <li>Mettre à jour les niveaux de remplissage</li>
                <li>Suivre les tournées</li>
            </ul>
        </div>
    )
}

export default AgentDashboard;