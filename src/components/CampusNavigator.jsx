export default function CampusNavigator() {
  const locations = [
    { id: 1, name: 'Main Building', icon: '🏛️', x: 45, y: 30, desc: 'Administrative offices, VC office, Auditorium' },
    { id: 2, name: 'CSE / IT Block', icon: '💻', x: 70, y: 25, desc: 'Computer labs, classrooms, faculty rooms' },
    { id: 3, name: 'Library', icon: '📚', x: 30, y: 50, desc: 'Central library with 50,000+ books & e-resources' },
    { id: 4, name: 'Mechanical Block', icon: '⚙️', x: 60, y: 60, desc: 'Workshops, labs, design studio' },
    { id: 5, name: 'Hostel (Boys)', icon: '🏠', x: 20, y: 70, desc: 'Boys hostel with 500+ capacity' },
    { id: 6, name: 'Hostel (Girls)', icon: '🏡', x: 80, y: 70, desc: 'Girls hostel with 300+ capacity' },
    { id: 7, name: 'Sports Complex', icon: '🏟️', x: 50, y: 80, desc: 'Cricket ground, basketball, indoor sports' },
    { id: 8, name: 'Canteen', icon: '🍽️', x: 40, y: 60, desc: 'Main canteen & food court' },
  ];

  return (
    <section id="campus" className="section campus-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Campus</div>
          <h2 className="section-title">Campus <span>Navigator</span></h2>
          <p className="section-desc">Explore key locations across the MITS campus.</p>
        </div>

        <div className="campus-grid">
          <div className="campus-map">
            <div className="map-bg">
              <div className="map-label">MITS Campus — Gola Ka Mandir, Gwalior</div>
              {locations.map(loc => (
                <div key={loc.id} className="map-pin" style={{ left: `${loc.x}%`, top: `${loc.y}%` }}>
                  <div className="pin-icon">{loc.icon}</div>
                  <div className="pin-tooltip">
                    <strong>{loc.name}</strong>
                    <p>{loc.desc}</p>
                  </div>
                </div>
              ))}
              {/* Roads */}
              <svg className="map-roads" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 10 50 Q 50 20 90 50" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" strokeDasharray="3,2"/>
                <path d="M 50 10 L 50 90" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" strokeDasharray="3,2"/>
                <path d="M 10 70 L 90 70" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" strokeDasharray="3,2"/>
              </svg>
            </div>
          </div>

          <div className="campus-list">
            <h3 className="campus-list-title">Key Locations</h3>
            {locations.map(loc => (
              <div key={loc.id} className="campus-item">
                <span className="campus-item-icon">{loc.icon}</span>
                <div>
                  <strong>{loc.name}</strong>
                  <p>{loc.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
