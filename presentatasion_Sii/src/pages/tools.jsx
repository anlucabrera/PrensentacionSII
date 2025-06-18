// src/pages/tools.jsx
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import modulosData from './modules.json';

export default function Tools() {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const modulo = modulosData.find(m => String(m.id) === moduleId);

  if (!modulo) {
    return <p style={{ padding: '2rem', color: '#000' }}>Módulo no encontrado</p>;
  }

  const [current, setCurrent] = useState(0);
  const tools = modulo.tools || [];
  const prev = () => setCurrent(i => Math.max(0, i - 1));
  const next = () => setCurrent(i => Math.min(tools.length - 1, i + 1));

  return (
    <section style={styles.section}>
      <div style={styles.header}>
        {/* Izquierda: imagen centrada y texto debajo */}
        <div style={styles.leftPanel}>
          <div style={styles.imageContainer}>
            <img
              src={tools[current].imagen}
              alt={tools[current].title}
              style={styles.image}
            />
          </div>
          <div style={styles.content}>
            <h1 style={styles.title}>{tools[current].title}</h1>
            <p style={styles.description}>{tools[current].descripcion}</p>
          </div>
        </div>

        {/* Sidebar derecho */}
        <aside style={styles.sidebar}>
          <h3 style={styles.sidebarTitle}>Contiene</h3>
          <ul style={styles.sidebarList}>
            {modulo.tools.map((t, idx) => (
              <li key={idx} style={styles.sidebarItem}>
                {idx + 1}. {t.title}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {/* Paginación */}
      <div style={styles.pagination}>
        <button onClick={prev} disabled={current === 0} style={{ ...styles.arrow, opacity: current === 0 ? 0.5 : 1 }}>‹</button>
        {tools.map((_, idx) => (
          idx === current ? (
            <span key={idx} style={styles.pageActive}>{idx + 1}</span>
          ) : (
            <button key={idx} onClick={() => setCurrent(idx)} style={styles.pageButton}>{idx + 1}</button>
          )
        ))}
        <button onClick={next} disabled={current === tools.length - 1} style={{ ...styles.arrow, opacity: current === tools.length - 1 ? 0.5 : 1 }}>›</button>
        <button onClick={() => navigate('/modules')} style={styles.backButton}>Volver a Módulos</button>
      </div>
    </section>
  );
}

const styles = {
  section: {
    minHeight: '100vh',
    background: '#235B4E',
    display: 'flex',
    flexDirection: 'column',
    padding: '2rem',
    boxSizing: 'border-box',
    color: '#fff',
  },
  header: {
    display: 'flex',
    gap: '2rem',
    marginBottom: '2rem',
    alignItems: 'flex-start',
  },
  leftPanel: {
    flex: 3,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '1rem',
    paddingLeft: '1rem', // separa del margen izquierdo
  },
  imageContainer: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    background: '#fff',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
  },
  image: {
    maxWidth: '100%',
    height: 'auto',
    display: 'block',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '0.5rem',
    paddingLeft: '1rem',
  },
  title: {
    fontSize: '1.75rem',
    margin: 0,
    color: '#fff',
  },
  description: {
    fontSize: '1rem',
    lineHeight: 1.5,
    color: '#fff',
    margin: 0,
  },
  sidebar: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  sidebarTitle: {
    margin: 0,
    fontSize: '1.25rem',
  },
  sidebarList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
  },
  sidebarItem: {
    marginBottom: '0.75rem',
    lineHeight: 1.4,
  },
  pagination: {
    marginTop: 'auto',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '0.5rem',
  },
  pageButton: {
    width: '2.5rem', height: '2.5rem',
    background: '#fff', color: '#235B4E',
    border: 'none', borderRadius: '50%',
    cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center',
    fontSize: '1rem',
  },
  pageActive: {
    width: '2.5rem', height: '2.5rem',
    background: '#fff', color: '#235B4E',
    borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center',
    fontSize: '1rem', fontWeight: 'bold',
  },
  arrow: {
    background: 'transparent', border: 'none', fontSize: '2rem', color: '#fff', cursor: 'pointer',
  },
  backButton: {
    marginLeft: '1rem', padding: '0.5rem 1rem', borderRadius: '4px', border: 'none',
    background: '#fff', color: '#235B4E', cursor: 'pointer',
  },
};
