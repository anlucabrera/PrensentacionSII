// Hooks de React
import { useState, useEffect, useRef } from 'react';
// Librería de animaciones
import { motion, AnimatePresence } from 'framer-motion';
// Navegación y rutas
import { useNavigate, useLocation } from 'react-router-dom';
// Datos de los módulos (imagenes, nombres, descripciones, etc.)
import modulos from '../data/modulos';

// Variantes para animaciones de contenedor (fade in/out con hijos)
const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { when: 'beforeChildren', staggerChildren: 0.2 },
  },
  exit: { opacity: 0, transition: { when: 'afterChildren' } },
};

// Variantes para animar slides (suben y bajan con opacidad)
const slideVariants = {
  initial: { y: -100, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 1, ease: 'easeOut' } },
  exit: { y: 100, opacity: 0, transition: { duration: 0.8, ease: 'easeIn' } },
};

// Variantes para animar texto y botones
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
  const navigate = useNavigate();     // Para cambiar de ruta
  const location = useLocation();     // Para leer parámetros de la URL
  const timerRef = useRef(null);      // Para controlar el autoplay

  // Lee el parámetro "?slide" de la URL (si existe) para empezar en cierto slide
  const initialSlideFromURL = (() => {
    const params = new URLSearchParams(location.search);
    const s = params.get('slide');
    const idx = parseInt(s, 10);
    return !isNaN(idx) && idx >= 0 && idx < modulos.length ? idx : 0;
  })();

  const [activeIndex, setActiveIndex] = useState(initialSlideFromURL);

  // Una vez que lee "?slide", lo quita de la URL para mantenerla limpia
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.has('slide')) {
      navigate(location.pathname, { replace: true });
    }
  }, [location.search, location.pathname, navigate]);

  // --- Autoplay del carrusel ---
  const startTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveIndex((i) => (i + 1) % modulos.length); // Avanza automáticamente
    }, 20000); // cada 20 segundos
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current); // Limpieza
  }, []);

  const slide = modulos[activeIndex]; // Slide actual

  // Funciones para cambiar manualmente de slide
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

  // Botón que manda a "Módulos" o "Herramientas" según el slide
  const handleButtonClick = (e) => {
    e.stopPropagation();
    navigate(slide.id === 0 ? '/modulos' : `/modulo/${slide.id}`);
  };

  // Paginación
  const total = modulos.length;
  const current = activeIndex;
  const windowSize = 5; // muestra 5 botones máximo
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
    <div className="w-full min-h-screen relative overflow-auto md:overflow-hidden font-montserrat bg-white">
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          className="absolute inset-0 flex flex-col md:flex-row min-h-screen"
          variants={containerVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {/* --- Lado Izquierdo: Imagen --- */}
          <motion.div
            className="relative w-full md:w-1/2 min-h-[50vh] md:min-h-screen bg-white flex items-stretch"
            variants={slideVariants}
          >
            {/* Logos solo en móvil, sobre la imagen */}
            <div className="flex md:hidden absolute top-0 left-0 w-full justify-between px-4 py-2 z-20">
              <motion.img
                src={`${import.meta.env.BASE_URL}Tigrillos.png`}
                alt="Tigrillos Logo"
                className="h-14 w-auto"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              />
              <motion.img
                src={`${import.meta.env.BASE_URL}logoOficialUTXJSombra.png`}
                alt="UTXJ Logo"
                className="h-14 w-auto"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              />
            </div>
            <img
              src={slide.imagen}
              alt={`Imagen de ${slide.nombre}`}
              className="w-full h-full object-cover"
            />
          </motion.div>

           {/* --- Lado Derecho: Texto + Botón + Paginación --- */}
          <motion.div
            className="relative w-full md:w-1/2 flex-1 md:h-full flex flex-col bg-[#2f7d6b]"
            variants={slideVariants}
          >
            {/* Desktop Logos */}
            <div className="hidden md:flex absolute top-0 right-0 w-full py-2 justify-between px-16 z-10">
              <motion.img
                src={`${import.meta.env.BASE_URL}Tigrillos.png`}
                alt="Tigrillos Logo"
                className="h-28 w-auto"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              />
              <motion.img
                src={`${import.meta.env.BASE_URL}logoOficialUTXJSombra.png`}
                alt="UTXJ Logo"
                className="h-28 w-auto"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              />
            </div>

            {/* Texto & Botón */}
            <div className="relative inset-0 flex-1 flex flex-col justify-start md:justify-center items-center px-1 md:px-12 py-4 md:py-10 space-y-2 md:space-y-[clamp(0.5rem,2vw,2.5rem)]">
              <motion.h2
                className="font-playpen font-extrabold text-center text-[1.7rem] sm:text-[2.5rem] md:text-[clamp(1.2rem,4vw,3.5rem)] leading-tight text-white mb-6 md:mb-[clamp(0.5rem,2vw,2.5rem)] max-w-[90%] break-words"
                custom={0}
                variants={textVariants}
              >
                {slide.nombre}
              </motion.h2>

              <motion.p
                className="font-montserrat text-[1.1rem] sm:text-[1.35rem] md:text-[clamp(0.95rem,2vw,1.25rem)] leading-relaxed text-white text-justify mb-6 md:mb-[clamp(0.5rem,2vw,2.5rem)] max-w-[90%] break-words"
                custom={1}
                variants={textVariants}
              >
                {slide.descripcion}
              </motion.p>

              <motion.button
                onClick={handleButtonClick}
                className="relative overflow-hidden px-8 py-4 md:px-[clamp(1.2rem,4vw,3rem)] md:py-[clamp(0.65rem,2vw,1.25rem)] bg-orange-500 text-white rounded-full font-poppins font-semibold shadow group text-lg sm:text-xl"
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
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
