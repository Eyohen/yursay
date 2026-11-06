import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Stars from '../components/Stars';
import ReviewCard from '../components/ReviewCard';
import Chip from '../components/Chip';
import Button from '../components/Button';
import Icon from '../components/Icon';
import { getVendor, getVendorReviews, adaptVendor, adaptReview, saveVendor, unsaveVendor } from '../lib/vendors';

const BusinessProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [vendor, setVendor] = useState(null);
  const [vendorReviews, setVendorReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState('overview');
  const [starFilter, setStarFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [rvQuery, setRvQuery] = useState('');

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    Promise.all([getVendor(id), getVendorReviews(id, { sort: 'newest', limit: 20 })])
      .then(([v, reviewsRes]) => {
        setVendor(adaptVendor(v));
        setVendorReviews(reviewsRes.data.map(adaptReview));
      })
      .catch((err) => {
        console.error('Failed to load business', err);
        setNotFound(true);
      })
      .finally(() => setLoading(false));
  }, [id]);

  const ratingBreakdown = useMemo(() => {
    if (!vendorReviews.length) return [];
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    vendorReviews.forEach((r) => { counts[r.rating] = (counts[r.rating] || 0) + 1; });
    return [5, 4, 3, 2, 1].map((stars) => ({
      stars,
      pct: Math.round((counts[stars] / vendorReviews.length) * 100),
    }));
  }, [vendorReviews]);

  const topTags = useMemo(() => {
    const freq = {};
    vendorReviews.forEach((r) => r.tags.forEach((t) => { freq[t] = (freq[t] || 0) + 1; }));
    return Object.entries(freq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([tag, count]) => ({ tag, pct: Math.round((count / vendorReviews.length) * 100) }));
  }, [vendorReviews]);

  const visibleReviews = useMemo(() => {
    let list = [...vendorReviews];
    if (starFilter === '12') list = list.filter((r) => r.rating <= 2);
    else if (starFilter !== 'all') list = list.filter((r) => r.rating === Number(starFilter));
    if (rvQuery.trim()) list = list.filter((r) => r.body.toLowerCase().includes(rvQuery.trim().toLowerCase()));
    if (sortBy === 'helpful') list.sort((x, y) => y.helpful - x.helpful);
    else if (sortBy === 'high') list.sort((x, y) => y.rating - x.rating);
    else if (sortBy === 'low') list.sort((x, y) => x.rating - y.rating);
    return list;
  }, [vendorReviews, starFilter, sortBy, rvQuery]);

  const trustSignals = vendor ? [
    { icon: 'circle-check', label: 'Verified Reviewers', pct: vendor.trustSignals?.verifiedReviewerPct ?? 0, full: false },
    { icon: 'zap', label: 'Owner Response Rate', pct: vendor.trustSignals?.ownerResponseRatePct ?? 0, full: false },
    { icon: 'clock', label: 'Review Recency', pct: vendor.trustSignals?.recencyPct ?? 0, full: false },
    { icon: 'shield-check', label: 'No Fraud Signals', pct: vendor.trustSignals?.fraudSignalsClear ? 100 : 0, full: true },
  ] : [];

  const handleSaveToggle = async () => {
    try {
      if (saved) { await unsaveVendor(id); setSaved(false); }
      else { await saveVendor(id); setSaved(true); }
    } catch (err) {
      if (err.response?.status === 401) navigate('/login', { state: { from: { pathname: `/business/${id}` } } });
    }
  };

  const handleContact = () => {
    if (vendor?.whatsapp) window.open(`https://wa.me/${vendor.whatsapp.replace(/\D/g, '')}`, '_blank');
    else if (vendor?.phone) window.location.href = `tel:${vendor.phone}`;
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="page active"><div className="wrap pg-top"><div className="empty"><div className="small">Loading…</div></div></div></div>
        <Footer />
      </>
    );
  }

  if (notFound || !vendor) {
    return (
      <>
        <Navbar />
        <div className="page active">
          <div className="wrap pg-top">
            <div className="empty">
              <div className="empty-ico"><Icon n="search-x" /></div>
              <div className="d3">Business not found</div>
              <div className="small">This listing doesn&apos;t exist or may have been removed.</div>
              <Button variant="primary" to="/search">Back to Search</Button>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const writeReview = () => navigate(`/write-review?vendor=${vendor.id}`);
  const contactValue = vendor.whatsapp || vendor.phone;
  const reviewList = tab === 'overview' ? visibleReviews.slice(0, 2) : visibleReviews;
  const aboutText = vendor.description || `${vendor.category} business${vendor.location ? ` in ${vendor.location}` : ''}.`;

  return (
    <>
      <Navbar />
      <div className="page active">
        <div className="wrap pg-top">
          <div className="bz dark">
            <div className="bz-in">
              <div className={`mono xl ${vendor.tone || 't0'}`}>{vendor.initials}</div>
              <div className="bz-main">
                <h1>{vendor.name}</h1>
                <div className="chips">
                  {vendor.verified && <Chip variant="ok" size="lg" icon="badge-check">Verified</Chip>}
                  {vendor.handle && <Chip variant="acc" size="lg" icon="instagram">{vendor.handle}</Chip>}
                </div>
                <div className="bz-meta">
                  <span><Stars rating={vendor.rating} size="md" /><span className="bz-rate">{vendor.rating.toFixed(1)}</span><span className="bz-count">({vendor.reviewCount.toLocaleString()} reviews)</span></span>
                  {vendor.location && <span><Icon n="map-pin" /> {vendor.location}</span>}
                  <span>{vendor.category}</span>
                  <span className="trust-pill"><Icon n="shield-check" /> Trust Score: <strong>{vendor.trustScore}</strong></span>
                </div>
                <div className="btn-row">
                  <button type="button" className="btn btn-accent btn-sm" onClick={writeReview}><Icon n="pen-line" /> Write a Review</button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={handleSaveToggle}><Icon n="bookmark" /> {saved ? 'Saved' : 'Save'}</button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => navigator.clipboard?.writeText(window.location.href)}><Icon n="share-2" /> Share</button>
                  <button type="button" className="btn btn-ghost btn-sm"><Icon n="triangle-alert" /> Report</button>
                </div>
              </div>
            </div>
            <nav className="bz-tabs" aria-label="Business page tabs">
              {[['overview', 'Overview'], ['reviews', 'Reviews'], ['about', 'About & Contact']].map(([t, label]) => (
                <button key={t} type="button" className={`biz-tab${tab === t ? ' on' : ''}`} onClick={() => setTab(t)}>{label}</button>
              ))}
            </nav>
          </div>

          <div className="bz-body">
            <div className="bz-col">
              {tab !== 'about' && (
                <div className="rate">
                  <div>
                    <div className="rate-n">{vendor.rating.toFixed(1)}</div>
                    <Stars rating={vendor.rating} size="lg" className="" />
                    <div className="tiny">{vendor.reviewCount.toLocaleString()} verified reviews</div>
                  </div>
                  {ratingBreakdown.length > 0 && (
                    <div>
                      {ratingBreakdown.map((r) => (
                        <div key={r.stars} className="r-row"><span className="r-num">{r.stars}</span><span className="r-track"><span className="r-fill" style={{ width: `${r.pct}%` }} /></span><span className="r-pct">{r.pct}%</span></div>
                      ))}
                    </div>
                  )}
                  {topTags.length > 0 && (
                    <div style={{ display: 'grid', gap: 10 }}>
                      <div className="lbl">Top Experience Tags</div>
                      <div className="tags">
                        {topTags.map((t, i) => <Chip key={t.tag} variant={['ok', 'primary', 'acc'][i]}>{t.tag} {t.pct}%</Chip>)}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {tab === 'reviews' && (
                <div className="filters">
                  <span className="filter-lbl">Filter:</span>
                  <select className="sel" value={starFilter} onChange={(e) => setStarFilter(e.target.value)} aria-label="Filter by star rating">
                    <option value="all">All Stars</option><option value="5">5 Stars</option><option value="4">4 Stars</option><option value="3">3 Stars</option><option value="12">1–2 Stars</option>
                  </select>
                  <select className="sel" value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort reviews">
                    <option value="recent">Most Recent</option><option value="helpful">Most Helpful</option><option value="high">Highest Rated</option><option value="low">Lowest Rated</option>
                  </select>
                  <label className="inp-wrap"><Icon n="search" /><input className="inp pill" value={rvQuery} onChange={(e) => setRvQuery(e.target.value)} placeholder="Search within reviews…" aria-label="Search within reviews" /></label>
                </div>
              )}

              {tab !== 'about' && (
                <div className="rv-feed">
                  {reviewList.length > 0
                    ? reviewList.map((r) => <ReviewCard key={r.id} review={r} />)
                    : (
                      <div className="empty">
                        <div className="small">{vendorReviews.length ? 'No reviews match your filters.' : `No reviews yet for ${vendor.name}. Be the first to share your experience.`}</div>
                      </div>
                    )}
                </div>
              )}
              {tab === 'overview' && visibleReviews.length > 2 && (
                <div className="more"><button type="button" className="btn btn-outline" onClick={() => setTab('reviews')}>See All Reviews</button></div>
              )}

              {tab === 'about' && (
                <div className="bz-about">
                  <div className="box">
                    <div className="box-t">About {vendor.name}</div>
                    <p className="small">{aboutText}</p>
                    <div style={{ marginTop: 10 }}>
                      <div className="sum-row"><span>Category</span><b>{vendor.category}</b></div>
                      {vendor.location && <div className="sum-row"><span>Location</span><b>{vendor.location}</b></div>}
                      {vendor.handle && <div className="sum-row"><span>Instagram</span><b>{vendor.handle}</b></div>}
                      <div className="sum-row"><span>Reviews</span><b>{vendor.reviewCount.toLocaleString()}</b></div>
                      <div className="sum-row"><span>Trust Score</span><b>{vendor.trustScore}</b></div>
                    </div>
                  </div>
                  <div className="box">
                    <div className="box-t">Opening Hours</div>
                    <div className="sum-row"><span>Hours</span><b>{vendor.businessHours || 'Not provided'}</b></div>
                    <button type="button" className="btn btn-primary btn-w" style={{ marginTop: 16 }} onClick={handleContact} disabled={!contactValue}><Icon n="phone" /> Contact Business</button>
                  </div>
                </div>
              )}
            </div>

            <aside className="bz-side">
              <div className="trust dark">
                <div className="trust-hd">
                  <span className="dial" style={{ '--v': vendor.trustScore }}><span className="trust-num">{vendor.trustScore}</span></span>
                  <div className="trust-sub">Trust Score</div>
                </div>
                <div>
                  {trustSignals.map((sig, i) => (
                    <div key={sig.label} className="trust-sig" style={i === trustSignals.length - 1 ? { marginBottom: 0 } : undefined}>
                      <Icon n={sig.icon} /><span>{sig.label}</span>
                      <span className="sig-bar"><span className="sig-fill" style={{ width: `${sig.pct}%` }} /></span>
                    </div>
                  ))}
                </div>
                <p className="trust-foot">{vendor.trustSignals?.fraudSignalsClear === false ? 'Suspicious activity flagged' : 'No suspicious activity detected'}</p>
              </div>

              <div className="box">
                <div className="box-t">Business Info</div>
                <p className="small">
                  {aboutText} {vendor.verified ? 'Verified and actively monitored by YurSay.' : 'Not yet verified — reviews still visible and permanent.'}
                </p>
                <ul className="info-list">
                  {vendor.location && <li><Icon n="map-pin" /> {vendor.location}</li>}
                  {vendor.handle && <li><Icon n="instagram" /> {vendor.handle} (Instagram)</li>}
                  {contactValue && <li><Icon n="message-circle" /> {vendor.whatsapp ? 'WhatsApp: ' : ''}{contactValue}</li>}
                  {vendor.businessHours && <li><Icon n="clock" /> {vendor.businessHours}</li>}
                </ul>
                <button type="button" className="btn btn-primary btn-w" onClick={handleContact} disabled={!contactValue}><Icon n="phone" /> Contact Business</button>
              </div>

              <div className="shopped limey">
                <span className="icon-b"><Icon n="pen-line" /></span>
                <div className="box-t" style={{ margin: 0 }}>Shopped here?</div>
                <p className="small">Share your experience. Help others shop safely across Africa.</p>
                <button type="button" className="btn btn-primary btn-w btn-sm" onClick={writeReview}>Write a Review</button>
              </div>
            </aside>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default BusinessProfilePage;
