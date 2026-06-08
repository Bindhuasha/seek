import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Library, BrainCircuit, User, Trophy } from 'lucide-react';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Hide bottom nav on specific pages if needed (like reading a topic)
  if (location.pathname.startsWith('/topic/') || location.pathname.startsWith('/quiz/')) {
    return null;
  }

  return (
    <div className="bottom-nav">
      <div 
        className={`bottom-nav-item ${location.pathname === '/dashboard' || location.pathname === '/' ? 'active' : ''}`}
        onClick={() => navigate('/dashboard')}
        style={{ cursor: 'pointer' }}
      >
        <LayoutDashboard size={24} />
        <span>Home</span>
      </div>

      <div 
        className={`bottom-nav-item ${location.pathname === '/courses' ? 'active' : ''}`}
        onClick={() => navigate('/courses')}
        style={{ cursor: 'pointer' }}
      >
        <Library size={24} />
        <span>Courses</span>
      </div>
      
      <div 
        className={`bottom-nav-item ${location.pathname === '/seek' ? 'active' : ''}`}
        onClick={() => navigate('/seek')}
        style={{ cursor: 'pointer' }}
      >
        <BrainCircuit size={24} />
        <span>Seek AI</span>
      </div>

      <div 
        className={`bottom-nav-item ${location.pathname === '/leaderboard' ? 'active' : ''}`}
        onClick={() => navigate('/leaderboard')}
        style={{ cursor: 'pointer' }}
      >
        <Trophy size={24} />
        <span>Leaderboard</span>
      </div>
      
      <div 
        className={`bottom-nav-item ${location.pathname === '/profile' ? 'active' : ''}`}
        onClick={() => navigate('/profile')}
        style={{ cursor: 'pointer' }}
      >
        <User size={24} />
        <span>Profile</span>
      </div>
    </div>
  );
};

export default BottomNav;
