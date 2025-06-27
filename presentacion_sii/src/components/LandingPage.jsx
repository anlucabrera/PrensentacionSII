// src/components/LandingPage.jsx
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#21584B] flex items-center justify-center px-4">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-8">
        {/* Sección izquierda */}
        <div className="flex-1 text-white space-y-6">
          <img
            src="/logoOficialUTXJ.png"
            alt="UTXJ Logo"
            className="w-64 mb-4"
          />
          <h1 className="text-3xl md:text-4xl font-bold">Sistema Integral de Información</h1>
          <p className="text-base md:text-lg">
            El SII es una herramienta digital destinada a centralizar y organizar todos los procesos académicos y administrativos de la institución...
          </p>
          <Link to="/carrusel">
            <button className="px-4 py-2 border-2 border-white rounded bg-white text-black hover:bg-transparent hover:text-white transition">
              Leer más
            </button>
          </Link>
        </div>

        {/* Sección derecha */}
        <div className="flex-1 grid grid-cols-2 gap-4">
          <img src="/Imagen1.jpg" className="rounded-lg object-cover w-full h-28" />
          <img src="/Imagen2.jpg" className="rounded-lg object-cover w-full h-28" />
          <img src="/Imagen3.jpg" className="rounded-lg object-cover w-full h-28" />
          <img src="/Imagen4.jpg" className="rounded-lg object-cover w-full h-28" />
        </div>
      </div>
    </div>
  );
}
