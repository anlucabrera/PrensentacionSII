// src/pages/ModuloPage.jsx
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import modulos from "../data/modulos";
import "./ModuloPage.css";

export default function ModuloPage() {
  const { modId } = useParams();
  const navigate = useNavigate();
  const modulo = modulos.find((m) => m.id === parseInt(modId));

  if (!modulo) {
    return (
      <motion.div
        className="flex items-center justify-center h-screen bg-mint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-grayDark/70">Módulo no encontrado</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-mint p-8"
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
    >
      {/* Botón de regresar */}
      <button
        onClick={() => navigate(-1)}
        className="text-grayDark/50 hover:text-grayDark mb-6 text-lg font-medium"
      >
        ← Regresar
      </button>

      <h1 className="modulo-title mb-6">{modulo.nombre}</h1>
      <div className="modulo-tools-list">
        {modulo.herramientas.map((tool) => (
          <motion.div
            key={tool.id}
            className="modulo-tool-row mb-4"
            onClick={() => navigate(`/herramienta/${tool.id}`)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>{tool.titulo}</span>
            <span className="ml-2">→</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
