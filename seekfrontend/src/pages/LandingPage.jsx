import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, BrainCircuit, Globe } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background Orbs */}
      <div style={{ position: 'absolute', top: '-10%', left: '-10%', width: '300px', height: '300px', background: 'var(--primary-glow)', borderRadius: '50%', filter: 'blur(100px)', zIndex: 0 }}></div>
      <div style={{ position: 'absolute', bottom: '-10%', right: '-10%', width: '300px', height: '300px', background: 'rgba(20, 184, 166, 0.2)', borderRadius: '50%', filter: 'blur(100px)', zIndex: 0 }}></div>

      <div style={{ position: 'relative', zIndex: 1, padding: '2rem 1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        

        <h1 style={{ fontSize: '2.5rem', lineHeight: 1.2, marginBottom: '1rem' }}>
          Elevate your <br />
          <span className="text-gradient">Learning Journey</span>
        </h1>
        
        <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '300px', lineHeight: 1.6 }}>
          Master your engineering curriculum with AI-powered pathways and dynamic concept validation.
        </p>

        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px' }}>
          <button 
            className="btn-primary"
            onClick={() => navigate('/signup')}
            style={{ width: '100%', padding: '16px' }}
          >
            Get Started <ArrowRight size={20} />
          </button>
          <button 
            className="btn-outline"
            onClick={() => navigate('/login')}
            style={{ width: '100%', padding: '16px' }}
          >
            I already have an account
          </button>
        </div>
        
      </div>
    </div>
  );
};

export default LandingPage;
