import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Icon from '../../components/Icon';
import Button from '../../components/Button';

const stats = [
  { label: 'Total Connections', value: '47', change: '+5 this week', icon: 'users' },
  { label: 'Pending Requests', value: '12', change: '3 new today', icon: 'clock' },
  { label: 'Active Opportunities', value: '8', change: '2 matches found', icon: 'handshake' },
  { label: 'Messages', value: '23', change: '3 unread', icon: 'message-circle' },
];

const recentMatches = [
  { name: 'TechVentures Inc.', type: 'Technology Partner', match: 92, avatar: 'TV' },
  { name: 'GreenScale Solutions', type: 'Service Provider', match: 87, avatar: 'GS' },
  { name: 'Atlas Capital Group', type: 'Investor', match: 85, avatar: 'AC' },
  { name: 'Bloom Strategy', type: 'Consultant', match: 81, avatar: 'BS' },
];

const recentActivity = [
  { text: 'TechVentures Inc. accepted your connection request', time: '2 hours ago', type: 'connection' },
  { text: 'New opportunity posted: "Looking for SaaS integration partner"', time: '4 hours ago', type: 'opportunity' },
  { text: 'Sarah Chen sent you a message', time: '5 hours ago', type: 'message' },
  { text: 'Your profile was viewed 15 times this week', time: '1 day ago', type: 'profile' },
  { text: 'Atlas Capital Group wants to connect', time: '1 day ago', type: 'connection' },
];

const activityIcon = { connection: 'users', opportunity: 'handshake', message: 'message-circle', profile: 'eye' };

const upcomingEvents = [
  { title: 'B2B Networking Mixer', date: 'Apr 5, 2025', time: '2:00 PM WAT' },
  { title: 'AI in Business Webinar', date: 'Apr 8, 2025', time: '11:00 AM WAT' },
];

const DashboardHome = () => {
  const { user, profile } = useAuth();
  const firstName = user?.accountType === 'personal'
    ? profile?.firstName || profile?.displayName?.split(' ')[0]
    : profile?.contactName?.split(' ')[0] || profile?.businessName || 'there';

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="pn-hd">
        <div>
          <h2 className="d3">Welcome back, {firstName}</h2>
          <p className="small">
            {user?.accountType === 'business'
              ? 'Here is a snapshot of your business network activity.'
              : 'Here is a snapshot of your personal network activity.'}
          </p>
        </div>
      </div>

      <div className="stats">
        {stats.map((stat, i) => (
          <div key={stat.label} className={`stat${i === 0 ? ' hl' : ''}`}>
            <div className="stat-ico"><Icon n={stat.icon} /></div>
            <div className="stat-num">{stat.value}</div>
            <div className="stat-lbl">{stat.label}</div>
            <div className="stat-trend">{stat.change}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-hd">
          <h3 className="card-t"><Icon n="sparkles" /> AI-Recommended Matches</h3>
          <Button to="/dashboard/discover" variant="ghost" size="xs">View All</Button>
        </div>
        <div style={{ display: 'grid', gap: 14 }}>
          {recentMatches.map((match) => (
            <div key={match.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
                <div className="av t0">{match.avatar}</div>
                <div>
                  <strong>{match.name}</strong>
                  <p className="tiny">{match.type}</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="chip chip-ok">{match.match}% match</span>
                <Button variant="outline" size="xs">Connect</Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 20 }}>
        <div className="card">
          <div className="card-hd"><h3 className="card-t"><Icon n="bar-chart-3" /> Recent Activity</h3></div>
          <div style={{ display: 'grid', gap: 16 }}>
            {recentActivity.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 12 }}>
                <span className="av xs t0"><Icon n={activityIcon[item.type]} /></span>
                <div>
                  <p style={{ fontSize: 15 }}>{item.text}</p>
                  <p className="tiny">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card fill">
          <div className="card-hd"><h3 className="card-t"><Icon n="party-popper" /> Upcoming Events</h3></div>
          <div style={{ display: 'grid', gap: 12 }}>
            {upcomingEvents.map((event) => (
              <div key={event.title} className="card" style={{ padding: 18 }}>
                <strong>{event.title}</strong>
                <p className="tiny">{event.date} &middot; {event.time}</p>
              </div>
            ))}
          </div>
          <p className="tiny" style={{ marginTop: 14 }}>
            <Link to="/dashboard/opportunities" className="btn-text">Browse opportunities</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
