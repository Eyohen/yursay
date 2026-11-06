import Icon from './Icon';

// .chip .chip-{variant} .chip-{size}. `icon` is a sprite icon name (e.g. "badge-check").
const VARIANTS = { ok: 'chip-ok', primary: 'chip-primary', acc: 'chip-acc', err: 'chip-err', warn: 'chip-warn', dark: 'chip-dark', lime: 'chip-lime', mute: 'chip-mute' };
const SIZES = { sm: 'chip-sm', default: '', lg: 'chip-lg' };

const Chip = ({ variant = 'primary', size = 'default', icon, className = '', children }) => (
  <span className={['chip', VARIANTS[variant], SIZES[size], className].filter(Boolean).join(' ')}>
    {icon && <Icon n={icon} />}
    {children}
  </span>
);

export default Chip;
