// src/components/Home.jsx
import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectFade, Autoplay } from 'swiper/modules';
import { motion } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';

const slides = [
  {
    key: 'sii',
    background: 'linear-gradient(135deg, #21584B 0%, #76B39D 100%)',
    content: (
      <div className="flex flex-col items-center text-center space-y-6 px-4">
        <motion.img
          src="/logoOficialUTXJ.png"
          alt="UTXJ Logo"
          className="w-48"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        />
        <motion.h1
          className="text-5xl font-black text-white"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          Sistema Integral de Información
        </motion.h1>
        <motion.p
          className="text-lg text-white max-w-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          Una plataforma que centraliza y organiza todos los procesos académicos y administrativos.
        </motion.p>
      </div>
    ),
  },
  {
    key: 1,
    background: '#fff3e0',
    content: {
      image: '/Imagen3.jpg',
      title: 'Capital humano',
      description: 'Este módulo permite al Departamento de Personal administrar la plantilla laboral...',
    },
  },
  {
    key: 2,
    background: '#e8f5e9',
    content: {
      image: '/Imagen4.jpg',
      title: 'Documentos para correspondencia',
      description: 'Permite a las áreas registrar documentos con folio de rectoría...',
    },
  },
  {
    key: 3,
    background: '#fce4ec',
    content: {
      image: '/Imagen2.jpg',
      title: 'Sistema de gestión integral',
      description: 'Registra procesos institucionales, asigna auditores, administra normas...',
    },
  },
  {
    key: 4,
    background: '#ede7f6',
    content: {
      image: '/Imagen5.jpg',
      title: 'Control escolar',
      description: 'Brinda herramientas para el seguimiento académico del estudiante...',
    },
  },
];

export default function Home() {
  const [bgStyle, setBgStyle] = useState(slides[0].background);
  const [activeIndex, setActiveIndex] = useState(0);

  const onSlideChange = (swiper) => {
    setActiveIndex(swiper.realIndex);
    setBgStyle(slides[swiper.realIndex].background);
  };

  return (
    <div
      className="w-full h-screen overflow-hidden transition-all duration-1000 relative"
      style={{ background: bgStyle }}
    >
      <Swiper
        modules={[Navigation, Pagination, EffectFade, Autoplay]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        navigation
        pagination={{ clickable: true }}
        onRealIndexChange={onSlideChange}
        className="w-full h-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.key}>
            <div className="slide-inner-wrapper">
              {index === activeIndex && (
                slide.key === 'sii' ? (
                  slide.content
                ) : (
                  <motion.div
                    className="bg-white bg-opacity-80 backdrop-blur-md rounded-2xl p-8 flex flex-col items-center text-center max-w-md mx-auto z-10"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                  >
                    <img
                      src={slide.content.image}
                      alt={slide.content.title}
                      className="w-full h-64 object-cover rounded-lg mb-4 shadow-lg"
                    />
                    <h2 className="text-3xl font-bold mb-2 text-gray-800">
                      {slide.content.title}
                    </h2>
                    <p className="text-gray-700 text-base">
                      {slide.content.description}
                    </p>
                  </motion.div>
                )
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

