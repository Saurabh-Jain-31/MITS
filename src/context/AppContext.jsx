import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('mits-theme') === 'dark');
  const [userBranch, setUserBranch] = useState(() => localStorage.getItem('mits-branch') || '');
  const [userSem, setUserSem] = useState(() => localStorage.getItem('mits-sem') || '');
  const [bookmarks, setBookmarks] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mits-bookmarks') || '[]'); } catch { return []; }
  });
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'End Semester Exam schedule released', read: false, time: '2h ago' },
    { id: 2, text: 'Placement drive registration open', read: false, time: '5h ago' },
    { id: 3, text: 'INNOVATE 2026 registrations open', read: true, time: '1d ago' },
  ]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('mits-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => { localStorage.setItem('mits-branch', userBranch); }, [userBranch]);
  useEffect(() => { localStorage.setItem('mits-sem', userSem); }, [userSem]);
  useEffect(() => { localStorage.setItem('mits-bookmarks', JSON.stringify(bookmarks)); }, [bookmarks]);

  const toggleBookmark = (item) => {
    setBookmarks(prev => {
      const exists = prev.find(b => b.id === item.id && b.type === item.type);
      return exists ? prev.filter(b => !(b.id === item.id && b.type === item.type)) : [...prev, item];
    });
  };

  const isBookmarked = (id, type) => bookmarks.some(b => b.id === id && b.type === type);

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider value={{
      darkMode, setDarkMode,
      userBranch, setUserBranch,
      userSem, setUserSem,
      bookmarks, toggleBookmark, isBookmarked,
      notifications, markAllRead, unreadCount,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
