// src/pages/ToolDetail.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { tools } from '../data/tools';

export default function ToolDetail() {
  const { toolId } = useParams();
  const tool = tools.find(t => t.id === toolId);

  if (!tool) return <p>Herramienta no encontrada.</p>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1>{tool.name}</h1>
      <p>ID: {tool.id}</p>
      {/* aquí pon la UI específica de cada herramienta */}
    </div>
  );
}
