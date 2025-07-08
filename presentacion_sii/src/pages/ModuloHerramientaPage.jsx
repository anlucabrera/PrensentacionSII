// src/pages/ModuloHerramientaPage.jsx
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import modulos from "../data/modulos";

export default function ModuloHerramientaPage() {
  const { modId } = useParams();
  const navigate = useNavigate();
  const module = modulos.find((m) => String(m.id) === modId);
  if (!module) return <p className="p-6">⚠️ Módulo no encontrado</p>;

  const { nombre, herramientas } = module;
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    setSelectedIdx(0);
    setIsSidebarOpen(window.innerWidth >= 640);
  }, [modId]);

  const filteredTools = herramientas.filter((t) =>
    t.titulo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const tool = herramientas[selectedIdx];
  if (!tool) return <p className="p-6">⚠️ Herramienta indefinida</p>;

  const toggleSidebar = () => setIsSidebarOpen((v) => !v);

  const contentVariants = {
    enter: { opacity: 0, y: 20 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const goToNextImage = () =>
    setCurrentImageIndex((i) =>
      i === tool.imagenes.length - 1 ? 0 : i + 1
    );
  const goToPrevImage = () =>
    setCurrentImageIndex((i) =>
      i === 0 ? tool.imagenes.length - 1 : i - 1
    );

  return (
    <div className="min-h-screen flex bg-[#F2E8CF] relative">
      {!isSidebarOpen && (
        <button
          onClick={toggleSidebar}
          className="sm:hidden fixed top-4 left-4 z-50 p-2 bg-[#6A994E] text-white rounded-md shadow-lg"
        >
          Abrir Módulos
        </button>
      )}

      {/* Barra izquierda sin cambios */}
      <aside
        className={`fixed top-0 left-0 h-screen z-40 bg-[#386641] w-3/4 max-w-xs 
           transform transition-transform duration-300 ease-in-out 
           ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} 
           sm:relative sm:translate-x-0 sm:w-1/4 sm:max-w-none flex flex-col p-6`}
      >
        <button
          onClick={toggleSidebar}
          className="sm:hidden absolute top-4 right-4 p-2 bg-[#A7C957] text-[#386641] rounded-md shadow"
        >
          ✕
        </button>
        <h2 className="text-2xl font-bold text-white mb-4">{nombre}</h2>
        <input
          type="text"
          placeholder="Buscar herramienta..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full mb-4 p-2 rounded text-gray-800"
        />
        <div className="flex-1 overflow-y-auto">
          <ul className="space-y-2">
            {filteredTools.map((t) => {
              const idx = herramientas.findIndex((h) => h.id === t.id);
              return (
                <li key={t.id}>
                  <button
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full text-left py-2 px-3 rounded-lg transition-all 
                       ${idx === selectedIdx
                         ? "bg-[#6A994E] text-white"
                         : "text-white hover:bg-[#A7C957] hover:text-[#386641]"}`
                    }
                  >
                    {t.titulo}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </aside>
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 sm:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Parte derecha: contenido centrado y imagen más grande */}
      <main className="flex-1 p-4 sm:p-8 overflow-auto flex justify-center items-center">
        <div className="w-full max-w-screen-sm sm:max-w-4xl flex justify-center items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={tool.id}
              variants={contentVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="
                bg-white rounded-3xl shadow-xl p-6 sm:p-8 mx-auto
                max-h-[90vh] overflow-y-auto
                flex flex-col space-y-6
              "
            >
              <motion.h1
                className="text-3xl sm:text-4xl font-extrabold text-[#386641] text-center"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {tool.titulo}
              </motion.h1>

              <motion.div
                className="flex flex-col sm:flex-row justify-center items-center relative"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                <img
                  src={tool.imagenes[currentImageIndex]}
                  alt={tool.titulo}
                  className="rounded-xl w-full max-w-sm sm:max-w-lg mx-auto h-auto shadow-lg mb-4 cursor-zoom-in"
                  onClick={() => setShowImageModal(true)}
                />

                <div className="flex justify-center items-center gap-4 sm:gap-0 sm:block sm:absolute sm:inset-y-1/2 sm:left-2 sm:right-2">
                  <button
                    onClick={goToPrevImage}
                    className="p-2 sm:absolute sm:left-2 sm:-translate-y-1/2"
                  >
                    <img
                      src="/circulo-de-flecha (izquierda).png"
                      alt="Anterior"
                      className="h-16 w-16"
                    />
                  </button>
                  <button
                    onClick={goToNextImage}
                    className="p-2 sm:absolute sm:right-2 sm:-translate-y-1/2"
                  >
                    <img
                      src="/circulo-de-flecha(derecha).png"
                      alt="Siguiente"
                      className="h-16 w-16"
                    />
                  </button>
                </div>
              </motion.div>

              <motion.p
                className="text-gray-700 text-base sm:text-lg text-justify"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
              >
                {tool.descripcion}
              </motion.p>

              <motion.h3
                className="text-xl sm:text-2xl font-semibold text-[#6A994E] text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.4 }}
              >
                Funciones
              </motion.h3>
              <ul className="list-disc list-inside space-y-2 text-base sm:text-lg text-[#386641] columns-1 md:columns-2 gap-4">
                {tool.features.map((f, i) => (
                  <motion.li
                    key={i}
                    className="break-inside-avoid"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.05, duration: 0.3 }}
                  >
                    {f}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {showImageModal && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowImageModal(false)}
        >
          <motion.img
            src={tool.imagenes[currentImageIndex]}
            alt={tool.titulo}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
          />
        </motion.div>
      )}
    </div>
  );
}
