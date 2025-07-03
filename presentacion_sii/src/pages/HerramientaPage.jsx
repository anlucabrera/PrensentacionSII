// src/pages/HerramientaPage.jsx
import React from "react";

export default function HerramientaPage({ tool }) {
  if (!tool) return null;

  return (
    <div className="herramienta-container p-6 bg-white rounded-2xl shadow-lg">
      <div className="herramienta-header mb-4">
        <h1 className="text-3xl font-bold text-primary">{tool.titulo}</h1>
      </div>
      <div className="herramienta-body flex flex-col lg:flex-row gap-6">
        <div className="herramienta-image flex-shrink-0">
          <img
            src={tool.imagen}
            alt={tool.titulo}
            className="rounded-xl max-w-full shadow-md"
          />
        </div>
        <div className="herramienta-info text-left flex-1">
          <p className="text-grayDark mb-4">{tool.descripcion}</p>
          <h3 className="text-xl font-semibold mb-2">Funciones</h3>
          <ul className="list-disc list-inside space-y-1">
            {tool.features.map((f, idx) => (
              <li key={idx}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
