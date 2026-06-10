import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const HERO = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&fit=crop';

const BRANCHES = [
  {
    id: 1, city: 'London', label: 'HQ — Fine Dining',
    address: '12 Royal Court, Mayfair, London W1K 4AB',
    phone: '+44 20 7946 0123', email: 'london@streakz.co.uk',
    hours: 'Mon–Sun: 7:00am – 11:00pm',
    // London — Tower Bridge / Thames
    img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&fit=crop',
    desc: 'Our flagship restaurant in the heart of Mayfair, offering premium fine dining with award-winning cuisine.',
  },
  {
    id: 2, city: 'Manchester', label: 'Northern Soul Kitchen',
    address: '45 Northern Quarter, Manchester M1 2HB',
    phone: '+44 161 946 0456', email: 'manchester@streakz.co.uk',
    hours: 'Mon–Sun: 7:30am – 10:30pm',
    img: 'https://loremflickr.com/600/400/manchester,skyline',
    desc: 'Bold Northern flavours and hearty portions in the heart of Manchester\'s vibrant Northern Quarter.',
  },
  {
    id: 3, city: 'Edinburgh', label: 'Highland Table',
    address: '8 Royal Mile, Edinburgh EH1 1TB',
    phone: '+44 131 946 0789', email: 'edinburgh@streakz.co.uk',
    hours: 'Mon–Sun: 8:00am – 10:00pm',
    img: 'https://loremflickr.com/600/400/edinburgh,castle,scotland',
    desc: 'Scottish classics with a modern twist on the iconic Royal Mile, steps from Edinburgh Castle.',
  },
  {
    id: 4, city: 'Bristol', label: 'Coastal Kitchen',
    address: '22 Harbourside, Bristol BS1 4RG',
    phone: '+44 117 946 0321', email: 'bristol@streakz.co.uk',
    hours: 'Mon–Sun: 8:00am – 10:00pm',
    img: 'https://loremflickr.com/600/400/bristol,harbour,clifton',
    desc: 'Fresh seafood and coastal flavours with stunning views over Bristol Harbour.',
  },
  {
    id: 5, city: 'Birmingham', label: 'Balti Quarter',
    address: '67 Balti Triangle, Birmingham B12 9QA',
    phone: '+44 121 946 0654', email: 'birmingham@streakz.co.uk',
    hours: 'Mon–Sun: 11:00am – 11:00pm',
    // Birmingham — Bullring / city centre
    img: 'https://images.unsplash.com/photo-1543832923-44667a44c804?w=600&fit=crop',
    desc: 'Authentic Balti dishes and fusion cuisine in the heart of Birmingham\'s legendary Balti Triangle.',
  },
  {
    id: 6, city: 'Leeds', label: 'Yorkshire Table',
    address: '34 Victoria Quarter, Leeds LS1 6AZ',
    phone: '+44 113 946 0987', email: 'leeds@streakz.co.uk',
    hours: 'Mon–Sun: 7:30am – 10:30pm',
    img: 'https://loremflickr.com/600/400/leeds,city,uk',
    desc: 'Yorkshire\'s finest ingredients and classic recipes, right in the elegant Victoria Quarter.',
  },
  {
    id: 7, city: 'Liverpool', label: 'Scouse & Soul',
    address: '91 Albert Dock, Liverpool L3 4BB',
    phone: '+44 151 946 0159', email: 'liverpool@streakz.co.uk',
    hours: 'Mon–Sun: 8:00am – 11:00pm',
    img: 'https://loremflickr.com/600/400/liverpool,albert,dock',
    desc: 'Liverpool\'s favourite comfort food with a modern twist, overlooking the iconic Albert Dock.',
  },
];

export { BRANCHES };

export default function BranchesPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#1a0a00', color: '#f5e6d3' }}>
      <Navbar />

      <div style={{
        marginTop: 60, height: 380,
        backgroundImage: `linear-gradient(rgba(26,10,0,0.5), rgba(26,10,0,0.9)), url(${HERO})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 40,
      }}>
        <h1 style={{ fontSize: 56, color: '#d4a017', marginBottom: 16 }}>Our Restaurants</h1>
        <p style={{ fontSize: 18, color: '#f5e6d3', maxWidth: 620, lineHeight: 1.7 }}>
          Seven unique dining experiences across the UK — each rooted in its city's culture and flavours.
        </p>
      </div>

      <div style={{ padding: '60px 80px', maxWidth: 1300, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32 }}>
          {BRANCHES.map((b) => (
            <Link key={b.id} to={`/branches/${b.id}`} style={{ textDecoration: 'none' }}>
              <div style={{
                background: '#2d1500', border: '1px solid #3d2500', borderRadius: 16,
                overflow: 'hidden', transition: 'transform 0.2s, border-color 0.2s, box-shadow 0.2s',
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.borderColor = '#d4a017';
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(212,160,23,0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = '#3d2500';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <img src={b.img} alt={b.city}
                  style={{ width: '100%', height: 200, objectFit: 'cover' }}
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
                <div style={{ padding: 24 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                    <h3 style={{ color: '#d4a017', margin: 0, fontSize: 20 }}>{b.city}</h3>
                    <span style={{ background: '#8b0000', color: '#f5e6d3', fontSize: 11, padding: '3px 10px', borderRadius: 20 }}>{b.label}</span>
                  </div>
                  <p style={{ color: '#9e7e5e', fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>{b.desc}</p>
                  <div style={{ fontSize: 12, color: '#7a5a3a', lineHeight: 1.8 }}>
                    <div>📍 {b.address}</div>
                    <div>🕐 {b.hours}</div>
                  </div>
                  <div style={{
                    marginTop: 16, color: '#d4a017', fontSize: 13, fontWeight: 'bold',
                    display: 'flex', alignItems: 'center', gap: 4,
                  }}>
                    View branch & map →
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
