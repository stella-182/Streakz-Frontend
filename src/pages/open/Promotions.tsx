import { useEffect, useState } from 'react';
import { getPromotions } from '../../api/api';
import type { Promotion } from '../../types';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const HERO = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&fit=crop';

export default function Promotions() {
  const [promos, setPromos] = useState<Promotion[]>([]);

  useEffect(() => { getPromotions().then((r) => setPromos(r.data)); }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#1a0a00', color: '#f5e6d3' }}>
      <Navbar />

      <div style={{
        marginTop: 60, height: 340,
        backgroundImage: `linear-gradient(rgba(26,10,0,0.5), rgba(26,10,0,0.9)), url(${HERO})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 40,
      }}>
        <h1 style={{ fontSize: 56, color: '#d4a017', marginBottom: 16 }}>Promotions</h1>
        <p style={{ fontSize: 18, color: '#f5e6d3', maxWidth: 560, lineHeight: 1.7 }}>
          Exclusive deals and seasonal offers — available for a limited time at our branches.
        </p>
      </div>

      <div style={{ padding: '60px 80px', maxWidth: 1100, margin: '0 auto' }}>
        {promos.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>🎉</div>
            <h2 style={{ color: '#d4a017', marginBottom: 12 }}>No Active Promotions Right Now</h2>
            <p style={{ color: '#9e7e5e', fontSize: 16 }}>Check back soon — we run seasonal deals throughout the year.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 28 }}>
            {promos.map((p) => (
              <div key={p.id} style={{
                background: '#2d1500', border: '1px solid #3d2500', borderRadius: 16, padding: 36,
                position: 'relative', overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute', top: 20, right: 20,
                  background: '#8b0000', color: '#f5e6d3',
                  fontWeight: 'bold', fontSize: 26, padding: '10px 18px', borderRadius: 12,
                }}>
                  {p.discount}% OFF
                </div>
                <h3 style={{ color: '#d4a017', fontSize: 22, marginBottom: 12, paddingRight: 100 }}>{p.title}</h3>
                <p style={{ color: '#c9b99a', lineHeight: 1.7, marginBottom: 20, fontSize: 15 }}>{p.description}</p>
                <div style={{ color: '#7a5a3a', fontSize: 13 }}>
                  🗓 Valid: {new Date(p.startDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })} –{' '}
                  {new Date(p.endDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
