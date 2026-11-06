import { useState } from 'react';
import Icon from '../../components/Icon';
import Button from '../../components/Button';

const categories = ['All', 'Partnerships', 'Contracts', 'Joint Ventures', 'Vendor Sourcing', 'Investment'];

const opportunities = [
  { id: 1, title: 'Looking for SaaS Integration Partner', company: 'TechVentures Inc.', category: 'Partnerships', location: 'Remote', posted: '2 hours ago', description: 'We need a SaaS partner to integrate our CRM with existing enterprise tools. Must have experience with API development and B2B integrations.', budget: '$10k - $25k', responses: 8 },
  { id: 2, title: 'Supply Chain Management Vendor Needed', company: 'Meridian Logistics', category: 'Vendor Sourcing', location: 'Lagos, Nigeria', posted: '5 hours ago', description: 'Seeking a reliable vendor for warehouse management system implementation across 3 locations.', budget: '$50k - $100k', responses: 12 },
  { id: 3, title: 'Joint Venture: EdTech Expansion into East Africa', company: 'EduPrime Africa', category: 'Joint Ventures', location: 'East Africa', posted: '1 day ago', description: 'Looking for a partner to co-invest and co-develop our digital learning platform for the East African market.', budget: 'Equity partnership', responses: 5 },
  { id: 4, title: 'Marketing Strategy Consultant for Product Launch', company: 'NovaBridge Labs', category: 'Contracts', location: 'Remote', posted: '1 day ago', description: 'Need an experienced B2B marketing consultant to develop and execute our go-to-market strategy for a new AI product.', budget: '$15k - $30k', responses: 15 },
  { id: 5, title: 'Seed Investment Round: HealthTech Startup', company: 'GreenScale Solutions', category: 'Investment', location: 'Nairobi, Kenya', posted: '2 days ago', description: 'Raising $500k seed round for our health-tech platform. Looking for investors with healthcare or impact focus.', budget: '$500k raise', responses: 20 },
  { id: 6, title: 'Contract: Financial Advisory Services', company: 'Keystone Partners', category: 'Contracts', location: 'Dar es Salaam', posted: '3 days ago', description: 'Seeking a corporate finance advisory firm for an upcoming M&A transaction in the manufacturing sector.', budget: 'Negotiable', responses: 7 },
];

const OpportunitiesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showPostModal, setShowPostModal] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);

  const filtered = selectedCategory === 'All'
    ? opportunities
    : opportunities.filter((o) => o.category === selectedCategory);

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="pn-hd">
        <div>
          <h2 className="d3">Opportunity Board</h2>
          <p className="small">Discover partnerships, contracts, and growth opportunities.</p>
        </div>
        <Button variant="accent" icon="plus" onClick={() => setShowPostModal(true)}>Post Opportunity</Button>
      </div>

      <div className="chips">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`chip chip-lg ${selectedCategory === cat ? 'chip-dark' : 'chip-mute'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="feed">
        {filtered.map((opp) => (
          <div key={opp.id} className="card" style={{ display: 'grid', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <h3 className="card-t" style={{ marginBottom: 4 }}>{opp.title}</h3>
                <p className="tiny">{opp.company} &middot; {opp.location} &middot; {opp.posted}</p>
              </div>
              <span className="tag">{opp.category}</span>
            </div>
            <p className="small">{opp.description}</p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
              <div className="chips">
                <span className="chip chip-primary">{opp.budget}</span>
                <span className="chip chip-mute">{opp.responses} responses</span>
              </div>
              <Button variant="outline" size="sm" onClick={() => setSelectedOpportunity(opp)}>Express Interest</Button>
            </div>
          </div>
        ))}
      </div>

      {selectedOpportunity && (
        <div className="modal-bg open" onClick={() => setSelectedOpportunity(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-hd">
              <h2 className="d3" style={{ fontSize: 28 }}>Express Interest</h2>
              <button type="button" className="btn btn-ghost btn-xs" aria-label="Close" onClick={() => setSelectedOpportunity(null)}><Icon n="x" /></button>
            </div>

            <div className="card fill" style={{ padding: 18, marginBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
                <div>
                  <strong>{selectedOpportunity.title}</strong>
                  <p className="tiny">{selectedOpportunity.company} &middot; {selectedOpportunity.location}</p>
                </div>
                <span className="tag">{selectedOpportunity.category}</span>
              </div>
              <p className="tiny" style={{ marginTop: 8, fontWeight: 600 }}>{selectedOpportunity.budget}</p>
            </div>

            <form>
              <div className="fg">
                <label className="fg-label">Your Message / Proposal</label>
                <textarea className="txta" rows={4} placeholder="Describe how you can help or what you bring to this opportunity..." />
              </div>
              <div className="fg">
                <label className="fg-label">Contact Preference</label>
                <div className="btn-row">
                  {['Email', 'Platform Message'].map((opt) => (
                    <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                      <input type="radio" name="contactPref" defaultChecked={opt === 'Platform Message'} />
                      <span className="small">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
              <Button variant="accent" full onClick={() => setSelectedOpportunity(null)}>Submit Interest</Button>
            </form>
          </div>
        </div>
      )}

      {showPostModal && (
        <div className="modal-bg open" onClick={() => setShowPostModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-hd">
              <h2 className="d3" style={{ fontSize: 28 }}>Post an Opportunity</h2>
              <button type="button" className="btn btn-ghost btn-xs" aria-label="Close" onClick={() => setShowPostModal(false)}><Icon n="x" /></button>
            </div>
            <form>
              <div className="fg">
                <label className="fg-label">Title</label>
                <input type="text" className="inp" placeholder="What are you looking for?" />
              </div>
              <div className="fg">
                <label className="fg-label">Category</label>
                <select className="sel" style={{ width: '100%' }}>
                  {categories.filter(c => c !== 'All').map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="fg">
                <label className="fg-label">Description</label>
                <textarea className="txta" rows={4} placeholder="Describe the opportunity in detail..." />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 14 }}>
                <div className="fg">
                  <label className="fg-label">Budget</label>
                  <input type="text" className="inp" placeholder="e.g. $10k - $25k" />
                </div>
                <div className="fg">
                  <label className="fg-label">Location</label>
                  <input type="text" className="inp" placeholder="e.g. Remote" />
                </div>
              </div>
              <Button variant="accent" full onClick={() => setShowPostModal(false)}>Post Opportunity</Button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default OpportunitiesPage;
