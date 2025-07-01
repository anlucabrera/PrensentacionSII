// src/Pages/HerramientaPage.jsx
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import modulos from "../data/modulos";

export default function HerramientaPage() {
  const { toolId } = useParams();
  const navigate = useNavigate();

  const herramienta = modulos
    .flatMap((m) => m.herramientas)
    .find((h) => h.id === toolId);

  if (!herramienta) {
    return (
      <motion.div
        className="flex items-center justify-center h-screen bg-mint"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-grayDark/70">Herramienta no encontrada</p>
      </motion.div>
    );
  }

  const funcionalidades = [
    "Activo",
    "Altas y bajas",
    "Configuración",
    "Administración de incidencias",
    "Beneficiarios y contacto de emergencia",
    "Reporte de registros",
  ];

  return (
    <motion.div
      className="min-h-screen bg-mint py-12 px-4"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
        <button
          onClick={() => navigate(-1)}
          className="text-grayDark/50 hover:text-grayDark text-2xl p-4"
        >
          ←
        </button>

        <div className="lg:flex lg:items-stretch">
          <div className="lg:w-1/2 bg-grayLight flex items-center justify-center p-6">
            <motion.img
              src={herramienta.imagen}
              alt={herramienta.titulo}
              className="w-full h-auto object-cover rounded-lg shadow-md max-h-[500px]"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
            />
          </div>

          <div className="lg:w-1/2 p-6 flex flex-col">
            <motion.div
              className="bg-primary text-white px-4 py-2 rounded-t"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <h1 className="text-2xl font-semibold">{herramienta.titulo}</h1>
            </motion.div>

            <motion.p
              className="mt-4 text-grayDark leading-relaxed flex-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {herramienta.descripcion}
            </motion.p>

            <div className="my-6 border-t border-grayDark/20"></div>

            <motion.h2
              className="text-xl font-bold text-secondary mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              Herramientas
            </motion.h2>
            <motion.ol
              className="list-decimal list-inside space-y-2 text-grayDark"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              {funcionalidades.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </motion.ol>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
