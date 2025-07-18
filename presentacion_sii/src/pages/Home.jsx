// src/pages/Home.jsx
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import modulos from '../data/modulos';

// Framer Motion Variants
const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { when: 'beforeChildren', staggerChildren: 0.2 },
  },
  exit: { opacity: 0, transition: { when: 'afterChildren' } },
};

const slideVariants = {
  initial: { y: -100, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 1, ease: 'easeOut' } },
  exit: { y: 100, opacity: 0, transition: { duration: 0.8, ease: 'easeIn' } },
};

const textVariants = {
  initial: { y: -20, opacity: 0 },
  animate: (custom) => ({
    y: 0,
    opacity: 1,
    transition: { delay: custom * 0.3, duration: 0.7 },
  }),
  exit: { y: 20, opacity: 0, transition: { duration: 0.4 } },
};

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const timerRef = useRef(null);

  // Inicializa activeIndex desde el parámetro ?slide
  const initialSlideFromURL = (() => {
    const params = new URLSearchParams(location.search);
    const s = params.get('slide');
    const idx = parseInt(s, 10);
    return !isNaN(idx) && idx >= 0 && idx < modulos.length ? idx : 0;
  })();

  const [activeIndex, setActiveIndex] = useState(initialSlideFromURL);

  // Limpia el parámetro ?slide después de inicializar
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.has('slide')) {
      navigate(location.pathname, { replace: true });
    }
  }, [location.search, location.pathname, navigate]);

  // Autoplay
  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveIndex((i) => (i + 1) % modulos.length);
    }, 15000);
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const slide = modulos[activeIndex];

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

  const handleButtonClick = (e) => {
    e.stopPropagation();
    navigate(slide.id === 0 ? '/modulos' : `/modulo/${slide.id}`);
  };

  // Paginación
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
  if (start > 1) pages.push(1, '...');
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total) pages.push('...', total);

  return (
    <div className="w-full h-screen relative overflow-hidden font-montserrat">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          className="absolute inset-0 flex flex-col"
          variants={containerVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {/* Mobile Logos */}
          <div className="absolute top-0 left-0 w-full py-2 flex justify-center space-x-16 z-20 md:hidden">
            <motion.img
              src="/Tigrillos.png"
              alt="Tigrillos Logo"
              className="h-16 w-auto"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            />
            <motion.img
              src="/logoOficialUTXJSombra.png"
              alt="UTXJ Logo"
              className="h-16 w-auto"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            />
          </div>

          <div className="flex flex-col md:flex-row h-full">
            {/* Imagen */}
            <motion.div
              className="relative w-full md:w-1/2 h-1/2 md:h-full"
              variants={slideVariants}
            >
              <img
                src={slide.imagen}
                alt={`Imagen de ${slide.nombre}`}
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Contenido */}
            <motion.div
              className="relative w-full md:w-1/2 h-1/2 md:h-full overflow-auto flex flex-col"
              style={{ background: slide.background }}
              variants={slideVariants}
            >
              {/* Desktop Logos */}
              <div className="hidden md:flex absolute top-0 right-0 w-full py-2 justify-between px-16 z-10">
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

              {/* Texto & Botón */}
              <div className="relative inset-0 flex-1 flex flex-col justify-start md:justify-center items-center px-4 md:px-36 py-6">
                <motion.h2
                  className="font-playpen font-extrabold  text-center text-[clamp(1.75rem,5vw,3.5rem)] leading-tight text-white mb-[clamp(1rem,5vw,10rem)]"
                  custom={0}
                  variants={textVariants}
                >
                  {slide.nombre}
                </motion.h2>

                <motion.p
                  className="font-montserrat text-[clamp(1rem,2.5vw,1.25rem)] leading-relaxed text-white text-justify mb-[clamp(1rem,5vw,10rem)]"
                  custom={1}
                  variants={textVariants}
                >
                  {slide.descripcion}
                </motion.p>

                <motion.button
                  onClick={handleButtonClick}
                  className="relative overflow-hidden px-[clamp(1.5rem,4vw,3rem)] py-[clamp(0.75rem,2vw,1.25rem)] bg-orange-500 text-white rounded-full font-abril font-medium shadow group"
                  custom={2}
                  variants={textVariants}
                >
                  <span className="absolute inset-0 bg-white origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
                  <span className="relative z-10 group-hover:text-orange-500 transition-colors duration-300 ease-out">
                    {slide.id === 0 ? 'Módulos' : 'Herramientas'}
                  </span>
                </motion.button>
              </div>

              {/* Paginación */}
              <div className="static md:absolute bottom-4 left-1/2 transform md:-translate-x-1/2 w-full md:w-auto flex justify-center pb-4 md:pb-0 z-10">
                <div className="bg-white bg-opacity-90 p-3 rounded-full shadow flex items-center space-x-2">
                  <button
                    onClick={handlePrev}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 transition"
                  >
                    ←
                  </button>
                  {pages.map((p, idx) =>
                    p === '...' ? (
                      <span key={idx} className="px-2 text-gray-600">
                        …
                      </span>
                    ) : (
                      <button
                        key={idx}
                        onClick={(e) => handleDotClick(e, p - 1)}
                        className={`w-6 h-6 flex items-center justify-center rounded-full text-sm font-medium ${
                          current === p - 1
                            ? 'bg-primary text-white shadow'
                            : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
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
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
