// src/pages/HerramientaPage.jsx
import { useParams } from "react-router-dom";
import modulos from "../data/modulos";
import "./HerramientaPage.css";

export default function HerramientaPage() {
  const { toolId } = useParams();
  const herramienta = modulos
    .flatMap((m) => m.herramientas)
    .find((h) => h.id === toolId);

  if (!herramienta) return <p>Herramienta no encontrada</p>;

  return (
    <div className="detalle-container">
      <div className="detalle-imagen">
        <img src={herramienta.imagen} alt={herramienta.titulo} />
      </div>
      <div className="detalle-info">
        <h1>{herramienta.titulo}</h1>
        <p>{herramienta.descripcion}</p>
        <a
          href={herramienta.link}
          className="btn-launch"
          target="_blank"
          rel="noreferrer"
        >
          LANZAR
        </a>
      </div>
    </div>
  );
}
