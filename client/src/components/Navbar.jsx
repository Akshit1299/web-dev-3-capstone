import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { homeFor } from '../services/format.js';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const floating = pathname === '/' || pathname === '/login' || pathname === '/register' || pathname === '/forgot-password' || pathname.startsWith('/reset-password');

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const handleLogout = async () => {
    navigate('/');
    await logout();
  };

  const classes = ['navbar', 'navbar-expand-md', 'navbar-dark', 'navbar-main'];
  if (floating) classes.push('navbar-floating');
  else classes.push('sticky-top');
  if (scrolled) classes.push('navbar-scrolled');

  return (
    <nav className={classes.join(' ')}>
      <div className="container">
        <Link className="navbar-brand" to="/">Trip<span>Nest</span></Link>
        <button className="navbar-toggler" type="button" aria-label="Menu" onClick={() => setOpen(!open)}>
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
          <div className="navbar-nav me-auto">
            <NavLink className="nav-link" to="/destinations">Destinations</NavLink>
            <NavLink className="nav-link" to="/packages">Packages</NavLink>
          </div>
          <div className="navbar-nav align-items-md-center gap-md-2">
            {user ? (
              <>
                <NavLink className="nav-link" to={homeFor(user.role)}>Dashboard</NavLink>
                <NavLink className="nav-link" to="/profile">{user.name}</NavLink>
                <button className="btn btn-sm btn-light align-self-start align-self-md-center" onClick={handleLogout}>Logout</button>
              </>
            ) : (
              <>
                <NavLink className="nav-link" to="/login">Login</NavLink>
                <Link className="btn btn-sm btn-accent align-self-start align-self-md-center" to="/register">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
