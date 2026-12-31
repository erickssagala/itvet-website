import React from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../assets/itvet-logo.webp';

const navItems = [
  { label: 'Dashboard', path: '/', icon: 'bi-house-door' },
  { label: 'Departments', path: '/departments', icon: 'bi-layers', expandable: true },
  { label: 'Solutions', path: '/solutions', icon: 'bi-grid' },
  { label: 'Resources', path: '/resources', icon: 'bi-book-open' },
  { label: 'About Us', path: '/about', icon: 'bi-info-circle' },
  { label: 'Contact Us', path: '/contact', icon: 'bi-envelope' },
];

export default function Sidebar({ open, onClose }) {
  return <>
    {open && <button className="sidebar-backdrop" aria-label="Close navigation" onClick={onClose} />}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <NavLink to="/" className="brand" onClick={onClose}><img src={logo} alt="iTVet Technologies" /></NavLink>
      <nav className="side-nav" aria-label="Main navigation">
        {navItems.map(item => <NavLink key={item.path} to={item.path} end={item.path === '/'} onClick={onClose} className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <i className={`bi ${item.icon}`} /><span>{item.label}</span>{item.expandable && <i className="bi bi-chevron-down nav-chevron" />}
        </NavLink>)}
      </nav>
      <div className="sidebar-promo"><div className="promo-paw"><i className="bi bi-paw-fill" /></div><strong>Transforming<br />Animal Health<br />with Technology</strong><span className="promo-swoosh" /></div>
    </aside>
  </>;
}
