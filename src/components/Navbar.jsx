import { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Moon, Sun, Bell, Search, Menu, X, ChevronDown, GraduationCap } from 'lucide-react';
import { useApp } from '../context/AppContext';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about', mega: [
    { label: 'About MITS', path: '/about', icon: '🏛️' },
    { label: 'Leadership', path: '/about#leadership', icon: '👥' },
    { label: 'Faculty', path: '/about#faculty', icon: '👨‍🏫' },
    { label: 'Facilities', path: '/about#facilities', icon: '🏫' },
    { label: 'Alumni', path: '/about#alumni', icon: '🌟' },
    { label: 'Accreditations', path: '/about#accreditations', icon: '🏆' },
  ]},
  { label: 'Academics', path: '/academics', mega: [
    { label: 'Programs Offered', path: '/academics', icon: '📚' },
    { label: 'Schemes & Syllabus', path: '/academics#schemes', icon: '📋' },
    { label: 'Academic Calendar', path: '/academics#calendar', icon: '📅' },
    { label: 'Examination', path: '/academics#exam', icon: '📝' },
    { label: 'CGPA Calculator', path: '/academics#cgpa', icon: '🧮' },
  ]},
  { label: 'Departments', path: '/departments', mega: [
    { label: 'CSE', path: '/departments/cse', icon: '💻' },
    { label: 'IT', path: '/departments/it', icon: '🌐' },
    { label: 'Mechanical', path: '/departments/me', icon: '⚙️' },
    { label: 'Civil', path: '/departments/ce', icon: '🏗️' },
    { label: 'Electrical', path: '/departments/ee', icon: '⚡' },
    { label: 'All Departments', path: '/departments', icon: '🏛️' },
  ]},
  { label: 'Admissions', path: '/admissions' },
  { label: 'Research', path: '/research' },
  { label: 'Placements', path: '/placements' },
  { label: 'Notices', path: '/notices' },
  { label: 'Contact', path: '/contact' },
];

const suggestions = [
  { text: 'CSE Syllabus 3rd Semester', path: '/academics#schemes' },
  { text: 'Admission 2026 Procedure', path: '/admissions' },
  { text: 'Placement Statistics', path: '/placements' },
  { text: 'Faculty Directory', path: '/about#faculty' },
  { text: 'CGPA Calculator', path: '/academics#cgpa' },
  { text: 'Hostel Facilities', path: '/student-life' },
  { text: 'Research Publications', path: '/research' },
  { text: 'Contact Registrar', path: '/contact' },
];

export default function Navbar() {
  const { darkMode, setDarkMode, unreadCount, notifications, markAllRead } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [megaMenu, setMegaMenu] = useState(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 50);
  }, [searchOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const filtered = suggestions.filter(s =>
    searchQuery && s.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isHome = window.location.pathname === '/';

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : isHome ? ' hero-nav' : ' scrolled'}`}>
        <div className="container nav-inner">
          <Link to="/" className="nav-logo" onClick={() => setMobileOpen(false)}>
            <div className="logo-icon"><GraduationCap size={22} /></div>
            <div className="logo-text">
              <span className="logo-main">MITS</span>
              <span className="logo-sub">Gwalior</span>
            </div>
          </Link>

          <ul className="nav-links">
            {navItems.map(item => (
              <li key={item.label} className="nav-item"
                onMouseEnter={() => item.mega && setMegaMenu(item.label)}
                onMouseLeave={() => setMegaMenu(null)}>
                <NavLink to={item.path} end={item.path === '/'}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                  {item.label}
                  {item.mega && <ChevronDown size={13} className={`nav-chevron${megaMenu === item.label ? ' open' : ''}`} />}
                </NavLink>
                {item.mega && megaMenu === item.label && (
                  <div className="mega-menu">
                    {item.mega.map(sub => (
                      <Link key={sub.label} to={sub.path} className="mega-item" onClick={() => setMegaMenu(null)}>
                        <span className="mega-icon">{sub.icon}</span>
                        <span>{sub.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <div className="search-wrap">
              {searchOpen && (
                <div className="search-box">
                  <Search size={16} className="search-icon-inner" />
                  <input ref={searchRef} value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    onKeyDown={e => e.key === 'Escape' && setSearchOpen(false)}
                    placeholder="Search MITS..." className="search-input" />
                  {searchQuery && <button onClick={() => setSearchQuery('')} className="search-clear"><X size={14} /></button>}
                  {filtered.length > 0 && (
                    <div className="search-suggestions">
                      {filtered.map(s => (
                        <button key={s.text} className="suggestion-item"
                          onClick={() => { navigate(s.path); setSearchOpen(false); setSearchQuery(''); }}>
                          <Search size={12} /> {s.text}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
              <button className="nav-btn" onClick={() => { setSearchOpen(!searchOpen); setSearchQuery(''); }} aria-label="Search">
                {searchOpen ? <X size={18} /> : <Search size={18} />}
              </button>
            </div>

            <div className="notif-wrap">
              <button className="nav-btn" onClick={() => { setNotifOpen(!notifOpen); if (!notifOpen) markAllRead(); }} aria-label="Notifications">
                <Bell size={18} />
                {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
              </button>
              {notifOpen && (
                <div className="notif-dropdown">
                  <div className="notif-header">Notifications</div>
                  {notifications.map(n => (
                    <div key={n.id} className={`notif-item${n.read ? '' : ' unread'}`}>
                      <p>{n.text}</p><span>{n.time}</span>
                    </div>
                  ))}
                  <div className="notif-footer">
                    <Link to="/notices" onClick={() => setNotifOpen(false)}>View all notices →</Link>
                  </div>
                </div>
              )}
            </div>

            <button className="nav-btn" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle theme">
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button className="nav-btn mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMobileOpen(false)}>
          <div className="mobile-menu" onClick={e => e.stopPropagation()}>
            <div className="mobile-menu-header">
              <Link to="/" className="nav-logo" onClick={() => setMobileOpen(false)}>
                <div className="logo-icon"><GraduationCap size={20} /></div>
                <div className="logo-text">
                  <span className="logo-main" style={{ color: 'var(--primary)' }}>MITS</span>
                  <span className="logo-sub">Gwalior</span>
                </div>
              </Link>
              <button className="nav-btn" onClick={() => setMobileOpen(false)}><X size={20} /></button>
            </div>
            <div className="mobile-menu-body">
              {navItems.map(item => (
                <div key={item.label}>
                  {item.mega ? (
                    <>
                      <button className="mobile-link mobile-link-toggle"
                        onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}>
                        {item.label}
                        <ChevronDown size={16} className={mobileExpanded === item.label ? 'open' : ''} />
                      </button>
                      {mobileExpanded === item.label && (
                        <div className="mobile-sub">
                          {item.mega.map(sub => (
                            <Link key={sub.label} to={sub.path} className="mobile-sub-link" onClick={() => setMobileOpen(false)}>
                              {sub.icon} {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <NavLink to={item.path} end={item.path === '/'} className="mobile-link" onClick={() => setMobileOpen(false)}>
                      {item.label}
                    </NavLink>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
