// Renders an icon from the SVG sprite in index.html (symbols are named ic-<name>).
// Usage: <Icon n="search" />  — size is controlled by font-size (see .icon in premium.css).
const Icon = ({ n, className = '', ...rest }) => (
  <svg className={`icon ${className}`.trim()} aria-hidden="true" {...rest}>
    <use href={`#ic-${n}`} />
  </svg>
);

export default Icon;
