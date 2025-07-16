// src/pages/ModulesPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import modulos from '../data/modulos';

// Variants for card entry animation
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.8, ease: 'easeOut' },
  }),
};

export default function ModulesPage() {
  const navigate = useNavigate();

  // Excluir el primer módulo (índice 0)
  const listado = modulos.filter((_, idx) => idx !== 0);

  return (
    <div
      className="min-h-screen py-12"
      style={{ backgroundColor: '#2f7d6b' }}
    >
      <h1 className="text-4xl font-heading text-mint text-center mb-10 font-permanent">
        Módulos
      </h1>

      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {listado.map((m, idx) => (
          <motion.div
            key={m.id}
            custom={idx}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            whileHover={{ scale: 1.03 }}
            onClick={() => navigate(`/?slide=${idx + 1}`, { replace: true })}
            className="cursor-pointer rounded-2xl overflow-hidden shadow-lg transition-shadow duration-300 bg-white"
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
              <h3 className="text-xl font-semibold mb-2 text-grayDark text-center font-heading ">
                {m.nombre}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
