// src/pages/ModuloHerramientaPage.jsx
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import modulos from "../data/modulos";

// Página que muestra las herramientas de un módulo específico
export default function ModuloHerramientaPage() {
  // Obtenemos el parámetro de la URL (id del módulo)
  const { modId } = useParams();
  const navigate = useNavigate();

  // Buscamos el módulo en la lista de módulos importados
  const module = modulos.find((m) => String(m.id) === modId);

  // Si no existe el módulo, mostramos un mensaje de error
  if (!module) return <p className="p-6">⚠️ Módulo no encontrado</p>;

  // Desestructuramos los datos del módulo
  const { nombre, herramientas } = module;

  // Estados del componente
  const [selectedIdx, setSelectedIdx] = useState(0);                // Índice de la herramienta seleccionada
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);        // Estado del menú lateral
  const [showImageModal, setShowImageModal] = useState(false);      // Modal de imagen
  const [searchTerm, setSearchTerm] = useState("");                 // Texto de búsqueda
  const [currentImageIndex, setCurrentImageIndex] = useState(0);    // Índice de la imagen actual en el carrusel

  // Cuando cambia el módulo, reseteamos la herramienta seleccionada
  useEffect(() => {
    setSelectedIdx(0);
    // Sidebar abierto en pantallas grandes (>=640px), cerrado en móviles
    setIsSidebarOpen(window.innerWidth >= 640);
  }, [modId]);

  // Cuando se cambia de herramienta o módulo, reseteamos el índice de imagen
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [selectedIdx, modId]);

  // Filtrar herramientas según la búsqueda
  const filteredTools = herramientas.filter((t) =>
    t.titulo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Herramienta actualmente seleccionada
  const tool = herramientas[selectedIdx];
  if (!tool) return <p className="p-6">⚠️ Herramienta indefinida</p>;

  // Alternar el sidebar
  const toggleSidebar = () => setIsSidebarOpen((v) => !v);

  // Variantes de animación para contenido
  const contentVariants = {
    enter: { opacity: 0, y: 30 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -30 },
  };

  // Cambiar de imagen en el carrusel
  const goToNextImage = () =>
    setCurrentImageIndex((i) => (i === tool.imagenes.length - 1 ? 0 : i + 1));
  const goToPrevImage = () =>
    setCurrentImageIndex((i) => (i === 0 ? tool.imagenes.length - 1 : i - 1));

  // Navegar al slider del módulo actual en Home
  const handleVolver = () => {
    // Home lee ?slide y posiciona el carrusel en ese índice
    navigate(`/?slide=${modId}`, { replace: true });
  };

  return (
    // Contenedor principal con animación de entrada/salida
    <motion.div
      className="min-h-screen flex bg-[#F2E8CF] relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      
      {/* Sidebar con lista de herramientas */}
      <motion.aside
        initial={{ x: "-100%" }}
        animate={{ x: isSidebarOpen ? 0 : "-100%" }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="fixed top-0 left-0 h-screen z-40 bg-[#286a5b] w-3/4 max-w-xs sm:relative sm:translate-x-0 sm:w-1/4 sm:max-w-none flex flex-col sm:p-8 p-4"
      >
        {/* Botones Volver + Cerrar (solo en móvil) */}
        <div className="flex items-center justify-between mb-4 sm:hidden">
          {/* Botón Volver */}
           <motion.button
              onClick={handleVolver}
              className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-full font-poppins font-semibold shadow hover:bg-orange-600 transition"
              title="Volver al slider del módulo"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <img
                src={`${import.meta.env.BASE_URL}icons8-regreso-64.png`}
                alt="Volver"
                className="h-6 w-6 object-contain"
              />
              <span className="font-poppins">Regresar</span>
            </motion.button>

          {/* Botón Cerrar sidebar */}
          <motion.button
            onClick={toggleSidebar}
            className="p-1 text-white rounded-md shadow hover:bg-[#d1e7a3] transition"
            whileHover={{ rotate: 90 }}
            aria-label="Cerrar menú lateral"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              className="w-9 h-9"
              fill="white"
            >
              <path d="M19,2H5C2.243,2,0,4.243,0,7v10c0,2.757,2.243,5,5,5h14c2.757,0,5-2.243,5-5V7c0-2.757-2.243-5-5-5Zm-2.793,12.793c.391,.391,.391,1.023,0,1.414-.195,.195-.451,.293-.707,.293s-.512-.098-.707-.293l-2.793-2.793-2.793,2.793c-.195,.195-.451,.293-.707,.293s-.512-.098-.707-.293c-.391-.391-.391-1.023,0-1.414l2.793-2.793-2.793-2.793c-.391-.391-.391-1.023,0-1.414s1.023-.391,1.414,0l2.793,2.793,2.793-2.793c.391-.391,1.023-.391,1.414,0s.391,1.023,0,1.414l-2.793,2.793,2.793,2.793Z" />
            </svg>
          </motion.button>
        </div>

        {/* Botón Volver en desktop */}
        <div className="hidden sm:block mb-4">
         <motion.button
            onClick={handleVolver}
            className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-full font-poppins font-semibold shadow hover:bg-orange-600 transition"
            title="Volver al slider del módulo"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <img
              src={`${import.meta.env.BASE_URL}icons8-regreso-64.png`}
              alt="Volver"
              className="h-6 w-6 object-contain"
            />
            <span>Regresar</span>
          </motion.button>
        </div>

        {/* Encabezado del sidebar en todas las pantallas */}
        <div className="flex items-center mb-4">
          <motion.h2
            className="text-lg sm:text-2xl font-bold text-white font-playpen"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            {nombre}
          </motion.h2>
        </div>


        {/* Input para filtrar herramientas */}
        <motion.input
          type="text"
          placeholder="Buscar herramienta..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full mb-4 p-2 rounded text-gray-800"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        />

        {/* Lista de herramientas con animaciones */}
        <motion.div
          className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-[#6A994E] scrollbar-track-[#264326] scrollbar-thumb-rounded-xl scrollbar-track-rounded-xl hover:scrollbar-thumb-[#A7C957] transition-all duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <ul className="space-y-2">
            {filteredTools.map((t, i) => {
              const idx = herramientas.findIndex((h) => h.id === t.id);
              return (
                <motion.li
                  key={t.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.05 }}
                >
                  <button
                    onClick={() => setSelectedIdx(idx)}
                    className={`w-full text-left py-2 px-3 rounded-lg transition-all ${
                      idx === selectedIdx
                        ? "bg-[#6A994E] text-white"
                        : "text-white font-montserrat hover:bg-[#A7C957] hover:text-[#386641]"
                    }`}
                  >
                    {t.titulo}
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </motion.div>
      </motion.aside>


      {/* Fondo oscuro cuando el sidebar está abierto en móvil */}
      {isSidebarOpen && (
        <motion.div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 sm:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={toggleSidebar}
        />
      )}

      {/* Contenido principal */}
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
              className="bg-white rounded-3xl shadow-xl overflow-hidden mx-auto max-h-[91vh] w-full flex flex-col"
            >
              {/* Header del contenido con título y menú móvil */}
              <div className="bg-[#2f7d6b] w-full flex items-center justify-center sm:justify-center py-2 sm:py-4 px-6 relative">
                {/* Título */}
                <motion.h1
                  className="text-3xl sm:text-4xl font-extrabold text-white text-center flex-1 font-playpen"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {tool.titulo}
                </motion.h1>

                {/* Botón menú hamburguesa  solo en móvil */}
                <button onClick={toggleSidebar} className="sm:hidden p-1 mr-1">
                  <motion.svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 512 512"
                    className="h-10 w-10 fill-current text-white transition-transform duration-200 hover:rotate-90 hover:scale-110"
                    whileHover={{ rotate: 90, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <g>
                      <path d="M480,224H32c-17.673,0-32,14.327-32,32s14.327,32,32,32h448c17.673,0,32-14.327,32-32S497.673,224,480,224z" />
                      <path d="M32,138.667h448c17.673,0,32-14.327,32-32s-14.327-32-32-32H32c-17.673,0-32,14.327-32,32S14.327,138.667,32,138.667z" />
                      <path d="M480,373.333H32c-17.673,0-32,14.327-32,32s14.327,32,32,32h448c17.673,0,32-14.327,32-32S497.673,373.333,480,373.333z" />
                    </g>
                  </motion.svg>
                </button>
              </div>

              {/* Body con carrusel, descripción y funciones */}
              <div className="p-6 overflow-y-auto flex flex-col sm:space-y-6">
                {/* Carrusel de imágenes */}
                <div
                  className="w-full max-w-3xl mx-auto my-4 flex flex-col items-center relative flex-shrink-0 mb-6"
                  style={{ minHeight: 230 }}
                >
                  {/* Contador de imágenes (overlay) */}
                  {tool.imagenes.length > 1 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="
                        absolute
                        top-0
                        right-0
                        sm:top-0
                        sm:right-0
                        md:right-1
                        bg-black bg-opacity-60 text-white text-sm px-3 py-1 rounded-md
                        z-30 select-none shadow-lg pointer-events-none
                      "
                      aria-hidden="true"
                    >
                      {currentImageIndex + 1}/{tool.imagenes.length}
                    </motion.div>
                  )}

                  {/* Imagen actual */}
                  <div className="w-full flex justify-center items-center">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentImageIndex}
                        src={tool.imagenes[currentImageIndex]}
                        alt={tool.titulo}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.4 }}
                        className="rounded-xl w-full max-w-full sm:max-w-2xl h-auto max-h-64 sm:max-h-96 object-contain shadow-lg cursor-zoom-in"
                        onClick={() => setShowImageModal(true)}
                      />
                    </AnimatePresence>
                  </div>

                  {/* Flechas debajo en móvil, a los lados en escritorio */}
                  {tool.imagenes.length > 1 && (
                    <div className="flex flex-row justify-center items-center mt-2 gap-4 sm:mt-0 sm:gap-0 sm:block">
                      {/* Flecha izquierda */}
                      <button
                        onClick={goToPrevImage}
                        className="p-2 sm:absolute sm:top-1/2 sm:left-0 sm:-translate-y-1/2"
                        style={{ zIndex: 2 }}
                      >
                        <img
                          src={`${import.meta.env.BASE_URL}flecha-apunta-a-la-izquierda.png`}
                          alt="Anterior"
                          className="h-10 w-10"
                        />
                      </button>
                      {/* Flecha derecha */}
                      <button
                        onClick={goToNextImage}
                        className="p-2 sm:absolute sm:top-1/2 sm:right-0 sm:-translate-y-1/2"
                        style={{ zIndex: 2 }}
                      >
                        <img
                          src={`${import.meta.env.BASE_URL}flecha-apunta-a-la-derecha.png`}
                          alt="Siguiente"
                          className="h-10 w-10"
                        />
                      </button>
                    </div>
                  )}
                </div>

                {/* Descripción */}
                <motion.p
                  className="font-montserrat text-gray-700 text-base sm:text-lg text-justify mb-2 sm:mb-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                >
                  {tool.descripcion}
                </motion.p>

                {/* Funciones */}
                <motion.h3
                  className="font-playpen text-xl sm:text-2xl font-semibold text-[#6A994E] text-center mb-6 sm:mb-2 mt-6 sm:mt-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                >
                  Funciones
                </motion.h3>
                <ol className="list-decimal list-inside space-y-2 text-base sm:text-lg text-[#386641] columns-1 md:columns-2 gap-4 mb-10 sm:mb-6">
                  {tool.funciones.map((f, i) => (
                    <motion.li
                      key={i}
                      className="break-inside-avoid"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.05, duration: 0.3 }}
                    >
                      {typeof f === "object" ? (
                        <>
                          <span className="font-semibold">{f.title}:</span>
                          {Array.isArray(f.items) && f.items.length > 0 && (
                            <ul className="font-montserrat list-disc list-inside ml-4 mt-1 space-y-1">
                              {f.items.map((sub, j) => (
                                <li key={j}>{sub}</li>
                              ))}
                            </ul>
                          )}
                        </>
                      ) : (
                        f
                      )}
                    </motion.li>
                  ))}
                </ol>
              </div>

              {/* Image Modal */}
              {showImageModal && (
                <AnimatePresence>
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
                </AnimatePresence>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </motion.div>
  );
}
