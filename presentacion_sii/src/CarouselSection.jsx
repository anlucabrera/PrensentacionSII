import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const data = [
  {
    image: '/Imagen3.jpg',
    title: 'Capital humano',
    description:
      'Este módulo permite al Departamento de Personal administrar la plantilla laboral...',
    backgroundColor: '#fff3e0',
  },
  {
    image: '/Imagen4.jpg',
    title: 'Documentos para correspondencia',
    description:
      'Permite a las áreas registrar documentos con folio de rectoría...',
    backgroundColor: '#e8f5e9',
  },
  {
    image: '/Imagen2.jpg',
    title: 'Sistema de gestión integral',
    description:
      'Registra procesos institucionales, asigna auditores, administra normas...',
    backgroundColor: '#fce4ec',
  },
  {
    image: '/Imagen2.jpg',
    title: 'Control escolar',
    description:
      'Brinda herramientas para el seguimiento académico del estudiante...',
    backgroundColor: '#ede7f6',
  },
];

export default function CarouselSection() {
  return (
    <div className="w-full h-screen flex items-center justify-center px-4">
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        className="w-full max-w-4xl"
      >
        {data.map((item, index) => (
          <SwiperSlide key={index}>
            <div
              className="rounded-lg shadow-lg p-8 flex flex-col items-center text-center"
              style={{ backgroundColor: item.backgroundColor }}
            >
              <img src={item.image} alt={item.title} className="w-full h-64 object-cover rounded mb-4" />
              <h2 className="text-2xl font-bold mb-2">{item.title}</h2>
              <p className="text-gray-800">{item.description}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
