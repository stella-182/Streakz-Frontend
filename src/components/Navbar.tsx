import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  cartCount?: number;
  cartTotal?: number;
  onCartOpen?: () => void;
}

export default function Navbar({ cartCount = 0, cartTotal = 0, onCartOpen }: NavbarProps) {
  const { pathname } = useLocation();
  const active = (path: string) => pathname === path;

  const linkStyle = (path: string) => ({
    color: active(path) ? '#d4a017' : '#f5e6d3',
    fontSize: 15,
    fontWeight: active(path) ? 'bold' : 'normal' as const,
    textDecoration: 'none',
  });

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: 'rgba(26,10,0,0.97)', padding: '16px 40px',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      borderBottom: '1px solid #d4a017',
    }}>
      <Link to="/" style={{ fontSize: 24, fontWeight: 'bold', color: '#d4a017', textDecoration: 'none' }}>
        🍽 STREAKZ RESTAURANT
      </Link>
      <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
        <Link to="/" style={linkStyle('/')}>Menu</Link>
        <Link to="/promotions" style={linkStyle('/promotions')}>Promotions</Link>
        <Link to="/branches" style={linkStyle('/branches')}>Our Branches</Link>
        <Link to="/about" style={linkStyle('/about')}>About Us</Link>
        <Link to="/contact" style={linkStyle('/contact')}>Contact</Link>
        {cartCount > 0 && onCartOpen && (
          <button onClick={onCartOpen} style={{
            background: '#d4a017', color: '#1a0a00', border: 'none',
            padding: '8px 18px', borderRadius: 20, fontWeight: 'bold', cursor: 'pointer', fontSize: 14,
          }}>
            🛒 {cartCount} item{cartCount !== 1 ? 's' : ''} — £{cartTotal.toFixed(2)}
          </button>
        )}
        <Link to="/login" style={{
          background: '#8b0000', color: '#f5e6d3',
          padding: '8px 20px', borderRadius: 6, fontSize: 15, textDecoration: 'none',
        }}>Staff Login</Link>
      </div>
    </nav>
  );
}
