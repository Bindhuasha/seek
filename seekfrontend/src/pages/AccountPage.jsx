import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Settings, TrendingUp, HelpCircle, LogOut, ChevronRight, Gift, X, Camera } from 'lucide-react';
import { getProgress } from '../utils/progressManager';
import Cropper from 'react-cropper';
import 'cropperjs/dist/cropper.css';

const AccountPage = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const cropperRef = useRef(null);
  
  const [userData, setUserData] = useState({
    name: 'User',
    contact: '',
    age: ''
  });

  const [userPoints, setUserPoints] = useState(0);
  const [userStreak, setUserStreak] = useState(0);
  const [profileImage, setProfileImage] = useState(null);
  const [pendingImage, setPendingImage] = useState(null);
  
  // Modals state
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    const storedUserStr = localStorage.getItem('seekUser');
    if (storedUserStr) {
      setUserData(JSON.parse(storedUserStr));
    }
    const storedImage = localStorage.getItem('seekProfileImage');
    if (storedImage) {
      setProfileImage(storedImage);
    }
    const progress = getProgress();
    setUserPoints(progress.points);
    setUserStreak(progress.streak || 0);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('seekUser');
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPendingImage(reader.result);
        setActiveModal('crop');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleConfirmImage = () => {
    const imageElement = cropperRef?.current;
    const cropper = imageElement?.cropper;
    if (cropper) {
      // Get the cropped image data URL (compressing it down)
      const croppedDataUrl = cropper.getCroppedCanvas({ width: 500, height: 500 }).toDataURL('image/jpeg', 0.9);
      setProfileImage(croppedDataUrl);
      try {
        localStorage.setItem('seekProfileImage', croppedDataUrl);
      } catch (e) {
        console.error("Storage error", e);
      }
      setPendingImage(null);
      setActiveModal(null);
    }
  };

  const handleCancelImage = () => {
    setPendingImage(null);
    setActiveModal(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const Modal = ({ title, children, onClose, hideHeader = false }) => (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
      <div className="fade-in" style={{ background: 'var(--surface-color)', width: '100%', maxWidth: '400px', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--surface-border)' }}>
        {!hideHeader && (
          <div style={{ padding: '1.2rem 1.5rem', borderBottom: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{title}</h3>
            <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '4px' }}>
              <X size={20} />
            </button>
          </div>
        )}
        <div style={{ padding: hideHeader ? 0 : '1.5rem' }}>
          {children}
        </div>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg-color)', display: 'flex', flexDirection: 'column', paddingBottom: '90px' }}>
      
      {/* Hidden File Input */}
      <input 
        type="file" 
        accept="image/*" 
        ref={fileInputRef} 
        style={{ display: 'none' }} 
        onChange={handleImageUpload} 
      />

      {/* Header */}
      <div style={{ padding: '2rem 1.5rem 1rem 1.5rem', background: 'rgba(9, 9, 11, 0.8)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 50, borderBottom: '1px solid var(--surface-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '1.8rem' }}>Profile</h1>
      </div>

      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '600px', margin: '0 auto', width: '100%' }}>
        
        {/* Profile Info - Minimalist */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div 
            onClick={() => fileInputRef.current?.click()}
            style={{
              position: 'relative',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: profileImage ? 'transparent' : 'var(--surface-hover)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '2rem',
              fontWeight: '600',
              color: 'var(--text-primary)',
              border: '1px solid var(--surface-border)',
              cursor: 'pointer',
              overflow: 'hidden'
            }}
          >
            {profileImage ? (
              <img src={profileImage} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              getInitials(userData.name)
            )}
            
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '24px', background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Camera size={14} color="#fff" />
            </div>
          </div>
          <div>
            <h2 style={{ margin: '0 0 0.3rem 0', fontSize: '1.4rem' }}>{userData.name}</h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{userData.contact}</p>
          </div>
        </div>

        {/* Quick Stats - Text Focused */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', borderTop: '1px solid var(--surface-border)', borderBottom: '1px solid var(--surface-border)', padding: '1.5rem 0' }}>
          <div style={{ textAlign: 'center', borderRight: '1px solid var(--surface-border)' }}>
            <div style={{ fontWeight: 'bold', fontSize: '1.4rem', color: 'var(--text-primary)' }}>{userStreak}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Day Streak</div>
          </div>
          <div style={{ textAlign: 'center', borderRight: '1px solid var(--surface-border)' }}>
            <div style={{ fontWeight: 'bold', fontSize: '1.4rem', color: 'var(--primary-color)' }}>{userPoints.toLocaleString()}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Points</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontWeight: 'bold', fontSize: '1.4rem', color: 'var(--text-primary)' }}>1</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Course</div>
          </div>
        </div>

        {/* Minimalist Achievements */}
        <div>
          <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.1rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Achievements</h3>
          <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
            
            <div style={{ padding: '0.6rem 1rem', background: 'transparent', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: userPoints >= 100 ? 1 : 0.4, border: '1px solid var(--surface-border)' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: userPoints >= 100 ? '#fb923c' : 'var(--text-secondary)' }}></div>
              <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>Novice (100 pts)</span>
            </div>

            <div style={{ padding: '0.6rem 1rem', background: 'transparent', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: userPoints >= 500 ? 1 : 0.4, border: '1px solid var(--surface-border)' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: userPoints >= 500 ? '#38bdf8' : 'var(--text-secondary)' }}></div>
              <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>Scholar (500 pts)</span>
            </div>

            <div style={{ padding: '0.6rem 1rem', background: 'transparent', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.5rem', opacity: userPoints >= 2000 ? 1 : 0.4, border: '1px solid var(--surface-border)' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: userPoints >= 2000 ? '#fbbf24' : 'var(--text-secondary)' }}></div>
              <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>Master (2000 pts)</span>
            </div>

          </div>
        </div>

        {/* Clean Settings Menu */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
          
          <div 
            onClick={() => setActiveModal('account')}
            style={{ padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '12px', cursor: 'pointer', background: 'var(--surface-color)', border: '1px solid var(--surface-border)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Settings size={20} color="var(--text-primary)" />
              <span style={{ fontWeight: '500' }}>Account Info</span>
            </div>
            <ChevronRight size={20} color="var(--text-secondary)" />
          </div>

          <div 
            onClick={() => setActiveModal('progress')}
            style={{ padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '12px', cursor: 'pointer', background: 'var(--surface-color)', border: '1px solid var(--surface-border)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <TrendingUp size={20} color="var(--text-primary)" />
              <span style={{ fontWeight: '500' }}>My Progress</span>
            </div>
            <ChevronRight size={20} color="var(--text-secondary)" />
          </div>

          <div 
            onClick={() => setActiveModal('support')}
            style={{ padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '12px', cursor: 'pointer', background: 'var(--surface-color)', border: '1px solid var(--surface-border)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <HelpCircle size={20} color="var(--text-primary)" />
              <span style={{ fontWeight: '500' }}>Help & Support</span>
            </div>
            <ChevronRight size={20} color="var(--text-secondary)" />
          </div>

          <div 
            onClick={() => setActiveModal('rewards')}
            style={{ padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '12px', cursor: 'pointer', background: 'var(--surface-color)', border: '1px solid var(--surface-border)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Gift size={20} color="var(--text-primary)" />
              <span style={{ fontWeight: '500' }}>Rewards Store</span>
            </div>
            <ChevronRight size={20} color="var(--text-secondary)" />
          </div>

          <div 
            onClick={handleLogout}
            style={{ padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '12px', cursor: 'pointer', background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)', marginTop: '1rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <LogOut size={20} color="var(--danger-color)" />
              <span style={{ fontWeight: '500', color: 'var(--danger-color)' }}>Log Out</span>
            </div>
          </div>

        </div>

      </div>

      {activeModal === 'crop' && (
        <Modal title="Adjust Picture" hideHeader={true} onClose={handleCancelImage}>
          <div style={{ height: '300px', width: '100%', borderRadius: '8px', overflow: 'hidden', background: '#333' }}>
            <Cropper
              src={pendingImage}
              style={{ height: '100%', width: '100%' }}
              aspectRatio={1}
              guides={false}
              viewMode={1}
              dragMode="move"
              cropBoxMovable={false}
              cropBoxResizable={false}
              ref={cropperRef}
            />
          </div>
          <div style={{ display: 'flex', gap: '1rem', width: '100%', marginTop: '1rem' }}>
            <button style={{ flex: 1, padding: '0.8rem', background: 'var(--surface-color)', border: '1px solid var(--surface-border)', color: 'var(--text-primary)', borderRadius: '8px', cursor: 'pointer' }} onClick={handleCancelImage}>Cancel</button>
            <button style={{ flex: 1, padding: '0.8rem', background: 'var(--primary-color)', border: 'none', color: 'white', borderRadius: '8px', cursor: 'pointer' }} onClick={handleConfirmImage}>Done</button>
          </div>
        </Modal>
      )}

      {activeModal === 'account' && (
        <Modal title="Account Info" onClose={() => setActiveModal(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Full Name</label>
              <div style={{ padding: '0.8rem', background: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--surface-border)' }}>{userData.name}</div>
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Email / Contact</label>
              <div style={{ padding: '0.8rem', background: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--surface-border)' }}>{userData.contact}</div>
            </div>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Age</label>
              <div style={{ padding: '0.8rem', background: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--surface-border)' }}>{userData.age || 'Not provided'}</div>
            </div>
            <button className="btn-primary" style={{ width: '100%', padding: '0.8rem', marginTop: '1rem' }} onClick={() => setActiveModal(null)}>Done</button>
          </div>
        </Modal>
      )}

      {activeModal === 'progress' && (
        <Modal title="My Progress" onClose={() => setActiveModal(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'center' }}>
            <TrendingUp size={48} color="var(--primary-color)" style={{ margin: '0 auto' }} />
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>You have accumulated <strong>{userPoints.toLocaleString()}</strong> total points. Keep studying to unlock more quizzes and badges!</p>
            <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '1rem', padding: '1rem', background: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{getProgress().completedTopics?.length || 0}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Topics Read</div>
              </div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{getProgress().completedQuizzes?.length || 0}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Quizzes Done</div>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {activeModal === 'support' && (
        <Modal title="Help & Support" onClose={() => setActiveModal(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'center' }}>
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Need help with your courses or account?</p>
            <div style={{ padding: '1rem', background: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
              <strong>Email us at:</strong><br />
              <a href="mailto:support@seekapp.com" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>support@seekapp.com</a>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>We typically respond within 24 hours.</p>
          </div>
        </Modal>
      )}

      {activeModal === 'rewards' && (
        <Modal title="Rewards Store" onClose={() => setActiveModal(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'center' }}>
            <Gift size={48} color="var(--primary-color)" style={{ margin: '0 auto' }} />
            <p style={{ margin: 0, color: 'var(--text-secondary)' }}>Redeem your hard-earned points for exclusive rewards!</p>
            
            <div style={{ border: '1px solid var(--surface-border)', borderRadius: '12px', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 'bold' }}>Digital Certificate</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Complete Course</div>
              </div>
              <button disabled style={{ background: 'var(--surface-color)', border: '1px solid var(--surface-border)', color: 'var(--text-secondary)', padding: '0.5rem 1rem', borderRadius: '8px' }}>Locked</button>
            </div>

            <div style={{ border: '1px solid var(--surface-border)', borderRadius: '12px', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 'bold' }}>Extra AI Credits</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>500 pts</div>
              </div>
              <button style={{ background: 'var(--primary-color)', border: 'none', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer' }}>Redeem</button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};

export default AccountPage;
