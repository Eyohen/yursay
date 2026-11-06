import PageShell from './PageShell';
import Button from '../../components/Button';
import Icon from '../../components/Icon';

const promises = [
  ['star', 'Reviews Stay Up', 'Permanent verified reviews vendors cannot delete.'],
  ['clipboard-list', 'Proof Stays Up', 'Vendors can respond, but can never remove a comparison.'],
  ['shield-check', 'Ratings Are Not for Sale', 'Paying never changes your reviews. Ratings and customer feedback can never be bought, edited, or removed.'],
];

const AboutPage = () => (
  <PageShell>
    <div className="wrap pg-top">
      <div className="split-hero dark">
        <div className="split-t">
          <span className="tagline"><Icon n="globe" /> About YurSay</span>
          <h1 className="d2">Africa&apos;s First Dedicated Consumer Review Platform</h1>
          <p className="lede">Real experiences. Verified vendors. Transparent trust, from Lagos to 54 countries.</p>
        </div>
        <img className="split-img" src="/img/friends.jpg" alt="Three friends laughing together over a phone in a Lagos cafe" />
      </div>
    </div>
    <div className="sec">
      <div className="wrap pub-stack">
        <div className="two-text">
          <h2 className="d2">Why We Built YurSay</h2>
          <div className="prose">
            <p>Buying online in Africa often comes down to screenshots, DMs and hope. You see a nice post, send the money, and wait to find out what you really bought.</p>
            <p>YurSay changes that. Search any business, Instagram vendor or service, and read what real customers experienced before you pay. Vendors get a fair place to respond, and good businesses get the credit they have earned.</p>
          </div>
        </div>
        <div className="sec-hd" style={{ margin: 0 }}><h2 className="d2">What We Promise</h2></div>
        <div className="three">
          {promises.map(([ic, t, d]) => (
            <div className="plain-card" key={t}><i><Icon n={ic} /></i><h3 className="d4">{t}</h3><p className="small">{d}</p></div>
          ))}
        </div>
        <div className="pub-cta deep">
          <div><h2 className="d3">Built for Africa. Starting in Nigeria.</h2><p className="small">YurSay Technology Limited · Lagos, Nigeria · www.yursay.com · hello@yursay.com</p></div>
          <div className="btn-row">
            <Button to="/write-review" variant="accent" icon="pen-line">Write a Review</Button>
            <Button to="/careers" variant="outline">Join the Team</Button>
          </div>
        </div>
      </div>
    </div>
  </PageShell>
);

export default AboutPage;
