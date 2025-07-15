// src/pages/ModulesPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import modulos from '../data/modulos';

export default function ModulesPage() {
  const navigate = useNavigate();

  // Excluir el primer módulo (índice 0)
  const listado = modulos.filter((_, idx) => idx !== 0);

  return (
    <div
      className="min-h-screen py-12"
      style={{ backgroundColor: '#2f7d6b' }}
    >
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {listado.map((m, idx) => (
          <div
            key={m.id}
            onClick={() => navigate(`/?slide=${idx + 1}`, { replace: true })}
            className="cursor-pointer rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 bg-white"
          >
            <div className="h-48 w-full bg-gray-200">
              <img
                src={m.imagen}
                alt={m.nombre}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = '/placeholder.png';
                }}
              />
            </div>
            <div className="p-4">
              <h3 className="text-xl font-semibold mb-2 text-gray-800 text-center">
                {m.nombre}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
  