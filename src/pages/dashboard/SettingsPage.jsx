/* eslint-disable react/prop-types */
import { useState } from 'react';
import Button from '../../components/Button';

const tabs = ['Account', 'Notifications', 'Privacy', 'Billing'];

const Toggle = ({ on, onClick, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={on}
    aria-label={label}
    onClick={onClick}
    style={{
      width: 48, height: 28, borderRadius: 999, position: 'relative', flex: 'none',
      background: on ? '#000' : 'var(--hair, #d9d9d9)', transition: 'background .15s',
      cursor: onClick ? 'pointer' : 'default',
    }}
  >
    <span
      style={{
        position: 'absolute', top: 4, left: on ? 24 : 4, width: 20, height: 20, borderRadius: '50%',
        background: on ? 'var(--lime)' : '#fff', transition: 'left .15s',
      }}
    />
  </button>
);

const Field = ({ label, children }) => (
  <div className="fg">
    <label className="fg-label">{label}</label>
    {children}
  </div>
);

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('Account');
  const [notifications, setNotifications] = useState({
    newConnections: true,
    messages: true,
    opportunities: true,
    events: false,
    marketing: false,
    weeklyDigest: true,
  });

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="pn-hd">
        <div>
          <h2 className="d3">Settings</h2>
          <p className="small">Manage your account preferences and settings.</p>
        </div>
      </div>

      <div className="chips">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`chip chip-lg ${activeTab === tab ? 'chip-dark' : 'chip-mute'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Account' && (
        <div style={{ display: 'grid', gap: 20, maxWidth: 720 }}>
          <div className="card">
            <h3 className="card-t" style={{ marginBottom: 18 }}>Personal Information</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', columnGap: 16 }}>
              <Field label="First name"><input type="text" defaultValue="John" className="inp" /></Field>
              <Field label="Last name"><input type="text" defaultValue="Doe" className="inp" /></Field>
            </div>
            <Field label="Email"><input type="email" defaultValue="john@acmecorp.com" className="inp" /></Field>
            <Field label="Role"><input type="text" defaultValue="CEO & Co-Founder" className="inp" /></Field>
            <Button variant="primary">Save Changes</Button>
          </div>

          <div className="card">
            <h3 className="card-t" style={{ marginBottom: 18 }}>Change Password</h3>
            <Field label="Current password"><input type="password" className="inp" /></Field>
            <Field label="New password"><input type="password" className="inp" /></Field>
            <Field label="Confirm new password"><input type="password" className="inp" /></Field>
            <Button variant="primary">Update Password</Button>
          </div>

          <div className="card fill">
            <h3 className="card-t" style={{ marginBottom: 6 }}>Danger Zone</h3>
            <p className="small" style={{ marginBottom: 16 }}>Permanently delete your account and all associated data.</p>
            <Button variant="danger">Delete Account</Button>
          </div>
        </div>
      )}

      {activeTab === 'Notifications' && (
        <div className="card" style={{ maxWidth: 720 }}>
          <h3 className="card-t" style={{ marginBottom: 18 }}>Email Notifications</h3>
          <div style={{ display: 'grid', gap: 20 }}>
            {[
              { key: 'newConnections', label: 'New connection requests', desc: 'When someone sends you a connection request' },
              { key: 'messages', label: 'New messages', desc: 'When you receive a new message' },
              { key: 'opportunities', label: 'Opportunity matches', desc: 'When new opportunities match your profile' },
              { key: 'events', label: 'Events & webinars', desc: 'Notifications about upcoming events' },
              { key: 'marketing', label: 'Marketing & updates', desc: 'Product updates and promotional content' },
              { key: 'weeklyDigest', label: 'Weekly digest', desc: 'A weekly summary of your network activity' },
            ].map((item) => (
              <div key={item.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                <div>
                  <strong>{item.label}</strong>
                  <p className="tiny">{item.desc}</p>
                </div>
                <Toggle
                  on={notifications[item.key]}
                  label={item.label}
                  onClick={() => setNotifications((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Privacy' && (
        <div className="card" style={{ maxWidth: 720 }}>
          <h3 className="card-t" style={{ marginBottom: 18 }}>Privacy Settings</h3>
          <div style={{ display: 'grid', gap: 20 }}>
            {[
              { label: 'Show my profile in search results', enabled: true },
              { label: 'Allow connection requests from anyone', enabled: true },
              { label: 'Show my email to connections', enabled: false },
              { label: 'Show my phone to connections', enabled: false },
              { label: 'Allow messages from non-connections', enabled: true },
            ].map((item) => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
                <strong>{item.label}</strong>
                <Toggle on={item.enabled} label={item.label} />
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'Billing' && (
        <div style={{ display: 'grid', gap: 20, maxWidth: 720 }}>
          <div className="card dark">
            <div className="card-hd">
              <h3 className="card-t">Current Plan</h3>
              <span className="chip chip-lime">Free Plan</span>
            </div>
            <p className="small" style={{ marginBottom: 16 }}>You&apos;re on the Free plan. Upgrade to unlock advanced features.</p>
            <Button variant="accent" to="/pricing">Upgrade to Premium</Button>
          </div>

          <div className="card">
            <h3 className="card-t" style={{ marginBottom: 10 }}>Billing History</h3>
            <p className="small">No billing history yet. Upgrade your plan to get started.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
