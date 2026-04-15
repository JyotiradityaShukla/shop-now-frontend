import { Link, useNavigate, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out');
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__logo">
          Shop<span>Now</span>
        </Link>

        <div className="navbar__links">
          <NavLink to="/"                  className={({ isActive }) => `navbar__link${isActive ? ' active' : ''}`}>Home</NavLink>

          {isAuthenticated ? (
            <>
              <NavLink to="/seller/add"      className={({ isActive }) => `navbar__link${isActive ? ' active' : ''}`}>+ Sell</NavLink>
              <NavLink to="/seller/products" className={({ isActive }) => `navbar__link${isActive ? ' active' : ''}`}>My Products</NavLink>
              <span className="navbar__link text-muted" style={{ cursor: 'default' }}>Hey, {user?.name?.split(' ')[0]}</span>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login"  className={({ isActive }) => `navbar__link${isActive ? ' active' : ''}`}>Login</NavLink>
              <Link to="/signup" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          )}

          <Link to="/cart" className="navbar__cart-btn">
            🛒
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
}
