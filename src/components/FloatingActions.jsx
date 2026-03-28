import { useState } from 'react';
import { Zap, BookOpen, Calculator, Bookmark, Bell, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function FloatingActions() {
  const [open, setOpen] = useState(false);
  const { bookmarks } = useApp();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  const actions = [
    { icon: <BookOpen size={18} />, label: 'Syllabus', target: 'academics', color: '#1a237e' },
    { icon: <Calculator size={18} />, label: 'CGPA Calc', target: 'tools', color: '#00897b' },
    { icon: <Bookmark size={18} />, label: `Saved (${bookmarks.length})`, target: 'resources', color: '#ff6f00' },
    { icon: <Bell size={18} />, label: 'Notices', target: 'announcements', color: '#e53935' },
  ];

  return (
    <div className="floating-actions">
      {open && (
        <div className="fab-menu">
          {actions.map(a => (
            <button key={a.label} className="fab-item" onClick={() => scrollTo(a.target)}
              style={{ '--fab-color': a.color }}>
              <span className="fab-icon">{a.icon}</span>
              <span className="fab-label">{a.label}</span>
            </button>
          ))}
        </div>
      )}
      <button className={`fab-main${open ? ' open' : ''}`} onClick={() => setOpen(!open)} aria-label="Quick actions">
        {open ? <X size={22} /> : <Zap size={22} />}
      </button>
    </div>
  );
}
