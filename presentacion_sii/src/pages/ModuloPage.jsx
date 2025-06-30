// src/pages/ModuloPage.jsx
import { useParams, useNavigate } from "react-router-dom";
import modulos from "../data/modulos";
import "./ModuloPage.css";

export default function ModuloPage() {
  const { modId } = useParams();
  const navigate = useNavigate();
  const modulo = modulos.find(m => m.id === parseInt(modId));

  if (!modulo) return <p>Módulo no encontrado</p>;

  return (
    <div className="modulo-list-container">
      <h1 className="modulo-title">{modulo.nombre}</h1>
      <div className="modulo-tools-list">
        {modulo.herramientas.map(tool => (
          <div
            key={tool.id}
            className="modulo-tool-row"
            onClick={() => navigate(`/herramienta/${tool.id}`)}
          >
            <span>{tool.titulo}</span>
            <span className="ml-2">→</span>
          </div>
        ))}
      </div>
    </div>
  );
}
