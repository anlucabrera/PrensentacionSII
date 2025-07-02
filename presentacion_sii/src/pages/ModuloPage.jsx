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
    <motion.div
      className="min-h-screen p-8"
      style={{ background: modulo.background }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.83, 0, 0.17, 1] }}
    >
      {/* Botón regresar */}
      <motion.button
        onClick={() => navigate(`/`)}
        whileHover={{ x: -4, scale: 1.05, transition: { duration: 0.1 } }}
        className="inline-flex items-center text-grayDark/50 hover:text-grayDark mb-6 text-lg font-medium"
        transition={{ type: "spring", stiffness: 300 }}
      >
        <img
          src="/circulo-de-flecha (izquierda).png"
          alt="Volver"
          className="w-10 h-10 mr-2"
        />
        Regresar
      </motion.button>

      {/* Título */}
      <motion.h1
        className="text-4xl font-extrabold text-grayDark mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {modulo.nombre}
      </motion.h1>

      {/* Lista de herramientas */}
      <div className="space-y-4">
        {modulo.herramientas.map((tool, i) => (
          <motion.button
            key={tool.id}
            onClick={() => navigate(`/herramienta/${tool.id}`)}
            className="w-full flex justify-between items-center bg-grayDark text-white rounded-lg px-6 py-4 cursor-pointer"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.1, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.02, transition: { duration: 0.1 } }}
            whileTap={{ scale: 0.98 }}
          >
            <span>{tool.titulo}</span>
            <span className="text-xl">→</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
