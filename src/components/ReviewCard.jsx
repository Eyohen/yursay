import { useState } from 'react';
import Icon from './Icon';
import Stars from './Stars';
import { markReviewHelpful, flagReview } from '../lib/vendors';

// "What I Ordered vs What I Got" ticket (.ticket)
export const Ticket = ({ ovg }) => (
  <div>
    <div className="ticket">
      <div className="tk">
        <div className="tk-lbl"><Icon n="clipboard-list" /> What I Ordered</div>
        <div className="tk-vis">{ovg.orderedPhotoUrl ? <img src={ovg.orderedPhotoUrl} alt="What was ordered" /> : <Icon n="image" />}</div>
        {ovg.orderedLabel && <div className="tk-cap">{ovg.orderedLabel}</div>}
      </div>
      <div className="tk-mid"><div className={`tk-badge${ovg.match ? '' : ' warn'}`}><Icon n={ovg.match ? 'check' : 'triangle-alert'} /></div></div>
      <div className="tk got">
        <div className="tk-lbl"><Icon n="package" /> What I Got</div>
        <div className="tk-vis">{ovg.gotPhotoUrl ? <img src={ovg.gotPhotoUrl} alt="What was received" /> : <Icon n="image" />}</div>
        {ovg.gotLabel && <div className="tk-cap">{ovg.gotLabel}</div>}
      </div>
    </div>
    <div className="tk-verdict">
      {ovg.match
        ? <span className="chip chip-ok chip-sm"><Icon n="badge-check" /> Verified Match</span>
        : <span className="chip chip-warn chip-sm"><Icon n="triangle-alert" /> Difference Noted</span>}
    </div>
  </div>
);

const ReviewCard = ({ review, className = '' }) => {
  const [helpful, setHelpful] = useState(review.helpful);
  const [helpfulClicked, setHelpfulClicked] = useState(false);
  const [flagState, setFlagState] = useState('idle'); // idle | sending | sent

  const handleHelpful = async () => {
    if (helpfulClicked) return;
    setHelpfulClicked(true);
    setHelpful((n) => n + 1);
    try { await markReviewHelpful(review.id); } catch { setHelpful((n) => n - 1); setHelpfulClicked(false); }
  };

  const handleFlag = async () => {
    if (flagState !== 'idle') return;
    setFlagState('sending');
    try {
      await flagReview(review.id, 'Flagged by a reader as potentially inaccurate or fake.');
      setFlagState('sent');
    } catch { setFlagState('idle'); }
  };

  return (
    <article className={`rv ${className}`.trim()}>
      <div className="rv-bubble">
        <Stars rating={review.rating} size="md" />
        <div className="rv-body">&quot;{review.body}&quot;</div>
        {review.tags.length > 0 && <div className="tags">{review.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>}
        {review.ovg && <Ticket ovg={review.ovg} />}
        <div className="rv-actions">
          <button type="button" className="rv-act" onClick={handleHelpful} disabled={helpfulClicked}><Icon n="thumbs-up" /> {helpful} Helpful</button>
          <button type="button" className="rv-act" onClick={handleFlag}><Icon n="flag" /> {flagState === 'sent' ? 'Reported' : 'Report'}</button>
        </div>
      </div>
      <div className="rv-by">
        <div className={`av ${review.tone || 't1'}`} aria-hidden="true">{review.initials}</div>
        <div style={{ minWidth: 0 }}>
          <div className="rv-name">{review.name}{review.verified && <> <span className="chip chip-ok chip-sm" aria-label="Verified"><Icon n="badge-check" /></span></>}</div>
          <div className="rv-date">{review.location && <><Icon n="map-pin" /> {review.location} · </>}{review.date}</div>
        </div>
      </div>
      {review.reply && (
        <div className="rv-reply deep">
          <div className="rv-reply-lbl"><Icon n="store" /> Response from {review.reply.owner}</div>
          <div className="rv-reply-txt">{review.reply.text}</div>
        </div>
      )}
    </article>
  );
};

export default ReviewCard;
