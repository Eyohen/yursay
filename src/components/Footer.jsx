import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon';

const Footer = () => {
  const { pathname } = useLocation();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    document.body.dataset.page = pathname === '/' ? 'home' : 'inner';
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <button className={`scroll-top${showTop ? ' vis' : ''}`} type="button" aria-label="Scroll to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><Icon n="arrow-up" /></button>
      <footer className="footer dark" id="siteFooter">
        <div className="wrap">
          <div className="footer-grid">
            <div>
              <div className="logo" style={{ cursor: 'default' }}>Yur<em>Say</em></div>
              <p className="footer-desc">Africa&apos;s first dedicated consumer review platform. Real experiences. Verified vendors. Transparent trust, from Lagos to 54 countries.</p>
              <div className="footer-soc" aria-label="Social media links">
                <button type="button" aria-label="Instagram"><Icon n="instagram" /></button>
                <button type="button" aria-label="Twitter/X"><Icon n="twitter" /></button>
                <button type="button" aria-label="TikTok"><Icon n="music-2" /></button>
                <button type="button" aria-label="WhatsApp"><Icon n="message-circle" /></button>
              </div>
            </div>
            <nav className="footer-col" aria-label="Discover links">
              <h4>Discover</h4>
              <Link to="/search">Search Businesses</Link>
              <Link to="/categories">Browse Categories</Link>
              <Link to="/">Top Rated</Link>
            </nav>
            <nav className="footer-col" aria-label="Business links">
              <h4>For Businesses</h4>
              <Link to="/signup">Claim Profile</Link>
              <Link to="/business-dashboard">Business Dashboard</Link>
              <Link to="/pricing">Pricing &amp; Plans</Link>
            </nav>
            <nav className="footer-col" aria-label="Company links">
              <h4>Company</h4>
              <Link to="/about">About</Link>
              <Link to="/blog">Blog</Link>
              <Link to="/careers">Careers</Link>
              <Link to="/advertise">Advertise</Link>
              <Link to="/reviews">Recent Reviews</Link>
              <Link to="/write-review">Write a Review</Link>
              <Link to="/terms">Terms</Link>
              <Link to="/privacy">Privacy</Link>
              <Link to="/guidelines">Guidelines</Link>
              <a href="mailto:hello@yursay.com">hello@yursay.com</a>
            </nav>
          </div>
          <div className="footer-bottom">
            <p>© 2026 YurSay Technology Limited · Lagos, Nigeria · www.yursay.com</p>
            <p>Built for Africa · Starting Nigeria → 54 Countries</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
