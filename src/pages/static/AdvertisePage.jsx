import { useState } from 'react';
import PageShell from './PageShell';
import Icon from '../../components/Icon';

const cards = [
  ['search', 'Search Placement', 'Appear near the top when customers search your category.'],
  ['layout-grid', 'Category Spotlight', 'Feature your business on the category pages that matter to you.'],
  ['map-pin', 'City Campaigns', 'Focus your budget on customers in a chosen city.'],
];

const AdvertisePage = () => {
  const [done, setDone] = useState(false);
  const submit = (e) => { e.preventDefault(); setDone(true); };

  return (
    <PageShell>
      <div className="wrap pg-top">
        <div className="split-hero deep">
          <div className="split-t">
            <span className="tagline"><Icon n="zap" /> Advertise with Us</span>
            <h1 className="d2">Reach Shoppers When They Are Ready to Buy</h1>
            <p className="lede">Put your business in front of people already searching on YurSay.</p>
          </div>
          <img className="split-img" src="/img/banner.jpg" alt="A Lagos shop owner handing a wrapped order to a happy customer" />
        </div>
      </div>
      <div className="sec">
        <div className="wrap pub-stack">
          <div className="three">
            {cards.map(([ic, t, d]) => (
              <div className="plain-card" key={t}><i><Icon n={ic} /></i><h3 className="d4">{t}</h3><p className="small">{d}</p></div>
            ))}
          </div>
          <div className="note-card limey"><h3 className="d4">Ads Never Change a Rating</h3><p className="small">Every paid placement is clearly labelled. Advertising has no effect on your reviews or Trust Score.</p></div>
          <div className="two-text">
            <h2 className="d2">Tell Us About Your Campaign</h2>
            <div>
              {!done ? (
                <form onSubmit={submit}>
                  <div className="two" style={{ gap: '0 14px' }}>
                    <div className="fg"><label className="fg-label" htmlFor="adBiz">Business Name</label><input className="inp" id="adBiz" required /></div>
                    <div className="fg"><label className="fg-label" htmlFor="adEmail">Work Email</label><input className="inp" id="adEmail" type="email" required /></div>
                  </div>
                  <div className="fg"><label className="fg-label" htmlFor="adGoal">Main Goal</label><select className="inp" id="adGoal"><option>More profile views</option><option>More customers in one city</option><option>Launch a new product</option></select></div>
                  <div className="fg"><label className="fg-label" htmlFor="adMsg">Campaign Details</label><textarea className="txta" id="adMsg" style={{ minHeight: 110 }} /></div>
                  <button className="btn btn-primary btn-lg" type="submit">Send Enquiry</button>
                </form>
              ) : (
                <div className="form-done">
                  <div className="success-ico" aria-hidden="true"><Icon n="check" /></div>
                  <h2 className="d3">Enquiry Sent</h2>
                  <p className="small">Our team will contact you.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
};

export default AdvertisePage;
