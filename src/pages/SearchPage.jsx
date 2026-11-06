import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import VendorCard from '../components/VendorCard';
import Icon from '../components/Icon';
import { searchVendors, getCategories, adaptVendor } from '../lib/vendors';

const SORTS = [
  { value: 'most-reviewed', label: 'Most Reviewed' },
  { value: 'highest-rated', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest Listed' },
];

const SearchPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [categoryId, setCategoryId] = useState(searchParams.get('category') || '');
  const [verifiedOnly, setVerifiedOnly] = useState(searchParams.get('verified') === 'true');
  const [minRating, setMinRating] = useState(Number(searchParams.get('minRating') || 0));
  const [sort, setSort] = useState(searchParams.get('sort') || 'most-reviewed');

  const [categories, setCategories] = useState([]);
  const [results, setResults] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    getCategories().then(setCategories).catch((err) => console.error('Failed to load categories', err));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {
      sort,
      ...(searchParams.get('q') ? { q: searchParams.get('q') } : {}),
      ...(searchParams.get('category') ? { categoryId: searchParams.get('category') } : {}),
      ...(minRating ? { minRating } : {}),
      ...(verifiedOnly ? { verifiedOnly: true } : {}),
    };

    searchVendors(params)
      .then((res) => {
        setResults(res.data.map(adaptVendor));
        setTotal(res.meta.total);
      })
      .catch((err) => console.error('Search failed', err))
      .finally(() => setLoading(false));
  }, [searchParams, sort, minRating, verifiedOnly]);

  const runSearch = () => {
    const params = new URLSearchParams();
    if (query.trim()) params.set('q', query.trim());
    if (categoryId) params.set('category', categoryId);
    setSearchParams(params);
    setFiltersOpen(false);
  };

  const clearAll = () => {
    setQuery(''); setCategoryId(''); setVerifiedOnly(false); setMinRating(0);
    setSearchParams(new URLSearchParams());
    setFiltersOpen(false);
  };

  const q = searchParams.get('q');
  const labelSuffix = q ? ` for "${q}"` : '';
  return (
    <>
      <Navbar />
      <div className="mnav-overlay" style={{ display: filtersOpen ? undefined : 'none' }} onClick={() => setFiltersOpen(false)} />
      <div className="page active">
        <div className="wrap pg-top">
          <div className="sr-hd deep">
            <h1 className="d2">Search Results</h1>
            <p className="lede">
              {loading ? 'Searching…' : total ? `Showing ${total} ${total === 1 ? 'result' : 'results'}${labelSuffix}` : `No results${labelSuffix} yet`}
            </p>
            <form className="search" onSubmit={(e) => { e.preventDefault(); runSearch(); }}>
              <Icon n="search" />
              <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search businesses, vendors or @handles…" aria-label="Search" />
              <button type="submit" className="btn btn-accent btn-sm">Search</button>
            </form>
          </div>

          <div className="sr-layout">
            <button type="button" className="btn btn-outline btn-sm mobile-filter-btn" onClick={() => setFiltersOpen(true)}><Icon n="sliders-horizontal" /> Filter &amp; Sort</button>
            <div className={`filter-panel${filtersOpen ? ' open' : ''}`}>
              <button type="button" className="x-btn fp-x" onClick={() => setFiltersOpen(false)} aria-label="Close filters"><Icon n="x" /></button>
              <div className="filter-sec">
                <div className="filter-sec-t">Rating</div>
                {[0, 3, 4].map((r) => (
                  <label key={r} className="chk-row">
                    <input type="radio" name="rating" checked={minRating === r} onChange={() => setMinRating(r)} />
                    {r === 0 ? 'All ratings' : `${'★'.repeat(r)}+ (${r} & up)`}
                  </label>
                ))}
              </div>
              <div className="filter-sec">
                <div className="filter-sec-t">Category</div>
                <label className="chk-row"><input type="radio" name="cat" checked={!categoryId} onChange={() => setCategoryId('')} /> All categories</label>
                {categories.map((c) => (
                  <label key={c.id} className="chk-row"><input type="radio" name="cat" checked={categoryId === c.id} onChange={() => setCategoryId(c.id)} /> {c.name}</label>
                ))}
              </div>
              <div className="filter-sec">
                <div className="filter-sec-t">Verification</div>
                <label className="chk-row"><input type="checkbox" checked={verifiedOnly} onChange={(e) => setVerifiedOnly(e.target.checked)} /> Verified Only</label>
              </div>
              <div className="filter-btns">
                <button type="button" className="btn btn-primary btn-w btn-sm" onClick={runSearch}>Apply Filters</button>
                <button type="button" className="btn btn-ghost btn-w btn-sm" onClick={clearAll}>Clear All</button>
              </div>
            </div>

            <div style={{ minWidth: 0 }}>
              <div className="sr-bar">
                <span className="filter-lbl">{total} {total === 1 ? 'result' : 'results'}{labelSuffix}</span>
                <select className="sel" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort results">
                  {SORTS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
              </div>
              <div className="feed">
                {results.map((v) => <VendorCard key={v.id} vendor={v} variant="row" />)}
                {!loading && results.length === 0 && (
                  <div className="empty">
                    <div className="empty-ico"><Icon n="search-x" /></div>
                    <div className="d3">No businesses here yet</div>
                    <div className="small">No businesses match your filters yet. Try clearing a filter or searching a different term.</div>
                    <div className="btn-row" style={{ justifyContent: 'center' }}>
                      <button type="button" className="btn btn-ghost" onClick={() => navigate('/categories')}>Browse All Categories</button>
                    </div>
                    <button type="button" className="btn btn-text btn-sm" onClick={clearAll}>Clear search</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default SearchPage;
