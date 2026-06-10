import { Link } from 'react-router-dom';

const SOCIAL_ICON = {
  facebook: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  ),
  instagram: (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  ),
};

export default function Footer() {
  return (
    <footer style={{ background: '#0d0500', borderTop: '1px solid #2d1500', color: '#9e7e5e', fontFamily: 'inherit' }}>

      {/* MAIN FOOTER */}
      <div style={{
        display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr',
        gap: 48, padding: '60px 80px 40px', maxWidth: 1300, margin: '0 auto',
      }}>

        {/* BRAND + SOCIAL */}
        <div>
          <div style={{ fontSize: 26, fontWeight: 'bold', color: '#d4a017', marginBottom: 14 }}>🍽 STREAKZ RESTAURANT</div>
          <p style={{ color: '#9e7e5e', lineHeight: 1.8, fontSize: 14, marginBottom: 24, maxWidth: 280 }}>
            Seven unique restaurants across the UK, united by a passion for exceptional food and warm hospitality.
          </p>

          {/* SOCIAL */}
          <div style={{ display: 'flex', gap: 14, marginBottom: 28 }}>
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"
              style={{
                color: '#f5e6d3', background: '#2d1500', border: '1px solid #3d2500',
                borderRadius: '50%', width: 42, height: 42, display: 'flex',
                alignItems: 'center', justifyContent: 'center', textDecoration: 'none',
                transition: 'border-color 0.2s, color 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#d4a017'; e.currentTarget.style.color = '#d4a017'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#3d2500'; e.currentTarget.style.color = '#f5e6d3'; }}
            >
              {SOCIAL_ICON.facebook}
            </a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"
              style={{
                color: '#f5e6d3', background: '#2d1500', border: '1px solid #3d2500',
                borderRadius: '50%', width: 42, height: 42, display: 'flex',
                alignItems: 'center', justifyContent: 'center', textDecoration: 'none',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#d4a017'; e.currentTarget.style.color = '#d4a017'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#3d2500'; e.currentTarget.style.color = '#f5e6d3'; }}
            >
              {SOCIAL_ICON.instagram}
            </a>
          </div>

          {/* HQ CONTACT */}
          <div style={{ fontSize: 13, lineHeight: 2, color: '#7a5a3a' }}>
            <div>📍 12 Royal Court, Mayfair, London W1K 4AB</div>
            <div>📞 +44 20 7946 0100</div>
            <div>📧 hello@streakz.co.uk</div>
          </div>
        </div>

        {/* EXPLORE */}
        <div>
          <h4 style={{ color: '#d4a017', marginBottom: 20, fontSize: 15, textTransform: 'uppercase', letterSpacing: 1 }}>Explore</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { label: 'Our Menu', to: '/' },
              { label: 'Promotions', to: '/promotions' },
              { label: 'Our Branches', to: '/branches' },
              { label: 'About Us', to: '/about' },
              { label: 'Contact', to: '/contact' },
            ].map((l) => (
              <Link key={l.to} to={l.to} style={{ color: '#9e7e5e', textDecoration: 'none', fontSize: 14 }}
                onMouseEnter={(e) => { (e.target as HTMLElement).style.color = '#d4a017'; }}
                onMouseLeave={(e) => { (e.target as HTMLElement).style.color = '#9e7e5e'; }}
              >{l.label}</Link>
            ))}
          </div>
        </div>

        {/* OUR BRANCHES */}
        <div>
          <h4 style={{ color: '#d4a017', marginBottom: 20, fontSize: 15, textTransform: 'uppercase', letterSpacing: 1 }}>Our Branches</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { label: 'London HQ', id: 1 },
              { label: 'Manchester', id: 2 },
              { label: 'Edinburgh', id: 3 },
              { label: 'Bristol', id: 4 },
              { label: 'Birmingham', id: 5 },
              { label: 'Leeds', id: 6 },
              { label: 'Liverpool', id: 7 },
            ].map((b) => (
              <Link key={b.id} to={`/branches/${b.id}`} style={{ color: '#9e7e5e', textDecoration: 'none', fontSize: 14 }}
                onMouseEnter={(e) => { (e.target as HTMLElement).style.color = '#d4a017'; }}
                onMouseLeave={(e) => { (e.target as HTMLElement).style.color = '#9e7e5e'; }}
              >{b.label}</Link>
            ))}
          </div>
        </div>

        {/* JOIN US */}
        <div>
          <h4 style={{ color: '#d4a017', marginBottom: 20, fontSize: 15, textTransform: 'uppercase', letterSpacing: 1 }}>Join Us</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { label: 'Work with Us', to: '/careers' },
              { label: 'Staff Login', to: '/login' },
            ].map((l) => (
              <Link key={l.to} to={l.to} style={{ color: '#9e7e5e', textDecoration: 'none', fontSize: 14 }}
                onMouseEnter={(e) => { (e.target as HTMLElement).style.color = '#d4a017'; }}
                onMouseLeave={(e) => { (e.target as HTMLElement).style.color = '#9e7e5e'; }}
              >{l.label}</Link>
            ))}
          </div>

          <h4 style={{ color: '#d4a017', marginTop: 32, marginBottom: 20, fontSize: 15, textTransform: 'uppercase', letterSpacing: 1 }}>Opening Hours</h4>
          <div style={{ fontSize: 13, lineHeight: 2, color: '#7a5a3a' }}>
            <div>Mon – Fri: 7:00am – 11:00pm</div>
            <div>Sat – Sun: 8:00am – 11:30pm</div>
            <div>Bank Holidays: 9:00am – 9:00pm</div>
          </div>
        </div>
      </div>

      {/* LEGAL BAR */}
      <div style={{ borderTop: '1px solid #1a0a00', padding: '20px 80px' }}>
        <div style={{
          display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between',
          alignItems: 'center', gap: 12, maxWidth: 1300, margin: '0 auto',
        }}>
          <span style={{ fontSize: 13, color: '#5a3a00' }}>© 2026 STREAKZ RESTAURANT Ltd. All rights reserved.</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
            {[
              { label: 'Legal Notice', to: '/legal' },
              { label: 'Terms of Use', to: '/terms' },
              { label: 'Privacy & Data Protection', to: '/privacy' },
              { label: 'Quality & Environmental Policy', to: '/quality-policy' },
              { label: 'Cookie Policy', to: '/cookies' },
            ].map((l) => (
              <Link key={l.to} to={l.to}
                style={{ color: '#5a3a00', textDecoration: 'none', fontSize: 12 }}
                onMouseEnter={(e) => { (e.target as HTMLElement).style.color = '#d4a017'; }}
                onMouseLeave={(e) => { (e.target as HTMLElement).style.color = '#5a3a00'; }}
              >{l.label}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
