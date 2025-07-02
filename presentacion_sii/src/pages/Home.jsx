// src/pages/Home.jsx
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import modulos from "../data/modulos";

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  const timerRef = useRef(null);

  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(
      () => setActiveIndex((i) => (i + 1) % modulos.length),
      10000
    );
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const slide = modulos[activeIndex];

  const handleClick = () => {
    const n = slide.herramientas.length;
    if (n === 0) return;
    if (n <= 3) {
      navigate(`/herramienta/${slide.herramientas[0].id}`);
    } else {
      navigate(`/modulo/${slide.id}`);
    }
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setActiveIndex((i) => (i - 1 + modulos.length) % modulos.length);
    startTimer();
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setActiveIndex((i) => (i + 1) % modulos.length);
    startTimer();
  };

  const renderContent = () => {
    switch (slide.id) {
      case 0:
        return (
          <>
            <div className="relative mb-20 flex justify-center items-center">
              <div className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-green-300 to-green-600 filter blur-3xl" />
              <motion.img
                src="/logoOficialUTXJ.png"
                alt="UTXJ Logo"
                className="relative w-72"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 1 }}
              />
            </div>
            <motion.h1
              className="text-6xl font-extrabold text-accent mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Sistema Integral de Información
            </motion.h1>
            <motion.p
              className="text-lg text-black max-w-xl text-justify"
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
              className="w-full max-w-3xl object-cover rounded-lg shadow-lg mb-10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
            />
            <motion.h2
              className="text-4xl font-bold text-accent mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Capital humano
            </motion.h2>
            <motion.p
              className="text-grayDark max-w-lg text-justify"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Este módulo permite al Departamento de Personal administrar la plantilla laboral e integrar el curriculum vitae.
            </motion.p>
          </>
        );
      case 2:
        return (
          <>
            <motion.img
              src="/Imagen4.jpg"
              alt="Documentos para correspondencia"
              className="w-full max-w-3xl object-cover rounded-lg shadow-lg mb-10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
            />
            <motion.h2
              className="text-4xl font-bold text-accent mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Documentos para correspondencia
            </motion.h2>
            <motion.p
              className="text-grayDark max-w-lg text-justify"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Registra y consulta documentos expedidos con folio de rectoría y genera reportes descargables.
            </motion.p>
          </>
        );
      case 3:
        return (
          <>
            <motion.img
              src="/Imagen2.jpg"
              alt="Sistema de gestión integral"
              className="w-full max-w-3xl object-cover rounded-lg shadow-lg mb-10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
            />
            <motion.h2
              className="text-4xl font-bold text-accent mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Sistema de gestión integral
            </motion.h2>
            <motion.p
              className="text-grayDark max-w-lg text-justify"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Administra procesos institucionales, auditores, normas y seguimiento de acciones.
            </motion.p>
          </>
        );
      case 4:
        return (
          <>
            <motion.img
              src="/Imagen5.jpg"
              alt="Control escolar"
              className="w-full max-w-3xl object-cover rounded-lg shadow-lg mb-10"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
            />
            <motion.h2
              className="text-4xl font-bold text-accent mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Control escolar
            </motion.h2>
            <motion.p
              className="text-grayDark max-w-lg text-justify"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Herramientas para el seguimiento académico desde admisión hasta titulación.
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
