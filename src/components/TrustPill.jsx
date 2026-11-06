// Trust score dial (.dial). `score` is 0–100.
const TrustPill = ({ score = 0, size, className = '' }) => (
  <span className={`dial ${className}`.trim()} style={{ '--v': score, ...(size ? { '--size': `${size}px` } : {}) }} title={`Trust score ${score}`}>
    <span>{score}</span>
  </span>
);

export default TrustPill;
