import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import modulos from "../data/modulos";

export default function ModuloHerramientaPage() {
  const { modId } = useParams();
  const navigate = useNavigate();
  const module = modulos.find((m) => String(m.id) === modId);
  if (!module) return <p className="p-6">⚠️ Módulo no encontrado</p>;

  const { nombre, herramientas } = module;
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false); // Nuevo estado para el modal

  useEffect(() => {
    setSelectedIdx(0);
    setIsSidebarOpen(window.innerWidth >= 640);
  }, [modId]);

  const tool = herramientas[selectedIdx];
  if (!tool) return <p className="p-6">⚠️ Herramienta indefinida</p>;

  const handleBack = () => navigate("/");
  const toggleSidebar = () => setIsSidebarOpen((v) => !v);

  return (
    <div className="min-h-screen flex bg-[#F2E8CF] relative">
      {/* Botón “Abrir Módulos” (móvil) */}
      {!isSidebarOpen && (
        <button
          onClick={toggleSidebar}
          className="sm:hidden fixed top-4 left-4 z-50 p-2 bg-[#6A994E] text-white rounded-md shadow-lg"
        >
          Abrir Módulos
        </button>
      )}

      {/* Sidebar / drawer */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-40 transform bg-[#386641]
          p-6 w-3/4 max-w-xs transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          sm:relative sm:translate-x-0 sm:w-1/4 sm:max-w-none
        `}
      >
        <button
          onClick={toggleSidebar}
          className="sm:hidden absolute top-4 right-4 p-2 bg-[#A7C957] text-[#386641] rounded-md shadow"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-white mb-4">{nombre}</h2>
        <ul className="space-y-2">
          {herramientas.map((t, i) => (
            <li key={t.id}>
              <button
                onClick={() => setSelectedIdx(i)}
                className={`
                  w-full text-left py-2 px-3 rounded-lg transition-all
                  ${
                    i === selectedIdx
                      ? "bg-[#6A994E] text-white"
                      : "text-white hover:bg-[#A7C957] hover:text-[#386641]"
                  }
                `}
              >
                {t.titulo}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Overlay móvil */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 sm:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sección de detalle */}
      <main className="flex-1 p-4 sm:p-8 overflow-auto flex justify-center relative">
        <div className="w-full max-w-screen-sm sm:max-w-4xl">
          <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#386641] mb-4 text-center">
              {tool.titulo}
            </h1>
            
            {/* Imagen con Zoom */}
            <img
              src={tool.imagen}
              alt={tool.titulo}
              className="rounded-xl w-full h-auto shadow-lg mb-6 cursor-zoom-in"
              onClick={() => setShowImageModal(true)}
            />

            <p className="text-gray-700 mb-6 text-base sm:text-lg text-justify">
              {tool.descripcion}
            </p>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#6A994E] mb-4">
              Funciones
            </h3>
            <ul className="list-disc list-inside space-y-2 sm:space-y-4 text-base sm:text-lg text-[#386641]">
              {tool.features.map((f, idx) => (
                <li key={idx}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      {/* Modal de imagen ampliada */}
      {showImageModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={() => setShowImageModal(false)}
        >
          <img
            src={tool.imagen}
            alt={tool.titulo}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
