import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    key: 'sii',
    background: 'linear-gradient(135deg, #21584B 0%, #76B39D 100%)',
    content: (
      <>
        <motion.img
          src="/logoOficialUTXJ.png"
          alt="UTXJ Logo"
          className="w-48 mb-6"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 1 }}
        />
        <motion.h1
          className="text-5xl font-extrabold text-white mb-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Sistema Integral de Información
        </motion.h1>
        <motion.p
          className="text-lg text-white max-w-xl text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Una plataforma que centraliza y organiza todos los procesos académicos y administrativos.
        </motion.p>
      </>
    ),
  },
  {
    key: 1,
    background: '#fff3e0',
    content: (
      <>
        <motion.img
          src="/Imagen3.jpg"
          alt="Capital humano"
          className="w-full max-w-md object-cover rounded-lg shadow-lg mb-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8 }}
        />
        <motion.h2
          className="text-3xl font-bold text-gray-800 mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Capital humano
        </motion.h2>
        <motion.p
          className="text-gray-700 max-w-lg text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Este módulo permite al Departamento de Personal, a través de un conjunto de herramientas administrar la plantilla laboral, además de la consulta e integración del curriculum vitae del personal de la institución.
        </motion.p>
      </>
    ),
  },
  {
    key: 2,
    background: '#e8f5e9',
    content: (
      <>
        <motion.img
          src="/Imagen4.jpg"
          alt="Documentos para correspondencia"
          className="w-full max-w-md object-cover rounded-lg shadow-lg mb-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8 }}
        />
        <motion.h2
          className="text-3xl font-bold text-gray-800 mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Documentos para correspondencia
        </motion.h2>
        <motion.p
          className="text-gray-700 max-w-lg text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          A través de este módulo las áreas de la institución y el personal de apoyo registran los documentos expedidos con folio del área de rectoría, quienes brindarán el seguimiento correspondiente. Los documentos registrados se pueden consultar y descargar en un reporte.
        </motion.p>
      </>
    ),
  },
  {
    key: 3,
    background: '#fce4ec',
    content: (
      <>
        <motion.img
          src="/Imagen2.jpg"
          alt="Sistema de gestión integral"
          className="w-full max-w-md object-cover rounded-lg shadow-lg mb-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8 }}
        />
        <motion.h2
          className="text-3xl font-bold text-gray-800 mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Sistema de gestión integral
        </motion.h2>
        <motion.p
          className="text-gray-700 max-w-lg text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          A través de este módulo se registran los procesos institucionales de la universidad y sus responsables, la asignación de auditores institucionales, administración de normas, el levantamiento, atención y seguimiento de acciones. Así como el registro de diagnóstico obtenido a partir de la evaluación de la aplicación de acciones para su solución.
        </motion.p>
      </>
    ),
  },
  {
    key: 4,
    background: '#ede7f6',
    content: (
      <>
        <motion.img
          src="/Imagen5.jpg"
          alt="Control escolar"
          className="w-full max-w-md object-cover rounded-lg shadow-lg mb-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8 }}
        />
        <motion.h2
          className="text-3xl font-bold text-gray-800 mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Control escolar
        </motion.h2>
        <motion.p
          className="text-gray-700 max-w-lg text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Este módulo brinda a las y los estudiantes y a las áreas de la Universidad involucradas en su formación académica, las herramientas necesarias para el control, consulta y seguimiento de las trayectorias académicas, desde el inicio del proceso de admisión hasta la conclusión de su titulación.
        </motion.p>
      </>
    ),
  },
];

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full h-screen relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={slides[activeIndex].key}
          className="absolute inset-0 flex flex-col items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          style={{ background: slides[activeIndex].background }}
        >
          {slides[activeIndex].content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
