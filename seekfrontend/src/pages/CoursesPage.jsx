import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { branches } from '../data/courseData';
import { BookOpen, CheckCircle2, Circle, ChevronDown, ChevronUp, ChevronRight, Lock, Sparkles, Play, GraduationCap, AlertCircle, Target, Check } from 'lucide-react';
import { getProgress } from '../utils/progressManager';

const CoursesPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [selectedBranch, setSelectedBranch] = useState(location.state?.branchId || null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [expandedUnit, setExpandedUnit] = useState(location.state?.unitId || null);
  const [toastMessage, setToastMessage] = useState(null);
  const [userPoints, setUserPoints] = useState(0);
  const [completedTopics, setCompletedTopics] = useState([]);
  const [completedQuizzes, setCompletedQuizzes] = useState([]);
  const [quizScores, setQuizScores] = useState({});

  useEffect(() => {
    const progress = getProgress();
    setUserPoints(progress.points);
    setCompletedTopics(progress.completedTopics || []);
    setCompletedQuizzes(progress.completedQuizzes || []);
    setQuizScores(progress.quizScores || {});
    
    if (location.state?.branchId && location.state?.subjectId) {
      const b = branches[location.state.branchId];
      if (b) {
        const s = b.subjects.find(sub => sub.id === location.state.subjectId);
        if (s) setSelectedSubject(s);
      }
    }
  }, [location.state]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleTopicClick = (branchId, subjectId, unitId, topicId) => {
    navigate(`/topic/${branchId}/${subjectId}/${unitId}/${topicId}`);
  };

  const handleQuizClick = (branchId, subjectId, unitId, quizId) => {
    navigate(`/quiz/${branchId}/${subjectId}/${unitId}/${quizId}`);
  };

  const toggleUnit = (unitId) => {
    setExpandedUnit(expandedUnit === unitId ? null : unitId);
  };

  const handleSubjectClick = (sub) => {
    if (selectedBranch === 'cse-aiml' && sub.id === 'sp') {
      setSelectedSubject(sub);
      setExpandedUnit(sub.units[0].id);
    } else {
      showToast("This subject will be unlocked soon");
    }
  };

  const branch = selectedBranch ? branches[selectedBranch] : null;

  return (
    <div style={{ paddingBottom: '90px', minHeight: '100vh', position: 'relative' }}>
      
      {/* Toast Notification */}
      {toastMessage && (
        <div style={{ position: 'fixed', top: '24px', left: '50%', background: 'rgba(20, 20, 24, 0.85)', backdropFilter: 'blur(12px)', border: '1px solid var(--surface-border)', color: 'var(--text-primary)', padding: '14px 24px', borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '12px', zIndex: 1000, boxShadow: '0 20px 40px rgba(0,0,0,0.4)', width: 'max-content', maxWidth: '90vw' }} className="slide-down-toast">
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary-color)', boxShadow: '0 0 10px var(--primary-color)', flexShrink: 0 }}></div>
          <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>{toastMessage}</span>
        </div>
      )}

      {/* Premium Header */}
      <div style={{ padding: '2rem 1.5rem 1.5rem 1.5rem', borderBottom: '1px solid var(--surface-border)', background: 'rgba(9, 9, 11, 0.8)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 50 }}>
        <h1 style={{ margin: 0, fontSize: '1.8rem' }}>Learning Path</h1>
      </div>

      <div style={{ padding: '1.5rem' }}>
        
        {!selectedBranch ? (
          // STEP 1: SELECT BRANCH
          <div className="fade-in">
            <h2 style={{ margin: '0 0 1.5rem 0', fontSize: '1.2rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Select Your Branch</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {Object.values(branches).map((b, idx) => (
                <div 
                  key={b.id} 
                  onClick={() => setSelectedBranch(b.id)}
                  className="glass-panel"
                  style={{ 
                    padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    cursor: 'pointer', transition: 'all 0.3s', animationDelay: `${idx * 0.1}s`
                  }}
                  onMouseOver={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{b.title}</h3>
                  <ChevronRight size={20} color="var(--text-secondary)" />
                </div>
              ))}
            </div>
          </div>
        ) : !selectedSubject ? (
          // STEP 2: SELECT SUBJECT
          <div className="fade-in">
            <button 
              onClick={() => setSelectedBranch(null)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: 0, marginBottom: '1.5rem', fontSize: '1rem', cursor: 'pointer' }}
            >
              ← Back to Branches
            </button>

            <h2 style={{ margin: '0 0 1.5rem 0', fontSize: '1.2rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Subjects for {branch.title}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {branch.subjects.map((sub, idx) => (
                <div 
                  key={sub.id} 
                  onClick={() => handleSubjectClick(sub)}
                  className="glass-panel"
                  style={{ 
                    padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    cursor: 'pointer', transition: 'all 0.3s', animationDelay: `${idx * 0.1}s`
                  }}
                  onMouseOver={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{sub.title}</h3>
                    <p style={{ margin: '0.3rem 0 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{sub.units.length} Units</p>
                  </div>
                  <ChevronRight size={20} color="var(--text-secondary)" />
                </div>
              ))}
            </div>
          </div>
        ) : (
          // STEP 3: SUBJECT ROADMAP
          <div className="fade-in">
            <button 
              onClick={() => setSelectedSubject(null)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: 0, marginBottom: '1.5rem', fontSize: '1rem', cursor: 'pointer' }}
            >
              ← Back to Subjects
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.6rem' }}>{selectedSubject.title}</h2>
            </div>

            <div className="roadmap-container">
              <div className="roadmap-line"></div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {selectedSubject.units.map(unit => {
                  const isExpanded = expandedUnit === unit.id;
                  const isLocked = false; 

                  return (
                    <div key={unit.id} className="glass-panel" style={{ zIndex: 2 }}>
                      
                      <div 
                        onClick={() => !isLocked && toggleUnit(unit.id)}
                        style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', background: isExpanded ? 'var(--surface-hover)' : 'transparent' }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <div>
                            <h3 style={{ margin: 0, fontSize: '1.1rem', color: isLocked ? 'var(--text-secondary)' : 'var(--text-primary)' }}>{unit.title}</h3>
                            <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{isLocked ? 'Locked' : unit.realTitle}</p>
                          </div>
                        </div>
                        {!isLocked && (
                          isExpanded ? <ChevronUp size={24} color="var(--text-secondary)" /> : <ChevronDown size={24} color="var(--text-secondary)" />
                        )}
                      </div>

                      <div 
                        style={{
                          overflow: 'hidden',
                          transition: 'all 0.4s ease-in-out',
                          maxHeight: isExpanded ? '1500px' : '0',
                          opacity: isExpanded ? 1 : 0
                        }}
                      >
                        <div style={{ padding: '0.5rem 1.5rem 1.5rem 1.5rem', background: 'var(--surface-hover)' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {unit.items && unit.items.map((item) => {
                              if (item.type === 'topic') {
                                const isCompleted = completedTopics.includes(item.id);
                                return (
                                  <div 
                                    key={item.id} 
                                    style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', cursor: 'pointer', padding: '0.4rem 0', transition: 'opacity 0.2s' }}
                                    onMouseOver={e => e.currentTarget.style.opacity = 0.7}
                                    onMouseOut={e => e.currentTarget.style.opacity = 1}
                                    onClick={() => handleTopicClick(selectedBranch, selectedSubject.id, unit.id, item.id)}
                                  >
                                    {isCompleted ? (
                                      <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'var(--success-color)', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0, marginTop: '2px', boxShadow: '0 0 10px rgba(16, 185, 129, 0.4)' }}>
                                        <Check size={14} color="white" strokeWidth={3} />
                                      </div>
                                    ) : (
                                      <div style={{ width: '22px', height: '22px', borderRadius: '50%', border: '2px solid rgba(139, 92, 246, 0.4)', background: 'rgba(139, 92, 246, 0.05)', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0, marginTop: '2px' }}>
                                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'rgba(139, 92, 246, 0.4)' }}></div>
                                      </div>
                                    )}
                                    <span style={{ fontSize: '0.95rem', color: isCompleted ? 'var(--text-secondary)' : 'var(--text-primary)', fontWeight: isCompleted ? '400' : '500', flex: 1, lineHeight: '1.4' }}>{item.title}</span>
                                  </div>
                                );
                              } else if (item.type === 'quiz') {
                                const isCompleted = completedQuizzes.includes(item.id);
                                const scoreData = quizScores[item.id];
                                return (
                                  <div 
                                    key={item.id} 
                                    style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', cursor: 'pointer', padding: '0.8rem', marginTop: '0.5rem', marginBottom: '0.5rem', borderRadius: '12px', background: isCompleted ? 'rgba(16, 185, 129, 0.05)' : 'rgba(139, 92, 246, 0.1)', border: isCompleted ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid rgba(139, 92, 246, 0.3)', transition: 'transform 0.2s' }}
                                    onMouseOver={e => e.currentTarget.style.transform = 'scale(1.02)'}
                                    onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                                    onClick={() => handleQuizClick(selectedBranch, selectedSubject.id, unit.id, item.id)}
                                  >
                                    <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: isCompleted ? 'var(--success-color)' : 'var(--primary-color)', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0, marginTop: '2px' }}>
                                      {isCompleted ? <Check size={14} color="white" strokeWidth={3} /> : <Target size={14} color="white" />}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                                        <span style={{ fontSize: '0.95rem', color: isCompleted ? 'var(--success-color)' : 'var(--primary-color)', fontWeight: 'bold' }}>
                                          {item.title}
                                        </span>
                                        {isCompleted && scoreData && (
                                          <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--success-color)', background: 'rgba(16, 185, 129, 0.1)', padding: '2px 8px', borderRadius: '10px' }}>
                                            Score: {scoreData.score}/{scoreData.total}
                                          </span>
                                        )}
                                      </div>
                                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{item.questions?.length || 0} Questions • {item.quizType === 'grand' ? '15' : '5'} Mins</span>
                                    </div>
                                  </div>
                                );
                              }
                              return null;
                            })}
                          </div>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default CoursesPage;
