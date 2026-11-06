import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Icon from '../components/Icon';
import Stars from '../components/Stars';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

const errStyle = { background: 'var(--err-bg, #fdecec)', color: 'var(--err, #b42318)', borderRadius: 12, padding: '10px 14px', fontSize: 14, marginBottom: 14 };

const AuthPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [tab, setTab] = useState(location.pathname === '/login' ? 'login' : 'signup');
  const [view, setView] = useState('form'); // 'form' | 'verify-sent' | 'forgot'
  const [accountType, setAccountType] = useState('personal');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pendingEmail, setPendingEmail] = useState('');
  const [resendStatus, setResendStatus] = useState('');

  const [signupForm, setSignupForm] = useState({ fullName: '', businessName: '', contactName: '', email: '', password: '' });
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  const destination = location.state?.from?.pathname || '/';

  const switchTab = (next) => {
    setTab(next);
    setView('form');
    setError('');
    navigate(next === 'login' ? '/login' : '/signup', { replace: true });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      const payload = { accountType, email: signupForm.email, password: signupForm.password };
      if (accountType === 'personal') payload.fullName = signupForm.fullName;
      else { payload.businessName = signupForm.businessName; payload.contactName = signupForm.contactName; }

      await register(payload);
      setPendingEmail(signupForm.email);
      setView('verify-sent');
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await login(loginForm);
      navigate(destination, { replace: true });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgot = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      await api.post('/auth/forgot-password', { email: forgotEmail });
      setForgotSent(true);
    } catch (submitError) {
      setError(submitError.response?.data?.message || 'Unable to send reset link');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    setResendStatus('sending');
    try {
      await api.post('/auth/resend-verification', { email: pendingEmail });
      setResendStatus('sent');
    } catch {
      setResendStatus('error');
    }
  };

  const setSu = (k) => (e) => setSignupForm((f) => ({ ...f, [k]: e.target.value }));
  const errBox = error && <div role="alert" style={errStyle}>{error}</div>;

  return (
    <div>
      <Navbar />
      <main>
        <div className="wrap">
          <div className="auth">
            <div className="auth-l dark">
              <img className="auth-photo" src="/img/friends.jpg" alt="Three friends laughing together over a phone in a Lagos cafe" />
              <div className="logo" style={{ cursor: 'default' }}>Yur<em>Say</em></div>
              <h1 className="d2">Join Africa&apos;s Trust Revolution</h1>
              <p className="lede">Write real reviews, discover trusted vendors, and help build a safer commerce ecosystem across Africa, starting in Nigeria.</p>
              <p className="auth-join">Join 12,000+ Nigerians already on YurSay</p>
              <div className="auth-bubble">
                <div className="auth-bubble-hd">
                  <div className="av t1">CK</div>
                  <div>
                    <div style={{ fontWeight: 700, lineHeight: 1.2 }}>Chidi Kalu</div>
                    <Stars rating={5} />
                  </div>
                  <span className="chip chip-ok chip-sm"><Icon n="badge-check" /> Verified</span>
                </div>
                <p>&quot;YurSay saved me from buying from a fraudulent vendor. The reviews were spot-on and I found a genuine seller with a 4.9 rating!&quot;</p>
              </div>
            </div>
            <div className="auth-r">
              <div className="auth-box">
                {view === 'verify-sent' && (
                  <div style={{ textAlign: 'center' }}>
                    <div className="otp-ico" aria-hidden="true"><Icon n="mail" /></div>
                    <h2 className="d3" style={{ marginBottom: 7 }}>Verify your account</h2>
                    <p className="small" style={{ marginBottom: 20 }}>We sent a verification link to <strong>{pendingEmail}</strong>. Click it to activate your account, then log in.</p>
                    <button type="button" className="btn btn-primary btn-w btn-lg" style={{ marginBottom: 12 }} onClick={handleResend} disabled={resendStatus === 'sending'}>
                      {resendStatus === 'sending' ? 'Sending…' : resendStatus === 'sent' ? 'Verification email resent' : resendStatus === 'error' ? 'Could not resend, try again' : 'Resend verification email'}
                    </button>
                    <button type="button" className="btn btn-text" onClick={() => switchTab('login')}>Back to Log In</button>
                  </div>
                )}

                {view === 'forgot' && (
                  <div>
                    <button type="button" className="co-back" style={{ marginBottom: 18 }} onClick={() => { setView('form'); setError(''); setForgotSent(false); }}>← Back to Log In</button>
                    <h2 className="d3" style={{ marginBottom: 7 }}>Reset Your Password</h2>
                    <p className="small" style={{ marginBottom: 20 }}>Enter your email and we&apos;ll send you a reset link.</p>
                    {forgotSent ? (
                      <div style={{ textAlign: 'center' }}>
                        <div className="otp-ico" aria-hidden="true"><Icon n="mail" /></div>
                        <h2 className="d3" style={{ marginBottom: 7 }}>Check Your Inbox</h2>
                        <p className="small">If that email exists on YurSay, a reset link is on its way.</p>
                      </div>
                    ) : (
                      <form onSubmit={handleForgot}>
                        {errBox}
                        <div className="fg"><label className="fg-label" htmlFor="forgot-email">Email address</label><input className="inp" id="forgot-email" type="email" required value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} placeholder="you@email.com" autoComplete="email" /></div>
                        <button type="submit" className="btn btn-primary btn-w btn-lg" disabled={isSubmitting}>{isSubmitting ? 'Sending…' : 'Send Reset Link'}</button>
                      </form>
                    )}
                  </div>
                )}

                {view === 'form' && (
                  <>
                    <div className="auth-tabs" role="tablist">
                      <button type="button" className={`auth-tab${tab === 'signup' ? ' on' : ''}`} role="tab" aria-selected={tab === 'signup'} onClick={() => switchTab('signup')}>Sign Up</button>
                      <button type="button" className={`auth-tab${tab === 'login' ? ' on' : ''}`} role="tab" aria-selected={tab === 'login'} onClick={() => switchTab('login')}>Log In</button>
                    </div>
                    {errBox}

                    {tab === 'signup' ? (
                      <form onSubmit={handleSignup} role="tabpanel">
                        <div className="bill-tog" role="group" aria-label="Account type" style={{ marginBottom: 16 }}>
                          <button type="button" className={accountType === 'personal' ? 'on' : ''} onClick={() => setAccountType('personal')}>I&apos;m shopping</button>
                          <button type="button" className={accountType === 'business' ? 'on' : ''} onClick={() => setAccountType('business')}>I run a business</button>
                        </div>
                        {accountType === 'personal' ? (
                          <div className="fg"><label className="fg-label" htmlFor="su-name">Full Name</label><input className="inp" id="su-name" required value={signupForm.fullName} onChange={setSu('fullName')} placeholder="e.g. Adaeze Nwosu" autoComplete="name" /></div>
                        ) : (
                          <>
                            <div className="fg"><label className="fg-label" htmlFor="su-biz">Business Name</label><input className="inp" id="su-biz" required value={signupForm.businessName} onChange={setSu('businessName')} placeholder="e.g. Bella Glow Beauty" /></div>
                            <div className="fg"><label className="fg-label" htmlFor="su-contact">Contact Name</label><input className="inp" id="su-contact" required value={signupForm.contactName} onChange={setSu('contactName')} placeholder="e.g. Adaeze Nwosu" /></div>
                          </>
                        )}
                        <div className="fg"><label className="fg-label" htmlFor="su-email">Email</label><input className="inp" id="su-email" type="email" required value={signupForm.email} onChange={setSu('email')} placeholder="you@email.com" autoComplete="email" /></div>
                        <div className="fg"><label className="fg-label" htmlFor="su-pw">Password</label><input className="inp" id="su-pw" type={showPassword ? 'text' : 'password'} required minLength={8} value={signupForm.password} onChange={setSu('password')} placeholder="Min. 8 characters" autoComplete="new-password" />
                          <div className="right"><button type="button" className="lnk" style={{ fontSize: 14 }} onClick={() => setShowPassword((v) => !v)}>{showPassword ? 'Hide password' : 'Show password'}</button></div>
                        </div>
                        <button type="submit" className="btn btn-primary btn-w btn-lg" style={{ marginBottom: 14 }} disabled={isSubmitting}>{isSubmitting ? 'Creating Account…' : 'Create Account →'}</button>
                        <p className="tiny" style={{ textAlign: 'center' }}>By signing up, you agree to our <Link className="lnk" to="/terms">Terms</Link> and <Link className="lnk" to="/privacy">Privacy Policy</Link></p>
                      </form>
                    ) : (
                      <form onSubmit={handleLogin} role="tabpanel">
                        <div className="fg"><label className="fg-label" htmlFor="li-email">Email</label><input className="inp" id="li-email" type="email" required value={loginForm.email} onChange={(e) => setLoginForm((f) => ({ ...f, email: e.target.value }))} placeholder="you@email.com" autoComplete="email" /></div>
                        <div className="fg">
                          <label className="fg-label" htmlFor="li-pw">Password</label>
                          <input className="inp" id="li-pw" type={showPassword ? 'text' : 'password'} required value={loginForm.password} onChange={(e) => setLoginForm((f) => ({ ...f, password: e.target.value }))} placeholder="Your password" autoComplete="current-password" />
                          <div className="right">
                            <button type="button" className="lnk" style={{ fontSize: 14, marginRight: 14 }} onClick={() => setShowPassword((v) => !v)}>{showPassword ? 'Hide' : 'Show'}</button>
                            <button type="button" className="lnk" style={{ fontSize: 14 }} onClick={() => { setView('forgot'); setError(''); }}>Forgot Password?</button>
                          </div>
                        </div>
                        <button type="submit" className="btn btn-primary btn-w btn-lg" disabled={isSubmitting}>{isSubmitting ? 'Signing In…' : 'Log In →'}</button>
                      </form>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AuthPage;
