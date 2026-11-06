import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import Chip from '../components/Chip';
import Icon from '../components/Icon';
import Stars from '../components/Stars';
import { useAuth } from '../context/AuthContext';
import {
  getMyVendor, getVendorReviews, adaptVendor, adaptReview,
  respondToReview, claimVendor, searchVendors, updateVendor,
} from '../lib/vendors';

const navItems = [
  { id: 'overview', label: 'Overview', icon: 'bar-chart-3' },
  { id: 'inbox', label: 'Reviews Inbox', icon: 'message-circle' },
  { id: 'analytics', label: 'Analytics', icon: 'trending-up' },
  { id: 'profile', label: 'Edit Profile', icon: 'store' },
  { id: 'upgrade', label: 'Upgrade Plan', icon: 'star' },
];

const Shell = ({ children }) => (
  <div>
    <Navbar />
    <main>{children}</main>
    <Footer />
  </div>
);

const Stat = ({ icon, num, label, trend, hl }) => (
  <div className={`stat${hl ? ' hl' : ''}`}>
    <div className="stat-ico"><Icon n={icon} /></div>
    <div className="stat-num">{num}</div>
    <div className="stat-lbl">{label}</div>
    {trend && <div className="stat-trend">{trend}</div>}
  </div>
);

const Bars = ({ heights, label, peak }) => (
  <div className="bars" aria-label={label} role="img">
    {heights.map((h, i) => <i key={i} className={i === peak ? 'pk' : undefined} style={{ height: `${h}%` }} />)}
  </div>
);

const RRow = ({ num, lab, pct }) => (
  <div className="r-row">
    {num !== undefined ? <span className="r-num">{num}</span> : <span className="r-lab">{lab}</span>}
    <span className="r-track"><span className="r-fill" style={{ width: `${pct}%` }} /></span>
    <span className="r-pct">{pct}%</span>
  </div>
);

const OverviewPanel = ({ vendor, reviews, setPanel }) => {
  const pending = reviews.filter((r) => !r.reply);
  return (
    <div className="dpanel on">
      <div className="stats">
        <Stat hl icon="shield-check" num={vendor.trustScore} label="Trust Score" />
        <Stat icon="star" num={vendor.rating} label="Avg Rating" />
        <Stat icon="message-circle" num={vendor.reviewCount} label="Total Reviews" />
        <Stat icon="eye" num="1.2k" label="Views / Month" />
      </div>
      <div className="card dark" style={{ boxShadow: 'none' }}>
        <div className="card-t">Reviews This Month</div>
        <p className="tiny" style={{ marginTop: 4 }}>Reviews received over the last 30 days</p>
        <Bars label="Review trend chart" peak={9} heights={[40, 60, 35, 80, 55, 70, 90, 65, 85, 100, 75, 62]} />
        <button type="button" className="tiny bars-hint" onClick={() => setPanel('upgrade')}>Upgrade to Pro for detailed analytics, sentiment breakdowns &amp; audience insights →</button>
      </div>
      <div className="card">
        <div className="card-hd"><div className="card-t">Reviews Awaiting Response</div><span className="chip chip-err">{pending.length} Unanswered</span></div>
        <div className="feed">
          {pending.slice(0, 3).map((r) => (
            <div key={r.id} className="inbox">
              <div className="inbox-hd">
                <div className={`av xs ${r.tone || 't1'}`} aria-hidden="true">{r.initials}</div>
                <strong style={{ fontSize: 15 }}>{r.name}</strong>
                <Stars rating={r.rating} size="sm" />
                <span className="tiny push">{r.date}</span>
                <span className="chip chip-err chip-sm">Awaiting Reply</span>
              </div>
              <div className="inbox-q">&quot;{r.body.length > 100 ? `${r.body.slice(0, 100)}…` : r.body}&quot;</div>
            </div>
          ))}
          {pending.length === 0 && <p className="small">All caught up. Every review has a reply.</p>}
        </div>
        <Button variant="outline" full style={{ marginTop: 16 }} onClick={() => setPanel('inbox')}>View All Reviews</Button>
      </div>
    </div>
  );
};

