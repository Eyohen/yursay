import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import VendorCard from '../components/VendorCard';
import ReviewCard from '../components/ReviewCard';
import CategoryIcon from '../components/CategoryIcon';
import Eyebrow from '../components/Eyebrow';
import Icon from '../components/Icon';
import { searchVendors, getCategories, getRecentReviews, adaptVendor, adaptReview } from '../lib/vendors';

const gramFeatures = [
  ['search', 'Search by @handle, not just business names'],
  ['shield-check', 'See fraud alerts and trust scores before you pay'],
  ['package', 'Delivery and authenticity scores from real buyers'],
  ['camera', 'Photo proof: see what others actually received'],
  ['star', 'Permanent verified reviews vendors cannot delete'],
];

const ovgFeatures = [
  ['clipboard-list', 'Buyers show what was advertised, right next to what arrived'],
  ['check', 'An instant verdict: Verified Match or Difference Noted'],
  ['shield-check', 'Vendors can respond, but can never remove a comparison'],
];

const steps = [
  ['search', 'Search', 'Find any business, vendor or Instagram handle across Africa'],
  ['eye', 'Discover', 'View ratings, photos, and real customer reviews'],
  ['book-open', 'Read', 'See real experiences from verified actual buyers'],
  ['pen-line', 'Review', 'Post your own review with photo proof of your experience'],
  ['handshake', 'Engage', 'Vendors respond publicly, building real accountability'],
];

const reducedMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const HomePage = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [handleQuery, setHandleQuery] = useState('');
  const [activeCat, setActiveCat] = useState('All');
  const [vendors, setVendors] = useState([]);
  const [categories, setCategories] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [ovgReview, setOvgReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const trackRef = useRef(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      searchVendors({ sort: 'highest-rated', limit: 8 }),
      getCategories(),
      getRecentReviews({ limit: 3 }),
      getRecentReviews({ limit: 1, withPhotos: true }),
    ]).then(([vendorRes, cats, recent, withPhotos]) => {
      if (cancelled) return;
      setVendors(vendorRes.data.map(adaptVendor));
      setCategories(cats);
      setReviews(recent.map(adaptReview));
      setOvgReview(withPhotos[0] ? adaptReview(withPhotos[0]) : null);
    }).catch((err) => {
      console.error('Failed to load homepage data', err);
    }).finally(() => {
      if (!cancelled) setLoading(false);
    });
    return () => { cancelled = true; };
  }, []);

  // Category carousel: auto-advance, pause on hover/focus/touch
  const catMove = (d, step) => {
    const t = trackRef.current;
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    const by = step || Math.max(240, t.clientWidth * 0.6);
    const behavior = reducedMotion ? 'auto' : 'smooth';
    if (d > 0 && t.scrollLeft >= max - 4) t.scrollTo({ left: 0, behavior });
    else if (d < 0 && t.scrollLeft <= 4) t.scrollTo({ left: max, behavior });
    else t.scrollBy({ left: d * by, behavior });
  };
  useEffect(() => {
    if (reducedMotion) return undefined;
    const id = setInterval(() => {
      if (pausedRef.current || document.hidden) return;
      const b = trackRef.current?.querySelector('.cat-btn');
      catMove(1, b ? b.offsetWidth + 10 : 240);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  const runSearch = (q) => {
    const params = new URLSearchParams();
    if (q?.trim()) params.set('q', q.trim());
    navigate(`/search${params.toString() ? `?${params.toString()}` : ''}`);
  };

  const goCategory = (id, name) => {
    setActiveCat(name);
    if (name === 'All') { navigate('/search'); return; }
    navigate(`/search?category=${id}`);
  };

  const pause = (v) => () => { pausedRef.current = v; };

  return (
    <div>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="hero" aria-label="Hero section">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h1 className="hx" aria-label="Verify before you transfer.">
                <span className="hx-row"><span className="hx-big">Verify</span><span className="hx-small">before<br />you</span></span>
                <span className="hx-big hx-orbit">
                  <svg className="hx-svg hx-back" viewBox="0 0 560 190" aria-hidden="true"><g transform="rotate(-7 280 95)"><path className="hx-ring" pathLength="100" d="M10 95A270 72 0 0 1 550 95" /></g></svg>
                  <span className="hx-word">Transfer.</span>
                  <svg className="hx-svg hx-front" viewBox="0 0 560 190" aria-hidden="true"><g transform="rotate(-7 280 95)"><path className="hx-ring f" pathLength="100" d="M550 95A270 72 0 0 1 10 95" /><circle className="hx-dot" r="8"><animateMotion dur="8s" repeatCount="indefinite" path="M10 95A270 72 0 0 1 550 95A270 72 0 0 1 10 95" /></circle></g></svg>
                </span>
              </h1>
              <p className="lede">Discover what people are really saying. Explore honest customer reviews, find trusted vendors, and make confident decisions before you spend a kobo. From Instagram businesses to everyday services, get the real story first.</p>
              <form className="search" onSubmit={(e) => { e.preventDefault(); runSearch(query); }}>
                <Icon n="search" />
                <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a business, vendor or @handle…" aria-label="Search businesses, vendors or handles" />
                <button type="submit" className="btn btn-primary">Search</button>
              </form>
            </div>

            <div className="hero-arch">
              <div className="hero-photo"><img src="/img/hero.jpg" alt="A smiling woman in a cream blazer holding up a phone showing YurSay" /></div>
              <div className="float float-b"><svg className="tag-arc flip" aria-hidden="true"><rect fill="none" /></svg><Icon n="badge-check" /> Verified Reviews</div>
              <div className="float float-a"><svg className="tag-arc" aria-hidden="true"><rect fill="none" /></svg><Icon n="shield-check" /> Trusted Vendors</div>
              <div className="float float-c"><svg className="tag-arc flip" aria-hidden="true"><rect fill="none" /></svg><Icon n="message-circle" /> Real Experiences</div>
            </div>
          </div>

          <div className="wrap">
            <div className="hero-shelf dark">
              <div className="cats-car" role="group" aria-label="Category filter" onMouseEnter={pause(true)} onMouseLeave={pause(false)} onFocus={pause(true)} onBlur={pause(false)} onTouchStart={pause(true)} onTouchEnd={() => setTimeout(pause(false), 4000)}>
                <div className="cats" ref={trackRef}>
                  <button type="button" className={`cat-btn${activeCat === 'All' ? ' on' : ''}`} aria-pressed={activeCat === 'All'} onClick={() => goCategory(null, 'All')}><i><Icon n="layout-grid" /></i>All</button>
                  {categories.map((cat) => (
                    <button key={cat.id} type="button" className={`cat-btn${activeCat === cat.name ? ' on' : ''}`} aria-pressed={activeCat === cat.name} onClick={() => goCategory(cat.id, cat.name)}>
                      <i><CategoryIcon icon={cat.icon} /></i>{cat.name}
                    </button>
                  ))}
                </div>
                <div className="cat-ctrl">
                  <button type="button" className="cat-nav prev" onClick={() => catMove(-1)} aria-label="Previous categories"><Icon n="chevron-down" /></button>
                  <button type="button" className="cat-nav next" onClick={() => catMove(1)} aria-label="Next categories"><Icon n="chevron-down" /></button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Top rated */}
        <section className="sec" aria-labelledby="top-rated-heading">
          <div className="wrap">
            <div className="sec-hd">
              <div>
                <Eyebrow icon="map-pin">Lagos, Nigeria</Eyebrow>
                <h2 className="d2" id="top-rated-heading">Top Rated Businesses</h2>
                <p className="lede">Curated from verified reviews written by real customers in your city.</p>
              </div>
              <button type="button" className="btn btn-outline" onClick={() => navigate('/search')}>View All →</button>
            </div>
            {!loading && vendors.length === 0 ? (
              <p className="lede">No businesses listed yet. Be the first to add one.</p>
            ) : (
              <div className="biz-grid">{vendors.slice(0, 4).map((v) => <VendorCard key={v.id} vendor={v} />)}</div>
            )}
          </div>
        </section>

        {/* Ordered vs got */}
        {ovgReview && (
          <section aria-labelledby="ovg-heading" style={{ paddingBlock: 44 }}>
            <div className="wrap">
              <div className="ovg-block dark">
                <div className="ovg-copy">
                  <Eyebrow icon="sparkles">Only on YurSay</Eyebrow>
                  <h2 className="d2" id="ovg-heading">What I Ordered,<br />vs What I Got.</h2>
                  <p className="lede">Every YurSay review can include a side-by-side comparison, so before you buy, you see exactly what past customers actually received. No more guessing games with online vendors.</p>
                  <div className="feat-list">
                    {ovgFeatures.map(([icon, text]) => <div className="feat" key={text}><i><Icon n={icon} /></i><div>{text}</div></div>)}
                  </div>
                  <button type="button" className="btn btn-accent btn-lg" onClick={() => navigate('/write-review')}>Add Yours in a Review →</button>
                </div>
                <div className="ovg-sheet"><ReviewCard review={ovgReview} /></div>
              </div>
            </div>
          </section>
        )}

        {/* Instagram */}
        <section className="sec" aria-labelledby="sc-heading">
          <div className="wrap">
            <div className="gram deep">
              <div className="gram-l">
                <Eyebrow icon="sparkles">Only on YurSay</Eyebrow>
                <h2 className="d2" id="sc-heading">Shopping from Instagram?</h2>
                <p className="lede">Search any vendor by their Instagram handle (@vendorname) to instantly see verified ratings, delivery experiences, and fraud alerts. We meet you exactly where you shop.</p>
                <form className="search" onSubmit={(e) => { e.preventDefault(); runSearch(handleQuery || '@fashionbybisi'); }}>
                  <Icon n="search" />
                  <input type="text" value={handleQuery} onChange={(e) => setHandleQuery(e.target.value)} placeholder="Try: @fashionbybisi" aria-label="Search by Instagram handle" />
                  <button type="submit" className="btn btn-accent btn-sm">Search</button>
                </form>
              </div>
              <ul className="gram-r">
                {gramFeatures.map(([icon, text]) => <li key={text}><i><Icon n={icon} /></i><div>{text}</div></li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* Reviews */}
        {reviews.length > 0 && (
          <section style={{ paddingBottom: 'clamp(64px,8vw,116px)' }} aria-labelledby="reviews-heading">
            <div className="wrap">
              <div className="sec-hd">
                <div>
                  <Eyebrow icon="message-circle">Real Customer Voices</Eyebrow>
                  <h2 className="d2" id="reviews-heading">What People Are Saying</h2>
                </div>
                <p className="lede">Real voices. Verified experiences. Transparent reviews that help Africa shop smarter.</p>
              </div>
              <div className="rv-grid">{reviews.map((r, i) => <ReviewCard key={r.id} review={r} className={i === 1 ? 'ink' : ''} />)}</div>
            </div>
          </section>
        )}

        {/* How it works */}
        <section aria-labelledby="how-heading" style={{ paddingBottom: 'clamp(64px,8vw,116px)' }}>
          <div className="wrap">
            <div className="how dark">
              <div className="how-hd">
                <Eyebrow icon="refresh-cw">The Process</Eyebrow>
                <h2 className="d2" id="how-heading">How YurSay Works</h2>
                <p className="lede">Five simple steps to trust-powered commerce across Africa</p>
              </div>
              <ol className="stairs">
                {steps.map(([icon, title, body], i) => (
                  <li className="stair" style={{ '--s': i }} key={title}>
                    <div className="stair-top"><span className="stair-ico"><Icon n={icon} /></span><span className="stair-n">{i + 1}</span></div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-wrap" aria-labelledby="cta-heading">
          <div className="wrap">
            <div className="cta limey">
              <div className="cta-r">
                <h2 className="d2" id="cta-heading">Had an Experience? Tell Africa.</h2>
                <p className="lede">Write a review in under 2 minutes. Help real people make real purchasing decisions.</p>
                <div className="btn-row">
                  <button type="button" className="btn btn-primary btn-lg" onClick={() => navigate('/write-review')}><Icon n="pen-line" /> Write a Review</button>
                  <button type="button" className="btn btn-outline btn-lg" onClick={() => navigate('/signup')}><Icon n="store" /> Claim Your Business</button>
                </div>
              </div>
              <img className="cta-man" src="/img/cta-man.webp" alt="A smiling man recording a voice note on his phone" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
