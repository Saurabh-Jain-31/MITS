import { GraduationCap, Globe, Share2, ExternalLink, ArrowUp, Mail } from 'lucide-react';

const links = {
  'Quick Links': ['Home', 'About', 'Academics', 'Departments', 'Resources', 'Contact'],
  'Academics': ['Schemes & Syllabus', 'Timetable', 'Exam Schedule', 'Results', 'Academic Calendar'],
  'Resources': ['Previous Year Questions', 'Notes', 'Lab Manuals', 'Placement Guide', 'CGPA Calculator'],
};

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon"><GraduationCap size={22} /></div>
              <div>
                <span className="logo-main">MITS</span>
                <span className="logo-sub">Gwalior</span>
              </div>
            </div>
            <p className="footer-desc">
              Madhav Institute of Technology & Science — A premier Deemed University
              committed to excellence in technical education since 1957.
            </p>
            <div className="footer-socials">
              {[
                { icon: <Globe size={18} />, href: 'https://web.mitsgwalior.in', label: 'Website' },
                { icon: <Share2 size={18} />, href: '#', label: 'Social' },
                { icon: <Mail size={18} />, href: 'mailto:vicechancellor@mitsgwalior.in', label: 'Email' },
                { icon: <ExternalLink size={18} />, href: '#', label: 'Portal' },
              ].map(s => (
                <a key={s.label} href={s.href} className="social-link" aria-label={s.label}>{s.icon}</a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title} className="footer-col">
              <h4 className="footer-col-title">{title}</h4>
              <ul>
                {items.map(item => (
                  <li key={item}>
                    <a href="#" onClick={(e) => { e.preventDefault(); scrollTo(item === 'Home' ? 'home' : item.toLowerCase().replace(/ /g, '-')); }}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 MITS Gwalior. Redesigned for students, by students.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>

      {/* Scroll to top */}
      <button className="scroll-top-btn" onClick={scrollTop} aria-label="Scroll to top">
        <ArrowUp size={18} />
      </button>
    </footer>
  );
}
