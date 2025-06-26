import React from 'react';
import Navbar from '../components/Navbar';
import Section from '../components/Section';
import Carousel from '../components/Carousel';
import ModuleToolsGrid from '../components/ModuleToolsGrid';
import { modules } from '../data/modules';
import { tools } from '../data/tools';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div 
      style={{
        scrollSnapType: 'y mandatory',
        overflowY: 'auto',
        height: '100vh'
      }}
    >
      <Navbar />

      {/* Sección Héroe o Intro */}
      <Section id="hero" bgImage="/campus-universitario-2000x1200.jpg">
  <div style={{ 
    maxWidth: '1000px', 
    margin: '0 auto', 
    textAlign: 'center',
    padding: '2rem 1rem',
    backgroundColor: 'rgba(255,255,255,0.6)', 
    borderRadius: '12px' 
  }}>
    <h1 style={{ 
      color: '#000', 
      fontSize: '4rem', 
      marginBottom: '1rem' 
    }}>
      Sistema Integral de Información
    </h1>
    <p style={{ 
      color: '#000',
      fontSize: '1.25rem',
      textAlign: 'justify',
      margin: '0 auto' 
    }}>
      El SII es una herramienta digital destinada a centralizar y organizar todos los procesos académicos y administrativos de la institución. Su objetivo es que aspirantes, estudiantes, personal, docentes y administrativos interactúen con un sistema unificado para gestionar trámites, información y documentación.
    </p>
  </div>
</Section>


      {/* Sección de Módulos (tu carousel) */}
      <Section id="modulos" bgColor="#fafafa">
        <Carousel slides={modules} />
      </Section>

      {/* Sección por cada módulo: título + grid de herramientas */}
      {modules.map(mod => (
        <Section 
          key={mod.id} 
          id={mod.id} 
          bgColor={mod.bgColor || '#fff'}
        >
          <div style={{ width: '80%', textAlign: 'center' }}>
            <h2 style={{ fontSize: '3rem' }}>{mod.title}</h2>
            <p style={{ marginBottom: '2rem' }}>{mod.description}</p>
            <ModuleToolsGrid 
              tools={tools.filter(t => t.moduleId === mod.id)} 
            />
          </div>
        </Section>
      ))}

      <Footer />
    </div>
  );
}
