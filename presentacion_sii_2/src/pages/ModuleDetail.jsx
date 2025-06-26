// src/pages/ModuleDetail.jsx
[/*import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { modules } from '../data/modules';
import { tools }   from '../data/tools';

export default function ModuleDetail() {
  const { moduleId } = useParams();
  const nav = useNavigate();
  const module = modules.find(m => m.id === moduleId);

  if (!module) return <p>Módulo no encontrado.</p>;

  const moduleTools = tools.filter(t => t.moduleId === moduleId);

  return (
    <div style={{ padding: '2rem' }}>
      <button onClick={()=> nav(-1)}>← Volver</button>
      <h1>{module.title}</h1>
      <p>{module.description}</p>
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
          gap: '1rem',
          marginTop: '2rem'
        }}
      >
        {moduleTools.map(tool => (
          <div 
            key={tool.id}
            onClick={()=> nav(`/tools/${tool.id}`)}
            style={{
              padding: '1rem',
              borderRadius: '0.5rem',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              cursor: 'pointer',
              textAlign: 'center'
            }}
          >
            <img src={tool.image} alt={tool.name} style={{ maxWidth: '100%', height: '6rem', objectFit: 'contain' }} />
            <h3 color='#000'>{tool.name}</h3>
            <p style={{ fontSize: '0.9rem' }}>{tool.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}*/}
