import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import modulos from "../data/modulos";

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  // Cambia de slide cada 6s
  useEffect(() => {
    const timer = setInterval(
      () => setActiveIndex((i) => (i + 1) % modulos.length),
      6000
    );
    return () => clearInterval(timer);
  }, []);

  const slide = modulos[activeIndex];

  const handleClick = () => {
    if (slide.herramientas.length === 0) return; // Intro no redirige
    if (slide.herramientas.length === 1) {
      navigate(`/herramienta/${slide.herramientas[0].id}`);
    } else {
      navigate(`/modulo/${slide.id}`);
    }
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveIndex((i) => (i - 1 + modulos.length) % modulos.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveIndex((i) => (i + 1) % modulos.length);
  };

  const renderContent = () => {
    switch (slide.id) {
      case 0:
        return (
          <>
            <motion.img
              src="/logoOficialUTXJ.png"
              alt="UTXJ Logo"
              className="w-48 mb-6"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 1 }}
            />
            <motion.h1
              className="text-5xl font-extrabold text-white mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Sistema Integral de Información
            </motion.h1>
            <motion.p
              className="text-lg text-white max-w-xl text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              Una plataforma que centraliza y organiza todos los procesos académicos y administrativos.
            </motion.p>
          </>
        );

      case 1:
        return (
          <>
            <motion.img
              src="/Imagen3.jpg"
              alt="Capital humano"
              className="w-full max-w-md object-cover rounded-lg shadow-lg mb-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
            />
            <motion.h2
              className="text-3xl font-bold text-gray-800 mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Capital humano
            </motion.h2>
            <motion.p
              className="text-gray-700 max-w-lg text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Este módulo permite al Departamento de Personal administrar la plantilla laboral, además de la consulta e integración del curriculum vitae del personal.
            </motion.p>
          </>
        );

      case 2:
        return (
          <>
            <motion.img
              src="/Imagen4.jpg"
              alt="Documentos para correspondencia"
              className="w-full max-w-md object-cover rounded-lg shadow-lg mb-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
            />
            <motion.h2
              className="text-3xl font-bold text-gray-800 mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Documentos para correspondencia
            </motion.h2>
            <motion.p
              className="text-gray-700 max-w-lg text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Registro y seguimiento de documentos expedidos con folio de rectoría; consulta y descarga.
            </motion.p>
          </>
        );

      case 3:
        return (
          <>
            <motion.img
              src="/Imagen2.jpg"
              alt="Sistema de gestión integral"
              className="w-full max-w-md object-cover rounded-lg shadow-lg mb-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
            />
            <motion.h2
              className="text-3xl font-bold text-gray-800 mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Sistema de gestión integral
            </motion.h2>
            <motion.p
              className="text-gray-700 max-w-lg text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Registro de procesos institucionales, asignación de auditores, administración de normas y seguimiento.
            </motion.p>
          </>
        );

      case 4:
        return (
          <>
            <motion.img
              src="/Imagen5.jpg"
              alt="Control escolar"
              className="w-full max-w-md object-cover rounded-lg shadow-lg mb-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
            />
            <motion.h2
              className="text-3xl font-bold text-gray-800 mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Control escolar
            </motion.h2>
            <motion.p
              className="text-gray-700 max-w-lg text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Control, consulta y seguimiento de trayectorias académicas desde admisión hasta titulación.
            </motion.p>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full h-screen relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          className="absolute inset-0 flex flex-col items-center justify-center p-4 cursor-pointer"
          style={{ background: slide.background }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          onClick={handleClick}
        >
          {renderContent()}

          {/* Botones de navegación */}
          <div className="absolute bottom-10 flex space-x-4">
            <button
              onClick={handlePrev}
              className="bg-primary text-white px-4 py-2 rounded-lg shadow hover:bg-primary/80 transition"
            >
              Anterior
            </button>
            <button
              onClick={handleNext}
              className="bg-primary text-white px-4 py-2 rounded-lg shadow hover:bg-primary/80 transition"
            >
              Siguiente
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
