import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Icon from '../../components/Icon';
import Button from '../../components/Button';

const ProfilePage = () => {
  const { user, profile, refreshProfile, updateProfile } = useAuth();
  const [formData, setFormData] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    refreshProfile().catch(() => {
      // The provider already holds the latest profile when available.
    });
  }, []);

  useEffect(() => {
    if (profile) {
      setFormData(profile);
    }
  }, [profile]);

  const isBusiness = user?.accountType === 'business';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('');
    setError('');
    setIsSaving(true);

    try {
      await updateProfile(formData);
      setStatus('Profile updated successfully.');
    } catch (submitError) {
      setError(submitError.message || 'Unable to update profile.');
    } finally {
      setIsSaving(false);
    }
  };

  const displayName = isBusiness
    ? formData.businessName || 'Business profile'
    : formData.displayName || [formData.firstName, formData.lastName].filter(Boolean).join(' ') || 'Personal profile';

  const subtitle = isBusiness
    ? formData.contactName || 'Primary contact'
    : formData.headline || 'Tell people what you do';

  const initials = (displayName || 'CN')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="pn-hd">
        <div>
          <h2 className="d3">{isBusiness ? 'My Business Profile' : 'My Personal Profile'}</h2>
          <p className="small">Manage how your {isBusiness ? 'business' : 'personal'} profile appears on Connectin.</p>
        </div>
      </div>

      <div className="card dark" style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
        <div className="mono" style={{ background: 'var(--lime)', color: '#000' }}>{initials}</div>
        <div style={{ display: 'grid', gap: 4, minWidth: 0 }}>
          <h3 className="card-t">{displayName}</h3>
          <p className="small">{subtitle}</p>
          <p className="tiny">{user?.email}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 20, alignItems: 'start' }}>
        <div className="card" style={{ gridColumn: 'span 1' }}>
          <h3 className="card-t" style={{ marginBottom: 18 }}><Icon n="pen-line" /> Core Details</h3>
          {isBusiness ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', columnGap: 16 }}>
                <div className="fg">
                  <label className="fg-label">Business name</label>
                  <input name="businessName" value={formData.businessName || ''} onChange={handleChange} className="inp" />
                </div>
                <div className="fg">
                  <label className="fg-label">Contact name</label>
                  <input name="contactName" value={formData.contactName || ''} onChange={handleChange} className="inp" />
                </div>
                <div className="fg">
                  <label className="fg-label">Industry</label>
                  <input name="industry" value={formData.industry || ''} onChange={handleChange} className="inp" />
                </div>
                <div className="fg">
                  <label className="fg-label">Business type</label>
                  <select name="businessType" value={formData.businessType || ''} onChange={handleChange} className="sel" style={{ width: '100%' }}>
                    <option value="">Select business type</option>
                    <option value="startup">Startup</option>
                    <option value="sme">SME</option>
                    <option value="enterprise">Enterprise</option>
                    <option value="agency">Agency</option>
                    <option value="nonprofit">Nonprofit</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="fg" style={{ gridColumn: '1 / -1' }}>
                  <label className="fg-label">Description</label>
                  <textarea name="description" value={formData.description || ''} onChange={handleChange} rows={5} className="txta" />
                </div>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', columnGap: 16 }}>
                <div className="fg">
                  <label className="fg-label">First name</label>
                  <input name="firstName" value={formData.firstName || ''} onChange={handleChange} className="inp" />
                </div>
                <div className="fg">
                  <label className="fg-label">Last name</label>
                  <input name="lastName" value={formData.lastName || ''} onChange={handleChange} className="inp" />
                </div>
                <div className="fg" style={{ gridColumn: '1 / -1' }}>
                  <label className="fg-label">Display name</label>
                  <input name="displayName" value={formData.displayName || ''} onChange={handleChange} className="inp" />
                </div>
                <div className="fg" style={{ gridColumn: '1 / -1' }}>
                  <label className="fg-label">Headline</label>
                  <input name="headline" value={formData.headline || ''} onChange={handleChange} className="inp" />
                </div>
                <div className="fg" style={{ gridColumn: '1 / -1' }}>
                  <label className="fg-label">Bio</label>
                  <textarea name="bio" value={formData.bio || ''} onChange={handleChange} rows={5} className="txta" />
                </div>
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gap: 20 }}>
          <div className="card">
            <h3 className="card-t" style={{ marginBottom: 18 }}><Icon n="map-pin" /> Contact</h3>
            <div>
              <div className="fg">
                  <label className="fg-label">Phone</label>
                  <input name="phone" value={formData.phone || ''} onChange={handleChange} className="inp" />
                </div>
              <div className="fg">
                  <label className="fg-label">Website</label>
                  <input name="website" value={formData.website || ''} onChange={handleChange} className="inp" />
                </div>
              <div className="fg">
                  <label className="fg-label">Country</label>
                  <input name="country" value={formData.country || ''} onChange={handleChange} className="inp" />
                </div>
              <div className="fg">
                  <label className="fg-label">State</label>
                  <input name="state" value={formData.state || ''} onChange={handleChange} className="inp" />
                </div>
              <div className="fg">
                  <label className="fg-label">City</label>
                  <input name="city" value={formData.city || ''} onChange={handleChange} className="inp" />
                </div>
                <div className="fg">
                  <label className="fg-label">Address</label>
                  <textarea name="address" value={formData.address || ''} onChange={handleChange} rows={3} className="txta" />
                </div>
            </div>
          </div>

          <div className="card fill">
            {error ? (
              <div className="chip chip-err" role="alert" style={{ marginBottom: 14, whiteSpace: 'normal' }}>{error}</div>
            ) : null}
            {status ? (
              <div className="chip chip-ok" role="status" style={{ marginBottom: 14, whiteSpace: 'normal' }}>{status}</div>
            ) : null}
            <Button type="submit" variant="primary" full disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save Profile'}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ProfilePage;
