import { useState } from 'react';
import PageShell from './PageShell';
import Button from '../../components/Button';
import Icon from '../../components/Icon';

const feats = ['Everything in Pro', 'Up to 5 branch profiles', 'Team seats & roles', 'API access & data export', 'Dedicated support'];

const ContactSalesPage = () => {
  const [done, setDone] = useState(false);
  const submit = (e) => { e.preventDefault(); setDone(true); };

  return (
    <PageShell>
      <div className="wrap pg-top">
        <div className="form-page">
          <div className="form-side dark">
            <span className="tagline"><Icon n="store" /> Business Plan</span>
            <h1 className="d2">Talk to Our Team</h1>
            <p className="lede">For multi-branch brands and growing teams.</p>
            <div className="plan-price">₦25,000</div>
            <div className="plan-per">per month</div>
            <div className="plan-feats" style={{ margin: 0 }}>
              {feats.map((f) => <div className="plan-feat" key={f}><Icon n="check" />{f}</div>)}
            </div>
          </div>
          <div className="form-main">
            {!done ? (
              <form onSubmit={submit}>
                <div className="two" style={{ gap: '0 14px' }}>
                  <div className="fg"><label className="fg-label" htmlFor="csName">Full Name</label><input className="inp" id="csName" required placeholder="e.g. Adaeze Nwosu" /></div>
                  <div className="fg"><label className="fg-label" htmlFor="csBiz">Business Name</label><input className="inp" id="csBiz" required placeholder="e.g. Trendy Kicks NG" /></div>
                  <div className="fg"><label className="fg-label" htmlFor="csEmail">Work Email</label><input className="inp" id="csEmail" type="email" required placeholder="you@business.com" /></div>
                  <div className="fg"><label className="fg-label" htmlFor="csPhone">Phone Number</label><input className="inp" id="csPhone" placeholder="+234…" /></div>
                </div>
                <div className="fg"><label className="fg-label" htmlFor="csBranches">Number of Branches</label>
                  <select className="inp" id="csBranches"><option>1 branch</option><option>2 to 5 branches</option><option>More than 5 branches</option></select>
                </div>
                <div className="fg"><label className="fg-label" htmlFor="csMsg">What Do You Need?</label><textarea className="txta" id="csMsg" style={{ minHeight: 120 }} placeholder="Tell us about your team and what you want to achieve" /></div>
                <button className="btn btn-primary btn-lg btn-w" type="submit">Send Message</button>
              </form>
            ) : (
              <div className="form-done">
                <div className="success-ico" aria-hidden="true"><Icon n="check" /></div>
                <h2 className="d3">Message Sent</h2>
                <p className="small">Our team will contact you.</p>
                <Button to="/pricing" variant="outline">Back to Pricing</Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
};

export default ContactSalesPage;
