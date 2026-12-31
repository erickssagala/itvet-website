import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Footer from './components/Footer';
import DashboardPage from './pages/DashboardPage';
import DepartmentsPage from './pages/DepartmentsPage';
import SolutionsPage from './pages/SolutionsPage';
import ResourcesPage from './pages/ResourcesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import './styles/global.css';
import './styles/layout.css';

function SiteLayout() {
 const [menuOpen, setMenuOpen] = useState(false);
 const location = useLocation();
 useEffect(() => { setMenuOpen(false); window.scrollTo({top:0, behavior:'smooth'}); }, [location.pathname, location.search]);
 return <div className="app-shell"><Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} /><main className="main-area"><Topbar onMenu={() => setMenuOpen(value => !value)} /><div className="page-content"><Routes><Route path="/" element={<DashboardPage />} /><Route path="/departments" element={<DepartmentsPage />} /><Route path="/solutions" element={<SolutionsPage />} /><Route path="/resources" element={<ResourcesPage />} /><Route path="/about" element={<AboutPage />} /><Route path="/contact" element={<ContactPage />} /><Route path="*" element={<DashboardPage />} /></Routes><Footer /></div></main></div>;
}
export default function App() { return <HashRouter><SiteLayout /></HashRouter>; }
