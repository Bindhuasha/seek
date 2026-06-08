import React, { useState, useEffect } from 'react';
import { Trophy, Medal, Star, Loader2 } from 'lucide-react';
import axios from 'axios';
import { getProgress } from '../utils/progressManager';

const LeaderboardPage = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      const storedUserStr = localStorage.getItem('seekUser');
      const token = localStorage.getItem('seekToken');
      
      let currentUserInfo = null;
      if (storedUserStr) {
        currentUserInfo = JSON.parse(storedUserStr);
      }

      try {
        if (token) {
          const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/user/leaderboard`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          
          let allUsers = res.data;
          
          // Identify current user
          if (currentUserInfo) {
            allUsers = allUsers.map(u => ({
              ...u,
              isMe: u.id === currentUserInfo.id,
              name: u.id === currentUserInfo.id ? `${u.name} (You)` : u.name
            }));
          }
          
          setLeaderboard(allUsers);
        }
      } catch (err) {
        console.error('Failed to fetch leaderboard:', err);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchLeaderboard();
  }, []);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', display: 'flex', flexDirection: 'column', paddingBottom: '90px' }}>
      
      {/* Header */}
      <div style={{ padding: '2rem 1.5rem 1rem 1.5rem', background: 'rgba(9, 9, 11, 0.8)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 50, borderBottom: '1px solid var(--surface-border)' }}>
        <h1 style={{ margin: 0, fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Trophy color="var(--warning-color)" /> Leaderboard
        </h1>
      </div>

      <div style={{ padding: '1.5rem', flex: 1, maxWidth: '600px', margin: '0 auto', width: '100%' }}>
        
        {isLoading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'var(--text-secondary)' }}>
            <Loader2 size={40} className="spin" style={{ marginBottom: '1rem', color: 'var(--primary-color)' }} />
            <p>Loading Leaderboard...</p>
          </div>
        ) : (
          <>
            {/* Top 3 Podium */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: '1rem', margin: '2rem 0 3rem 0', height: '160px' }}>
          
          {/* 2nd Place */}
          {leaderboard[1] && (
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', animationDelay: '0.2s' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(135deg, #9ca3af, #d1d5db)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px', border: '3px solid var(--bg-color)' }}>
                {leaderboard[1].avatar}
              </div>
              <div style={{ background: 'var(--surface-color)', padding: '10px 20px', borderRadius: '12px 12px 0 0', height: '80px', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '80px', borderTop: '2px solid #9ca3af' }}>
                <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>2</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{leaderboard[1].points}</span>
              </div>
            </div>
          )}

          {/* 1st Place */}
          {leaderboard[0] && (
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 10 }}>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)' }}>
                  <Star color="#fbbf24" fill="#fbbf24" size={20} />
                </div>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#fff', marginBottom: '8px', border: '4px solid var(--bg-color)', boxShadow: '0 8px 16px rgba(245, 158, 11, 0.3)' }}>
                  {leaderboard[0].avatar}
                </div>
              </div>
              <div style={{ background: 'var(--surface-hover)', padding: '10px 20px', borderRadius: '12px 12px 0 0', height: '110px', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '90px', borderTop: '2px solid #fbbf24' }}>
                <span style={{ fontWeight: 'bold', fontSize: '1.5rem' }}>1</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{leaderboard[0].points}</span>
              </div>
            </div>
          )}

          {/* 3rd Place */}
          {leaderboard[2] && (
            <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', animationDelay: '0.4s' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(135deg, #d97706, #b45309)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#fff', marginBottom: '8px', border: '3px solid var(--bg-color)' }}>
                {leaderboard[2].avatar}
              </div>
              <div style={{ background: 'var(--surface-color)', padding: '10px 20px', borderRadius: '12px 12px 0 0', height: '70px', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '80px', borderTop: '2px solid #d97706' }}>
                <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>3</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{leaderboard[2].points}</span>
              </div>
            </div>
          )}

        </div>

        {/* List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {leaderboard.slice(3).map((user, index) => {
            const rank = index + 4;
            
            return (
              <div 
                key={user.id} 
                className="glass-panel" 
                style={{ 
                  padding: '1rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem',
                  border: user.isMe ? '1px solid var(--primary-color)' : '1px solid var(--surface-border)',
                  background: user.isMe ? 'rgba(139, 92, 246, 0.05)' : 'var(--surface-color)'
                }}
              >
                <div style={{ width: '30px', fontWeight: 'bold', color: 'var(--text-secondary)', textAlign: 'center' }}>
                  {rank}
                </div>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: user.isMe ? 'var(--primary-color)' : 'var(--surface-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '0.9rem' }}>
                  {user.avatar}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ margin: 0, fontWeight: user.isMe ? 'bold' : 'normal', color: user.isMe ? 'var(--primary-color)' : 'var(--text-primary)' }}>{user.name}</p>
                </div>
                <div style={{ fontWeight: 'bold' }}>
                  {user.points} <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>pts</span>
                </div>
              </div>
            );
          })}
        </div>
        </>
        )}

      </div>
    </div>
  );
};

export default LeaderboardPage;
