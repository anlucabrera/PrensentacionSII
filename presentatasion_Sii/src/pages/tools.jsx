import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './tools.css';
import modulosData from './modules.json';

export default function Tools() {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const modulo = modulosData.find(m => String(m.id) === moduleId);

  if (!modulo) return <p style={{ padding: '2rem', color: '#fff' }}>Módulo no encontrado</p>;

  const [current, setCurrent] = useState(0);
  const tools = modulo.tools || [];

  const prev = () => setCurrent(i => Math.max(0, i - 1));
  const next = () => setCurrent(i => Math.min(tools.length - 1, i + 1));

  return (
    <section className="tools-section">
      <div className="tools-header">
        <div className="tools-image-container">
          <img
            src={tools[current].imagen}
            alt={tools[current].title}
          />
        </div>

        <div className="tools-content">
          <h1 className="tools-title">{tools[current].title}</h1>
          <p className="tools-desc">{tools[current].descripcion}</p>
        </div>

        <aside className="tools-sidebar">
          <h3>Contiene</h3>
          <ul>
            {modulo.tools.map((t, idx) => (
              <li key={idx}>
                {idx + 1}. {t.title}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <div className="tools-pagination">
        <button className="arrow" onClick={prev} disabled={current === 0}>
          ‹
        </button>
        {tools.map((_, idx) =>
          idx === current ? (
            <span key={idx}>{idx + 1}</span>
          ) : (
            <button key={idx} onClick={() => setCurrent(idx)}>
              {idx + 1}
            </button>
          )
        )}
        <button className="arrow" onClick={next} disabled={current === tools.length - 1}>
          ›
        </button>

        {/* Botón adicional para volver */}
        <button onClick={() => navigate('/modules')} style={{ marginLeft: '1rem', borderRadius: 4 }}>
          Volver a Módulos
        </button>
      </div>
    </section>
  );
}