const InboxPanel = ({ reviews }) => {
  const [drafts, setDrafts] = useState({});
  const [sent, setSent] = useState({});
  const [publishing, setPublishing] = useState({});

  const publish = async (reviewId) => {
    const text = drafts[reviewId]?.trim();
    if (!text) return;
    setPublishing((p) => ({ ...p, [reviewId]: true }));
    try {
      await respondToReview(reviewId, text);
      setSent((s) => ({ ...s, [reviewId]: true }));
    } catch (err) {
      console.error('Failed to publish response', err);
    } finally {
      setPublishing((p) => ({ ...p, [reviewId]: false }));
    }
  };

  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const shown = reviews.filter((r) => {
    const replied = r.reply || sent[r.id];
    if (filter === 'awaiting' && replied) return false;
    if (filter === 'replied' && !replied) return false;
    return !search.trim() || r.body.toLowerCase().includes(search.trim().toLowerCase()) || r.name.toLowerCase().includes(search.trim().toLowerCase());
  });

  return (
    <div className="dpanel on">
      <div className="pn-hd">
        <div><h2 className="d3">Reviews Inbox</h2><p className="small">Respond publicly to your customers. Replies build trust and lift your Trust Score</p></div>
        <span className="chip chip-err">{reviews.filter((r) => !r.reply && !sent[r.id]).length} Awaiting Reply</span>
      </div>
      <div className="filters">
        <span className="filter-lbl">Show:</span>
        <select className="sel" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter inbox">
          <option value="all">All Reviews</option><option value="awaiting">Awaiting Reply</option><option value="replied">Replied</option>
        </select>
        <label className="inp-wrap"><Icon n="search" /><input className="inp pill" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search reviews…" aria-label="Search inbox" /></label>
      </div>
      <div className="feed">
        {shown.map((r) => {
          const hasReply = r.reply || sent[r.id];
          return (
            <div key={r.id} className="inbox">
              <div className="inbox-hd">
                <div className={`av sm ${r.tone || 't1'}`} aria-hidden="true">{r.initials}</div>
                <div>
                  <div style={{ fontWeight: 700, lineHeight: 1.2 }}>{r.name}</div>
                  <div className="tiny">{r.date}</div>
                </div>
                <Stars rating={r.rating} size="sm" />
                <span className="push">
                  {hasReply ? <Chip variant="ok" size="sm" icon="badge-check">Replied</Chip> : <Chip variant="err" size="sm">Awaiting Reply</Chip>}
                </span>
              </div>
              <div className="inbox-q">&quot;{r.body}&quot;</div>
              <div className="tags">{r.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              {hasReply ? (
                <div className="rv-reply inbox-reply" style={{ margin: 0 }}>
                  <div className="rv-reply-lbl"><Icon n="store" /> Your Published Response</div>
                  <div className="rv-reply-txt">{r.reply?.text || drafts[r.id]}</div>
                </div>
              ) : (
                <>
                  <textarea
                    className="txta"
                    value={drafts[r.id] || ''}
                    onChange={(e) => setDrafts((d) => ({ ...d, [r.id]: e.target.value }))}
                    placeholder="Write your public response. Customers see this under the review…"
                    aria-label="Response text"
                  />
                  <div className="btn-row">
                    <Button variant="primary" size="sm" icon="send" disabled={!drafts[r.id]?.trim() || publishing[r.id]} onClick={() => publish(r.id)}>
                      {publishing[r.id] ? 'Publishing…' : 'Publish Response'}
                    </Button>
                  </div>
                </>
              )}
            </div>
          );
        })}
        {shown.length === 0 && <p className="small">No reviews to show.</p>}
      </div>
    </div>
  );
};

const AnalyticsPanel = ({ vendor, setPanel }) => (
  <div className="dpanel on">
    <div className="pn-hd">
      <div><h2 className="d3">Analytics</h2><p className="small">How customers find and experience {vendor.name}</p></div>
      <select className="sel" aria-label="Date range"><option>Last 30 Days</option><option>Last 7 Days</option><option>Last 90 Days</option></select>
    </div>
    <div className="stats">
      <Stat hl icon="eye" num="1,248" label="Profile Views" trend={<><Icon n="trending-up" /> 18% vs last month</>} />
      <Stat icon="search" num="3,420" label="Search Appearances" trend={<><Icon n="trending-up" /> 24% vs last month</>} />
      <Stat icon="message-circle" num="32" label="New Reviews" trend={<><Icon n="trending-up" /> 9 more than last month</>} />
      <Stat icon="phone" num="186" label="Contact Clicks" />
    </div>
    <div className="card dark" style={{ boxShadow: 'none' }}>
      <div className="card-hd" style={{ marginBottom: 4 }}><div className="card-t">Profile Views: Last 30 Days</div><span className="chip chip-primary chip-sm">Daily</span></div>
      <p className="tiny">Hover a bar to inspect a specific day</p>
      <Bars label="Profile views chart" peak={15} heights={[32, 45, 38, 56, 48, 62, 52, 70, 58, 76, 66, 82, 71, 88, 95, 100]} />
    </div>
    <div className="two">
      <div className="card">
        <div className="card-t" style={{ marginBottom: 16 }}>Rating Breakdown</div>
        <RRow num="5" pct={64} /><RRow num="4" pct={22} /><RRow num="3" pct={8} /><RRow num="2" pct={4} /><RRow num="1" pct={2} />
      </div>
      <div className="card">
        <div className="card-t" style={{ marginBottom: 16 }}>Top Experience Tags</div>
        <RRow lab="As Advertised" pct={86} /><RRow lab="Speed" pct={78} /><RRow lab="Communication" pct={71} /><RRow lab="Delivery" pct={64} /><RRow lab="Value" pct={52} />
      </div>
    </div>
    <div className="card locked">
      <div className="card-t">Audience Insights</div>
      <div className="locked-blur" aria-hidden="true">
        <div className="stat"><div className="stat-num">68%</div><div className="stat-lbl">From Lagos</div></div>
        <div className="stat"><div className="stat-num">54%</div><div className="stat-lbl">Via @handle Search</div></div>
        <div className="stat"><div className="stat-num">2.4×</div><div className="stat-lbl">Repeat Visitors</div></div>
      </div>
      <div className="locked-over">
        <div className="lock-ico"><Icon n="lock" /></div>
        <div className="d4">Audience Insights is a Pro feature</div>
        <Button variant="accent" size="sm" icon="zap" onClick={() => setPanel('upgrade')}>Upgrade to Pro</Button>
      </div>
    </div>
  </div>
);

const HOURS = [
  { day: 'Mon', time: '9:00 AM – 8:00 PM', on: true }, { day: 'Tue', time: '9:00 AM – 8:00 PM', on: true },
  { day: 'Wed', time: '9:00 AM – 8:00 PM', on: true }, { day: 'Thu', time: '9:00 AM – 8:00 PM', on: true },
  { day: 'Fri', time: '9:00 AM – 9:00 PM', on: true }, { day: 'Sat', time: '10:00 AM – 9:00 PM', on: true },
  { day: 'Sun', time: 'Closed', on: false },
];

const ProfilePanel = ({ vendor, onSaved }) => {
  const [hours, setHours] = useState(HOURS);
  const [form, setForm] = useState({
    name: vendor.name,
    description: vendor.description || '',
    handle: vendor.handle || '',
    whatsapp: vendor.whatsapp || '',
    phone: vendor.phone || '',
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await updateVendor(vendor.id, {
        name: form.name,
        description: form.description,
        handle: form.handle,
        whatsapp: form.whatsapp,
        phone: form.phone,
      });
      onSaved?.(updated);
      setSaved(true);
    } catch (err) {
      console.error('Failed to save profile', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="dpanel on">
      <div className="pn-hd">
        <div><h2 className="d3">Edit Profile</h2><p className="small">Keep your public profile accurate. Complete profiles earn 2× more customer contact</p></div>
      </div>
      <div className="card">
        <div className="card-t" style={{ marginBottom: 18 }}>Business Identity</div>
        <div className="logo-row">
          <div className={`mono lg ${vendor.tone}`}>{vendor.initials}</div>
        </div>
        <div className="two" style={{ gap: '0 16px' }}>
          <div className="fg"><label className="fg-label" htmlFor="ep-name">Business Name</label><input className="inp" id="ep-name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} /></div>
          <div className="fg"><label className="fg-label" htmlFor="ep-cat">Category</label><input className="inp" id="ep-cat" disabled value={vendor.category} /></div>
        </div>
        <div className="fg" style={{ marginBottom: 0 }}>
          <label className="fg-label" htmlFor="ep-desc">Description</label>
          <textarea className="txta" id="ep-desc" style={{ minHeight: 100 }} maxLength={3000} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
          <div className="fg-hint">Shown at the top of your public profile</div>
        </div>
      </div>
      <div className="card">
        <div className="card-t" style={{ marginBottom: 18 }}>Contact &amp; Location</div>
        <div className="two" style={{ gap: '0 16px' }}>
          <div className="fg"><label className="fg-label" htmlFor="ep-ig">Instagram Handle</label><div className="inp-wrap"><Icon n="instagram" /><input className="inp" id="ep-ig" placeholder="@yourhandle" value={form.handle} onChange={(e) => setForm((f) => ({ ...f, handle: e.target.value }))} /></div></div>
          <div className="fg"><label className="fg-label" htmlFor="ep-wa">WhatsApp Number</label><div className="inp-wrap"><Icon n="message-circle" /><input className="inp" id="ep-wa" placeholder="+234 810 555 0134" value={form.whatsapp} onChange={(e) => setForm((f) => ({ ...f, whatsapp: e.target.value }))} /></div></div>
          <div className="fg" style={{ marginBottom: 0 }}><label className="fg-label" htmlFor="ep-ph">Phone Number</label><div className="inp-wrap"><Icon n="phone" /><input className="inp" id="ep-ph" value={form.phone} onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))} /></div></div>
          <div className="fg" style={{ marginBottom: 0 }}><label className="fg-label" htmlFor="ep-city">City / Area</label><div className="inp-wrap"><Icon n="map-pin" /><input className="inp" id="ep-city" disabled value={vendor.location || '—'} readOnly /></div></div>
        </div>
      </div>
      <div className="card">
        <div className="card-hd" style={{ marginBottom: 8 }}>
          <div className="card-t">Business Hours</div>
          <button type="button" className="btn btn-text btn-xs" onClick={() => setHours((h) => h.map((d) => ({ ...d, time: h[0].time, on: h[0].on })))}>Copy Mon to all</button>
        </div>
        {hours.map((d, i) => (
          <div key={d.day} className="hours-row">
            <span className="hours-day">{d.day}</span>
            <span className={d.on ? undefined : 'closed'}>{d.time}</span>
            <span
              className={`tog-pill${d.on ? ' on' : ''}`}
              onClick={() => setHours((h) => h.map((x, idx) => (idx === i ? { ...x, on: !x.on } : x)))}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setHours((h) => h.map((x, idx) => (idx === i ? { ...x, on: !x.on } : x))); } }}
              role="switch" aria-checked={d.on} tabIndex={0}
            />
          </div>
        ))}
      </div>
      <div className="save-row">
        <Button variant="primary" size="lg" icon="save" disabled={saving} onClick={handleSave}>{saving ? 'Saving…' : 'Save Changes'}</Button>
        <span className="tiny push">{saved ? 'Saved just now' : 'Not saved yet'}</span>
      </div>
    </div>
  );
};

