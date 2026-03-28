import { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
    setErrors({});
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">Contact</div>
          <h2 className="section-title">Get In <span>Touch</span></h2>
          <p className="section-desc">Have questions? Reach out to us and we'll get back to you.</p>
        </div>

        <div className="contact-grid">
          {/* Info */}
          <div className="contact-info">
            <h3>MITS Gwalior</h3>
            <p className="contact-tagline">Madhav Institute of Technology & Science</p>

            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-icon"><MapPin size={18} /></div>
                <div>
                  <strong>Address</strong>
                  <p>Gola Ka Mandir, Gwalior (M.P.) - 474005, INDIA</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><Phone size={18} /></div>
                <div>
                  <strong>Phone</strong>
                  <p>+91-751-2409300</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><Mail size={18} /></div>
                <div>
                  <strong>Email</strong>
                  <p>vicechancellor@mitsgwalior.in</p>
                </div>
              </div>
            </div>

            {/* Map embed placeholder */}
            <div className="map-placeholder">
              <iframe
                title="MITS Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.123456789!2d78.1828!3d26.2183!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3976c5a9b1234567%3A0xabcdef1234567890!2sMadhav%20Institute%20of%20Technology%20%26%20Science!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" height="200" style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen loading="lazy"
              />
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="form-success">
                <CheckCircle size={48} />
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                <button className="btn btn-primary" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}>
                  Send Another
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name</label>
                    <input type="text" placeholder="Enter your name" value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      className={errors.name ? 'error' : ''} />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" placeholder="your@email.com" value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      className={errors.email ? 'error' : ''} />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <input type="text" placeholder="What is this about?" value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                    className={errors.subject ? 'error' : ''} />
                  {errors.subject && <span className="form-error">{errors.subject}</span>}
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea rows="5" placeholder="Write your message here..." value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className={errors.message ? 'error' : ''} />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>
                <button type="submit" className="btn btn-primary btn-full">
                  Send Message <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
