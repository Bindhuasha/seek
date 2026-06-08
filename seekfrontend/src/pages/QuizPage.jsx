import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { branches } from '../data/courseData';
import { ArrowLeft, Target, Timer, CheckCircle2, XCircle, Clock, Award, BarChart2, FileText, ChevronRight, Check } from 'lucide-react';
import { markQuizComplete } from '../utils/progressManager';

const QuizPage = () => {
  const { branchId, subjectId, unitId, quizId } = useParams();
  const navigate = useNavigate();
  
  const branch = branches[branchId];
  const subject = branch?.subjects.find(s => s.id === subjectId);
  const unit = subject?.units.find(u => u.id === unitId);
  
  const quiz = unit?.items?.find(item => item.id === quizId && item.type === 'quiz');

  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [timeTaken, setTimeTaken] = useState(0);
  
  const initialTime = quiz?.quizType === 'grand' ? 15 * 60 : 5 * 60;
  const [timeLeft, setTimeLeft] = useState(initialTime);

  // Rank and Chart Animation State
  const [animatedOffset, setAnimatedOffset] = useState(0);

  useEffect(() => {
    if (!quizFinished && timeLeft > 0) {
      const timerId = setInterval(() => setTimeLeft(t => t - 1), 1000);
      return () => clearInterval(timerId);
    } else if (timeLeft === 0 && !quizFinished) {
      handleSubmit();
    }
  }, [timeLeft, quizFinished]);

  useEffect(() => {
    if (quizFinished) {
      // Trigger SVG chart animation after a short delay
      setTimeout(() => {
        const totalQuestions = quiz.questions.length;
        const accuracy = (score / totalQuestions) * 100;
        const radius = 60;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (accuracy / 100) * circumference;
        setAnimatedOffset(offset);
      }, 100);
    }
  }, [quizFinished, score, quiz]);

  if (!quiz) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Quiz not found!</div>;
  }

  if (!quiz.questions || quiz.questions.length === 0) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>This quiz has no questions yet. Coming soon!</div>;
  }

  const currentQ = quiz.questions[currentQIndex];
  if (!currentQ) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Question not found!</div>;
  }
  
  const questionText = currentQ.q || currentQ.question;
  
  const handleSubmit = () => {
    let finalScore = 0;
    quiz.questions.forEach((q, i) => {
      const correctAns = q.answer !== undefined ? q.answer : q.answerIdx;
      if (answers[i] === correctAns) {
        finalScore += 1;
      }
    });
    setScore(finalScore);
    setTimeTaken(initialTime - timeLeft);
    setQuizFinished(true);
    markQuizComplete(quizId, finalScore, quiz.questions.length);
  };

  const handleOptionSelect = (idx) => {
    const newAnswers = [...answers];
    newAnswers[currentQIndex] = idx;
    setAnswers(newAnswers);

    if (currentQIndex < quiz.questions.length - 1) {
      setTimeout(() => {
        setCurrentQIndex(currentQIndex + 1);
      }, 150);
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (quizFinished) {
    const currentUnitIndex = subject?.units.findIndex(u => u.id === unitId);
    const nextUnit = subject?.units[currentUnitIndex + 1];
    const totalQuestions = quiz.questions.length;
    const accuracy = (score / totalQuestions) * 100;
    const minutesTaken = Math.floor(timeTaken / 60);
    const secondsTaken = timeTaken % 60;
    
    // Simulate Leaderboard Rank based on accuracy and time taken
    // 100% accuracy gets top ranks (1-5). Lower accuracy drops rank significantly.
    const baseRank = Math.max(1, Math.floor((100 - accuracy) * 12.5));
    const timePenalty = Math.floor(timeTaken / 30); // drop 1 rank per 30 seconds taken
    const rankNum = baseRank + timePenalty + (accuracy === 100 ? 0 : 42); // add some offset if not perfect
    const rank = `#${rankNum}`;
    const rankColor = accuracy >= 80 ? '#10b981' : (accuracy >= 50 ? '#f59e0b' : '#ef4444');

    // Chart variables
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    // initial state for dashoffset before animation triggers
    const initialOffset = circumference;

    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-color)', overflowY: 'auto' }}>
        
        {/* Header */}
        <div style={{ padding: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid var(--surface-border)', background: 'rgba(9, 9, 11, 0.8)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 50 }}>
          <h1 style={{ fontSize: '1.2rem', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={24} color="var(--primary-color)" /> Quiz Results
          </h1>
        </div>

        <div style={{ padding: '1.5rem', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
          
          {/* Top Performance Dashboard */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
            gap: '1rem',
            marginBottom: '2rem'
          }}>
            
            {/* Circular Chart Card */}
            <div className="fade-in" style={{ background: 'var(--surface-color)', padding: '1.5rem', borderRadius: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--surface-border)' }}>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>Overall Accuracy</h3>
              <div style={{ position: 'relative', width: '140px', height: '140px' }}>
                <svg width="140" height="140" viewBox="0 0 140 140" style={{ transform: 'rotate(-90deg)' }}>
                  <circle cx="70" cy="70" r={radius} stroke="var(--surface-border)" strokeWidth="12" fill="transparent" />
                  <circle cx="70" cy="70" r={radius} stroke={rankColor} strokeWidth="12" fill="transparent" strokeDasharray={circumference} strokeDashoffset={animatedOffset || initialOffset} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1)' }} />
                </svg>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                  <span style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{Math.round(accuracy)}%</span>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '1rem', animationDelay: '0.1s' }}>
              
              <div style={{ background: 'var(--surface-color)', padding: '1.2rem', borderRadius: '20px', border: '1px solid var(--surface-border)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', marginBottom: '6px', fontSize: '0.9rem' }}>
                  <Target size={16} /> Score
                </div>
                <div style={{ fontSize: '1.6rem', fontWeight: 'bold' }}>{score} <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', fontWeight: 'normal' }}>/ {totalQuestions}</span></div>
              </div>

              <div style={{ background: 'var(--surface-color)', padding: '1.2rem', borderRadius: '20px', border: '1px solid var(--surface-border)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', marginBottom: '6px', fontSize: '0.9rem' }}>
                  <Clock size={16} /> Time
                </div>
                <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>{minutesTaken}m {secondsTaken}s</div>
              </div>

              <div style={{ background: 'var(--surface-color)', padding: '1.2rem', borderRadius: '20px', border: `1px solid ${rankColor}40`, gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', right: '-10px', top: '50%', transform: 'translateY(-50%)', opacity: 0.1 }}>
                  <Award size={80} color={rankColor} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', marginBottom: '6px', fontSize: '0.9rem' }}>
                  <BarChart2 size={16} /> Seek Learner Rank
                </div>
                <div style={{ fontSize: '1.6rem', fontWeight: 'bold', color: rankColor }}>{rank}</div>
              </div>

            </div>
          </div>

          {/* Action Buttons */}
          <div className="fade-in" style={{ display: 'flex', gap: '0.8rem', marginBottom: '4rem', animationDelay: '0.2s', flexWrap: 'wrap' }}>
            {nextUnit ? (
              <button className="btn-primary" onClick={() => navigate('/courses', { state: { branchId, subjectId, unitId: nextUnit.id } })} style={{ flex: 1, minWidth: '140px', padding: '14px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px', fontSize: '1rem', whiteSpace: 'nowrap' }}>
                Next Unit <ChevronRight size={18} />
              </button>
            ) : (
              <button className="btn-primary" onClick={() => navigate('/courses', { state: { branchId, subjectId, unitId } })} style={{ flex: 1, minWidth: '140px', padding: '14px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px', fontSize: '1rem', whiteSpace: 'nowrap' }}>
                Finish Course <Check size={18} />
              </button>
            )}
            <button className="btn-outline" onClick={() => navigate('/courses', { state: { branchId, subjectId, unitId } })} style={{ flex: 1, minWidth: '140px', padding: '14px', background: 'var(--surface-color)', border: '1px solid var(--surface-border)', fontSize: '1rem', whiteSpace: 'nowrap' }}>
              Back to Courses
            </button>
          </div>

          {/* Detailed Review Section */}
          <div className="fade-in" style={{ animationDelay: '0.3s' }}>
            <h2 style={{ fontSize: '1.3rem', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={20} color="var(--primary-color)" /> Detailed Review
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {quiz.questions.map((q, i) => {
                const correctIdx = q.answer !== undefined ? q.answer : q.answerIdx;
                const userIdx = answers[i];
                const isCorrect = userIdx === correctIdx;
                const isSkipped = userIdx === undefined;
                
                return (
                  <div key={i} style={{ 
                    padding: '1.2rem', 
                    borderRadius: '16px', 
                    background: 'var(--surface-color)',
                    borderLeft: `4px solid ${isCorrect ? 'var(--success-color)' : (isSkipped ? 'var(--text-secondary)' : 'var(--danger-color)')}`,
                    borderTop: '1px solid var(--surface-border)',
                    borderRight: '1px solid var(--surface-border)',
                    borderBottom: '1px solid var(--surface-border)'
                  }}>
                    <h3 style={{ fontSize: '1.05rem', marginBottom: '1rem', lineHeight: 1.4, fontWeight: '500' }}>
                      <span style={{ color: 'var(--text-secondary)', marginRight: '6px', fontSize: '0.9rem' }}>Q{i+1}.</span> 
                      {q.q || q.question}
                    </h3>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '12px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Your Answer:</span>
                        {isSkipped ? (
                           <span style={{ color: 'var(--text-secondary)', fontStyle: 'italic', fontSize: '0.95rem' }}>Skipped</span>
                        ) : (
                           <div style={{ 
                             color: isCorrect ? 'var(--success-color)' : 'var(--danger-color)', 
                             fontWeight: '500', 
                             display: 'flex', alignItems: 'flex-start', gap: '8px', lineHeight: 1.4, fontSize: '0.95rem',
                             width: '100%'
                           }}>
                             <div style={{ marginTop: '2px', flexShrink: 0 }}>{isCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}</div>
                             <div style={{ flex: 1, minWidth: 0, wordWrap: 'break-word' }}>{q.options[userIdx]}</div>
                           </div>
                        )}
                      </div>
                      
                      {!isCorrect && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingTop: '0.8rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                          <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Correct Answer:</span>
                          <div style={{ 
                            color: 'var(--success-color)', 
                            fontWeight: '500', 
                            display: 'flex', alignItems: 'flex-start', gap: '8px', lineHeight: 1.4, fontSize: '0.95rem',
                            width: '100%'
                          }}>
                            <div style={{ marginTop: '2px', flexShrink: 0 }}><CheckCircle2 size={16} /></div> 
                            <div style={{ flex: 1, minWidth: 0, wordWrap: 'break-word' }}>{q.options[correctIdx]}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    );
  }

  const progressPercentage = ((currentQIndex) / quiz.questions.length) * 100;
  const isLastQuestion = currentQIndex === quiz.questions.length - 1;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-color)' }}>
      
      {/* Quiz Header */}
      <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--surface-border)' }}>
        <button onClick={() => navigate(-1)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)' }}>
          <ArrowLeft size={24} />
        </button>
        <div style={{ fontSize: '1rem', fontWeight: 'bold' }}>
          Question {currentQIndex + 1} <span style={{ color: 'var(--text-secondary)' }}>/ {quiz.questions.length}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: timeLeft < 30 ? 'var(--danger-color)' : 'var(--text-primary)', fontWeight: 'bold' }}>
          <Timer size={20} />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ width: '100%', height: '4px', background: 'var(--surface-color)' }}>
        <div style={{ width: `${progressPercentage}%`, height: '100%', background: 'var(--primary-color)', transition: 'width 0.3s ease' }}></div>
      </div>

      <div style={{ flex: 1, padding: '2rem 1.5rem', maxWidth: '600px', margin: '0 auto', width: '100%' }}>
        
        <h2 style={{ fontSize: '1.4rem', lineHeight: 1.5, marginBottom: '2rem' }}>
          {questionText}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {currentQ.options.map((opt, idx) => {
            let isSelected = answers[currentQIndex] === idx;
            let borderColor = isSelected ? 'var(--primary-color)' : 'var(--surface-border)';
            let bg = isSelected ? 'rgba(139, 92, 246, 0.1)' : 'var(--surface-color)';

            return (
              <div 
                key={idx}
                onClick={() => handleOptionSelect(idx)}
                style={{ 
                  padding: '1.2rem 1.5rem', 
                  borderRadius: '16px', 
                  background: bg, 
                  border: `2px solid ${borderColor}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <span style={{ fontSize: '1.05rem', fontWeight: '500' }}>{opt}</span>
              </div>
            );
          })}
        </div>

        {/* Navigation Buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
          <button 
            onClick={() => setCurrentQIndex(prev => Math.max(0, prev - 1))}
            disabled={currentQIndex === 0}
            style={{ 
              padding: '12px 24px', 
              borderRadius: '12px', 
              background: 'transparent', 
              border: '1px solid var(--surface-border)', 
              color: 'var(--text-primary)',
              opacity: currentQIndex === 0 ? 0.3 : 1,
              cursor: currentQIndex === 0 ? 'not-allowed' : 'pointer',
              fontWeight: '500'
            }}
          >
            Previous
          </button>

          <button 
            onClick={() => setCurrentQIndex(prev => Math.min(quiz.questions.length - 1, prev + 1))}
            disabled={currentQIndex === quiz.questions.length - 1}
            style={{ 
              padding: '12px 24px', 
              borderRadius: '12px', 
              background: 'var(--surface-color)', 
              border: '1px solid var(--surface-border)', 
              color: 'var(--text-primary)',
              opacity: currentQIndex === quiz.questions.length - 1 ? 0.3 : 1,
              cursor: currentQIndex === quiz.questions.length - 1 ? 'not-allowed' : 'pointer',
              fontWeight: '500'
            }}
          >
            Next
          </button>
        </div>

      </div>

      {/* Bottom Action Bar for Submit */}
      {isLastQuestion && answers[currentQIndex] !== undefined && (
        <div className="fade-in" style={{ position: 'sticky', bottom: 0, padding: '1.5rem', background: 'rgba(24, 24, 27, 0.9)', backdropFilter: 'blur(20px)', borderTop: '1px solid var(--surface-border)', paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom))', zIndex: 10 }}>
          <div style={{ maxWidth: '600px', margin: '0 auto', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <button className="btn-primary" onClick={handleSubmit} style={{ width: '100%', padding: '16px' }}>
              Submit Quiz
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default QuizPage;
