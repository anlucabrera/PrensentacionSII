import React from 'react';
import { Element } from 'react-scroll';

export default function Section({ id, bgImage, bgColor, children }) {
  const style = {
    minHeight: '100vh',
    background: bgImage 
      ? `url(${bgImage}) center/cover no-repeat` 
      : bgColor,
    scrollSnapAlign: 'start',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  return (
    <Element name={id}>
      <section style={style}>
        {children}
      </section>
    </Element>
  );
}
