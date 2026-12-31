import React from 'react';
import { stats } from '../data/siteData';
export default function Stats() { return <section className="stats-grid" aria-label="Platform statistics">{stats.map(item => <article className={`stat-card ${item.tone}`} key={item.label}><div className="stat-icon"><i className={`bi ${item.icon}`} /></div><div><strong>{item.value}</strong><span>{item.label}</span></div></article>)}</section>; }
