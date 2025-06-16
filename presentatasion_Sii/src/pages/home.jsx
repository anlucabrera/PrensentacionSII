import { Link } from 'react-router-dom';
const images = [
  '/Imagen2.jpg',
  '/Imagen3.jpg',
  '/Imagen4.jpg',
  '/Imagen5.jpg',
  '/Imagen1.jpg',
];

export default function Home() {
  return (
    <section className="home-banner" style={styles.banner}>
      <div style={styles.wrapper}>
        <div style={styles.textContainer}>
          <img src="/Logo_UTXJ.png" alt="UTXJ Logo" style={styles.logo} />
          <h1 style={styles.title}>Sistema Integral de Información</h1>
          <p style={styles.description}>
            El SII es una herramienta digital destinada a centralizar y organizar todos los procesos académicos y administrativos de la institución. Su objetivo es que aspirantes, estudiantes, personal, docentes y administrativos interactúen con un sistema unificado para gestionar trámites, información y documentación.
          </p>
          <Link to="/modules" style={{ ...styles.button, textDecoration: 'none' }}>
            Leer más
          </Link>
        </div>
        <div style={styles.imagesGrid}>
          {images.map((src, idx) => (
            <img key={idx} src={src} alt={`SII screenshot ${idx + 1}`} style={styles.image} />
          ))}
        </div>
      </div>
    </section>
  );
}

const styles = {
  banner: {
    height: '100vh',
    width: '100%',
    backgroundColor: '#235B4E',
    color: '#fff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    boxSizing: 'border-box',
  },
  wrapper: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    maxWidth: '1200px',
    width: '100%',
    gap: '2rem',
  },
  textContainer: {
    flex: '1 1 400px',
    paddingRight: '1.5rem',
  },
  logo: {
    width: 320,
    marginBottom: '1rem',
    backgroundColor:'#235B4E'
  },
  title: {
    fontSize: '2rem',
    margin: 0,
  },
  subtitle: {
    fontSize: '1.5rem',
    margin: '0.5rem 0',
  },
  description: {
    fontSize: '1rem',
    lineHeight: 1.5,
    marginBottom: '1.5rem',
  },
  button: {
    padding: '0.55rem 1.5rem',
    fontSize: '1rem',
    border: '2px solid #000',
    background: 'transparent',
    color: '#000',
    borderRadius: 4,
    cursor: 'pointer',
  },
  imagesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gridGap: '0.5rem',
    flex: '1 1 400px',
  },
  image: {
    width: '100%',
    height: 'auto',
    borderRadius: 8,
    objectFit: 'cover',
  },
};