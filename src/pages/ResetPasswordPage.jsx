import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Icon from '../components/Icon';
import { api } from '../lib/api';

const errStyle = { background: 'var(--err-bg, #fdecec)', color: 'var(--err, #b42318)', borderRadius: 12, padding: '10px 14px', fontSize: 14, marginBottom: 14 };

const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!token) { setError('This reset link is missing its token.'); return; }
    if (password !== confirm) { setError('Passwords do not match'); return; }

    setIsSubmitting(true);
    try {
      await api.post('/auth/reset-password', { token, password });
      setSuccess(true);
    } catch (submitError) {
      setError(submitError.response?.data?.message || 'This reset link is invalid or has expired.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <Navbar />
      <main>
        <div className="wrap pg-top">
          <div className="auth-box" style={{ margin: '48px auto' }}>
            {success ? (
              <div style={{ textAlign: 'center' }}>
                <div className="otp-ico" aria-hidden="true"><Icon n="check" /></div>
                <h1 className="d3" style={{ marginBottom: 7 }}>Password reset</h1>
                <p className="small" style={{ marginBottom: 20 }}>Your password has been updated. You can now log in with your new password.</p>
                <button type="button" className="btn btn-primary btn-w btn-lg" onClick={() => navigate('/login')}>Go to Log In</button>
              </div>
            ) : (
              <>
                <h1 className="d3" style={{ marginBottom: 7 }}>Set a new password</h1>
                <p className="small" style={{ marginBottom: 20 }}>Choose a new password for your YurSay account.</p>
                <form onSubmit={handleSubmit}>
                  {error && <div role="alert" style={errStyle}>{error}</div>}
                  <div className="fg"><label className="fg-label" htmlFor="rp-pw">New Password</label><input className="inp" id="rp-pw" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min. 8 characters" autoComplete="new-password" /></div>
                  <div className="fg"><label className="fg-label" htmlFor="rp-pw2">Confirm Password</label><input className="inp" id="rp-pw2" type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Re-enter password" autoComplete="new-password" /></div>
                  <button type="submit" className="btn btn-primary btn-w btn-lg" disabled={isSubmitting}>{isSubmitting ? 'Resetting…' : 'Reset Password'}</button>
                </form>
              </>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ResetPasswordPage;
