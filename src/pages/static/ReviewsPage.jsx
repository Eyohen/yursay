import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell from './PageShell';
import Icon from '../../components/Icon';
import ReviewCard from '../../components/ReviewCard';
import { getRecentReviews, adaptReview } from '../../lib/vendors';

const ReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getRecentReviews({ limit: 20 })
      .then((rows) => { if (!cancelled) setReviews(rows.map(adaptReview)); })
      .catch((err) => console.error('Failed to load reviews', err))
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return (
    <PageShell>
      <div className="wrap pg-top">
        <div className="pub-head left">
          <span className="tagline"><Icon n="message-circle" /> Real Customer Voices</span>
          <h1 className="d1">Recent Reviews</h1>
          <p className="lede">Real voices. Verified experiences. Transparent reviews that help Africa shop smarter.</p>
        </div>
        <div className="recent">
          {reviews.map((r) => (
            <div className="recent-item" key={r.id}>
              {r.vendor?.id && (
                <Link className="recent-biz" to={`/business/${r.vendor.id}`}>
                  <span className={`mono xs ${r.tone}`} aria-hidden="true">{(r.vendor.name || '?').slice(0, 2).toUpperCase()}</span>
                  <span>{r.vendor.name}</span>
                </Link>
              )}
              <ReviewCard review={r} />
            </div>
          ))}
          {!loading && reviews.length === 0 && <p className="small">No reviews yet. Be the first to write one.</p>}
        </div>
      </div>
      <div style={{ height: 'clamp(56px,7vw,96px)' }} />
    </PageShell>
  );
};

export default ReviewsPage;