const PLANS = [
  {
    name: 'Free', desc: 'For businesses just getting started with reviews', priceMo: '₦0', priceYr: '₦0', per: 'forever',
    features: [['Claim & verify your profile', true], ['Respond to all reviews', true], ['Basic monthly analytics', true], ['Audience insights', false], ['Priority placement in search', false]],
    cta: 'Current Plan', variant: 'ghost', disabled: true,
  },
  {
    name: 'Pro', desc: 'For serious vendors building a trusted reputation', priceMo: '₦7,500', priceYr: '₦6,000', per: 'per month', featured: true,
    features: [['Everything in Free', true], ['Full analytics & audience insights', true], ['Pro Trust Badge on your profile', true], ['Priority placement in search', true], ['Review alerts via WhatsApp', true]],
    cta: 'Upgrade to Pro', variant: 'accent', icon: 'zap',
  },
  {
    name: 'Business', desc: 'For multi-branch brands and growing teams', priceMo: '₦25,000', priceYr: '₦20,000', per: 'per month',
    features: [['Everything in Pro', true], ['Up to 5 branch profiles', true], ['Team seats & roles', true], ['API access & data export', true], ['Dedicated support', true]],
    cta: 'Contact Sales', variant: 'outline',
  },
];

const UpgradePanel = () => {
  const [billing, setBilling] = useState('mo');
  return (
    <div className="dpanel on">
      <div className="plans-hd">
        <h2 className="d3">Choose Your Plan</h2>
        <p className="small">Grow trust, respond faster, and understand your customers. Upgrade any time, cancel any time</p>
        <div className="bill-tog" role="group" aria-label="Billing period">
          <button type="button" className={billing === 'mo' ? 'on' : ''} onClick={() => setBilling('mo')}>Monthly</button>
          <button type="button" className={billing === 'yr' ? 'on' : ''} onClick={() => setBilling('yr')}>Yearly · Save 20%</button>
        </div>
      </div>
      <div className="plans">
        {PLANS.map((plan) => (
          <div key={plan.name} className={`plan${plan.featured ? ' dark' : plan.name === 'Business' ? ' line' : ''}`}>
            {plan.featured && <div className="notch"><span className="chip chip-lime">Most Popular</span></div>}
            <div className="plan-name">{plan.name}</div>
            <div className="plan-desc">{plan.desc}</div>
            <div className="plan-price">{billing === 'mo' ? plan.priceMo : plan.priceYr}</div>
            <div className="plan-per">{plan.per}{billing === 'yr' && plan.priceMo !== '₦0' ? ', billed yearly' : ''}</div>
            <div className="plan-feats">
              {plan.features.map(([label, included]) => (
                <div key={label} className={`plan-feat${included ? '' : ' off'}`}><Icon n={included ? 'check' : 'x'} />{label}</div>
              ))}
            </div>
            <Button variant={plan.variant} full icon={plan.icon} disabled={plan.disabled}>{plan.cta}</Button>
          </div>
        ))}
      </div>
      <p className="tiny plan-note"><Icon n="shield-check" /> Paying never changes your reviews. Ratings and customer feedback can never be bought, edited, or removed.</p>
    </div>
  );
};

