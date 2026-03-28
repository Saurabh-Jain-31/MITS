import { useState } from 'react';
import { Users, BookOpen, ArrowRight } from 'lucide-react';
import { departments } from '../data/mitsData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Departments() {
  const [hovered, setHovered] = useState(null);
  const gridRef = useScrollReveal();

  return (
    <section id="departments" className="section departments-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Departments</div>
          <h2 className="section-title">Academic <span>Departments</span></h2>
          <p className="section-desc">Explore our diverse range of engineering and management programs.</p>
        </div>

        <div className="dept-grid reveal" ref={gridRef}>
          {departments.map(dept => (
            <div
              key={dept.id}
              className={`dept-card${hovered === dept.id ? ' hovered' : ''}`}
              onMouseEnter={() => setHovered(dept.id)}
              onMouseLeave={() => setHovered(null)}
              style={{ '--dept-color': dept.color }}
            >
              <div className="dept-icon-wrap">
                <span className="dept-icon">{dept.icon}</span>
              </div>
              <div className="dept-info">
                <div className="dept-short">{dept.short}</div>
                <h3 className="dept-name">{dept.name}</h3>
                <div className="dept-meta">
                  <span><Users size={13} /> {dept.students} students</span>
                  <span><BookOpen size={13} /> {dept.faculty} faculty</span>
                </div>
                <div className="dept-est">Est. {dept.established}</div>
              </div>
              <div className="dept-arrow">
                <ArrowRight size={16} />
              </div>
              <div className="dept-bar" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
