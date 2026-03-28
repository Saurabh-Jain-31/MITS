import { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle, Clock, Globe } from 'lucide-react';
import PageHero from '../components/PageHero';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', dept: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.subject.trim()) e.subject = 'Required';
    if (!form.message.trim()) e.message = 'Required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  const contacts = [
    { dept: 'Main Office', phone: '+91-751-2409300', email: 'info@mitsgwalior.in', person: 'Reception' },
    { dept: 'Vice Chancellor', phone: '+91-751-2409301', email: 'vicechancellor@mitsgwalior.in', person: 'VC Office' },
    { dept: 'Registrar', phone: '+91-751-2409302', email: 'registrar@mitsgwalior.in', person: 'Dr. S. C. Shrivastava' },
    { dept: 'Admissions', phone: '+91-751-2409310', email: 'admissions@mitsgwalior.in', person: 'Admission Cell' },
    { dept: 'Placements', phone: '+91-751-2409320', email: 'placements@mitsgwalior.in', person: 'T&P Cell' },
    { dept: 'Examination', phone: '+91-751-2409330', email: 'exam@mitsgwalior.in', person: 'Exam Controller' },
    { dept: 'Hostel', phone: '+91-751-2409340', email: 'hostel@mitsgwalior.in', person: 'Hostel Warden' },
    { dept: 'Library', phone: '+91-751-2409350', email: 'library@mitsgwalior.in', person: 'Chief Librarian' },
  ];

  return (
    <div className="contact-page">
      <PageHero
        title="Contact Us"
        subtitle="Get in touch with MITS Gwalior. We're here to help with admissions, academics, and all your queries."
        breadcrumbs={[{ label: 'Contact' }]}
        bg="blue"
      />
      <div className="container page-container">

        {/* Main Contact Grid */}
        <div className="contact-page-grid">
          {/* Info */}
          <div className="contact-page-info">
            <div className="contact-address-card">
              <h3>MITS Gwalior</h3>
              <p>Madhav Institute of Technology & Science</p>
              <div className="contact-detail"><MapPin size={18} /><span>Gola Ka Mandir, Gwalior (M.P.) - 474005, INDIA</span></div>
              <div className="contact-detail"><Phone size={18} /><span>+91-751-2409300</span></div>
              <div className="contact-detail"><Mail size={18} /><a href="mailto:vicechancellor@mitsgwalior.in">vicechancellor@mitsgwalior.in</a></div>
              <div className="contact-detail"><Globe size={18} /><a href="https://web.mitsgwalior.in" target="_blank" rel="noreferrer">web.mitsgwalior.in</a></div>
              <div className="contact-detail"><Clock size={18} /><span>Mon–Sat: 9:00 AM – 5:00 PM</span></div>
            </div>

            {/* Map */}
            <div className="contact-map">
              <iframe
                title="MITS Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.5!2d78.1828!3d26.2183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c5a9b1234567%3A0xabcdef!2sMadhav%20Institute%20of%20Technology%20%26%20Science!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" height="250" style={{ border: 0, borderRadius: 12 }}
                allowFullScreen loading="lazy"
              />
            </div>
          </div>

          {/* Form */}
          <div className="contact-page-form">
            {submitted ? (
              <div className="form-success">
                <CheckCircle size={52} color="#00897b" />
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                <button className="btn btn-primary" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', dept: '', message: '' }); }}>
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="form-title">Send us a Message</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input type="text" placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className={errors.name ? 'error' : ''} />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label>Email *</label>
                    <input type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={errors.email ? 'error' : ''} />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Phone</label>
                    <input type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Department</label>
                    <select value={form.dept} onChange={e => setForm({ ...form, dept: e.target.value })}>
                      <option value="">Select department</option>
                      {['General Inquiry', 'Admissions', 'Academics', 'Placements', 'Hostel', 'Examination', 'Research', 'Other'].map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Subject *</label>
                  <input type="text" placeholder="What is this about?" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className={errors.subject ? 'error' : ''} />
                  {errors.subject && <span className="form-error">{errors.subject}</span>}
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea rows="5" placeholder="Write your message..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className={errors.message ? 'error' : ''} />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>
                <button type="submit" className="btn btn-primary btn-full">Send Message <Send size={16} /></button>
              </form>
            )}
          </div>
        </div>

        {/* Department Contacts */}
        <section className="page-section">
          <h2 className="page-section-title">Department-wise Contacts</h2>
          <div className="dept-contacts-grid">
            {contacts.map(c => (
              <div key={c.dept} className="dept-contact-card">
                <h3>{c.dept}</h3>
                <p className="dc-person">{c.person}</p>
                <div className="dc-detail"><Phone size={13} /> {c.phone}</div>
                <div className="dc-detail"><Mail size={13} /> <a href={`mailto:${c.email}`}>{c.email}</a></div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
