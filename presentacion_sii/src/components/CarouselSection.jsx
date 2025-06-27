// src/components/CarouselSection.jsx
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, EffectFade, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';

const data = [
  {
    image: '/Imagen3.jpg',
    title: 'Capital humano',
    description: 'Este módulo permite al Departamento de Personal administrar la plantilla laboral...',
    backgroundColor: '#fff3e0',
  },
  {
    image: '/Imagen4.jpg',
    title: 'Documentos para correspondencia',
    description: 'Permite a las áreas registrar documentos con folio de rectoría...',
    backgroundColor: '#e8f5e9',
  },
  {
    image: '/Imagen2.jpg',
    title: 'Sistema de gestión integral',
    description: 'Registra procesos institucionales, asigna auditores, administra normas...',
    backgroundColor: '#fce4ec',
  },
  {
    image: '/Imagen2.jpg',
    title: 'Control escolar',
    description: 'Brinda herramientas para el seguimiento académico del estudiante...',
    backgroundColor: '#ede7f6',
  },
];

export default function CarouselSection() {
  return (
    <div className="w-full h-screen flex items-center justify-center px-4">
      <Swiper
        modules={[Navigation, Pagination, EffectFade, Autoplay]}
        effect="fade"
        autoplay={{ delay: 3500 }}
        loop={true}
        navigation
        pagination={{ clickable: true }}
        className="w-full max-w-4xl"
      >
        {data.map((item, index) => (
          <SwiperSlide key={index}>
            <div
              className="rounded-lg shadow-xl p-8 flex flex-col items-center text-center transition-all duration-700 ease-in-out transform hover:scale-105"
              style={{ backgroundColor: item.backgroundColor }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover rounded mb-4 shadow-md"
              />
              <h2 className="text-3xl font-bold mb-2 text-[#333]">{item.title}</h2>
              <p className="text-gray-700 text-lg">{item.description}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
