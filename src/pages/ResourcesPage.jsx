import React from 'react';
import { resources } from '../data/siteData';
import './ResourcesPage.css';
export default function ResourcesPage() { return <section className="content-page resources-page"><div className="page-intro"><span className="eyebrow">KNOWLEDGE & UPDATES</span><h1>Resources</h1><p>Information, perspectives and learning resources on animal health and technology.</p></div><div className="resource-list">{resources.map((item, index) => <article className="resource-card" key={item.title}><div className="resource-number">0{index + 1}</div><div><span className="resource-type">{item.type}</span><h2>{item.title}</h2><p>{item.description}</p></div><span className="resource-coming">Coming soon</span></article>)}</div></section>; }
