import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import DepartmentCards from '../components/DepartmentCards';
import './DashboardPage.css';
export default function DashboardPage() {
 return <div className="dashboard-page"><Hero /><Stats /><section className="departments-section"><div className="section-heading"><div className="heading-left"><h2>Our Departments</h2><span className="coming-tag">Coming Soon</span></div><Link to="/departments" className="view-all">View All Departments <i className="bi bi-chevron-right" /></Link></div><DepartmentCards limit={5} /></section></div>;
}
