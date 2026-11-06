import Icon from './Icon';

// .stars from premium.css — filled stars in ink, empty ones faded (.e)
const Stars = ({ rating = 0, size = 'md', className = '' }) => {
  const full = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span className={`stars ${typeof size === 'string' ? size : ''} ${className}`.trim()} role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: full }).map((_, i) => <Icon key={i} n="star-f" />)}
      <span className="e" style={{ display: 'inline-flex', gap: 2 }}>
        {Array.from({ length: 5 - full }).map((_, i) => <Icon key={i} n="star-f" />)}
      </span>
    </span>
  );
};

export default Stars;
