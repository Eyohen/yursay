/* eslint-disable react/prop-types */
import { useState } from 'react';
import Icon from '../../components/Icon';
import Button from '../../components/Button';

const tabs = ['All Connections', 'Pending', 'Sent'];

const connections = [
  { name: 'TechVentures Inc.', type: 'Technology Partner', avatar: 'TV', connected: 'Connected 2 weeks ago', verified: true, status: 'connected' },
  { name: 'GreenScale Solutions', type: 'Service Provider', avatar: 'GS', connected: 'Connected 1 month ago', verified: true, status: 'connected' },
  { name: 'Bloom Strategy', type: 'Consultant', avatar: 'BS', connected: 'Connected 3 weeks ago', verified: false, status: 'connected' },
  { name: 'Meridian Logistics', type: 'Supply Chain', avatar: 'ML', connected: 'Connected 1 month ago', verified: true, status: 'connected' },
  { name: 'EduPrime Africa', type: 'EdTech', avatar: 'EA', connected: 'Connected 2 months ago', verified: false, status: 'connected' },
];

const pendingRequests = [
  { name: 'Atlas Capital Group', type: 'Investment Firm', avatar: 'AC', time: '2 hours ago', verified: true },
  { name: 'Keystone Partners', type: 'Advisory', avatar: 'KP', time: '1 day ago', verified: true },
  { name: 'Nexus Digital', type: 'Digital Agency', avatar: 'ND', time: '2 days ago', verified: false },
];

const sentRequests = [
  { name: 'NovaBridge Labs', type: 'R&D Lab', avatar: 'NL', time: '3 hours ago', status: 'pending' },
  { name: 'Vantage Analytics', type: 'Data Analytics', avatar: 'VA', time: '1 day ago', status: 'pending' },
];

const Row = ({ avatar, children, actions }) => (
  <div className="card" style={{ padding: 18, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
      <div className="av t0">{avatar}</div>
      <div>{children}</div>
    </div>
    <div className="btn-row">{actions}</div>
  </div>
);

const ConnectionsPage = () => {
  const [activeTab, setActiveTab] = useState('All Connections');

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="pn-hd">
        <div>
          <h2 className="d3">Connections</h2>
          <p className="small">Manage your business network and connection requests.</p>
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
            {tab === 'Pending' && <span className="chip chip-lime chip-sm">{pendingRequests.length}</span>}
          </button>
        ))}
      </div>

      {activeTab === 'All Connections' && (
        <div className="feed">
          {connections.map((conn) => (
            <Row
              key={conn.name}
              avatar={conn.avatar}
              actions={<Button variant="outline" size="xs" icon="message-circle">Message</Button>}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <strong>{conn.name}</strong>
                {conn.verified && <span className="chip chip-ok chip-sm"><Icon n="badge-check" /> Verified</span>}
              </div>
              <p className="tiny">{conn.type} &middot; {conn.connected}</p>
            </Row>
          ))}
        </div>
      )}

      {activeTab === 'Pending' && (
        <div className="feed">
          {pendingRequests.map((req) => (
            <Row
              key={req.name}
              avatar={req.avatar}
              actions={<><Button variant="accent" size="xs">Accept</Button><Button variant="ghost" size="xs">Decline</Button></>}
            >
              <strong>{req.name}</strong>
              <p className="tiny">{req.type} &middot; {req.time}</p>
            </Row>
          ))}
        </div>
      )}

      {activeTab === 'Sent' && (
        <div className="feed">
          {sentRequests.map((req) => (
            <Row key={req.name} avatar={req.avatar} actions={<span className="chip chip-warn">Pending</span>}>
              <strong>{req.name}</strong>
              <p className="tiny">{req.type} &middot; Sent {req.time}</p>
            </Row>
          ))}
        </div>
      )}
    </div>
  );
};

export default ConnectionsPage;
