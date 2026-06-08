import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, User, Lock, Calendar, Phone, Loader2 } from 'lucide-react';
import axios from 'axios';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobileNumber: '',
    age: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.password) {
      setIsLoading(true);
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
        const token = await userCredential.user.getIdToken();

        const response = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/sync`, {
          name: formData.name,
          email: formData.email,
          mobileNumber: formData.mobileNumber,
          age: formData.age
        }, {
          headers: { Authorization: `Bearer ${token}` }
        });

        localStorage.setItem('seekToken', token);
        localStorage.setItem('seekUser', JSON.stringify(response.data.user));
        navigate('/dashboard');
      } catch (err) {
        let errorMsg = 'Signup failed. Please try again.';
        if (err.message.includes('email-already-in-use')) {
          errorMsg = 'This email is already registered. Please Log In.';
        } else if (err.message.includes('weak-password')) {
          errorMsg = 'Password should be at least 6 characters.';
        } else if (err.message === 'Network Error') {
          errorMsg = 'Network Error. Our backend might be waking up. Please try again in a few seconds.';
        }
        alert(err.response?.data?.msg || errorMsg);
      } finally {
        setIsLoading(false);
      }
    } else {
      alert("Please fill in required fields.");
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background Orbs */}
      <div style={{ position: 'absolute', top: '10%', left: '-10%', width: '300px', height: '300px', background: 'rgba(20, 184, 166, 0.15)', borderRadius: '50%', filter: 'blur(100px)', zIndex: 0 }}></div>

      <div style={{ padding: '1.5rem', position: 'relative', zIndex: 1 }}>
        <button 
          onClick={() => navigate('/')}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <ArrowLeft size={20} /> Back
        </button>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0 1.5rem', position: 'relative', zIndex: 1 }}>
        
        <div style={{ marginBottom: '2.5rem', marginTop: '1rem' }}>
          <h1 style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>Create Account</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Start your personalized learning journey today.</p>
        </div>

        <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', maxWidth: '400px', width: '100%' }}>
          
          <div className="glass-panel" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <User size={20} color="var(--primary-color)" />
            <input 
              type="text" 
              name="name"
              placeholder="Full Name" 
              value={formData.name}
              onChange={handleChange}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', fontSize: '1rem', outline: 'none' }}
              required
            />
          </div>

          <div className="glass-panel" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Calendar size={20} color="var(--primary-color)" />
            <input 
              type="number" 
              name="age"
              placeholder="Age" 
              value={formData.age}
              onChange={handleChange}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', fontSize: '1rem', outline: 'none' }}
            />
          </div>

          <div className="glass-panel" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Phone size={20} color="var(--primary-color)" />
            <input 
              type="text" 
              name="mobileNumber"
              placeholder="Mobile Number (Optional)" 
              value={formData.mobileNumber}
              onChange={handleChange}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', fontSize: '1rem', outline: 'none' }}
            />
          </div>

          <div className="glass-panel" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <User size={20} color="var(--primary-color)" />
            <input 
              type="email" 
              name="email"
              placeholder="Email Address" 
              value={formData.email}
              onChange={handleChange}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', width: '100%', fontSize: '1rem', outline: 'none' }}
              required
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
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn-primary" 
            style={{ marginTop: '1rem', padding: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', opacity: isLoading ? 0.7 : 1 }}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 size={20} className="spin" />
                Creating Account...
              </>
            ) : (
              <>
                Sign Up <ArrowRight size={20} />
              </>
            )}
          </button>
          
        </form>

        <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <span onClick={() => navigate('/login')} style={{ color: 'var(--primary-color)', fontWeight: 'bold', cursor: 'pointer' }}>
            Log In
          </span>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
