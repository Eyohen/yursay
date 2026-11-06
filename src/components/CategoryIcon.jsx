import Icon from './Icon';

// API category icon keys -> sprite icon names
const ICONS = {
  utensils: 'utensils', shirt: 'shirt', sparkles: 'sparkles', instagram: 'instagram', truck: 'truck',
  laptop: 'laptop', home: 'home', smartphone: 'smartphone', dumbbell: 'dumbbell',
  graduationCap: 'graduation-cap', landmark: 'landmark', partyPopper: 'party-popper',
};

const CategoryIcon = ({ icon, className = '' }) => <Icon n={ICONS[icon] || 'layout-grid'} className={className} />;

export default CategoryIcon;
