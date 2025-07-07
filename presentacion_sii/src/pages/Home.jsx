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
  const handleSlideClick = () => navigate(`/modulo/${slide.id}`);
  const handlePrev = (e) => { e.stopPropagation(); setActiveIndex((i) => (i - 1 + modulos.length) % modulos.length); startTimer(); };
  const handleNext = (e) => { e.stopPropagation(); setActiveIndex((i) => (i + 1) % modulos.length); startTimer(); };
  const handleDotClick = (e, idx) => { e.stopPropagation(); setActiveIndex(idx); startTimer(); };

  const renderContent = () => {
    if (slide.id >= 1 && slide.id <= 4) {
      return (
        <div className="flex flex-col md:flex-row h-full w-full">
          {/* Izquierda: texto con ancho máximo */}
          <div
            className="w-full md:w-1/2 flex justify-center items-center"
            style={{ background: slide.background }}
          >
            <div className="max-w-xl p-8 space-y-6 text-white text-center">
              <h1 className="text-4xl md:text-5xl font-bold">
                {slide.nombre}
              </h1>
              <p className="text-justify text-xl md:text-2xl">
                {slide.descripcion || "Conoce las herramientas de este módulo institucional."}
              </p>
              <button
                onClick={handleSlideClick}
                className="mt-4 px-6 py-3 bg-white hover:bg-gray-100 text-gray-800 rounded-lg text-lg"
              >
                Explorar
              </button>
            </div>
          </div>

          {/* Derecha: imagen del módulo */}
          <div className="w-full md:w-1/2 h-full">
            <img
              src={slide.imagen}
              alt={`Imagen de ${slide.nombre}`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      );
    }

    // Hero (slide 0)
    if (slide.id === 0) {
      return (
        <>
          <div className="relative mb-20 flex justify-center items-center pointer-events-none">
            <div className="absolute w-80 h-80 rounded-full bg-gradient-to-tr from-green-300 to-green-600 filter blur-3xl" />
            <motion.img
              src="/logoOficialUTXJ.png"
              alt="UTXJ Logo"
              className="relative w-72 shadow-lg rounded-lg hover:scale-105 transition-transform duration-300"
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
            className="text-xl text-black max-w-xl text-justify"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Es una plataforma en línea usada por estudiantes, aspirantes, docentes y personal administrativo para gestionar una amplia variedad de trámites y servicios académicos y administrativos.
          </motion.p>
        </>
      );
    }

    // Otros módulos (>4)
    return null;
  };

  return (
    <div className="w-full h-screen relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          className={`absolute inset-0 flex flex-col cursor-pointer ${
            slide.id === 0 ? 'items-center justify-center p-4 bg-gradient-to-r from-blue-200 to-purple-400' : ''
          }`}
          onClick={handleSlideClick}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          {renderContent()}

          {/* Controles de navegación */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex items-center space-x-4">
            <button
              onClick={handlePrev}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white bg-opacity-60 hover:bg-opacity-80 transition"
            >
              &#8592;
            </button>
            {modulos.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => handleDotClick(e, idx)}
                className={`w-3 h-3 rounded-full ${
                  idx === activeIndex ? "bg-white" : "bg-gray-300 opacity-60 hover:opacity-100"
                }`}
              />
            ))}
            <button
              onClick={handleNext}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white bg-opacity-60 hover:bg-opacity-80 transition"
            >
              &#8594;
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
