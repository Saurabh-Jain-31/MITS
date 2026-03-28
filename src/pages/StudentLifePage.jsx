import PageHero from '../components/PageHero';

export default function StudentLifePage() {
  return (
    <div className="student-life-page">
      <PageHero
        title="Student Life"
        subtitle="Life at MITS goes beyond classrooms — vibrant clubs, sports, fests, and a thriving campus community."
        breadcrumbs={[{ label: 'Student Life' }]}
        bg="purple"
      />
      <div className="container page-container">

        {/* Clubs */}
        <section className="page-section">
          <h2 className="page-section-title">Student Clubs & Societies</h2>
          <div className="clubs-grid">
            {[
              { name: 'Coding Club', icon: '💻', desc: 'Competitive programming, hackathons, and open-source contributions. 200+ active members.' },
              { name: 'Robotics Club', icon: '🤖', desc: 'Build and program robots for national competitions. Participated in Robocon 2025.' },
              { name: 'E-Cell (Entrepreneurship)', icon: '🚀', desc: 'Startup incubation, pitch competitions, and mentorship from industry leaders.' },
              { name: 'IEEE Student Branch', icon: '📡', desc: 'Technical workshops, paper presentations, and IEEE conferences participation.' },
              { name: 'Cultural Club', icon: '🎭', desc: 'Dance, drama, music, and art. Organizes annual cultural fest UTSAV.' },
              { name: 'Photography Club', icon: '📸', desc: 'Photography workshops, exhibitions, and campus documentation.' },
              { name: 'NSS (National Service Scheme)', icon: '🤝', desc: 'Community service, blood donation camps, and social awareness programs.' },
              { name: 'Sports Club', icon: '🏏', desc: 'Cricket, football, basketball, badminton, and athletics teams.' },
              { name: 'Literary Club', icon: '📚', desc: 'Debates, quizzes, creative writing, and annual magazine publication.' },
              { name: 'Green Campus Club', icon: '🌱', desc: 'Environmental awareness, tree plantation, and sustainability initiatives.' },
              { name: 'ISTE Student Chapter', icon: '🔧', desc: 'Technical seminars, workshops, and industry interaction programs.' },
              { name: 'Music Club', icon: '🎵', desc: 'Classical and contemporary music, band performances, and annual concerts.' },
            ].map(c => (
              <div key={c.name} className="club-card">
                <span className="club-icon">{c.icon}</span>
                <h3>{c.name}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Annual Events */}
        <section className="page-section">
          <h2 className="page-section-title">Annual Events & Fests</h2>
          <div className="events-grid">
            {[
              { name: 'INNOVATE', type: 'Technical Fest', icon: '⚡', desc: 'Annual technical festival with 20+ events including hackathon, robotics, coding contests, and paper presentations. Attracts 5,000+ participants from across India.', month: 'April' },
              { name: 'UTSAV', type: 'Cultural Fest', icon: '🎭', desc: 'Three-day cultural extravaganza featuring dance, drama, music, fashion show, and celebrity performances. One of MP\'s biggest college fests.', month: 'February' },
              { name: 'SPARDHA', type: 'Sports Meet', icon: '🏆', desc: 'Annual inter-department sports tournament covering 15+ sports. Promotes fitness, teamwork, and healthy competition among students.', month: 'January' },
              { name: 'PRAYAS', type: 'Social Initiative', icon: '🤝', desc: 'Annual social responsibility event with blood donation camps, health checkups, and community service activities.', month: 'October' },
            ].map(e => (
              <div key={e.name} className="event-card">
                <div className="event-header">
                  <span className="event-icon">{e.icon}</span>
                  <div>
                    <h3>{e.name}</h3>
                    <span className="event-type">{e.type}</span>
                  </div>
                  <span className="event-month">{e.month}</span>
                </div>
                <p>{e.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Hostel */}
        <section className="page-section">
          <h2 className="page-section-title">Hostel & Accommodation</h2>
          <div className="hostel-grid">
            {[
              { name: 'Boys Hostel 1 (Tagore Bhawan)', capacity: '300 students', amenities: ['24x7 Wi-Fi', 'Mess facility', 'Common room', 'Laundry', 'Security'] },
              { name: 'Boys Hostel 2 (Vivekanand Bhawan)', capacity: '250 students', amenities: ['24x7 Wi-Fi', 'Mess facility', 'Study room', 'Indoor games', 'Security'] },
              { name: 'Boys Hostel 3 (New Block)', capacity: '200 students', amenities: ['24x7 Wi-Fi', 'AC rooms available', 'Mess facility', 'Gym', 'Security'] },
              { name: 'Girls Hostel 1 (Saraswati Bhawan)', capacity: '200 students', amenities: ['24x7 Wi-Fi', 'Mess facility', 'Common room', 'Warden facility', 'CCTV'] },
              { name: 'Girls Hostel 2 (New Block)', capacity: '150 students', amenities: ['24x7 Wi-Fi', 'AC rooms', 'Mess facility', 'Study room', 'CCTV'] },
            ].map(h => (
              <div key={h.name} className="hostel-card">
                <h3>{h.name}</h3>
                <p className="hostel-capacity">🏠 Capacity: {h.capacity}</p>
                <ul className="hostel-amenities">
                  {h.amenities.map(a => <li key={a}>✅ {a}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Sports */}
        <section className="page-section">
          <h2 className="page-section-title">Sports Facilities</h2>
          <div className="sports-grid">
            {[
              { sport: 'Cricket', icon: '🏏', facility: 'Full-size cricket ground with practice nets' },
              { sport: 'Football', icon: '⚽', facility: 'FIFA-standard football ground' },
              { sport: 'Basketball', icon: '🏀', facility: '2 outdoor basketball courts' },
              { sport: 'Volleyball', icon: '🏐', facility: '2 volleyball courts' },
              { sport: 'Badminton', icon: '🏸', facility: '4 indoor badminton courts' },
              { sport: 'Table Tennis', icon: '🏓', facility: '6 TT tables in sports complex' },
              { sport: 'Athletics', icon: '🏃', facility: '400m running track' },
              { sport: 'Gymnasium', icon: '💪', facility: 'Modern gym with cardio & weight equipment' },
            ].map(s => (
              <div key={s.sport} className="sport-card">
                <span>{s.icon}</span>
                <h3>{s.sport}</h3>
                <p>{s.facility}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