const ClaimSearch = ({ onClaimed }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [claimingId, setClaimingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const handle = setTimeout(() => {
      if (!query.trim()) { setResults([]); return; }
      searchVendors({ q: query, limit: 8 }).then((res) => setResults(res.data.map(adaptVendor))).catch(() => setResults([]));
    }, 250);
    return () => clearTimeout(handle);
  }, [query]);

  const handleClaim = async (id) => {
    setClaimingId(id);
    setError('');
    try {
      const claimed = await claimVendor(id);
      onClaimed(claimed);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not claim that listing.');
    } finally {
      setClaimingId(null);
    }
  };

  return (
    <div className="wrap pg-top">
      <div className="stage dark">
        <div className="stage-t">
          <h1 className="d1">Claim your business</h1>
          <p className="lede">Find your listing below to claim it and unlock your dashboard. If it&apos;s not listed yet, write your first review and add it from there.</p>
        </div>
      </div>
      <div className="sheet-w">
        <div className="sheet">
          {error && <div className="chip chip-err" role="alert" style={{ marginBottom: 16 }}>{error}</div>}
          <label className="inp-wrap">
            <Icon n="search" />
            <input className="inp" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search your business name…" aria-label="Search your business name" />
          </label>
          <div className="picks">
            {results.map((v) => (
              <div key={v.id} className="pick">
                <div className={`mono xs ${v.tone}`} aria-hidden="true">{v.initials}</div>
                <div className="pick-t">
                  <div className="pick-n">{v.name}</div>
                  <div className="pick-s">{v.category}{v.location ? ` · ${v.location}` : ''}{v.ownerUserId ? ' · Already claimed' : ''}</div>
                </div>
                <Button variant="primary" size="sm" disabled={claimingId === v.id || Boolean(v.ownerUserId)} onClick={() => handleClaim(v.id)}>
                  {claimingId === v.id ? 'Claiming…' : v.ownerUserId ? 'Claimed' : 'Claim'}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const BusinessDashboardPage = () => {
  const { user } = useAuth();
  const [panel, setPanel] = useState('overview');
  const [vendor, setVendor] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasClaim, setHasClaim] = useState(false);

  const loadDashboard = () => {
    setLoading(true);
    getMyVendor()
      .then((v) => {
        setVendor(adaptVendor(v));
        setHasClaim(true);
        return getVendorReviews(v.id, { limit: 50 });
      })
      .then((res) => res && setReviews(res.data.map(adaptReview)))
      .catch((err) => {
        if (err.response?.status !== 404) console.error('Failed to load business dashboard', err);
        setHasClaim(false);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (user?.accountType === 'business') loadDashboard();
    else setLoading(false);
  }, [user]);

  if (user?.accountType !== 'business') {
    return (
      <Shell>
        <div className="wrap pg-top">
          <div className="stage dark">
            <div className="stage-t">
              <h1 className="d1">This dashboard is for business accounts</h1>
              <p className="lede">Sign up with a business account to claim your listing, respond to reviews, and track your Trust Score.</p>
              <div className="btn-row" style={{ justifyContent: 'center' }}>
                <Button variant="primary" size="lg" to="/signup">Create a Business Account</Button>
              </div>
            </div>
          </div>
        </div>
      </Shell>
    );
  }

  if (loading) {
    return (
      <Shell>
        <div className="wrap pg-top"><p className="small" style={{ textAlign: 'center', padding: '80px 0' }} role="status">Loading your dashboard…</p></div>
      </Shell>
    );
  }

  if (!hasClaim || !vendor) {
    return (
      <Shell>
        <ClaimSearch onClaimed={() => loadDashboard()} />
      </Shell>
    );
  }

  return (
    <Shell>
      <div className="wrap">
        <div className="dash-hd">
          <div className="dash-who">
            <div className={`mono lg ${vendor.tone} tk-logo`} aria-hidden="true">{vendor.initials}</div>
            <div>
              <h1>{vendor.name}</h1>
              <p className="small">Business Dashboard · Free Plan</p>
              <div className="chips">
                {vendor.verified
                  ? <Chip variant="ok" size="lg" icon="badge-check">Verified Business</Chip>
                  : <Chip variant="warn" size="lg">Verification Pending</Chip>}
                {vendor.handle && <Chip variant="acc" size="lg" icon="instagram">{vendor.handle}</Chip>}
              </div>
            </div>
          </div>
          <Button variant="accent" icon="zap" onClick={() => setPanel('upgrade')}>Upgrade to Pro</Button>
        </div>

        <div className="dash">
          <div className="dash-side">
            <div className="sb dark">
              <div className="sb-lbl">Dashboard</div>
              <div className="sb-list">
                {navItems.map((item) => (
                  <button key={item.id} type="button" className={`sb-item${panel === item.id ? ' on' : ''}`} onClick={() => setPanel(item.id)}>
                    <span className="sb-item-ico"><Icon n={item.icon} /></span>{item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div style={{ minWidth: 0 }}>
            {panel === 'overview' && <OverviewPanel vendor={vendor} reviews={reviews} setPanel={setPanel} />}
            {panel === 'inbox' && <InboxPanel reviews={reviews} />}
            {panel === 'analytics' && <AnalyticsPanel vendor={vendor} setPanel={setPanel} />}
            {panel === 'profile' && <ProfilePanel vendor={vendor} onSaved={(v) => setVendor(adaptVendor(v))} />}
            {panel === 'upgrade' && <UpgradePanel />}
          </div>
        </div>
      </div>
    </Shell>
  );
};

export default BusinessDashboardPage;
