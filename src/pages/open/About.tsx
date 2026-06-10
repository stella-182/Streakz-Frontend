import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
// Link is used in the CTA section below

const HERO = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&fit=crop';

const BRANCHES = [
  { city: 'London', label: 'HQ — Fine Dining', desc: 'Our flagship restaurant in the heart of London, offering premium dining with an award-winning chef.', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&fit=crop' },
  { city: 'Manchester', label: 'Northern Soul Kitchen', desc: 'A taste of the North — bold flavours and hearty portions inspired by Manchester\'s rich food culture.', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&fit=crop' },
  { city: 'Edinburgh', label: 'Highland Table', desc: 'Scottish classics with a modern twist, from haggis bon bons to wild Highland venison.', img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&fit=crop' },
  { city: 'Bristol', label: 'Coastal Kitchen', desc: 'Fresh seafood and coastal flavours celebrating the best of the Bristol Channel.', img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&fit=crop' },
  { city: 'Birmingham', label: 'Balti Quarter', desc: 'Authentic Balti dishes and fusion cuisine rooted in Birmingham\'s legendary curry heritage.', img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&fit=crop' },
  { city: 'Leeds', label: 'Yorkshire Table', desc: 'Celebrating Yorkshire\'s finest — from Yorkshire pudding soup to classic Bakewell tarts.', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&fit=crop' },
  { city: 'Liverpool', label: 'Scouse & Soul', desc: 'Liverpool\'s favourite comfort food with a modern dining twist, right in the city centre.', img: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&fit=crop' },
];

const TEAM = [
  { name: 'James Whitfield', role: 'Executive Chef & Founder', img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&fit=crop' },
  { name: 'Priya Sharma', role: 'Head of Operations', img: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&fit=crop' },
  { name: 'Callum Mackenzie', role: 'Head Chef — Edinburgh', img: 'https://images.unsplash.com/photo-1633113216294-ba4d28e2a2ae?w=400&fit=crop' },
];

export default function About() {
  return (
    <div style={{ minHeight: '100vh', background: '#1a0a00', color: '#f5e6d3' }}>
      <Navbar />

      {/* HERO */}
      <div style={{
        marginTop: 60, height: 420,
        backgroundImage: `linear-gradient(rgba(26,10,0,0.5), rgba(26,10,0,0.9)), url(${HERO})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 40,
      }}>
        <h1 style={{ fontSize: 56, color: '#d4a017', marginBottom: 16 }}>About Us</h1>
        <p style={{ fontSize: 20, color: '#f5e6d3', maxWidth: 680, lineHeight: 1.7 }}>
          Seven restaurants. One passion. Bringing exceptional dining to every corner of the UK since 2010.
        </p>
      </div>

      {/* OUR STORY */}
      <div style={{ padding: '80px 120px', maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ marginBottom: 60 }}>
          <h2 style={{ color: '#d4a017', fontSize: 38, marginBottom: 40, textAlign: 'center' }}>Our Story</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }}>
            <div>
              <p style={{ fontSize: 17, lineHeight: 1.9, color: '#c9b99a', margin: '0 0 20px' }}>
                STREAKZ RESTAURANT was born in a small London kitchen in 2010, when chef James Whitfield set out to prove
                that fine dining didn't have to mean stuffy or inaccessible. Starting with our flagship HQ branch,
                we have grown into a family of seven unique restaurants across the UK — each rooted in its city's
                culture, heritage, and flavours.
              </p>
              <p style={{ fontSize: 17, lineHeight: 1.9, color: '#c9b99a', margin: 0 }}>
                Every dish we serve is crafted from fresh, locally sourced ingredients. We work with British farmers,
                fishermen, and artisan producers to bring you food that is honest, seasonal, and unforgettable.
              </p>
            </div>
            <div style={{ borderRadius: 20, overflow: 'hidden', height: 340, boxShadow: '0 16px 48px rgba(0,0,0,0.5)' }}>
              <img
                src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&fit=crop"
                alt="Our kitchen"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>

        {/* VALUES */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32, marginBottom: 80 }}>
          {[
            { icon: '🌿', title: 'Fresh & Local', text: 'Every ingredient is sourced from trusted British producers. Seasonal menus that celebrate what\'s best right now.', img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&fit=crop' },
            { icon: '👨‍🍳', title: 'Expert Chefs', text: 'Our chefs bring decades of experience and a genuine love for food. Every plate is a piece of craft.', img: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&fit=crop' },
            { icon: '🏆', title: 'Award Winning', text: 'Recognised across the UK for excellence in dining, service, and innovation in British cuisine.', img: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&fit=crop' },
          ].map((v) => (
            <div key={v.title} style={{
              background: '#2d1500', border: '1px solid #3d2500', borderRadius: 16,
              overflow: 'hidden', textAlign: 'center',
            }}>
              <div style={{ position: 'relative', height: 180, overflow: 'hidden' }}>
                <img src={v.img} alt={v.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(rgba(26,10,0,0.3), rgba(26,10,0,0.7))',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{ fontSize: 52 }}>{v.icon}</span>
                </div>
              </div>
              <div style={{ padding: '24px 28px' }}>
                <h3 style={{ color: '#d4a017', marginBottom: 10, fontSize: 20 }}>{v.title}</h3>
                <p style={{ color: '#9e7e5e', lineHeight: 1.7, fontSize: 14, margin: 0 }}>{v.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* OUR BRANCHES */}
        <h2 style={{ color: '#d4a017', fontSize: 38, textAlign: 'center', marginBottom: 40 }}>Our Restaurants</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24, marginBottom: 80 }}>
          {BRANCHES.map((b) => (
            <div key={b.city} style={{
              background: '#2d1500', border: '1px solid #3d2500', borderRadius: 16, overflow: 'hidden',
            }}>
              <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
                <img src={b.img} alt={b.city}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&fit=crop'; }}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(rgba(26,10,0,0.1), rgba(26,10,0,0.75))',
                  display: 'flex', flexDirection: 'column',
                  justifyContent: 'flex-end', padding: '16px 20px',
                }}>
                  <h3 style={{ color: '#d4a017', margin: 0, fontSize: 20 }}>📍 {b.city}</h3>
                  <span style={{ color: '#f5e6d3', fontSize: 13, opacity: 0.9 }}>{b.label}</span>
                </div>
              </div>
              <div style={{ padding: '16px 20px' }}>
                <p style={{ color: '#9e7e5e', lineHeight: 1.7, margin: 0, fontSize: 14 }}>{b.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* MEET THE TEAM */}
        <h2 style={{ color: '#d4a017', fontSize: 38, textAlign: 'center', marginBottom: 40 }}>Meet the Team</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, marginBottom: 80 }}>
          {TEAM.map((t) => (
            <div key={t.name} style={{
              background: '#2d1500', border: '1px solid #3d2500', borderRadius: 16,
              overflow: 'hidden', textAlign: 'center',
            }}>
              <img src={t.img} alt={t.name}
                style={{ width: '100%', height: 220, objectFit: 'cover' }}
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
              <div style={{ padding: 24 }}>
                <h3 style={{ color: '#f5e6d3', marginBottom: 6, fontSize: 18 }}>{t.name}</h3>
                <p style={{ color: '#d4a017', margin: 0, fontSize: 14 }}>{t.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{
          background: '#2d1500', border: '1px solid #d4a017', borderRadius: 20,
          padding: 60, textAlign: 'center',
        }}>
          <h2 style={{ color: '#d4a017', fontSize: 34, marginBottom: 16 }}>Ready to Dine With Us?</h2>
          <p style={{ color: '#c9b99a', fontSize: 17, marginBottom: 32 }}>
            Browse our menu and place your order directly from your table.
          </p>
          <Link to="/" style={{
            background: '#8b0000', color: '#f5e6d3', padding: '14px 40px',
            borderRadius: 8, fontSize: 17, fontWeight: 'bold', textDecoration: 'none',
            border: '1px solid #d4a017',
          }}>
            View Our Menu
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}
