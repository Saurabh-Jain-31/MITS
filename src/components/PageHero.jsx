import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHero({ title, subtitle, breadcrumbs = [], bg = 'default' }) {
  return (
    <div className={`page-hero page-hero-${bg}`}>
      <div className="page-hero-bg">
        <div className="page-hero-orb orb-a" />
        <div className="page-hero-orb orb-b" />
        <div className="page-hero-grid" />
      </div>
      <div className="container page-hero-content">
        {breadcrumbs.length > 0 && (
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/" className="bc-link">Home</Link>
            {breadcrumbs.map((bc, i) => (
              <span key={i} className="bc-item">
                <ChevronRight size={14} />
                {bc.path ? <Link to={bc.path} className="bc-link">{bc.label}</Link> : <span className="bc-current">{bc.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <h1 className="page-hero-title">{title}</h1>
        {subtitle && <p className="page-hero-subtitle">{subtitle}</p>}
      </div>
    </div>
  );
}
