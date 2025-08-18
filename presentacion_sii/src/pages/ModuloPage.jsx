// src/pages/ModulesPage.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom'; // Hook para navegar entre rutas
import { motion } from 'framer-motion';  // Librería para animaciones
import modulos from '../data/modulos';  // Importa la lista de módulos

// Variantes para la animación de entrada de las tarjetas
const cardVariants = {
  hidden: { opacity: 0, y: 30 },  // Estado inicial: invisible y desplazada hacia abajo
  visible: (i) => ({
    opacity: 1,
    y: 0,  // Aparece en su posición origina
    transition: { delay: i * 0.2, duration: 0.8, ease: 'easeOut' }, // Cada tarjeta aparece con un pequeño retras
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
      {/* Título principal de la página */}
      <h1 className="text-4xl font-heading text-mint text-center mb-10 font-permanent">
        Módulos
      </h1>

      {/* Contenedor de las tarjetas en un grid responsivo */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
         {/* Renderizado de cada módulo como tarjeta */}
        {listado.map((m, idx) => (
          <motion.div
            key={m.id}
            custom={idx}   // Para controlar el delay individual en la animación
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            whileHover={{ scale: 1.03 }}  // Efecto de zoom al pasar el mouse
            onClick={() => navigate(`/?slide=${idx + 1}`, { replace: true })}
             // Redirige a la página principal con el slide correspondiente
            className="cursor-pointer rounded-2xl overflow-hidden shadow-lg transition-shadow duration-300 bg-white"
          >
             {/* Imagen del módulo */}
            <div className="h-48 w-full bg-gray-200">
              <img
                src={m.imagen}
                alt={m.nombre}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = '/placeholder.png'; // Imagen de respaldo si falla
                }}
              />
            </div>
            {/* Nombre del módulo */}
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
