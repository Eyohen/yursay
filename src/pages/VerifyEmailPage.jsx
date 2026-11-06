import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import Icon from '../components/Icon';
import { api } from '../lib/api';

const VerifyEmailPage = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('Verifying your email address...');

  useEffect(() => {
    const verifyEmail = async () => {
      const token = searchParams.get('token');

      if (!token) {
        setStatus('error');
        setMessage('Verification token is missing from the link.');
        return;
      }

      try {
        const response = await api.get('/auth/verify-email', {
          params: { token },
        });

        setStatus('success');
        setMessage(response.data?.message || 'Your email has been verified successfully.');
      } catch (error) {
        setStatus('error');
        setMessage(
          error.response?.data?.message ||
          'We could not verify this email link. It may be invalid or expired.'
        );
      }
    };

    verifyEmail();
  }, [searchParams]);

  const title = status === 'success' ? 'Email verified' : status === 'error' ? 'Verification failed' : 'Verifying email';

  return (
    <div>
      <Navbar />
      <main>
        <div className="wrap pg-top">
          <div className="auth-box" style={{ margin: '48px auto', textAlign: 'center' }}>
            <div className="otp-ico" aria-hidden="true">
              <Icon n={status === 'success' ? 'check' : status === 'error' ? 'x' : 'mail'} />
            </div>
            <h1 className="d3" style={{ marginBottom: 7 }}>{title}</h1>
            <p className="small" role="status" style={{ marginBottom: 22 }}>{message}</p>
            <div className="btn-row" style={{ justifyContent: 'center' }}>
              <Button to="/login" variant="primary">Go to Log In</Button>
              <Button to="/signup" variant="outline">Back to Sign Up</Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default VerifyEmailPage;
