import { Link } from 'react-router-dom';
import Icon from './Icon';

// Maps onto .btn / .btn-{variant} / .btn-{size} in styles/premium.css.
// `icon` is a sprite icon name (e.g. "pen-line"); `iconRight` places it after the label.
const VARIANT = {
  primary: 'btn-primary',
  accent: 'btn-accent',
  outline: 'btn-outline',
  ghost: 'btn-ghost',
  darkOutline: 'btn-outline',
  danger: 'btn-danger',
  text: 'btn-text',
  ok: 'btn-ok',
};
const SIZE = { xs: 'btn-xs', sm: 'btn-sm', md: '', lg: 'btn-lg', xl: 'btn-lg' };

const Button = ({ variant = 'primary', size = 'md', full = false, icon, iconRight, to, className = '', children, ...rest }) => {
  const classes = ['btn', VARIANT[variant], SIZE[size], full ? 'btn-w' : '', className].filter(Boolean).join(' ');
  const content = (
    <>
      {icon && <Icon n={icon} />}
      {children}
      {iconRight && <Icon n={iconRight} />}
    </>
  );
  if (to) return <Link to={to} className={classes}>{content}</Link>;
  return <button type={rest.type || 'button'} className={classes} {...rest}>{content}</button>;
};

export default Button;
