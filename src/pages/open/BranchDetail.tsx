import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { BRANCHES } from './Branches';

export default function BranchDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const branch = BRANCHES.find((b) => b.id === parseInt(id ?? ''));

  if (!branch) {
    return (
      <div style={{ minHeight: '100vh', background: '#1a0a00', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: '#d4a017', fontSize: 24 }}>Branch not found.</p>
        <button onClick={() => navigate('/branches')} style={{ marginTop: 16, background: '#8b0000', color: '#f5e6d3', border: 'none', padding: '10px 24px', borderRadius: 8, cursor: 'pointer' }}>
          ← Back to Branches
        </button>
      </div>
    );
  }

  // Google Maps embed URL using the branch address
  const mapQuery = encodeURIComponent(branch.address);
  const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&output=embed&z=15`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <div style={{ minHeight: '100vh', background: '#1a0a00', color: '#f5e6d3' }}>
      <Navbar />

      {/* HERO */}
      <div style={{
        marginTop: 60, height: 380,
        backgroundImage: `linear-gradient(rgba(26,10,0,0.3), rgba(26,10,0,0.85)), url(${branch.img})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'flex-end', padding: '40px 80px',
      }}>
        <Link to="/branches" style={{ color: '#d4a017', textDecoration: 'none', fontSize: 14, marginBottom: 16 }}>
          ← All Branches
        </Link>
        <span style={{ background: '#8b0000', color: '#f5e6d3', fontSize: 13, padding: '4px 14px', borderRadius: 20, width: 'fit-content', marginBottom: 12 }}>
          {branch.label}
        </span>
        <h1 style={{ fontSize: 52, color: '#d4a017', margin: '0 0 8px' }}>STREAKZ RESTAURANT {branch.city}</h1>
        <p style={{ color: '#f5e6d3', fontSize: 16, margin: 0 }}>📍 {branch.address}</p>
      </div>

      <div style={{ padding: '60px 80px', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, marginBottom: 60 }}>

          {/* LEFT: CONTACT INFO */}
          <div>
            <h2 style={{ color: '#d4a017', fontSize: 30, marginBottom: 32 }}>Contact & Hours</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Phone */}
              <div style={{ background: '#2d1500', border: '1px solid #3d2500', borderRadius: 12, padding: 24 }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>📞</div>
                <div style={{ color: '#d4a017', fontWeight: 'bold', marginBottom: 4, fontSize: 15 }}>Phone</div>
                <a href={`tel:${branch.phone}`} style={{ color: '#c9b99a', textDecoration: 'none', fontSize: 17 }}>
                  {branch.phone}
                </a>
              </div>

              {/* Email */}
              <div style={{ background: '#2d1500', border: '1px solid #3d2500', borderRadius: 12, padding: 24 }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>📧</div>
                <div style={{ color: '#d4a017', fontWeight: 'bold', marginBottom: 4, fontSize: 15 }}>Email</div>
                <a href={`mailto:${branch.email}`} style={{ color: '#c9b99a', textDecoration: 'none', fontSize: 15 }}>
                  {branch.email}
                </a>
              </div>

              {/* Address */}
              <div style={{ background: '#2d1500', border: '1px solid #3d2500', borderRadius: 12, padding: 24 }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>📍</div>
                <div style={{ color: '#d4a017', fontWeight: 'bold', marginBottom: 4, fontSize: 15 }}>Address</div>
                <p style={{ color: '#c9b99a', margin: 0, fontSize: 15, lineHeight: 1.6 }}>{branch.address}</p>
              </div>

              {/* Hours */}
              <div style={{ background: '#2d1500', border: '1px solid #3d2500', borderRadius: 12, padding: 24 }}>
                <div style={{ fontSize: 28, marginBottom: 8 }}>🕐</div>
                <div style={{ color: '#d4a017', fontWeight: 'bold', marginBottom: 12, fontSize: 15 }}>Opening Hours</div>
                <div style={{ color: '#c9b99a', fontSize: 14, lineHeight: 2 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Monday – Friday</span><span>7:00am – 11:00pm</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Saturday – Sunday</span><span>8:00am – 11:30pm</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Bank Holidays</span><span>9:00am – 9:00pm</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA buttons */}
            <div style={{ display: 'flex', gap: 16, marginTop: 24 }}>
              <Link to={`/?branch=${branch.id}`} style={{
                flex: 1, background: '#8b0000', color: '#f5e6d3',
                padding: '14px 0', borderRadius: 8, fontWeight: 'bold',
                textDecoration: 'none', textAlign: 'center', fontSize: 15,
                border: '1px solid #d4a017',
              }}>
                🍽 View Menu
              </Link>
              <a href={`tel:${branch.phone}`} style={{
                flex: 1, background: 'transparent', color: '#d4a017',
                padding: '14px 0', borderRadius: 8, fontWeight: 'bold',
                textDecoration: 'none', textAlign: 'center', fontSize: 15,
                border: '1px solid #d4a017',
              }}>
                📞 Call Us
              </a>
            </div>
          </div>

          {/* RIGHT: HOW TO GET HERE */}
          <div>
            <h2 style={{ color: '#d4a017', fontSize: 30, marginBottom: 32 }}>How to Get Here</h2>

            {/* MAP EMBED */}
            <div style={{
              borderRadius: 16, overflow: 'hidden',
              border: '2px solid #3d2500', marginBottom: 24,
            }}>
              <iframe
                title={`Map of ${branch.city}`}
                src={mapEmbedUrl}
                width="100%"
                height="320"
                style={{ border: 'none', display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a href={mapsLink} target="_blank" rel="noreferrer" style={{
              display: 'block', background: '#2d1500', border: '1px solid #d4a017',
              color: '#d4a017', padding: '14px', borderRadius: 10,
              textAlign: 'center', textDecoration: 'none', fontWeight: 'bold', fontSize: 15,
              marginBottom: 28,
            }}>
              📍 Open in Google Maps
            </a>

            {/* TRANSPORT */}
            <div style={{ background: '#2d1500', border: '1px solid #3d2500', borderRadius: 12, padding: 24 }}>
              <h3 style={{ color: '#d4a017', marginBottom: 16, fontSize: 17 }}>Getting Here</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div>
                  <span style={{ fontSize: 20, marginRight: 10 }}>🚇</span>
                  <span style={{ color: '#d4a017', fontWeight: 'bold', fontSize: 14 }}>By Underground/Train: </span>
                  <span style={{ color: '#c9b99a', fontSize: 14 }}>Nearest station is within 5 minutes walk. Follow signs to {branch.city} city centre.</span>
                </div>
                <div>
                  <span style={{ fontSize: 20, marginRight: 10 }}>🚌</span>
                  <span style={{ color: '#d4a017', fontWeight: 'bold', fontSize: 14 }}>By Bus: </span>
                  <span style={{ color: '#c9b99a', fontSize: 14 }}>Multiple bus routes stop within 2 minutes walk. Check local transport apps for routes.</span>
                </div>
                <div>
                  <span style={{ fontSize: 20, marginRight: 10 }}>🚗</span>
                  <span style={{ color: '#d4a017', fontWeight: 'bold', fontSize: 14 }}>By Car: </span>
                  <span style={{ color: '#c9b99a', fontSize: 14 }}>Paid parking is available nearby. We validate up to 2 hours with a meal purchase.</span>
                </div>
                <div>
                  <span style={{ fontSize: 20, marginRight: 10 }}>🚲</span>
                  <span style={{ color: '#d4a017', fontWeight: 'bold', fontSize: 14 }}>By Bike: </span>
                  <span style={{ color: '#c9b99a', fontSize: 14 }}>Secure bike parking available outside. We also have cycle hire nearby.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* OTHER BRANCHES */}
        <div style={{ borderTop: '1px solid #3d2500', paddingTop: 48 }}>
          <h2 style={{ color: '#d4a017', fontSize: 26, marginBottom: 24 }}>Other Branches</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            {BRANCHES.filter((b) => b.id !== branch.id).map((b) => (
              <Link key={b.id} to={`/branches/${b.id}`} style={{ textDecoration: 'none' }}>
                <div style={{
                  background: '#2d1500', border: '1px solid #3d2500', borderRadius: 12, padding: 20,
                  transition: 'border-color 0.2s',
                }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#d4a017'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#3d2500'; }}
                >
                  <h4 style={{ color: '#d4a017', margin: '0 0 6px', fontSize: 16 }}>📍 {b.city}</h4>
                  <p style={{ color: '#9e7e5e', margin: 0, fontSize: 12 }}>{b.address}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
