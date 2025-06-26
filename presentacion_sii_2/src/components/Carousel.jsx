import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

{/*import './Carousel.css';*/}

const slides = [
  {
    image: '/Imagen1.jpg',
    title: 'Sistema Integral de Información',
    description:
      'SII es una herramienta digital destinada a centralizar y organizar todos los procesos académicos y administrativos de la institución. Su objetivo es que aspirantes, estudiantes, personal, docentes y administrativos interactúen con un sistema unificado para gestionar trámites, información y documentación.',
    backgroundColor: '#235B4E',
  },
  {
    image: '/Imagen3.jpg',
    title: 'Capital humano',
    description:
      'Este módulo permite al Departamento de Personal administrar la plantilla laboral, además de consultar e integrar el currículum vitae del personal de la institución.',
    backgroundColor: '#fff3e0',
  },
  {
    image: '/Imagen4.jpg',
    title: 'Documentos para correspondencia',
    description:
      'Permite a las áreas registrar documentos con folio de rectoría y hacer seguimiento. También pueden consultarse y descargarse en reportes.',
    backgroundColor: '#e8f5e9',
  },
  {
    image: '/Imagen5.jpg',
    title: 'Sistema de gestión integral',
    description:
      'Registra procesos institucionales, asigna auditores, administra normas, acciones y sus seguimientos, así como diagnósticos de evaluación.',
    backgroundColor: '#fce4ec',
  },
  {
    image: '/Imagen2.jpg',
    title: 'Control escolar',
    description:
      'Brinda herramientas para el seguimiento académico del estudiante desde la admisión hasta la titulación.',
    backgroundColor: '#ede7f6',
  },
];

export default function Carousel() {
  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        backgroundImage: 'url(/campus-universitario-2000x1200.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '5rem', // separación desde la parte superior
      }}
    >
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop
        spaceBetween={20}
        slidesPerView={1.2}
        centeredSlides
        style={{
          width: '100%',
          height: '90%',
        }}
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i} style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center',
                height: '80%',
                width: '80%',
                backgroundColor: slide.backgroundColor,
                borderRadius: '1rem',
                padding: '2rem',
                boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
              }}
            >
              <img
                src={slide.image}
                alt={slide.title}
                style={{
                  maxWidth: '100%',
                  maxHeight: '40vh',
                  objectFit: 'cover',
                  borderRadius: '0.5rem',
                  marginBottom: '1.5rem',
                }}
              />
              <h2 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#000' }}>{slide.title}</h2>
              <p style={{ fontSize: '2rem', maxWidth: '90%', color: '#000' }}>{slide.description}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
