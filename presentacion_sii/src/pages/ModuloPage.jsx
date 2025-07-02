// src/Pages/ModuloPage.jsx
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import modulos from "../data/modulos";

export default function ModuloPage() {
  const { modId } = useParams();
  const navigate = useNavigate();
  const modulo = modulos.find((m) => m.id === parseInt(modId, 10));

  if (!modulo) {
    return (
      <div className="flex items-center justify-center h-screen bg-mint">
        <p className="text-grayDark/70">Módulo no encontrado</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8" style={{ background: modulo.background}}>
      {/* Botón regresar */}
      <motion.button
        onClick={() => navigate(`/`)}
        whileHover={{ x: -4 }}
        className="inline-block text-grayDark/50 hover:text-grayDark mb-6 text-lg font-medium"
        transition={{ type: "spring", stiffness: 300 }}
      >
        <img
          src="/circulo-de-flecha (izquierda).png"
          alt="Volver"
          className="w-10 h-10 inline-block align-middle mr-2"
        /> Regresar 
      </motion.button>

      {/* Título */}
      <h1 className="text-4xl font-extrabold text-grayDark mb-6">
        {modulo.nombre}
      </h1>

      {/* Lista de herramientas */}
      <div className="space-y-4">
        {modulo.herramientas.map((tool) => (
          <motion.div
            key={tool.id}
            onClick={() => navigate(`/herramienta/${tool.id}`)}
            className="flex justify-between items-center bg-grayDark text-white rounded-lg px-6 py-4 cursor-pointer"
            whileHover={{ scale: 1.02, backgroundColor: "#16213E" }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <span>{tool.titulo}</span>
            <span className="text-xl">→</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
