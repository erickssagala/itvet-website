import React from 'react';
import { Link } from 'react-router-dom';
import { departments } from '../data/siteData';
export default function DepartmentCards({ limit }) {
  const visible = limit ? departments.slice(0, limit) : departments;
  return <div className="department-grid">{visible.map(item => <Link to="/departments" key={item.title} className={`department-card ${item.tone}`}><i className={`department-icon bi ${item.icon}`} /><h3>{item.title}</h3><p>{item.description}</p><span className="card-coming"><i className="bi bi-clock" /> Coming Soon</span></Link>)}</div>;
}
