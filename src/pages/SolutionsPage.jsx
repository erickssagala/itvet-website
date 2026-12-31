import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { solutions } from '../data/siteData';
import './SolutionsPage.css';
export default function SolutionsPage() {
 const [params] = useSearchParams(); const query = (params.get('search') || '').toLowerCase();
 const filtered = solutions.filter(item => `${item.title} ${item.category} ${item.description}`.toLowerCase().includes(query));
 return <section className="content-page solutions-page"><div className="page-intro"><span className="eyebrow">OUR DIGITAL ECOSYSTEM</span><h1>Solutions</h1><p>Technology designed to address practical challenges across animal health, production and distribution.</p></div>{query && <p className="search-result-label">Showing results for “{params.get('search')}”</p>}<div className="solution-grid">{filtered.map(item => <article className="solution-card" key={item.title}><div className="solution-icon"><i className={`bi ${item.icon}`} /></div><span className="solution-category">{item.category}</span><h2>{item.title}</h2><p>{item.description}</p><span className="solution-status">{item.status}</span></article>)}</div>{filtered.length === 0 && <div className="empty-state">No matching solutions found. Try another search term.</div>}<div className="page-cta"><h2>Have a challenge we can help solve?</h2><p>Tell us about the needs of your organisation or the animal industry.</p><Link to="/contact" className="btn-primary-custom">Contact Us <i className="bi bi-arrow-right" /></Link></div></section>;
}
