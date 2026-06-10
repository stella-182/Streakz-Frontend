import { useState, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const HERO = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&fit=crop';

const BRANCHES = [
  { city: 'London HQ', address: '12 Royal Court, Mayfair, London W1K 4AB', phone: '+44 20 7946 0123', hours: 'Mon–Sun: 7:00am – 11:00pm' },
  { city: 'Manchester', address: '45 Northern Quarter, Manchester M1 2HB', phone: '+44 161 946 0456', hours: 'Mon–Sun: 7:30am – 10:30pm' },
  { city: 'Edinburgh', address: '8 Royal Mile, Edinburgh EH1 1TB', phone: '+44 131 946 0789', hours: 'Mon–Sun: 8:00am – 10:00pm' },
  { city: 'Bristol', address: '22 Harbourside, Bristol BS1 4RG', phone: '+44 117 946 0321', hours: 'Mon–Sun: 8:00am – 10:00pm' },
  { city: 'Birmingham', address: '67 Balti Triangle, Birmingham B12 9QA', phone: '+44 121 946 0654', hours: 'Mon–Sun: 11:00am – 11:00pm' },
  { city: 'Leeds', address: '34 Victoria Quarter, Leeds LS1 6AZ', phone: '+44 113 946 0987', hours: 'Mon–Sun: 7:30am – 10:30pm' },
  { city: 'Liverpool', address: '91 Albert Dock, Liverpool L3 4BB', phone: '+44 151 946 0159', hours: 'Mon–Sun: 8:00am – 11:00pm' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', branch: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real app this would send to a backend endpoint
    setSent(true);
    setForm({ name: '', email: '', branch: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#1a0a00', color: '#f5e6d3' }}>
      <Navbar />

      {/* HERO */}
      <div style={{
        marginTop: 60, height: 360,
        backgroundImage: `linear-gradient(rgba(26,10,0,0.5), rgba(26,10,0,0.9)), url(${HERO})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 40,
      }}>
        <h1 style={{ fontSize: 56, color: '#d4a017', marginBottom: 16 }}>Contact Us</h1>
        <p style={{ fontSize: 18, color: '#f5e6d3', maxWidth: 600, lineHeight: 1.7 }}>
          We'd love to hear from you — whether it's a reservation, feedback, or a question about our menu.
        </p>
      </div>

      <div style={{ padding: '60px 80px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60 }}>

          {/* CONTACT FORM */}
          <div>
            <h2 style={{ color: '#d4a017', fontSize: 30, marginBottom: 8 }}>Send Us a Message</h2>
            <p style={{ color: '#9e7e5e', marginBottom: 32, lineHeight: 1.6 }}>
              Fill in the form below and our team will get back to you within 24 hours.
            </p>

            {sent && (
              <div style={{
                background: '#1a3a1a', border: '1px solid #4caf50', borderRadius: 10,
                padding: 20, marginBottom: 24, color: '#a8ffa8', fontSize: 15,
              }}>
                ✅ Message sent! We'll get back to you within 24 hours.
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div>
                <label style={{ display: 'block', color: '#d4a017', marginBottom: 6, fontSize: 14 }}>Your Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Sarah Johnson"
                  style={{
                    width: '100%', padding: '12px 14px', background: '#2d1500', color: '#f5e6d3',
                    border: '1px solid #3d2500', borderRadius: 8, fontSize: 15, boxSizing: 'border-box',
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', color: '#d4a017', marginBottom: 6, fontSize: 14 }}>Email Address *</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="e.g. sarah@email.com"
                  style={{
                    width: '100%', padding: '12px 14px', background: '#2d1500', color: '#f5e6d3',
                    border: '1px solid #3d2500', borderRadius: 8, fontSize: 15, boxSizing: 'border-box',
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', color: '#d4a017', marginBottom: 6, fontSize: 14 }}>Branch (optional)</label>
                <select
                  value={form.branch}
                  onChange={(e) => setForm({ ...form, branch: e.target.value })}
                  style={{
                    width: '100%', padding: '12px 14px', background: '#2d1500', color: '#f5e6d3',
                    border: '1px solid #3d2500', borderRadius: 8, fontSize: 15, boxSizing: 'border-box',
                  }}
                >
                  <option value="">All / Not specific</option>
                  {BRANCHES.map((b) => <option key={b.city} value={b.city}>{b.city}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', color: '#d4a017', marginBottom: 6, fontSize: 14 }}>Subject *</label>
                <input
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="e.g. Table reservation, Menu enquiry..."
                  style={{
                    width: '100%', padding: '12px 14px', background: '#2d1500', color: '#f5e6d3',
                    border: '1px solid #3d2500', borderRadius: 8, fontSize: 15, boxSizing: 'border-box',
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', color: '#d4a017', marginBottom: 6, fontSize: 14 }}>Message *</label>
                <textarea
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  placeholder="Tell us how we can help..."
                  style={{
                    width: '100%', padding: '12px 14px', background: '#2d1500', color: '#f5e6d3',
                    border: '1px solid #3d2500', borderRadius: 8, fontSize: 15,
                    resize: 'vertical', boxSizing: 'border-box',
                  }}
                />
              </div>
              <button type="submit" style={{
                background: '#8b0000', color: '#f5e6d3', padding: '14px',
                border: '1px solid #d4a017', borderRadius: 8, fontSize: 16,
                fontWeight: 'bold', cursor: 'pointer',
              }}>
                Send Message ✉️
              </button>
            </form>
          </div>

          {/* BRANCH INFO */}
          <div>
            <h2 style={{ color: '#d4a017', fontSize: 30, marginBottom: 8 }}>Our Locations</h2>
            <p style={{ color: '#9e7e5e', marginBottom: 32, lineHeight: 1.6 }}>
              Visit us at any of our seven UK restaurants. No reservation needed — walk-ins welcome!
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {BRANCHES.map((b) => (
                <div key={b.city} style={{
                  background: '#2d1500', border: '1px solid #3d2500', borderRadius: 12, padding: 20,
                }}>
                  <h3 style={{ color: '#d4a017', margin: '0 0 10px', fontSize: 16 }}>📍 {b.city}</h3>
                  <p style={{ color: '#c9b99a', margin: '0 0 4px', fontSize: 13 }}>🏠 {b.address}</p>
                  <p style={{ color: '#c9b99a', margin: '0 0 4px', fontSize: 13 }}>📞 {b.phone}</p>
                  <p style={{ color: '#9e7e5e', margin: 0, fontSize: 13 }}>🕐 {b.hours}</p>
                </div>
              ))}
            </div>

            <div style={{
              background: '#2d1500', border: '1px solid #d4a017', borderRadius: 12,
              padding: 24, marginTop: 24, textAlign: 'center',
            }}>
              <h3 style={{ color: '#d4a017', marginBottom: 8 }}>📧 General Enquiries</h3>
              <p style={{ color: '#c9b99a', margin: '0 0 4px', fontSize: 15 }}>hello@streakz.co.uk</p>
              <h3 style={{ color: '#d4a017', margin: '16px 0 8px' }}>📞 Head Office</h3>
              <p style={{ color: '#c9b99a', margin: 0, fontSize: 15 }}>+44 20 7946 0100</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
