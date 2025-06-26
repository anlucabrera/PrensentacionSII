import React from 'react';
import { Link } from 'react-scroll';
import { modules } from '../data/modules';

export default function Navbar() {
  return (
    <nav style={{
      position: 'fixed', top: 0, width: '100%', zIndex: 10,
      display: 'flex', justifyContent: 'center', gap: '1rem',
      background: 'rgba(255,255,255,0.8)'
    }}>
      {modules.map(m => (
        <Link 
          key={m.id}
          to={m.id}
          spy={true}
          smooth={true}
          offset={-70}
          duration={500}
        >
          {m.title}
        </Link>
      ))}
    </nav>
  );
}
