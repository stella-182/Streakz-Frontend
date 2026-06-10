import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const HERO = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&fit=crop';

const ROLES = [
  { title: 'Head Chef', branch: 'All Branches', type: 'Full-time', desc: 'Lead our kitchen team, develop seasonal menus, and maintain our five-star standards across a busy service.' },
  { title: 'Sous Chef', branch: 'London HQ & Manchester', type: 'Full-time', desc: 'Support the Head Chef in all kitchen operations, mentor junior staff, and ensure consistent dish quality.' },
  { title: 'Front of House Manager', branch: 'Edinburgh & Bristol', type: 'Full-time', desc: 'Deliver exceptional guest experiences, manage front-of-house teams, and maintain service standards.' },
  { title: 'Waiter / Waitress', branch: 'All Branches', type: 'Full-time & Part-time', desc: 'Provide warm, attentive service to our guests. Experience preferred but full training provided.' },
  { title: 'Cashier', branch: 'All Branches', type: 'Part-time', desc: 'Handle payments, generate receipts, and ensure smooth end-of-service processes.' },
  { title: 'Kitchen Porter', branch: 'All Branches', type: 'Full-time & Part-time', desc: 'Keep our kitchens clean and stocked, supporting the chef team in a fast-paced environment.' },
];

const PERKS = [
  { icon: '🍽', title: 'Free Staff Meals', desc: 'Enjoy a free meal on every shift you work, from our full menu.' },
  { icon: '📈', title: 'Career Growth', desc: 'We promote from within. Many of our managers started as waiters.' },
  { icon: '🎓', title: 'Training & Development', desc: 'Paid training, food hygiene certificates, and ongoing skills development.' },
  { icon: '💰', title: 'Competitive Pay', desc: 'Above-minimum-wage rates, tips shared fairly across the team.' },
  { icon: '🌍', title: 'Work Across Branches', desc: 'Transfer opportunities to any of our seven UK locations.' },
  { icon: '🎉', title: 'Staff Events', desc: 'Quarterly team events, annual awards night, and seasonal celebrations.' },
];

export default function Careers() {
  return (
    <div style={{ minHeight: '100vh', background: '#1a0a00', color: '#f5e6d3' }}>
      <Navbar />

      {/* HERO */}
      <div style={{
        marginTop: 60, height: 420,
        backgroundImage: `linear-gradient(rgba(26,10,0,0.4), rgba(26,10,0,0.88)), url(${HERO})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 40,
      }}>
        <h1 style={{ fontSize: 56, color: '#d4a017', marginBottom: 16 }}>Work With Us</h1>
        <p style={{ fontSize: 20, color: '#f5e6d3', maxWidth: 640, lineHeight: 1.7 }}>
          Join a passionate team of food lovers across seven UK restaurants. Build a career you're proud of.
        </p>
      </div>

      <div style={{ padding: '70px 80px', maxWidth: 1200, margin: '0 auto' }}>

        {/* WHY JOIN */}
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <h2 style={{ color: '#d4a017', fontSize: 36, marginBottom: 16 }}>Why STREAKZ RESTAURANT?</h2>
          <p style={{ color: '#9e7e5e', fontSize: 16, maxWidth: 700, margin: '0 auto', lineHeight: 1.8 }}>
            We believe great food starts with great people. We invest in our team the same way we invest in our ingredients — with care, respect, and high standards.
          </p>
        </div>

        {/* PERKS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, marginBottom: 80 }}>
          {PERKS.map((p) => (
            <div key={p.title} style={{
              background: '#2d1500', border: '1px solid #3d2500', borderRadius: 14, padding: 28,
            }}>
              <div style={{ fontSize: 40, marginBottom: 14 }}>{p.icon}</div>
              <h3 style={{ color: '#d4a017', marginBottom: 10, fontSize: 18 }}>{p.title}</h3>
              <p style={{ color: '#9e7e5e', margin: 0, lineHeight: 1.7, fontSize: 14 }}>{p.desc}</p>
            </div>
          ))}
        </div>

        {/* CURRENT ROLES */}
        <h2 style={{ color: '#d4a017', fontSize: 36, marginBottom: 32 }}>Current Openings</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, marginBottom: 80 }}>
          {ROLES.map((r) => (
            <div key={r.title} style={{
              background: '#2d1500', border: '1px solid #3d2500', borderRadius: 14, padding: 28,
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
                  <h3 style={{ color: '#f5e6d3', margin: 0, fontSize: 19 }}>{r.title}</h3>
                  <span style={{ background: '#8b0000', color: '#f5e6d3', fontSize: 11, padding: '3px 10px', borderRadius: 20 }}>{r.type}</span>
                </div>
                <p style={{ color: '#7a5a3a', margin: '0 0 8px', fontSize: 13 }}>📍 {r.branch}</p>
                <p style={{ color: '#9e7e5e', margin: 0, fontSize: 14, lineHeight: 1.6 }}>{r.desc}</p>
              </div>
              <a href="mailto:careers@streakz.co.uk?subject=Application: " style={{
                marginLeft: 32, background: '#8b0000', color: '#f5e6d3',
                padding: '12px 24px', borderRadius: 8, textDecoration: 'none',
                fontWeight: 'bold', fontSize: 14, border: '1px solid #d4a017',
                whiteSpace: 'nowrap',
              }}>
                Apply Now
              </a>
            </div>
          ))}
        </div>

        {/* HOW TO APPLY */}
        <div style={{
          background: '#2d1500', border: '1px solid #d4a017', borderRadius: 20,
          padding: 60, textAlign: 'center',
        }}>
          <h2 style={{ color: '#d4a017', fontSize: 32, marginBottom: 16 }}>How to Apply</h2>
          <p style={{ color: '#c9b99a', fontSize: 16, lineHeight: 1.8, maxWidth: 600, margin: '0 auto 32px' }}>
            Send your CV and a short cover letter telling us why you'd love to join the team to:
          </p>
          <a href="mailto:careers@streakz.co.uk" style={{
            display: 'inline-block', background: '#8b0000', color: '#f5e6d3',
            padding: '16px 48px', borderRadius: 10, fontSize: 18,
            fontWeight: 'bold', textDecoration: 'none', border: '1px solid #d4a017',
          }}>
            careers@streakz.co.uk
          </a>
          <p style={{ color: '#7a5a3a', fontSize: 13, marginTop: 20 }}>
            We aim to respond to all applications within 5 working days.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
