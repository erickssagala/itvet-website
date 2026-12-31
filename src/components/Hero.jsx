import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import heroAnimals from '../assets/hero-animals.webp';
import { slides } from '../data/siteData';

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const current = slides[slide];
  return <section className="hero">
    <div className="hero-copy"><h1>{current.first}<br />{current.second}<span>{current.accent}</span></h1><p>{current.sub}</p>
      <div className="hero-buttons"><Link to="/solutions" className="btn-primary-custom">Explore Our Solutions <i className="bi bi-chevron-right" /></Link><Link to="/about" className="btn-outline-custom">Learn More</Link></div>
    </div>
    <div className="hero-art" style={{ backgroundImage: `url(${heroAnimals})` }} aria-label="Farm animals and digital veterinary technology" role="img" />
    <div className="hero-dots" aria-label="Hero slides">{slides.map((item, index) => <button key={item.first} className={slide === index ? 'selected' : ''} onClick={() => setSlide(index)} aria-label={`Show slide ${index + 1}`} />)}</div>
  </section>;
}
