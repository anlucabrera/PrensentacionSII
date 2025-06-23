import React from 'react';
import './modules.css';
import { Link } from 'react-router-dom';
import modulosData from './modules.json';

export default function Modulos() {
  return (
    <section style={styles.section}>
      <Link to="/home" style={{ ...styles.button, textDecoration: 'none' }}>
        Leer más
      </Link>
      <h1 style={styles.title}>Módulos del Sistema</h1>
      <div style={styles.grid}>
        {modulosData.map(({ id, modulo, descripcion, imagen }) => (
          <Link key={id} to={`/tools/${id}`} style={{ textDecoration: 'none' }}>
            <div className="modulo-card" style={styles.card}>
              <img src={imagen} alt={modulo} style={styles.cardImage} />
              <h2 style={styles.cardTitle}>{modulo}</h2>
              <p style={styles.cardText}>{descripcion}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    minHeight: '100vh',
    width: '100%',
    background: '#235B4E',
    padding: '1rem',
    boxSizing: 'border-box',
  },
  title: {
    textAlign: 'center',
    fontSize: '1.8rem',
    color: '#fff',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  card: {
    background: '#ffffffc7',
    minHeight: '350px',
    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.1)',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    padding: '0.5rem',
  },
  cardImage: {
    width: '100%',
    height: '120px',
    objectFit: 'cover',
    display: 'block',
  },
  cardTitle: {
    fontSize: '1.2rem',
    margin: '0.75rem 0 0.5rem',
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  cardText: {
    fontSize: '0.9rem',
    color: '#424242',
    margin: 0,
    lineHeight: 1.4,
    padding: '0 0.75rem',
  },
};
