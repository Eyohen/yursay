import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../Navbar';
import Footer from '../Footer';
import Icon from '../Icon';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: 'layout-grid' },
  { name: 'Discover', path: '/dashboard/discover', icon: 'search' },
  { name: 'Opportunities', path: '/dashboard/opportunities', icon: 'handshake' },
  { name: 'Connections', path: '/dashboard/connections', icon: 'users' },
  { name: 'Messages', path: '/dashboard/messages', icon: 'message-circle', badge: 3 },
  { name: 'My Profile', path: '/dashboard/profile', icon: 'user' },
  { name: 'Settings', path: '/dashboard/settings', icon: 'settings' },
];

const DashboardLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, profile, logout } = useAuth();

  const isActive = (path) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    return location.pathname.startsWith(path);
  };

  const displayName = user?.accountType === 'business'
    ? profile?.businessName || profile?.contactName || user?.email
    : profile?.displayName || [profile?.firstName, profile?.lastName].filter(Boolean).join(' ') || user?.email;
  const subtitle = user?.accountType === 'business'
    ? profile?.contactName || user?.email
    : user?.email;
  const initials = (displayName || 'CN')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <>
      <Navbar />
      <div className="wrap">
        <div className="dash-hd">
          <div className="dash-who">
            <div className="av xl t0" aria-hidden="true">{initials || 'CN'}</div>
            <div>
              <h1>{displayName || 'Connectin User'}</h1>
              <p className="small">{subtitle || 'Signed in'}</p>
              <div className="chips">
                <span className="chip chip-dark chip-lg"><Icon n="star" /> {user?.accountType === 'business' ? 'Business Account' : 'Personal Account'}</span>
                <span className="chip chip-ok chip-lg"><Icon n="badge-check" /> Signed in</span>
              </div>
            </div>
          </div>
        </div>

        <div className="dash">
          <div className="dash-side">
            <div className="sb dark">
              <div className="sb-lbl">My Account</div>
              <div className="sb-list">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`sb-item${isActive(item.path) ? ' on' : ''}`}
                  >
                    <span className="sb-item-ico"><Icon n={item.icon} /></span>
                    {item.name}
                    {item.badge && (
                      <span className="chip chip-lime chip-sm" style={{ marginLeft: 'auto', marginRight: 14 }}>{item.badge}</span>
                    )}
                  </Link>
                ))}
              </div>
            </div>
            <button type="button" className="btn btn-ghost btn-w" onClick={handleLogout} title="Logout">
              Log out
            </button>
          </div>

          <div style={{ minWidth: 0 }}>
            <Outlet />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DashboardLayout;
