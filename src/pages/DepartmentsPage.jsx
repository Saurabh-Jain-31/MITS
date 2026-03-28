import { Link } from 'react-router-dom';
import { Users, BookOpen, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import { departments } from '../data/mitsData';

export default function DepartmentsPage() {
  return (
    <div className="departments-page">
      <PageHero
        title="Departments"
        subtitle="15+ departments offering cutting-edge programs in engineering, technology, architecture, and management."
        breadcrumbs={[{ label: 'Departments' }]}
        bg="purple"
      />
      <div className="container page-container">
        <div className="dept-page-grid">
          {departments.map(dept => (
            <Link key={dept.id} to={`/departments/${dept.id}`} className="dept-page-card" style={{ '--dc': dept.color }}>
              <div className="dept-page-icon-wrap">
                <span>{dept.icon}</span>
              </div>
              <div className="dept-page-body">
                <div className="dept-page-short">{dept.short}</div>
                <h3 className="dept-page-name">{dept.name}</h3>
                <p className="dept-page-desc">{dept.desc}</p>
                <div className="dept-page-meta">
                  <span><Users size={13} /> {dept.students} students</span>
                  <span><BookOpen size={13} /> {dept.faculty} faculty</span>
                  <span>Est. {dept.established}</span>
                </div>
                <div className="dept-page-hod">HOD: {dept.hod}</div>
              </div>
              <div className="dept-page-arrow"><ArrowRight size={18} /></div>
              <div className="dept-page-bar" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
