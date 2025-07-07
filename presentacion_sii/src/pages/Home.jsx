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
      () => setActiveIndex(i => (i + 1) % modulos.length),
      10000
    );
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const slide = modulos[activeIndex];
  const handleSlideClick = () => navigate(`/modulo/${slide.id}`);
  const handlePrev = e => {
    e.stopPropagation();
    setActiveIndex(i => (i - 1 + modulos.length) % modulos.length);
    startTimer();
  };
  const handleNext = e => {
    e.stopPropagation();
    setActiveIndex(i => (i + 1) % modulos.length);
    startTimer();
  };
  const handleDotClick = (e, idx) => {
    e.stopPropagation();
    setActiveIndex(idx);
    startTimer();
  };

  const total = modulos.length;
  const current = activeIndex;
  const windowSize = 5;
  const half = Math.floor(windowSize / 2);
  let start = Math.max(1, current + 1 - half);
  let end = Math.min(total, current + 1 + half);
  if (current + 1 <= half) {
    start = 1; end = windowSize;
  } else if (current + 1 + half > total) {
    end = total; start = total - windowSize + 1;
  }
  const pages = [];
  if (start > 1) pages.push(1, "...");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total) pages.push("...", total);

  const renderContent = () => {
    // Slide principal con logo A LA IZQUIERDA
    if (slide.id === 0) {
      return (
        <div className="flex flex-col md:flex-row items-center justify-center h-full px-4 md:px-8 space-y-6 md:space-y-0 md:space-x-4 text-center md:text-left bg-[#21584B]">
          
          {/* Logo a la izquierda */}
          <div className="max-w-sm flex justify-center md:justify-start">
            <motion.img
              src="/logoOficialUTXJ.png"
              alt="UTXJ Logo"
              className="w-48 md:w-64 shadow-2xl rounded-xl p-4 bg-white"
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            />
          </div>

          {/* Texto a la derecha */}
          <div className="max-w-xl space-y-4 flex flex-col justify-center">
            <motion.h1
              className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Sistema Integral de Información
            </motion.h1>
            <motion.p
              className="text-base md:text-xl text-white leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              Es una plataforma en línea usada por estudiantes, aspirantes, docentes y
              personal administrativo para gestionar una amplia variedad de trámites
              y servicios académicos y administrativos.
            </motion.p>
          </div>
        </div>
      );
    }

    
    // Slides 1–4 idénticos
    if (slide.id >= 1 && slide.id <= 4) {
      return (
        <div className="flex flex-col md:flex-row h-full w-full">
          <div className="w-full md:w-1/2 h-full">
            <img
              src={slide.imagen}
              alt={`Imagen de ${slide.nombre}`}
              className="w-full h-full object-cover"
            />
          </div>
          <div
            className="w-full md:w-1/2 flex justify-center items-center"
            style={{ background: slide.background }}
          >
            <div className="max-w-xl p-6 md:p-8 space-y-8 text-white text-center">
              <h2 className="text-3xl md:text-5xl font-bold">{slide.nombre}</h2>
              <p className="text-base md:text-2xl leading-relaxed text-justify">
                {slide.descripcion}
              </p>
              <button
                onClick={handleSlideClick}
                className="mt-4 px-6 py-3 bg-white hover:bg-gray-100 text-gray-800 rounded-full text-base md:text-lg font-medium"
              >
                Explorar
              </button>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-screen relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          className="absolute inset-0 flex flex-col cursor-pointer"
          onClick={handleSlideClick}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          {renderContent()}

          {/* Paginación */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-white bg-opacity-90 p-4 rounded-full shadow-xl flex items-center space-x-2">
            <button onClick={handlePrev} className="w-8 h-8 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 transition">←</button>
            {pages.map((p, idx) =>
              p === "..." ? (
                <span key={idx} className="px-2 text-gray-600">…</span>
              ) : (
                <button
                  key={idx}
                  onClick={e => handleDotClick(e, p - 1)}
                  className={`w-6 h-6 flex items-center justify-center rounded-full text-sm font-medium ${
                    p - 1 === current ? "bg-primary text-white shadow-md" : "bg-gray-300 text-gray-700 hover:bg-gray-400"
                  }`}
                >
                  {p}
                </button>
              )
            )}
            <button onClick={handleNext} className="w-8 h-8 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 transition">→</button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
