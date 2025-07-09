import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import modulos from "../data/modulos";

// Framer Motion Variants
const containerVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { when: "beforeChildren", staggerChildren: 0.2 } },
  exit: { opacity: 0, transition: { when: "afterChildren" } },
};

const slideVariants = {
  initial: { y: -100, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 1, ease: "easeOut" } },
  exit: { y: 100, opacity: 0, transition: { duration: 0.8, ease: "easeIn" } },
};

const textVariants = {
  initial: { y: -20, opacity: 0 },
  animate: (custom) => ({ y: 0, opacity: 1, transition: { delay: custom * 0.3, duration: 0.7 } }),
  exit: { y: 20, opacity: 0, transition: { duration: 0.4 } },
};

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
  const handleDotClick = (e, idx) => {
    e.stopPropagation();
    setActiveIndex(idx);
    startTimer();
  };

  // Pagination data
  const total = modulos.length;
  const current = activeIndex;
  const windowSize = 5;
  const half = Math.floor(windowSize / 2);
  let start = Math.max(1, current + 1 - half);
  let end = Math.min(total, current + 1 + half);
  if (current + 1 <= half) {
    start = 1;
    end = windowSize;
  }
  if (current + 1 + half > total) {
    end = total;
    start = total - windowSize + 1;
  }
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
          variants={containerVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {/* Transparent mobile bar */}
          <div className="absolute top-0 left-0 w-full py-2 flex justify-center space-x-16 z-20 md:hidden bg-transparent">
            <motion.img
              src="/Tigrillos.png"
              alt="Tigrillos Logo"
              className="h-24 w-auto"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            />
            <motion.img
              src="/logoOficialUTXJSombra.png"
              alt="UTXJ Logo"
              className="h-24 w-auto"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            />
          </div>

          <div className="flex flex-col md:flex-row h-full">
            {/* Image Section */}
            <motion.div className="relative w-full md:w-1/2 h-full" variants={slideVariants}>
              <img
                src={slide.imagen}
                alt={`Imagen de ${slide.nombre}`}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Content Section */}
            <motion.div
              className="relative w-full md:w-1/2 h-full"
              style={{ background: slide.background }}
              variants={slideVariants}
            >
              {/* Transparent desktop bar */}
              <div className="hidden md:flex absolute top-0 right-0 w-full py-2 justify-between px-16 z-10 bg-transparent">
                <motion.img
                  src="/Tigrillos.png"
                  alt="Tigrillos Logo"
                  className="h-28 w-auto"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                />
                <motion.img
                  src="/logoOficialUTXJSombra.png"
                  alt="UTXJ Logo"
                  className="h-28 w-auto"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                />
              </div>

              {/* Centered Text with increased spacing */}
              <div className="relative inset-0 flex flex-col justify-center items-center h-full px-8 md:px-20">
                <div className="rounded-lg max-w-lg w-full space-y-16">
                  <motion.h2
                    style={{ lineHeight: '4.5rem' }}
                    className="text-4xl md:text-6xl font-bold text-white text-center"
                    custom={0}
                    variants={textVariants}
                  >
                    {slide.nombre}
                  </motion.h2>

                  <motion.p
                    className="text-lg md:text-xl leading-relaxed text-white text-justify"
                    custom={1}
                    variants={textVariants}
                  >
                    {slide.descripcion}
                  </motion.p>

                  <div className="flex justify-center">
                    <motion.button
                      onClick={handleSlideClick}
                      className="mt-8 px-8 py-4 bg-white text-gray-800 rounded-full font-medium shadow hover:shadow-lg transition"
                      custom={2}
                      variants={textVariants}
                    >
                      Herramientas
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Paginación fija dentro del panel derecho */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
                <div className="bg-white bg-opacity-90 p-3 rounded-full shadow flex items-center space-x-2">
                  <button onClick={handlePrev}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 transition">
                    ←
                  </button>
                  {pages.map((p, idx) =>
                    p === "..." ? (
                      <span key={idx} className="px-2 text-gray-600">…</span>
                    ) : (
                      <button
                        key={idx}
                        onClick={(e) => handleDotClick(e, p - 1)}
                        className={`w-6 h-6 flex items-center justify-center rounded-full text-sm font-medium ${
                          current === p - 1
                            ? "bg-primary text-white shadow"
                            : "bg-gray-300 text-gray-700 hover:bg-gray-400"
                        }`}
                      >
                        {p}
                      </button>
                    )
                  )}
                  <button onClick={handleNext}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 transition">
                    →
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
