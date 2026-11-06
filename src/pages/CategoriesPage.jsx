import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CategoryIcon from '../components/CategoryIcon';
import Eyebrow from '../components/Eyebrow';
import Icon from '../components/Icon';
import { getCategories } from '../lib/vendors';

const KEYS = ['utensils', 'shirt', 'sparkles', 'instagram', 'truck', 'laptop', 'home', 'smartphone', 'dumbbell', 'graduation-cap', 'landmark', 'party-popper'];

const CategoriesPage = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    getCategories().then(setCategories).catch((err) => console.error('Failed to load categories', err));
  }, []);

  return (
    <>
      <Navbar />
      <div className="page active">
        <div className="wrap pg-top">
          <div className="cat-hero dark">
            <div>
              <Eyebrow icon="layout-grid">Explore All Categories</Eyebrow>
              <h1 className="d1">Browse Categories</h1>
              <p className="lede">Discover trusted businesses across every industry in Africa</p>
            </div>
            <div className="keys" aria-hidden="true">{KEYS.map((k) => <i key={k}><Icon n={k} /></i>)}</div>
          </div>
        </div>
        <div className="sec" style={{ paddingTop: 'clamp(20px,3vw,36px)' }}>
          <div className="wrap">
            <div className="cat-list">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className="cat-row"
                  onClick={() => navigate(`/search?category=${cat.id}`)}
                  aria-label={`${cat.name}, ${cat.vendorCount} businesses`}
                >
                  <i><CategoryIcon icon={cat.icon} /></i>
                  <b>{cat.name}</b>
                  <span>{cat.vendorCount} {cat.vendorCount === 1 ? 'business' : 'businesses'}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CategoriesPage;
