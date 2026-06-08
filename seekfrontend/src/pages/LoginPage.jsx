import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Lock, Phone, Loader2 } from 'lucide-react';
import { signInWithEmailAndPassword, signInWithPopup, sendPasswordResetEmail } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import axios from 'axios';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setMsg('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      return;
    }
    
    setIsLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
      const token = await userCredential.user.getIdToken();
      
      const response = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/sync`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });

      localStorage.setItem('seekToken', token);
      localStorage.setItem('seekUser', JSON.stringify(response.data.user));
      navigate('/dashboard');
    } catch (err) {
      let errorMsg = 'Invalid credentials. Please try again.';
      if (err.message.includes('invalid-credential')) {
        errorMsg = 'Incorrect email or password.';
      } else if (err.message.includes('too-many-requests')) {
        errorMsg = 'Too many failed attempts. Try again later.';
      } else if (err.message === 'Network Error') {
        errorMsg = 'Network Error. Our backend might be waking up. Please try again in a few seconds.';
      }
      setError(err.response?.data?.msg || errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const userCredential = await signInWithPopup(auth, googleProvider);
      const token = await userCredential.user.getIdToken();
      
      const response = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/sync`, {
        name: userCredential.user.displayName,
        email: userCredential.user.email
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      localStorage.setItem('seekToken', token);
      localStorage.setItem('seekUser', JSON.stringify(response.data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Google Login failed.');
    }
  };

  const handleForgotPassword = async () => {
    if (!formData.email) {
      setError('Please enter your email first in the input above to reset password.');
      return;
    }
    try {
      await sendPasswordResetEmail(auth, formData.email);
      setMsg('Password reset email sent! Check your inbox.');
    } catch (err) {
      setError(err.message || 'Failed to send reset email.');
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background Orbs */}
      <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '300px', height: '300px', background: 'var(--primary-glow)', borderRadius: '50%', filter: 'blur(100px)', zIndex: 0 }}></div>

      <div style={{ padding: '1.5rem', position: 'relative', zIndex: 1 }}>
        <button 
          onClick={() => navigate('/')}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <ArrowLeft size={20} /> Back
        </button>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0 1.5rem', position: 'relative', zIndex: 1 }}>
        
        <div style={{ marginBottom: '2.5rem', marginTop: '2rem' }}>
          <h1 style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>Welcome Back</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Log in to continue your learning journey.</p>
        </div>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', maxWidth: '400px', width: '100%' }}>
          
          <div className="glass-panel" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Phone size={20} color="var(--primary-color)" />
            <input 
              type="email" 
              name="email"
              placeholder="Email Address" 
              value={formData.email}
              onChange={handleChange}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', fontSize: '1rem', outline: 'none' }}
            />
          </div>

          <div className="glass-panel" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Lock size={20} color="var(--primary-color)" />
            <input 
              type="password" 
              name="password"
              placeholder="Password" 
              value={formData.password}
              onChange={handleChange}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', fontSize: '1rem', outline: 'none' }}
            />
          </div>

          {error && <p style={{ color: 'var(--danger-color)', fontSize: '0.9rem', margin: 0 }}>{error}</p>}
          {msg && <p style={{ color: 'var(--primary-color)', fontSize: '0.9rem', margin: 0 }}>{msg}</p>}

          <p 
            onClick={handleForgotPassword} 
            style={{ textAlign: 'right', fontSize: '0.9rem', color: 'var(--primary-color)', cursor: 'pointer', marginTop: '-0.5rem' }}
          >
            Forgot Password?
          </p>

          <button 
            type="submit" 
            className="btn-primary" 
            style={{ marginTop: '0.5rem', padding: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', opacity: isLoading ? 0.7 : 1 }}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 size={20} className="spin" />
                Logging In...
              </>
            ) : (
              <>
                Log In <ArrowRight size={20} />
              </>
            )}
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '1rem 0' }}>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>OR</span>
            <div style={{ flex: 1, height: '1px', background: 'rgba(255,255,255,0.1)' }}></div>
          </div>

          <button 
            type="button" 
            onClick={handleGoogleLogin} 
            className="glass-panel" 
            style={{ padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', width: '100%', cursor: 'pointer', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', fontWeight: 'bold' }}
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" style={{ width: '24px', height: '24px' }} />
            Sign in with Google
          </button>
          
        </form>

        <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-secondary)' }}>
          Don't have an account?{' '}
          <span onClick={() => navigate('/signup')} style={{ color: 'var(--primary-color)', fontWeight: 'bold', cursor: 'pointer' }}>
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
