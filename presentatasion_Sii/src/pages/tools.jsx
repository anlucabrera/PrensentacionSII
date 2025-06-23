import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import modulosData from './modules.json';
import './tools.css';

export default function Tools() {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const modulo = modulosData.find(m => String(m.id) === moduleId);

  const [current, setCurrent] = useState(0);
  const tools = modulo?.tools || [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [current]);

  if (!modulo) return <p className="not-found">Módulo no encontrado</p>;

  const prev = () => setCurrent(i => Math.max(0, i - 1));
  const next = () => setCurrent(i => Math.min(tools.length - 1, i + 1));

  return (
    <div className="tools-page">
      {/* Hero showing module info */}
      <header className="hero" style={{ backgroundImage: `url(${modulo.imagen})` }}>
        <div className="overlay">
          <h1 className="hero-title">{modulo.modulo}</h1>
          <p className="hero-description">{modulo.descripcion}</p>
        </div>
      </header>

      <div className="tools-container">
        <nav className="sidebar">
          <ul>
            {tools.map((t, idx) => (
              <li
                key={idx}
                className={idx === current ? 'active' : ''}
                onClick={() => setCurrent(idx)}
              >
                {t.title}
              </li>
            ))}
          </ul>
        </nav>

        <main className="content">
          <div className="image-wrapper">
            <img src={tools[current].imagen} alt={tools[current].title} />
          </div>
          <div className="text-wrapper">
            <h2>{tools[current].title}</h2>
            <p>{tools[current].descripcion}</p>
          </div>
        </main>
      </div>

      <footer className="footer-nav">
        <button onClick={prev} disabled={current === 0} className="arrow">‹</button>
        <div className="pagination-dots">
          {tools.map((_, idx) => (
            <span
              key={idx}
              className={idx === current ? 'dot active' : 'dot'}
              onClick={() => setCurrent(idx)}
            />
          ))}
        </div>
        <button onClick={next} disabled={current === tools.length - 1} className="arrow">›</button>
        <button onClick={() => navigate('/modules')} className="back-btn">
          Volver a Módulos
        </button>
      </footer>
    </div>
  );
}
