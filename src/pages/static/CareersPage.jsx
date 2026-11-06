import PageShell from './PageShell';
import Icon from '../../components/Icon';

const ROLES = [
  { t: 'Community Moderator', d: 'Trust & Safety', l: 'Lagos' },
  { t: 'Business Verification Officer', d: 'Operations', l: 'Lagos' },
  { t: 'Partnerships Associate', d: 'Growth', l: 'Abuja' },
  { t: 'Product Designer', d: 'Product', l: 'Lagos' },
];

const CareersPage = () => (
  <PageShell>
    <div className="wrap pg-top">
      <div className="split-hero dark">
        <div className="split-t">
          <span className="tagline"><Icon n="users" /> Careers at YurSay</span>
          <h1 className="d2">Help Build Trust in African Commerce</h1>
          <p className="lede">Join a Lagos team working to make online shopping safer across Africa.</p>
        </div>
        <img className="split-img" src="/img/friends.jpg" alt="Three friends laughing together over a phone in a Lagos cafe" />
      </div>
    </div>
    <div className="sec">
      <div className="wrap pub-stack">
        <div className="sec-hd" style={{ margin: 0 }}><h2 className="d2">Open Roles</h2></div>
        <div className="roles">
          {ROLES.map((r) => (
            <div className="role" key={r.t}>
              <div><div className="d4">{r.t}</div><div className="tiny">{r.d} · {r.l}</div></div>
              <a className="btn btn-outline btn-sm" href={`mailto:hello@yursay.com?subject=${encodeURIComponent('Application: ' + r.t)}`}>Apply</a>
            </div>
          ))}
        </div>
        <div className="pub-cta deep">
          <div><h2 className="d3">Don&apos;t See Your Role?</h2><p className="small">Tell us what you would bring to YurSay at hello@yursay.com.</p></div>
        </div>
      </div>
    </div>
  </PageShell>
);

export default CareersPage;
