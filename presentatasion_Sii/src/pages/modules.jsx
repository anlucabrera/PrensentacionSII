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
          <div key={id} className="modulo-card" style={styles.card}>
            <img src={imagen} alt={modulo} style={styles.cardImage}/>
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
    fontSize: '2rem',
    color: '#fff',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '2rem',
    maxWidth: '1500px',
    margin: '0 auto',
  },
  card: {
    background: '#ffffffc7',
    borderRadius: '16px',
    minHeight:'450px',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.12)',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
   
  },
  cardImage: {
    width: '100%',
    height: '150px',
    objectFit: 'cover',
    borderTopLeftRadius: '16px',
    borderTopRightRadius: '16px',
    display: 'block',
  },
  cardTitle: {
    fontSize: '1.4rem',
    margin: '1rem 0 0.5rem',  // margen superior para separar del imagen
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  cardText: {
    fontSize: '1rem',
    color: '#424242',
    margin: 0,
    lineHeight: 1.5,
    padding: '1rem 1rem 1rem'
  },
};
