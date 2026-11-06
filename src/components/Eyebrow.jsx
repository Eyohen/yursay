import Icon from './Icon';

// .tagline — small label above section headings. `icon` is a sprite icon name.
const Eyebrow = ({ icon, className = '', children }) => (
  <span className={`tagline ${className}`.trim()}>
    {icon && <Icon n={icon} />} {children}
  </span>
);

export default Eyebrow;
