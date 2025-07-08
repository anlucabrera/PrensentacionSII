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

  // Ventana de paginación
  const total = modulos.length;
  const current = activeIndex;
  const windowSize = 5;
  const half = Math.floor(windowSize / 2);
  let start = Math.max(1, current + 1 - half);
  let end = Math.min(total, current + 1 + half);
  if (current + 1 <= half) { start = 1; end = windowSize; }
  if (current + 1 + half > total) { end = total; start = total - windowSize + 1; }
  const pages = [];
  if (start > 1) pages.push(1, "...");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total) pages.push("...", total);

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
          {/* Barra móvil */}
          <div className="absolute top-0 left-0 w-full bg-white bg-opacity-50 py-2 flex justify-center space-x-8 z-20 md:hidden">
            <img
              src="/Tigrillos.png"
              alt="Tigrillos Logo"
              className="h-12 w-auto"
            />
            <img
              src="/logoOficialUTXJ.png"
              alt="UTXJ Logo"
              className="h-12 w-auto"
            />
          </div>

          {/* Content */}
          <div className="flex flex-col md:flex-row h-full w-full">
            {/* Izquierda */}
            <div className="relative w-full md:w-1/2 h-full">
              <img
                src={slide.imagen}
                alt={`Imagen de ${slide.nombre}`}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Derecha */}
            <div
              className="relative w-full md:w-1/2 h-full"
              style={{ background: slide.background }}
            >
              {/* Barra desktop */}
              <div className="hidden md:flex md:absolute md:top-0 md:right-0 md:w-full bg-white bg-opacity-50 py-2 md:justify-between md:px-4 z-10">
                <img
                  src="/Tigrillos.png"
                  alt="Tigrillos Logo"
                  className="h-12 md:h-16 w-auto"
                />
                <img
                  src="/logoOficialUTXJ.png"
                  alt="UTXJ Logo"
                  className="h-12 md:h-16 w-auto"
                />
              </div>

              {/* Texto central */}
              <div className="relative inset-0 flex flex-col justify-center items-center h-full px-6 md:px-12">
                <div
                  className="
                    p-6 rounded-lg
                    max-w-lg w-full
                    space-y-4
                    text-center
                  "
                >
                  <motion.h2
                    className="text-3xl md:text-5xl font-bold text-white"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                  >
                    {slide.nombre}
                  </motion.h2>
                  <motion.p
                    className="text-base md:text-justify leading-relaxed text-white mx-auto"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                  >
                    {slide.descripcion}
                  </motion.p>
                  <motion.button
                    onClick={handleSlideClick}
                    className="mt-4 px-6 py-3 bg-white text-gray-800 rounded-full font-medium shadow hover:shadow-lg transition"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                  >
                    Herramientas
                  </motion.button>
                </div>
              </div>
            </div>
          </div>

          {/* Paginación */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-white bg-opacity-90 p-3 rounded-full shadow flex items-center space-x-2">
            <button
              onClick={handlePrev}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 transition"
            >
              ←
            </button>
            {pages.map((p, idx) =>
              p === "..." ? (
                <span key={idx} className="px-2 text-gray-600">…</span>
              ) : (
                <button
                  key={idx}
                  onClick={e => handleDotClick(e, p - 1)}
                  className={`w-6 h-6 flex items-center justify-center rounded-full text-sm font-medium ${
                    p - 1 === current
                      ? "bg-primary text-white shadow"
                      : "bg-gray-300 text-gray-700 hover:bg-gray-400"
                  }`}
                >
                  {p}
                </button>
              )
            )}
            <button
              onClick={handleNext}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 transition"
            >
              →
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
