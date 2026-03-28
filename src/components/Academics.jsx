import { useState } from 'react';
import { Download, ChevronDown, ChevronUp, BookOpen } from 'lucide-react';
import { schemes } from '../data/mitsData';
import { useApp } from '../context/AppContext';

const branches = ['CSE', 'IT', 'ME'];

export default function Academics() {
  const { userBranch } = useApp();
  const [activeBranch, setActiveBranch] = useState(userBranch && branches.includes(userBranch) ? userBranch : 'CSE');
  const [openSem, setOpenSem] = useState(null);

  const data = schemes[activeBranch];

  return (
    <section id="academics" className="section academics-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Academics</div>
          <h2 className="section-title">Schemes & <span>Syllabus</span></h2>
          <p className="section-desc">Browse semester-wise subjects for each branch. Download PDFs for offline access.</p>
        </div>

        {/* Branch Filter */}
        <div className="branch-filter">
          {branches.map(b => (
            <button key={b} className={`branch-btn${activeBranch === b ? ' active' : ''}`}
              onClick={() => { setActiveBranch(b); setOpenSem(null); }}>
              {b}
            </button>
          ))}
          <div className="branch-note">More branches coming soon</div>
        </div>

        {/* Semester Accordion */}
        <div className="sem-accordion">
          {data.semesters.map(sem => (
            <div key={sem.sem} className={`sem-item${openSem === sem.sem ? ' open' : ''}`}>
              <button className="sem-header" onClick={() => setOpenSem(openSem === sem.sem ? null : sem.sem)}>
                <div className="sem-title">
                  <span className="sem-num">Semester {sem.sem}</span>
                  <span className="sem-count">{sem.subjects.length} subjects</span>
                </div>
                <div className="sem-actions">
                  <button className="btn-download" onClick={(e) => { e.stopPropagation(); alert('PDF download coming soon!'); }}>
                    <Download size={14} /> PDF
                  </button>
                  {openSem === sem.sem ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </button>
              {openSem === sem.sem && (
                <div className="sem-body">
                  <div className="subjects-grid">
                    {sem.subjects.map((sub, i) => (
                      <div key={i} className="subject-chip">
                        <BookOpen size={14} />
                        <span>{sub}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Quick links */}
        <div className="academics-quick">
          {[
            { label: 'Download Full Scheme', icon: '📥' },
            { label: 'View Timetable', icon: '🗓️' },
            { label: 'Exam Schedule', icon: '📝' },
            { label: 'Academic Calendar', icon: '📅' },
          ].map(item => (
            <button key={item.label} className="acad-quick-btn" onClick={() => alert('Coming soon!')}>
              <span>{item.icon}</span> {item.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
