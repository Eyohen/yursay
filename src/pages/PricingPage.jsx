/* eslint-disable react/prop-types */
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import Chip from '../components/Chip';
import Icon from '../components/Icon';

const Feat = ({ children, off }) => (
  <div className={`plan-feat${off ? ' off' : ''}`}><Icon n={off ? 'x' : 'check'} />{children}</div>
);

const faqs = [
  ['Is claiming my business free?', 'Yes. Claiming and verifying your profile is free, and so is responding to reviews.'],
  ['Can I cancel Pro?', 'Yes, any time from Billing in your dashboard. You keep Pro until your paid period ends, then move to the Free Plan.'],
  ['Does paying improve my rating?', 'No. Ratings and customer feedback can never be bought, edited, or removed.'],
  ['What does the Business plan add?', 'Everything in Pro, plus up to 5 branch profiles, team seats and roles, API access and data export, and dedicated support.'],
];

const PricingPage = () => {
  const [yr, setYr] = useState(false);

  return (
    <div>
      <Navbar />
      <main>
        <div className="wrap pg-top">
          <div className="pub-head">
            <h1 className="d1">Pricing &amp; Plans</h1>
            <p className="lede">Grow trust, respond faster, and understand your customers. Upgrade any time, cancel any time.</p>
            <div className="bill-tog" role="group" aria-label="Billing period">
              <button type="button" className={yr ? '' : 'on'} onClick={() => setYr(false)}>Monthly</button>
              <button type="button" className={yr ? 'on' : ''} onClick={() => setYr(true)}>Yearly · Save 20%</button>
            </div>
          </div>
          <div className="plans">
            <div className="plan">
              <div className="plan-name">Free</div><div className="plan-desc">For businesses just getting started with reviews</div>
              <div className="plan-price">₦0</div><div className="plan-per">forever</div>
              <div className="plan-feats">
                <Feat>Claim &amp; verify your profile</Feat><Feat>Respond to all reviews</Feat><Feat>Basic monthly analytics</Feat>
                <Feat off>Audience insights</Feat><Feat off>Priority placement in search</Feat>
              </div>
              <Button to="/signup" variant="outline" full>Claim Your Business</Button>
            </div>
            <div className="plan dark">
              <div className="notch"><Chip variant="lime">Most Popular</Chip></div>
              <div className="plan-name">Pro</div><div className="plan-desc">For serious vendors building a trusted reputation</div>
              <div className="plan-price">{yr ? '₦6,000' : '₦7,500'}</div><div className="plan-per">per month{yr ? ', billed yearly' : ''}</div>
              <div className="plan-feats">
                <Feat>Everything in Free</Feat><Feat>Full analytics &amp; audience insights</Feat><Feat>Pro Trust Badge on your profile</Feat>
                <Feat>Priority placement in search</Feat><Feat>Review alerts via WhatsApp</Feat>
              </div>
              <Button to="/business-dashboard" variant="accent" icon="zap" full>Upgrade to Pro</Button>
            </div>
            <div className="plan line">
              <div className="plan-name">Business</div><div className="plan-desc">For multi-branch brands and growing teams</div>
              <div className="plan-price">{yr ? '₦20,000' : '₦25,000'}</div><div className="plan-per">per month{yr ? ', billed yearly' : ''}</div>
              <div className="plan-feats">
                <Feat>Everything in Pro</Feat><Feat>Up to 5 branch profiles</Feat><Feat>Team seats &amp; roles</Feat>
                <Feat>API access &amp; data export</Feat><Feat>Dedicated support</Feat>
              </div>
              <Button to="/contact-sales" variant="outline" full>Contact Sales</Button>
            </div>
          </div>
          <p className="tiny plan-note" style={{ marginTop: 20 }}><Icon n="shield-check" /> Paying never changes your reviews. Ratings and customer feedback can never be bought, edited, or removed.</p>
        </div>
        <div className="sec" style={{ paddingTop: 'clamp(40px,5vw,72px)' }}>
          <div className="wrap two-text">
            <h2 className="d2">Questions</h2>
            <div className="faq">
              {faqs.map(([q, a]) => (
                <details key={q}><summary>{q}</summary><p className="small">{a}</p></details>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PricingPage;
