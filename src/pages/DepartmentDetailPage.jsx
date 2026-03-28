import { useParams, Link } from 'react-router-dom';
import { Users, BookOpen, ArrowLeft, Mail, Phone } from 'lucide-react';
import PageHero from '../components/PageHero';
import { departments, faculty, schemes } from '../data/mitsData';

export default function DepartmentDetailPage() {
  const { id } = useParams();
  const dept = departments.find(d => d.id === id);

  if (!dept) return (
    <div className="container" style={{ padding: '120px 24px', textAlign: 'center' }}>
      <h2>Department not found</h2>
      <Link to="/departments" className="btn btn-primary" style={{ marginTop: 16, display: 'inline-flex' }}>← Back to Departments</Link>
    </div>
  );

  const deptFaculty = faculty.filter(f => f.dept === dept.short);
  const deptScheme = schemes[dept.short];

  const labs = {
    cse: ['Programming Lab', 'Data Structures Lab', 'DBMS Lab', 'Networks Lab', 'AI/ML Lab', 'Cloud Computing Lab', 'Cyber Security Lab', 'Project Lab'],
    it: ['Web Technologies Lab', 'Software Engineering Lab', 'Network Security Lab', 'IoT Lab', 'Data Science Lab', 'Mobile App Lab'],
    me: ['Fluid Mechanics Lab', 'Thermodynamics Lab', 'Manufacturing Lab', 'CAD/CAM Lab', 'Metrology Lab', 'Robotics Lab', 'Automobile Lab'],
    ce: ['Structural Analysis Lab', 'Geotechnical Lab', 'Surveying Lab', 'Concrete Lab', 'Environmental Lab', 'Transportation Lab'],
    ee: ['Electrical Machines Lab', 'Power Electronics Lab', 'Control Systems Lab', 'Power Systems Lab', 'Measurement Lab'],
    ec: ['Electronics Lab', 'VLSI Lab', 'Microprocessor Lab', 'Communication Lab', 'Embedded Systems Lab', 'Signal Processing Lab'],
  };

  const deptLabs = labs[id] || ['Research Lab', 'Project Lab', 'Seminar Hall'];

  return (
    <div className="dept-detail-page">
      <PageHero
        title={dept.name}
        subtitle={dept.desc}
        breadcrumbs={[{ label: 'Departments', path: '/departments' }, { label: dept.short }]}
        bg="blue"
      />

      <div className="container page-container">

        {/* Overview Cards */}
        <div className="dept-overview-cards">
          {[
            { label: 'Students', value: dept.students + '+', icon: '🎓' },
            { label: 'Faculty', value: dept.faculty + '+', icon: '👨‍🏫' },
            { label: 'Established', value: dept.established, icon: '📅' },
            { label: 'HOD', value: dept.hod, icon: '👤' },
          ].map(c => (
            <div key={c.label} className="dept-ov-card" style={{ '--dc': dept.color }}>
              <span className="dept-ov-icon">{c.icon}</span>
              <strong>{c.value}</strong>
              <span>{c.label}</span>
            </div>
          ))}
        </div>

        {/* About Department */}
        <section className="page-section">
          <h2 className="page-section-title">About the Department</h2>
          <div className="dept-about-grid">
            <div>
              <p className="dept-about-text">{dept.desc}</p>
              <p className="dept-about-text">The department offers state-of-the-art laboratories, experienced faculty, and strong industry connections. Students benefit from regular workshops, seminars, guest lectures, and industrial visits that bridge the gap between academia and industry.</p>
              <p className="dept-about-text">The department has produced numerous successful alumni who are working in top companies and research institutions worldwide. With a focus on both theoretical knowledge and practical skills, graduates are well-prepared for industry and higher studies.</p>
            </div>
            <div className="dept-programs-box">
              <h3>Programs Offered</h3>
              <ul>
                <li>✅ B.E. in {dept.name} (4 Years)</li>
                {['CSE', 'IT', 'ME', 'EE', 'CE', 'EC'].includes(dept.short) && <li>✅ M.Tech. (2 Years)</li>}
                <li>✅ Ph.D. Program</li>
              </ul>
              <h3 style={{ marginTop: 20 }}>Key Highlights</h3>
              <ul>
                <li>🏆 NBA Accredited Program</li>
                <li>💻 Modern Labs & Equipment</li>
                <li>🤝 Industry Collaborations</li>
                <li>🔬 Active Research Groups</li>
                <li>🌐 International Tie-ups</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Syllabus */}
        {deptScheme && (
          <section className="page-section">
            <h2 className="page-section-title">Curriculum Overview</h2>
            <div className="dept-sem-grid">
              {deptScheme.semesters.map(sem => (
                <div key={sem.sem} className="dept-sem-card" style={{ '--dc': dept.color }}>
                  <div className="dept-sem-header">Semester {sem.sem}</div>
                  <ul>
                    {sem.subjects.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Labs */}
        <section className="page-section">
          <h2 className="page-section-title">Laboratories & Facilities</h2>
          <div className="labs-grid">
            {deptLabs.map((lab, i) => (
              <div key={i} className="lab-card" style={{ '--dc': dept.color }}>
                <span className="lab-icon">🔬</span>
                <span>{lab}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Faculty */}
        {deptFaculty.length > 0 && (
          <section className="page-section">
            <h2 className="page-section-title">Faculty Members</h2>
            <div className="dept-faculty-grid">
              {deptFaculty.map(f => (
                <div key={f.id} className="dept-faculty-card">
                  <div className="faculty-avatar" style={{ background: dept.color + '20', color: dept.color }}>
                    {f.name.split(' ').pop()[0]}
                  </div>
                  <h3>{f.name}</h3>
                  <p className="faculty-desig">{f.designation}</p>
                  <p className="faculty-qual">{f.qualification}</p>
                  <p className="faculty-spec">{f.specialization}</p>
                  <a href={`mailto:${f.email}`} className="faculty-email"><Mail size={13} /> {f.email}</a>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="dept-back-link">
          <Link to="/departments" className="btn btn-outline"><ArrowLeft size={16} /> All Departments</Link>
        </div>

      </div>
    </div>
  );
}
