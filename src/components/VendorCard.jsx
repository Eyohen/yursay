import { useNavigate } from 'react-router-dom';
import Icon from './Icon';
import Stars from './Stars';
import Chip from './Chip';

// Grid card (.biz). Pass `variant="row"` for the list layout (.row-biz).
const VendorCard = ({ vendor, variant = 'grid' }) => {
  const navigate = useNavigate();
  const open = () => navigate(`/business/${vendor.id}`);
  const badges = (
    <>
      {vendor.verified && <Chip variant="ok" size="sm" icon="badge-check">Verified</Chip>}
      {vendor.handle && <Chip variant="acc" size="sm" icon="instagram">{vendor.handle}</Chip>}
    </>
  );
  const tags = vendor.tags.map((t) => <span key={t} className="tag">{t}</span>);

  if (variant === 'row') {
    return (
      <article className="row-biz" onClick={open}>
        <div className={`mono ${vendor.tone}`} aria-hidden="true">{vendor.initials}</div>
        <div className="rb-t">
          <div className="rb-top"><span className="rb-n">{vendor.name}</span>{badges}</div>
          <div className="biz-meta">{vendor.category} · <Icon n="map-pin" /> {vendor.location}</div>
          <div className="rb-rate">
            <span className="meta-row" style={{ gap: 7 }}><Stars rating={vendor.rating} size="sm" /><b>{vendor.rating}</b><span className="tiny">({vendor.reviewCount.toLocaleString()} reviews)</span></span>
            <span className="tags">{tags}</span>
          </div>
        </div>
        <div className="rb-end">
          <span className="dial" style={{ '--v': vendor.trustScore }}><span>{vendor.trustScore}</span></span>
          <button type="button" className="btn btn-primary btn-sm" onClick={(e) => { e.stopPropagation(); open(); }}>View Reviews</button>
        </div>
      </article>
    );
  }

  return (
    <article className="biz" onClick={open} onKeyDown={(e) => { if (e.key === 'Enter') open(); }} tabIndex={0} aria-label={`${vendor.name}, ${vendor.rating} stars, ${vendor.reviewCount} reviews`}>
      <div className="notch biz-tab-n"><span className="dial" style={{ '--v': vendor.trustScore }}><span>{vendor.trustScore}</span></span></div>
      <div className={`mono ${vendor.tone}`} aria-hidden="true">{vendor.initials}</div>
      <div>
        <h3>{vendor.name}</h3>
        <div className="biz-cat">{vendor.category}</div>
      </div>
      <div className="biz-rate"><b>{vendor.rating}</b><Stars rating={vendor.rating} size="sm" /></div>
      <div className="biz-meta">{vendor.reviewCount.toLocaleString()} reviews · <Icon n="map-pin" /> {vendor.location}</div>
      {tags.length > 0 && <div className="tags">{tags}</div>}
      <div className="biz-badges">{badges}</div>
    </article>
  );
};

export default VendorCard;
