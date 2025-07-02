import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import modulos from "../data/modulos";

export default function HerramientaPage() {
  const { toolId } = useParams();
  const navigate = useNavigate();

  // Encuentra el módulo y sus herramientas
  const currentModule = modulos.find((m) =>
    m.herramientas.some((h) => h.id === toolId)
  );
  if (!currentModule) return <p>Herramienta no encontrada</p>;

  const tools = currentModule.herramientas;
  const idx = tools.findIndex((h) => h.id === toolId);
  const h = tools[idx];

  const handleBack = () =>
    tools.length > 3 ? navigate(`/modulo/${currentModule.id}`) : navigate(`/`);
  const handlePrev = () => idx > 0 && navigate(`/herramienta/${tools[idx - 1].id}`);
  const handleNext = () =>
    idx < tools.length - 1 && navigate(`/herramienta/${tools[idx + 1].id}`);

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: currentModule.background }}
    >
      {/* Contenedor con animación de aparición tras PageTransition */}
      <motion.div
        className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        {/* Header pintado con el background del módulo */}
        <div className="flex items-center gap-4 bg-primary p-4">
          <button
            onClick={handleBack}
            className="p-2 rounded-full hover:brightness-90 transition"
          >
            <img
              src="/flecha-apunta-a-la-izquierda.png"
              alt="Volver"
              className="w-5 h-5"
            />
          </button>
          <motion.h2
            className="text-xl font-semibold text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.4 }}
          >
            {h.titulo}
          </motion.h2>
        </div>

        {/* Cuerpo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
          <motion.div
            className="bg-gray-50 flex items-center justify-center rounded-lg p-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <img
              src={h.imagen}
              alt={h.titulo}
              className="w-full h-auto object-contain rounded-md"
            />
          </motion.div>

          <motion.div
            className="flex flex-col"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <motion.p
              className="text-grayDark mb-4 leading-relaxed text-justify"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.0, duration: 0.4 }}
            >
              {h.descripcion}
            </motion.p>

            <motion.h3
              className="text-lg font-bold text-secondary mb-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.4 }}
            >
              Funcionalidades
            </motion.h3>

            <ul className="list-decimal list-inside space-y-1 text-grayDark">
              {h.features.map((f, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.4 + i * 0.1, duration: 0.3 }}
                >
                  {f}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Footer de navegación */}
        <div className="flex justify-between bg-gray-50 p-4 border-t">
          <motion.button
            onClick={handlePrev}
            disabled={idx === 0}
            whileHover={idx > 0 ? { scale: 1.05 } : {}}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
              idx === 0
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-primary text-white hover:bg-primary/90"
            }`}
          >
            <img
              src="/flecha-apunta-a-la-izquierda.png"
              alt="Anterior"
              className="w-4 h-4"
            />
            Anterior
          </motion.button>
          <motion.button
            onClick={handleNext}
            disabled={idx === tools.length - 1}
            whileHover={idx < tools.length - 1 ? { scale: 1.05 } : {}}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
              idx === tools.length - 1
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-primary text-white hover:bg-primary/90"
            }`}
          >
            Siguiente
            <img
              src="/flecha-apunta-a-la-derecha.png"
              alt="Siguiente"
              className="w-4 h-4"
            />
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
