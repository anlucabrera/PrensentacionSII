import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ModuleToolsGrid({ tools }) {
  const nav = useNavigate();
  return (
    <div 
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
        gap: '1rem'
      }}
    >
      {tools.map(tool => (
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
          <div style={{ fontSize: '2rem' }}>{tool.icon}</div>
          <div>{tool.name}</div>
        </div>
      ))}
    </div>
  );
}
