import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import Icon from './Icon';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { name: 'Discover', href: '/', icon: 'compass', match: (p) => p === '/' },
  { name: 'Categories', href: '/categories', icon: 'layout-grid', match: (p) => p.startsWith('/categories') },
  { name: 'Search', href: '/search', icon: 'search', match: (p) => p.startsWith('/search') },
  { name: 'For Businesses', href: '/business-dashboard', icon: 'store', match: (p) => p.startsWith('/business-dashboard') || p.startsWith('/pricing') },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (to) => { setOpen(false); navigate(to); };
  const accountHref = isAuthenticated ? '/dashboard' : '/login';
  const accountLabel = isAuthenticated ? 'Dashboard' : 'Log In';

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`} aria-label="Main navigation">
        <div className="wrap nav-in">
          <Link to="/" className="logo nav-logo" aria-label="YurSay home">Yur<em>Say</em></Link>
          <div className="nav-links">
            {navLinks.map((l) => (
              <Link key={l.name} to={l.href} className={`nav-lnk${l.match(pathname) ? ' on' : ''}`}>{l.name}</Link>
            ))}
          </div>
          <div className="nav-r">
            <button className="nav-loc" type="button" aria-label="Your city"><Icon n="map-pin" /><span className="city-now">Lagos, NG</span><Icon n="chevron-down" /></button>
            <Link to={accountHref} className="nav-login">{accountLabel}</Link>
            <Link to="/write-review" className="btn btn-primary btn-sm"><Icon n="pen-line" /> Write a Review</Link>
          </div>
          <button className="nav-mb" type="button" onClick={() => setOpen(true)} aria-label="Open menu"><Icon n="menu" /></button>
        </div>
      </nav>

      <div className={`mnav-overlay${open ? ' open' : ''}`} onClick={() => setOpen(false)} />
      <div className={`mnav-drawer dark${open ? ' open' : ''}`} role="dialog" aria-modal="true" aria-label="Mobile navigation">
        <div className="mnav-hd">
          <button className="logo" type="button" onClick={() => go('/')}>Yur<em>Say</em></button>
          <button className="x-btn" type="button" onClick={() => setOpen(false)} aria-label="Close menu"><Icon n="x" /></button>
        </div>
        <button className="mnav-loc" type="button"><Icon n="map-pin" /> <b className="city-now" style={{ fontWeight: 400 }}>Lagos, NG</b> <span>· Change</span></button>
        <div className="mnav-links">
          {navLinks.map((l) => (
            <button key={l.name} type="button" className={`mnav-lnk${l.match(pathname) ? ' on' : ''}`} onClick={() => go(l.href)}>
              <span className="mnav-ico"><Icon n={l.icon} /></span>{l.name}
            </button>
          ))}
        </div>
        <div className="mnav-ft">
          <button className="btn btn-accent btn-w" type="button" onClick={() => go('/write-review')}><Icon n="pen-line" /> Write a Review</button>
          <button className="btn btn-outline btn-w" type="button" onClick={() => go(accountHref)}>{accountLabel}</button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
