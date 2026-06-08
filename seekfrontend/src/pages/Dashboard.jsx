import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, Target, BookOpen, BrainCircuit, CheckCircle2, Zap, Award, Sparkles, ChevronRight, User } from 'lucide-react';
import axios from 'axios';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ streak: 0, topicsRead: 0, accuracy: 0 });

  useEffect(() => {
    const storedUserStr = localStorage.getItem('seekUser');
    const token = localStorage.getItem('seekToken');
    if (!storedUserStr || !token) {
      navigate('/login');
    } else {
      setUser(JSON.parse(storedUserStr));
      
      // Fetch real stats
      axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/user/stats`, {
        headers: { Authorization: `Bearer ${token}` }
      }).then(res => {
        setStats(res.data);
      }).catch(err => {
        console.error('Failed to fetch stats', err);
      });
    }
  }, [navigate]);

  if (!user) return null;

  return (
    <div style={{ paddingBottom: '90px' }}>
      
      {/* Header Profile Section */}
      <div style={{ padding: '2rem 1.5rem 2.5rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px' }}>Welcome back</p>
          <h1 style={{ margin: '0.2rem 0 0 0', fontSize: '1.8rem' }}>
            {user.name}
          </h1>
        </div>
        <div 
          style={{ width: '45px', height: '45px', borderRadius: '50%', background: 'var(--surface-color)', display: 'flex', justifyContent: 'center', alignItems: 'center', border: '1px solid var(--surface-border)', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)' }}
        >
          <User size={24} color="var(--primary-color)" />
        </div>
      </div>

      {/* Hero Banner / AI Chat Entry */}
      <div style={{ padding: '0 1.5rem', marginBottom: '2rem' }}>
        <div 
          onClick={() => navigate('/seek')}
          style={{ 
            background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(20, 184, 166, 0.1))', 
            borderRadius: '24px', 
            padding: '2rem 1.5rem', 
            border: '1px solid rgba(139, 92, 246, 0.2)',
            position: 'relative',
            overflow: 'hidden',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          className="glass-panel"
        >
          <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', borderRadius: '50%', background: 'var(--primary-glow)', filter: 'blur(50px)', zIndex: 0 }}></div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <BrainCircuit size={24} color="var(--primary-color)" />
              <span style={{ fontSize: '1rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>Seek AI Tutor</span>
            </div>
            <h2 style={{ fontSize: '1.5rem', margin: '0 0 0.5rem 0' }}>Stuck on a concept?</h2>
            <p style={{ margin: '0 0 1.5rem 0', fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Ask anything. Seek understands your syllabus and breaks down complex engineering topics instantly.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-primary)', fontWeight: 'bold' }}>
              Start Chat <ChevronRight size={18} color="var(--primary-color)" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div style={{ padding: '0 1.5rem', marginBottom: '2rem' }}>
        <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem' }}>Your Progress</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
          
          <div className="glass-panel" style={{ padding: '1.2rem 0.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <Flame size={24} color="var(--secondary-color)" style={{ marginBottom: '0.5rem' }} />
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{stats.streak}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Day Streak</span>
          </div>

          <div className="glass-panel" style={{ padding: '1.2rem 0.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <BookOpen size={24} color="var(--primary-color)" style={{ marginBottom: '0.5rem' }} />
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{stats.topicsRead}</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Topics Read</span>
          </div>

          <div className="glass-panel" style={{ padding: '1.2rem 0.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <Target size={24} color="var(--accent-color)" style={{ marginBottom: '0.5rem' }} />
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{stats.accuracy}%</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Accuracy</span>
          </div>

        </div>
      </div>

      {/* Continue Learning */}
      <div style={{ padding: '0 1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Continue Learning</h3>
          <span onClick={() => navigate('/courses')} style={{ color: 'var(--primary-color)', fontSize: '0.9rem', fontWeight: 'bold', cursor: 'pointer' }}>View All</span>
        </div>
        
        <div 
          onClick={() => navigate('/courses')}
          className="glass-panel" 
          style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <BookOpen size={24} color="var(--primary-color)" />
            </div>
            <div>
              <h4 style={{ margin: '0 0 0.3rem 0', fontSize: '1rem' }}>Data Structures</h4>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Unit 1 • Introduction</p>
            </div>
          </div>
          <ChevronRight size={20} color="var(--text-secondary)" />
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
