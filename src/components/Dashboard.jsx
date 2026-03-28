import { useState } from 'react';
import { User, ChevronRight, BookOpen, Bell, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { schemes, announcements, resources } from '../data/mitsData';

const branches = ['CSE', 'IT', 'ME'];
const semesters = ['1', '2', '3', '4', '5', '6', '7', '8'];

export default function Dashboard() {
  const { userBranch, setUserBranch, userSem, setUserSem } = useApp();
  const [setup, setSetup] = useState(!userBranch || !userSem);

  const semData = userBranch && userSem && schemes[userBranch]
    ? schemes[userBranch].semesters.find(s => s.sem === parseInt(userSem))
    : null;

  const relevantNotices = announcements.slice(0, 3);
  const relevantResources = resources.filter(r =>
    r.branch === userBranch || r.branch === 'All'
  ).slice(0, 3);

  if (setup) {
    return (
      <section id="dashboard" className="section dashboard-section">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">My Dashboard</div>
            <h2 className="section-title">Personalize Your <span>Experience</span></h2>
            <p className="section-desc">Select your branch and semester to get a tailored view.</p>
          </div>
          <div className="setup-card">
            <div className="setup-icon"><User size={40} /></div>
            <h3>Set Up Your Profile</h3>
            <p>Choose your branch and semester to see relevant subjects, notices, and resources.</p>
            <div className="setup-fields">
              <div className="setup-field">
                <label>Branch</label>
                <div className="setup-options">
                  {branches.map(b => (
                    <button key={b} className={`setup-opt${userBranch === b ? ' active' : ''}`}
                      onClick={() => setUserBranch(b)}>{b}</button>
                  ))}
                </div>
              </div>
              <div className="setup-field">
                <label>Semester</label>
                <div className="setup-options">
                  {semesters.map(s => (
                    <button key={s} className={`setup-opt${userSem === s ? ' active' : ''}`}
                      onClick={() => setUserSem(s)}>Sem {s}</button>
                  ))}
                </div>
              </div>
            </div>
            <button className="btn btn-primary" disabled={!userBranch || !userSem}
              onClick={() => setSetup(false)}>
              Go to Dashboard <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="dashboard" className="section dashboard-section">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <div className="section-tag">My Dashboard</div>
            <h2 className="section-title">
              {userBranch} — Semester <span>{userSem}</span>
            </h2>
          </div>
          <button className="btn btn-outline" onClick={() => setSetup(true)}>
            Change Branch/Sem
          </button>
        </div>

        <div className="dashboard-grid">
          {/* Subjects */}
          <div className="dash-card subjects-card">
            <div className="dash-card-header">
              <BookOpen size={18} /> <span>Your Subjects</span>
            </div>
            {semData ? (
              <ul className="dash-subjects">
                {semData.subjects.map((sub, i) => (
                  <li key={i} className="dash-subject">
                    <span className="sub-num">{i + 1}</span>
                    <span>{sub}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="dash-empty">No data for this semester yet.</p>
            )}
          </div>

          {/* Notices */}
          <div className="dash-card notices-card">
            <div className="dash-card-header">
              <Bell size={18} /> <span>Latest Notices</span>
            </div>
            <ul className="dash-notices">
              {relevantNotices.map(n => (
                <li key={n.id} className="dash-notice">
                  <span className={`notice-dot dot-${n.tagColor}`} />
                  <div>
                    <p>{n.title}</p>
                    <span>{n.date}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div className="dash-card resources-card">
            <div className="dash-card-header">
              <FileText size={18} /> <span>Relevant Resources</span>
            </div>
            <ul className="dash-resources">
              {relevantResources.map(r => (
                <li key={r.id} className="dash-resource">
                  <span className="res-icon">📄</span>
                  <div>
                    <p>{r.title}</p>
                    <span>{r.category} · {r.size}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
