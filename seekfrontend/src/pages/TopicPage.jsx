import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { branches } from '../data/courseData';
import { ArrowLeft, CheckCircle2, Bot, ChevronRight, Sparkles, X, Send } from 'lucide-react';
import { markTopicComplete } from '../utils/progressManager';
import ReactMarkdown from 'react-markdown';
import { askSeekAI } from '../utils/aiEngine';

const TopicPage = () => {
  const { branchId, subjectId, unitId, topicId } = useParams();
  const navigate = useNavigate();
  const [completed, setCompleted] = useState(false);

  // Chat State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  const branch = branches[branchId];
  const subject = branch?.subjects.find(s => s.id === subjectId);
  const unit = subject?.units.find(u => u.id === unitId);
  const allItems = unit?.items || [];
  const topic = allItems.find(t => t.id === topicId && t.type === 'topic');

  if (!topic) {
    return <div style={{ padding: '2rem', textAlign: 'center' }}>Topic not found!</div>;
  }

  const currentItemIdx = allItems.findIndex(i => i.id === topicId);
  const nextItem = allItems[currentItemIdx + 1];

  const handleComplete = () => {
    markTopicComplete(topicId);
    
    // Check if there's a chat open, if so close it
    if (isChatOpen) setIsChatOpen(false);
    
    if (nextItem) {
      if (nextItem.type === 'quiz') {
        navigate(`/quiz/${branchId}/${subjectId}/${unitId}/${nextItem.id}`);
      } else {
        navigate(`/topic/${branchId}/${subjectId}/${unitId}/${nextItem.id}`);
      }
    } else {
      navigate('/courses', { state: { branchId, subjectId, unitId } });
    }
  };

  const handleOpenChat = () => {
    if (chatHistory.length === 0) {
      setChatHistory([
        { sender: 'ai', text: `Hi! I'm ready. I have carefully analyzed the topic **"${topic.title}"**. What doubts do you have?` }
      ]);
    }
    setIsChatOpen(true);
  };

  const handleSendChat = async () => {
    if (!chatInput.trim()) return;
    
    const userMsg = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, { sender: 'user', text: userMsg }]);
    setIsChatLoading(true);

    // Call AI Engine with topic.content as Context!
    const aiResponse = await askSeekAI(userMsg, topic.content);
    
    setChatHistory(prev => [...prev, { sender: 'ai', text: aiResponse }]);
    setIsChatLoading(false);
  };

  return (
    <div style={{ backgroundColor: 'var(--bg-color)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Immersive Header */}
      <div style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--surface-border)', background: 'rgba(9, 9, 11, 0.8)', backdropFilter: 'blur(12px)', position: 'sticky', top: 0, zIndex: 50 }}>
        <button 
          onClick={() => navigate('/courses', { state: { branchId, subjectId, unitId } })}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <ArrowLeft size={20} /> <span style={{ display: 'none', '@media (min-width: 600px)': { display: 'inline' } }}>Back</span>
        </button>
        
        <div style={{ flex: 1, textAlign: 'center', padding: '0 1rem' }}>
          <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>{unit.title}</p>
        </div>

        <div style={{ width: '24px' }}></div> {/* Spacer */}
      </div>

      <div style={{ flex: 1, padding: '0 1.5rem 2rem 1.5rem', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        
        <div key={topic.id} className="article-content fade-in">
          <h1>{topic.title}</h1>
          <ReactMarkdown>{topic.content}</ReactMarkdown>
        </div>

        {/* Action Buttons at the end of the article */}
        <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--surface-border)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          <button 
            onClick={handleOpenChat}
            style={{ width: '100%', height: '56px', borderRadius: '14px', background: 'rgba(139, 92, 246, 0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', border: '1px solid rgba(139, 92, 246, 0.3)' }}
          >
            <span style={{ fontWeight: 'bold', fontSize: '0.95rem', color: 'var(--primary-color)' }}>Any doubts? Ask Seek</span>
          </button>

          <button 
            onClick={handleComplete}
            className="btn-primary"
            style={{ width: '100%', height: '56px', borderRadius: '14px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', background: 'var(--text-primary)', color: 'var(--bg-color)', whiteSpace: 'nowrap', fontSize: '1rem', fontWeight: 'bold' }}
          >
            {nextItem ? 'Next Topic' : 'Finish Unit'} <ChevronRight size={18} />
          </button>

        </div>

      </div>

      {/* Inline Chat Overlay */}
      {isChatOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          
          <div style={{ background: 'var(--bg-color)', height: '100vh', display: 'flex', flexDirection: 'column', overflow: 'hidden' }} className="slide-up">
            
            {/* Chat Header */}
            <div style={{ padding: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--surface-border)', background: 'var(--bg-color)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-primary)' }}>Seek AI</h3>
              </div>
              <button onClick={() => setIsChatOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)' }}>
                <X size={24} />
              </button>
            </div>

            {/* Chat Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {chatHistory.map((msg, idx) => (
                <div key={idx} style={{ alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%' }}>
                  <div style={{ background: msg.sender === 'user' ? 'var(--primary-color)' : 'rgba(255,255,255,0.05)', padding: '12px 16px', borderRadius: '16px', borderBottomRightRadius: msg.sender === 'user' ? '4px' : '16px', borderBottomLeftRadius: msg.sender === 'ai' ? '4px' : '16px', color: 'white', fontSize: '0.95rem', lineHeight: '1.4', border: msg.sender === 'ai' ? '1px solid var(--surface-border)' : 'none' }}>
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </div>
                </div>
              ))}
              {isChatLoading && (
                <div style={{ alignSelf: 'flex-start', color: 'var(--text-secondary)', fontSize: '0.9rem', padding: '0.5rem' }}>Seek is thinking...</div>
              )}
            </div>

            {/* Chat Input */}
            <div style={{ padding: '1rem', background: 'var(--bg-color)', borderTop: '1px solid var(--surface-border)' }}>
              <div style={{ display: 'flex', gap: '8px', background: 'var(--surface-color)', padding: '6px', borderRadius: '20px', border: '1px solid var(--surface-border)' }}>
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                  placeholder="Ask a doubt about this topic..." 
                  style={{ flex: 1, background: 'transparent', border: 'none', color: 'var(--text-primary)', padding: '0 12px', fontSize: '0.95rem', outline: 'none' }}
                />
                <button 
                  onClick={handleSendChat}
                  style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary-color)', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', border: 'none' }}
                >
                  <Send size={18} />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default TopicPage;
