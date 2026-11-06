import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Stars from '../components/Stars';
import Button from '../components/Button';
import Icon from '../components/Icon';
import Chip from '../components/Chip';
import { useAuth } from '../context/AuthContext';
import { searchVendors, getVendor, createVendor, createReview, uploadImage, adaptVendor } from '../lib/vendors';

const STEP_LABELS = ['Find business', 'Rate', 'Tag', 'Write', 'Photos', 'Submit'];
const STAR_LABELS = ['', 'Poor', 'Below Average', 'Average', 'Great!', 'Excellent!'];
const EXPERIENCE_TAGS = ['Delivery', 'Quality', 'Authenticity', 'Communication', 'Speed', 'Value for Money', 'As Advertised', 'Would Buy Again', 'Packaging', 'Customer Service'];

const StepsBar = ({ step }) => (
  <div className="steps" role="list" aria-label="Review progress steps">
    {STEP_LABELS.map((label, i) => {
      const n = i + 1;
      const cls = n < step ? 'done' : n === step ? 'on' : '';
      return (
        <span key={label} style={{ display: 'contents' }}>
          <div className={`step-dot ${cls}`.trim()} role="listitem" aria-label={`Step ${n}: ${label}`} aria-current={n === step ? 'step' : 'false'}>
            {n < step ? <Icon n="check" /> : n}
          </div>
          {n < STEP_LABELS.length && <div className={`step-ln${n < step ? ' done' : ''}`} />}
        </span>
      );
    })}
  </div>
);

const Shell = ({ children }) => (
  <div>
    <Navbar />
    <main>{children}</main>
    <Footer />
  </div>
);

const WriteReviewPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const preselected = searchParams.get('vendor');
  const { isAuthenticated, authLoading, user } = useAuth();

  const [step, setStep] = useState(preselected ? 2 : 1);
  const [vendorId, setVendorId] = useState(preselected || null);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [bizQuery, setBizQuery] = useState('');
  const [foundVendors, setFoundVendors] = useState([]);
  const [showAddBiz, setShowAddBiz] = useState(false);
  const [newBizName, setNewBizName] = useState('');
  const [addingBiz, setAddingBiz] = useState(false);

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [tags, setTags] = useState([]);
  const [text, setText] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [orderedPhotoUrl, setOrderedPhotoUrl] = useState(null);
  const [gotPhotoUrl, setGotPhotoUrl] = useState(null);
  const [additionalPhotos, setAdditionalPhotos] = useState([]);
  const [uploading, setUploading] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!vendorId) { setSelectedVendor(null); return; }
    getVendor(vendorId).then((v) => setSelectedVendor(adaptVendor(v))).catch(() => setSelectedVendor(null));
  }, [vendorId]);

  useEffect(() => {
    if (step !== 1) return undefined;
    const handle = setTimeout(() => {
      searchVendors({ q: bizQuery, limit: 8 })
        .then((res) => setFoundVendors(res.data.map(adaptVendor)))
        .catch(() => setFoundVendors([]));
    }, 250);
    return () => clearTimeout(handle);
  }, [bizQuery, step]);

  const toggleTag = (tag) => setTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));

  const canGoNext = () => {
    if (step === 1) return Boolean(vendorId);
    if (step === 2) return rating > 0;
    if (step === 3) return tags.length > 0;
    if (step === 4) return text.trim().length >= 20;
    return true;
  };

  const handleAddBusiness = async () => {
    if (!newBizName.trim()) return;
    setAddingBiz(true);
    try {
      const created = await createVendor({ name: newBizName.trim() });
      setVendorId(created.id);
      setShowAddBiz(false);
      setNewBizName('');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not add that business — try again.');
    } finally {
      setAddingBiz(false);
    }
  };

  const handlePhotoPick = (setter, slot) => async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading((u) => ({ ...u, [slot]: true }));
    try {
      const url = await uploadImage(file);
      setter(url);
    } catch {
      setError('Photo upload failed — please try again.');
    } finally {
      setUploading((u) => ({ ...u, [slot]: false }));
    }
  };

  const handleExtraPhotos = async (e) => {
    const files = Array.from(e.target.files || []).slice(0, 5);
    setUploading((u) => ({ ...u, extra: true }));
    try {
      const urls = await Promise.all(files.map(uploadImage));
      setAdditionalPhotos(urls);
    } catch {
      setError('Photo upload failed — please try again.');
    } finally {
      setUploading((u) => ({ ...u, extra: false }));
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError('');
    try {
      await createReview({
        vendorId,
        rating,
        tags,
        content: text.trim(),
        isAnonymous: anonymous,
        orderedPhotoUrl,
        gotPhotoUrl,
        additionalPhotos,
      });
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not submit your review — please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setStep(1); setVendorId(null); setSelectedVendor(null); setBizQuery(''); setRating(0); setTags([]);
    setText(''); setAnonymous(false); setOrderedPhotoUrl(null); setGotPhotoUrl(null);
    setAdditionalPhotos([]); setSubmitted(false); setError(''); setTermsOk(false);
  };

  const [termsOk, setTermsOk] = useState(false);

  if (!authLoading && !isAuthenticated) {
    return (
      <Shell>
        <div className="wrap pg-top">
          <div className="stage dark">
            <div className="stage-t">
              <h1 className="d1">Log in to write a review</h1>
              <p className="lede">We verify reviewers to keep YurSay reviews trustworthy. Log in or create a free account to continue.</p>
              <div className="btn-row" style={{ justifyContent: 'center' }}>
                <Button variant="primary" size="lg" onClick={() => navigate('/login', { state: { from: location } })}>Log In</Button>
                <Button variant="outline" size="lg" onClick={() => navigate('/signup')}>Sign Up</Button>
              </div>
            </div>
          </div>
        </div>
      </Shell>
    );
  }

  const displayName = user?.name || 'you';
  const initials = anonymous ? 'AN' : (displayName[0] || 'Y').toUpperCase();
  const onNext = () => {
    if (step === 6) {
      if (!termsOk) { setError('Please agree to the community guidelines first.'); return; }
      handleSubmit();
      return;
    }
    if (!canGoNext()) return;
    setError('');
    setStep((s) => s + 1);
  };
  const keyAct = (fn) => (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); } };
  const activeStars = hoverRating || rating;

  return (
    <Shell>
      <div className="wrap pg-top">
        <div className="stage dark">
          <div className="stage-t">
            <h1 className="d1">Write a Review</h1>
            <p className="lede">Share your real experience. Help others shop safely across Africa</p>
          </div>
          {!submitted && <StepsBar step={step} />}
        </div>
      </div>

      <div className="sheet-w">
        <div className="sheet">
          {error && <div className="chip chip-err" role="alert" style={{ marginBottom: 16 }}>{error}</div>}

          {!submitted ? (
            <>
              {step === 1 && (
                <div id="rvS1">
                  <div className="step-hd"><h2 className="d3">Find the Business</h2><p className="small">Search by name, category, or @Instagram handle</p></div>
                  <label className="inp-wrap">
                    <Icon n="search" />
                    <input className="inp" value={bizQuery} onChange={(e) => setBizQuery(e.target.value)} placeholder="e.g. Trendy Kicks NG or @trendykicksng" aria-label="Search for a business" />
                  </label>
                  <div className="picks">
                    {foundVendors.map((v) => (
                      <div
                        key={v.id}
                        className={`pick${vendorId === v.id ? ' sel' : ''}`}
                        onClick={() => setVendorId(v.id)}
                        onKeyDown={keyAct(() => setVendorId(v.id))}
                        role="radio"
                        aria-checked={vendorId === v.id}
                        tabIndex={0}
                        aria-label={v.name}
                      >
                        <div className={`mono xs ${v.tone}`} aria-hidden="true">{v.initials}</div>
                        <div className="pick-t">
                          <div className="pick-n">{v.name}</div>
                          <div className="pick-s">{v.category}{v.location ? ` · ${v.location}` : ''}</div>
                        </div>
                        <div className="pick-r"><Stars rating={v.rating} size="sm" /> <span>{v.rating}</span></div>
                      </div>
                    ))}
                    {foundVendors.length === 0 && bizQuery && <p className="small" style={{ textAlign: 'center' }}>No matches for &quot;{bizQuery}&quot;.</p>}
                  </div>
                  <hr className="hr-dash" />
                  {showAddBiz ? (
                    <div className="fg">
                      <label className="fg-label" htmlFor="newBiz">Business Name</label>
                      <div className="btn-row">
                        <input id="newBiz" className="inp" value={newBizName} onChange={(e) => setNewBizName(e.target.value)} placeholder="e.g. Bisi's Fashion House" style={{ flex: 1 }} />
                        <Button variant="primary" size="sm" disabled={addingBiz || !newBizName.trim()} onClick={handleAddBusiness}>{addingBiz ? 'Adding…' : 'Add'}</Button>
                      </div>
                    </div>
                  ) : (
                    <div style={{ textAlign: 'center' }}>
                      <Button variant="ghost" size="sm" onClick={() => setShowAddBiz(true)}>+ Business not listed? Add it here</Button>
                    </div>
                  )}
                </div>
              )}

              {step === 2 && (
                <div id="rvS2">
                  {selectedVendor && (
                    <div className="sel-prev">
                      <div className={`mono xs ${selectedVendor.tone}`} aria-hidden="true">{selectedVendor.initials}</div>
                      <div><div className="pick-n">{selectedVendor.name}</div><div className="pick-s">{selectedVendor.category}</div></div>
                    </div>
                  )}
                  <div className="step-hd c"><h2 className="d3">How was your experience?</h2><p className="small">Tap a star to set your rating</p></div>
                  <div className="star-sel" role="group" aria-label="Star rating selector">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span
                        key={n}
                        className={activeStars >= n ? 'on' : ''}
                        onClick={() => setRating(n)}
                        onKeyDown={keyAct(() => setRating(n))}
                        onMouseEnter={() => setHoverRating(n)}
                        onMouseLeave={() => setHoverRating(0)}
                        tabIndex={0}
                        role="radio"
                        aria-checked={rating === n}
                        aria-label={`${n} star${n > 1 ? 's' : ''}`}
                      >
                        <Icon n="star-f" />
                      </span>
                    ))}
                  </div>
                  <div className="star-lbl" aria-live="polite">{STAR_LABELS[activeStars]}</div>
                </div>
              )}

              {step === 3 && (
                <div id="rvS3">
                  <div className="step-hd"><h2 className="d3">Tag Your Experience</h2><p className="small">Select all that apply. Choose at least one</p></div>
                  <div className="exp-tags" role="group" aria-label="Experience tags">
                    {EXPERIENCE_TAGS.map((tag) => (
                      <button key={tag} type="button" className={`exp-tag${tags.includes(tag) ? ' on' : ''}`} onClick={() => toggleTag(tag)} aria-pressed={tags.includes(tag)}>{tag}</button>
                    ))}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div id="rvS4">
                  <div className="step-hd"><h2 className="d3">Tell Us More</h2><p className="small">Specific, detailed reviews help others make better decisions</p></div>
                  <div className="fg">
                    <label className="fg-label" htmlFor="rvText">Your Review</label>
                    <textarea
                      className="txta"
                      id="rvText"
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      maxLength={2000}
                      placeholder="What did you order? Was it as shown? How was delivery? Would you recommend them? (minimum 20 characters)"
                      style={{ minHeight: 170 }}
                      aria-describedby="charCountEl"
                    />
                    <div className="char-row"><div className="fg-hint">Be honest, specific, and helpful to other shoppers.</div><div className="tiny" id="charCountEl" aria-live="polite">{text.length} / 2000</div></div>
                  </div>
                  <div className="tog" onClick={() => setAnonymous((a) => !a)} onKeyDown={keyAct(() => setAnonymous((a) => !a))} role="switch" aria-checked={anonymous} tabIndex={0}>
                    <span className={`tog-pill${anonymous ? ' on' : ''}`} />
                    <span>{anonymous ? <>Posting <strong>Anonymously</strong></> : <>Post as <strong>{user?.name || 'yourself'}</strong></>}</span>
                  </div>
                  <p className="tiny" style={{ marginTop: 9 }}>When anonymous, your identity is hidden publicly. We still verify you to prevent fake reviews.</p>
                </div>
              )}

              {step === 5 && (
                <div id="rvS5">
                  <div className="step-hd"><h2 className="d3">What I Ordered vs What I Got</h2><p className="small">Optional, but this signature comparison makes your review 5× more trusted and useful</p></div>
                  <div className="ticket" style={{ '--tk': 'var(--mist)' }}>
                    <label className="tk tk-up" aria-label="Upload what you ordered">
                      <div className="tk-lbl"><Icon n="clipboard-list" /> What I Ordered</div>
                      <div className="tk-vis">
                        {orderedPhotoUrl ? <img src={orderedPhotoUrl} alt="What I ordered" /> : <Icon n="camera" />}
                      </div>
                      <div className="tk-cap">{uploading.ordered ? 'Uploading…' : orderedPhotoUrl ? 'Uploaded' : 'Add a screenshot of the listing or ad'}</div>
                      <input type="file" accept="image/*" className="hid" onChange={handlePhotoPick(setOrderedPhotoUrl, 'ordered')} />
                    </label>
                    <div className="tk-mid"><div className="tk-badge"><Icon n="plus" /></div></div>
                    <label className="tk got tk-up" aria-label="Upload what you received">
                      <div className="tk-lbl"><Icon n="package" /> What I Got</div>
                      <div className="tk-vis">
                        {gotPhotoUrl ? <img src={gotPhotoUrl} alt="What I got" /> : <Icon n="camera" />}
                      </div>
                      <div className="tk-cap">{uploading.got ? 'Uploading…' : gotPhotoUrl ? 'Uploaded' : 'Add a photo of what actually arrived'}</div>
                      <input type="file" accept="image/*" className="hid" onChange={handlePhotoPick(setGotPhotoUrl, 'got')} />
                    </label>
                  </div>
                  <hr className="hr-dash" />
                  <div className="d4" style={{ marginBottom: 10 }}>More Photos <span className="tiny" style={{ fontWeight: 500, letterSpacing: 0 }}>(optional)</span></div>
                  {additionalPhotos.length > 0 && (
                    <div className="rv-photos" style={{ marginBottom: 10, flexWrap: 'wrap' }}>
                      {additionalPhotos.map((u) => <img key={u} src={u} alt="" style={{ width: 72, height: 72, borderRadius: 12, objectFit: 'cover' }} />)}
                    </div>
                  )}
                  <label className="up-zone" aria-label="Upload more photos">
                    <Icon n="camera" />
                    <div style={{ fontSize: 15, fontWeight: 600 }}>{uploading.extra ? 'Uploading…' : 'Tap to upload additional photos'}</div>
                    <div className="tiny">Max 5 photos · JPG, PNG, WEBP · 10MB each · No videos</div>
                    <input type="file" accept="image/*" multiple className="hid" onChange={handleExtraPhotos} />
                  </label>
                </div>
              )}

              {step === 6 && (
                <div id="rvS6">
                  <div className="step-hd"><h2 className="d3">Preview Your Review</h2><p className="small">This is exactly how your review will appear publicly on YurSay</p></div>
                  <div className="rv" style={{ marginBottom: 18 }}>
                    <div className="rv-bubble">
                      <Stars rating={rating} size="md" />
                      <div className="rv-body">&quot;{text}&quot;</div>
                      <div className="tags">{tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                      {(orderedPhotoUrl || gotPhotoUrl) && (
                        <div>
                          <div className="ticket">
                            <div className="tk"><div className="tk-lbl"><Icon n="clipboard-list" /> What I Ordered</div><div className="tk-vis">{orderedPhotoUrl ? <img src={orderedPhotoUrl} alt="" /> : <Icon n="camera" />}</div></div>
                            <div className="tk-mid"><div className="tk-badge"><Icon n="check" /></div></div>
                            <div className="tk got"><div className="tk-lbl"><Icon n="package" /> What I Got</div><div className="tk-vis">{gotPhotoUrl ? <img src={gotPhotoUrl} alt="" /> : <Icon n="camera" />}</div></div>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="rv-by">
                      <div className="av t0">{initials}</div>
                      <div>
                        <div className="rv-name">{anonymous ? 'Anonymous Reviewer' : displayName} <Chip variant="ok" size="sm" icon="badge-check">Verified</Chip></div>
                        <div className="rv-date">Just now{selectedVendor ? ` · reviewing ${selectedVendor.name}` : ''}</div>
                      </div>
                    </div>
                  </div>
                  <label className="confirm">
                    <input type="checkbox" checked={termsOk} onChange={(e) => setTermsOk(e.target.checked)} />
                    <span>I confirm this review is based on my genuine experience and does not violate <Link className="lnk" to="/guidelines">YurSay&apos;s community guidelines</Link>.</span>
                  </label>
                </div>
              )}

              <div className="rv-nav">
                <button type="button" className="btn btn-ghost" onClick={() => setStep((s) => Math.max(1, s - 1))} style={{ visibility: step > 1 ? 'visible' : 'hidden' }}>← Back</button>
                <button
                  type="button"
                  className={`btn btn-primary btn-lg${step === 6 ? ' is-publish' : ''}`}
                  disabled={step < 6 ? !canGoNext() : submitting}
                  onClick={onNext}
                >
                  {step === 6 ? (submitting ? 'Publishing…' : 'Publish My Review') : 'Continue →'}
                </button>
              </div>
            </>
          ) : (
            <div id="rvSuccess">
              <div className="success">
                <div className="success-ico" aria-hidden="true"><Icon n="check" /></div>
                <h2 className="d2">Your voice is out there!</h2>
                <p className="lede">Your review helps thousands of Nigerians shop smarter and safer. Thank you for building trust in African commerce.</p>
                <div className="btn-row" style={{ justifyContent: 'center', marginTop: 6 }}>
                  <Button variant="primary" size="lg" onClick={() => navigate(`/business/${vendorId}`)}>View Business</Button>
                  <Button variant="outline" size="lg" onClick={resetForm}>Write Another Review</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Shell>
  );
};

export default WriteReviewPage;
