import { useState } from 'react';
import Icon from '../../components/Icon';
import Button from '../../components/Button';
import AvailabilityCalendar from '../../components/bookings/AvailabilityCalendar';
import BookingModal from '../../components/bookings/BookingModal';

const industries = ['All', 'Technology', 'Finance', 'Healthcare', 'Education', 'Marketing', 'Manufacturing'];

const businesses = [
  { name: 'TechVentures Inc.', industry: 'Technology', type: 'SaaS Company', location: 'Lagos, Nigeria', match: 92, verified: true, avatar: 'TV', bio: 'Building next-gen enterprise software solutions for African markets.' },
  { name: 'GreenScale Solutions', industry: 'Healthcare', type: 'Service Provider', location: 'Nairobi, Kenya', match: 87, verified: true, avatar: 'GS', bio: 'Sustainable health-tech solutions for underserved communities.' },
  { name: 'Atlas Capital Group', industry: 'Finance', type: 'Investment Firm', location: 'Accra, Ghana', match: 85, verified: true, avatar: 'AC', bio: 'Early-stage VC focused on B2B startups across West Africa.' },
  { name: 'Bloom Strategy', industry: 'Marketing', type: 'Consulting Firm', location: 'Cape Town, SA', match: 81, verified: false, avatar: 'BS', bio: 'Growth marketing and GTM strategy for scaling companies.' },
  { name: 'NovaBridge Labs', industry: 'Technology', type: 'R&D Lab', location: 'Kigali, Rwanda', match: 79, verified: true, avatar: 'NL', bio: 'Pioneering AI research and development partnerships.' },
  { name: 'Meridian Logistics', industry: 'Manufacturing', type: 'Supply Chain', location: 'Lagos, Nigeria', match: 76, verified: true, avatar: 'ML', bio: 'End-to-end supply chain management for African trade.' },
  { name: 'EduPrime Africa', industry: 'Education', type: 'EdTech', location: 'Kampala, Uganda', match: 74, verified: false, avatar: 'EA', bio: 'Digital learning platforms for professional development.' },
  { name: 'Keystone Partners', industry: 'Finance', type: 'Advisory', location: 'Dar es Salaam, TZ', match: 72, verified: true, avatar: 'KP', bio: 'M&A advisory and corporate finance for mid-market firms.' },
];

const DiscoverPage = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [modalTab, setModalTab] = useState('About');
  const [selectedSlot, setSelectedSlot] = useState(null);

  const openBusiness = (biz) => {
    setSelectedBusiness(biz);
    setModalTab('About');
    setSelectedSlot(null);
  };

  const closeModal = () => {
    setSelectedBusiness(null);
    setModalTab('About');
    setSelectedSlot(null);
  };

  const filtered = businesses.filter((b) => {
    const matchesIndustry = selectedIndustry === 'All' || b.industry === selectedIndustry;
    const matchesSearch = b.name.toLowerCase().includes(searchQuery.toLowerCase()) || b.bio.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesIndustry && matchesSearch;
  });

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="pn-hd">
        <div>
          <h2 className="d3">Discover Businesses</h2>
          <p className="small">AI-powered matches based on your business profile and goals.</p>
        </div>
      </div>

      <label className="inp-wrap">
        <Icon n="search" />
        <input
          type="text"
          className="inp"
          placeholder="Search by name or keyword..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </label>

      <div className="chips">
        {industries.map((ind) => (
          <button
            key={ind}
            onClick={() => setSelectedIndustry(ind)}
            className={`chip chip-lg ${selectedIndustry === ind ? 'chip-dark' : 'chip-mute'}`}
          >
            {ind}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', gap: 16 }}>
        {filtered.map((biz) => (
          <div key={biz.name} className="card" style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                <div className="mono xs t0">{biz.avatar}</div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <strong>{biz.name}</strong>
                    {biz.verified && <Icon n="badge-check" />}
                  </div>
                  <p className="tiny">{biz.type} &middot; {biz.location}</p>
                </div>
              </div>
              <span className="chip chip-ok">{biz.match}%</span>
            </div>
            <p className="small">{biz.bio}</p>
            <div className="btn-row">
              <Button variant="primary" size="sm" style={{ flex: 1 }}>Connect</Button>
              <Button variant="ghost" size="sm" onClick={() => openBusiness(biz)}>View Profile</Button>
            </div>
          </div>
        ))}
      </div>

      {selectedBusiness && (
        <div className="modal-bg open" onClick={closeModal}>
          <div
            className="modal"
            style={{ width: modalTab === 'Bookings' ? 'min(820px,100%)' : undefined }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-hd">
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div className="mono xs t0">{selectedBusiness.avatar}</div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <h2 className="card-t">{selectedBusiness.name}</h2>
                    {selectedBusiness.verified && <Icon n="badge-check" />}
                  </div>
                  <p className="tiny">{selectedBusiness.type} &middot; {selectedBusiness.location}</p>
                  <span className="chip chip-ok chip-sm" style={{ marginTop: 6 }}>{selectedBusiness.match}% match</span>
                </div>
              </div>
              <button type="button" className="btn btn-ghost btn-xs" aria-label="Close" onClick={closeModal}><Icon n="x" /></button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', marginBottom: 18 }}>
              <span className="tag">{selectedBusiness.industry}</span>
              <div className="chips">
                {['About', 'Bookings'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setModalTab(tab)}
                    className={`chip ${modalTab === tab ? 'chip-dark' : 'chip-mute'}`}
                  >
                    {tab === 'Bookings' && <Icon n="clock" />}
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {modalTab === 'About' && (
              <>
                <div style={{ marginBottom: 20 }}>
                  <h3 className="fg-label">About</h3>
                  <p className="small">{selectedBusiness.bio}</p>
                </div>
                <div className="btn-row">
                  <Button variant="primary" onClick={closeModal} style={{ flex: 1 }}>Connect</Button>
                  <Button variant="outline" onClick={closeModal} style={{ flex: 1 }}>Send Message</Button>
                </div>
              </>
            )}

            {modalTab === 'Bookings' && (
              <AvailabilityCalendar
                mode="view"
                onBook={(slot) => setSelectedSlot(slot)}
              />
            )}
          </div>
        </div>
      )}

      {selectedSlot && selectedBusiness && (
        <BookingModal
          slot={selectedSlot}
          businessName={selectedBusiness.name}
          onClose={() => setSelectedSlot(null)}
          onConfirm={() => {
            setSelectedSlot(null);
            closeModal();
          }}
        />
      )}
    </div>
  );
};

export default DiscoverPage;
