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
          <div key={id} style={styles.card}>
            <img
              src={imagen}
              alt={modulo}
              style={styles.cardImage}
            />
            <h2 style={styles.cardTitle}>{modulo}</h2>
            <p style={styles.cardText}>{descripcion}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    minHeight: '100vh',
    background: '#235B4E',
    padding: '2rem',
    boxSizing: 'border-box',
  },
  title: {
    textAlign: 'center',
    fontSize: '2.5rem',
    marginBottom: '2rem',
    color: '#1b5e20',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  card: {
    background: '#ffffffc7',
    borderRadius: '16px',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.12)',
    padding: '2rem 1rem',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  },
  icon: {
    fontSize: '2.5rem',
    marginBottom: '0.75rem',
  },
    cardImage: {
    width: '100%',
    height: '150px',
    objectFit: 'cover',
    borderTopLeftRadius: '16px',
    borderTopRightRadius: '16px',
    marginBottom: '1rem',
  },
  cardTitle: {
    fontSize: '1.4rem',
    marginBottom: '0.5rem',
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  cardText: {
    fontSize: '1rem',
    color: '#424242',
  },
  button: {
    display: 'inline-block',
    marginTop: '1rem',
    padding: '0.55rem 1.5rem',
    fontSize: '1rem',
    border: '2px solid #000',
    background: 'transparent',
    color: '#000',
    borderRadius: 4,
    cursor: 'pointer',
  },
};
