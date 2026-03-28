import { useState, useEffect, useRef } from 'react';
import { Moon, Sun, Bell, Search, Menu, X, ChevronDown, GraduationCap } from 'lucide-react';
import { useApp } from '../context/AppContext';

const megaMenuData = {
  Academics: [
    { label: 'Schemes & Syllabus', target: 'academics', icon: '📚' },
    { label: 'Academic Calendar', target: 'timeline', icon: '📅' },
    { label: 'Examination', target: 'announcements', icon: '📝' },
    { label: 'CGPA Calculator', target: 'tools', icon: '🧮' },
  ],
  Departments: [
    { label: 'CSE', target: 'departments', icon: '💻' },
    { label: 'IT', target: 'departments', icon: '🌐' },
    { label: 'Mechanical', target: 'departments', icon: '⚙️' },
    { label: 'Civil', target: 'departments', icon: '🏗️' },
    { label: 'Electrical', target: 'departments', icon: '⚡' },
    { label: 'Electronics', target: 'departments', icon: '📡' },
  ],
};

const navItems = ['Home', 'About', 'Academics', 'Departments', 'Resources', 'Notices', 'Contact'];

const scrollTo = (id) => {
  const map = { home: 'home', about: 'about', academics: 'academics', departments: 'departments', resources: 'resources', notices: 'announcements', contact: 'contact' };
  document.getElementById(map[id.toLowerCase()] || id)?.scrollIntoView({ behavior: 'smooth' });
};

export default function Navbar() {
  const { darkMode, setDarkMode, unreadCount, notifications, markAllRead } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [megaMenu, setMegaMenu] = useState(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 50);
  }, [searchOpen]);

  const suggestions = [
    '3rd sem syllabus CSE', 'Timetable IT 5th sem', 'Previous year questions',
    'Placement preparation', 'CGPA calculator', 'Exam schedule 2026',
  ].filter(s => searchQuery && s.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleNav = (item) => {
    scrollTo(item);
    setMobileOpen(false);
    setMegaMenu(null);
  };

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ' hero-nav'}`}>
        <div className="container nav-inner">

          {/* Logo */}
          <button className="nav-logo" onClick={() => scrollTo('home')}>
            <div className="logo-icon"><GraduationCap size={22} /></div>
            <div className="logo-text">
              <span className="logo-main">MITS</span>
              <span className="logo-sub">Gwalior</span>
            </div>
          </button>

          {/* Desktop Links */}
          <ul className="nav-links">
            {navItems.map(item => (
              <li key={item} className="nav-item"
                onMouseEnter={() => megaMenuData[item] && setMegaMenu(item)}
                onMouseLeave={() => setMegaMenu(null)}>
                <button className="nav-link" onClick={() => handleNav(item)}>
                  {item}
                  {megaMenuData[item] && (
                    <ChevronDown size={13} className={`nav-chevron${megaMenu === item ? ' open' : ''}`} />
                  )}
                </button>
                {megaMenuData[item] && megaMenu === item && (
                  <div className="mega-menu">
                    {megaMenuData[item].map(sub => (
                      <button key={sub.label} className="mega-item"
                        onClick={() => { scrollTo(sub.target); setMegaMenu(null); }}>
                        <span className="mega-icon">{sub.icon}</span>
                        <span>{sub.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="nav-actions">

            {/* Search */}
            <div className="search-wrap">
              {searchOpen && (
                <div className="search-box">
                  <Search size={16} className="search-icon-inner" />
                  <input ref={searchRef} value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    onKeyDown={e => e.key === 'Escape' && setSearchOpen(false)}
                    placeholder="Search syllabus, notes, exams..."
                    className="search-input" />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="search-clear"><X size={14} /></button>
                  )}
                  {suggestions.length > 0 && (
                    <div className="search-suggestions">
                      {suggestions.map(s => (
                        <button key={s} className="suggestion-item"
                          onClick={() => { setSearchQuery(s); setSearchOpen(false); }}>
                          <Search size={12} /> {s}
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

            {/* Notifications */}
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
                </div>
              )}
            </div>

            {/* Dark mode */}
            <button className="nav-btn" onClick={() => setDarkMode(!darkMode)} aria-label="Toggle theme">
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile toggle */}
            <button className="nav-btn mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="mobile-menu">
          {navItems.map(item => (
            <button key={item} className="mobile-link" onClick={() => handleNav(item)}>
              {item}
            </button>
          ))}
        </div>
      )}
    </>
  );
}
