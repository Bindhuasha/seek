import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, ArrowLeft, BrainCircuit } from 'lucide-react';
import { getSeekResponse } from '../data/seekBrain';

const SeekAIPage = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am Seek AI, your personalized engineering tutor. I have deep knowledge of your syllabus. What concept are you struggling with today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (messages.length > 1) {
      scrollToBottom();
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsTyping(true);

    const startTime = Date.now();
    const aiResponse = await getSeekResponse(userMsg);
    
    // Enforce a minimum 1-second delay to make it feel like AI is thinking
    const elapsedTime = Date.now() - startTime;
    if (elapsedTime < 1000) {
      await new Promise(resolve => setTimeout(resolve, 1000 - elapsedTime));
    }
    
    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
  };

  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);

  useEffect(() => {
    const initialHeight = window.innerHeight;
    const handleResize = () => {
      if (window.innerHeight < initialHeight - 100) {
        setIsKeyboardOpen(true);
      } else {
        setIsKeyboardOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const nav = document.querySelector('.bottom-nav');
    if (nav) {
      nav.style.display = isKeyboardOpen ? 'none' : 'flex';
    }
    // Automatically scroll to bottom when focus changes (keyboard opens)
    setTimeout(scrollToBottom, 100);
    return () => {
      if (nav) nav.style.display = 'flex';
    };
  }, [isKeyboardOpen]);

  return (
    <div style={{ backgroundColor: 'var(--bg-color)', minHeight: '100vh' }}>
      
      {/* Premium Chat Header */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: '60px', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(24, 24, 27, 0.95)', borderBottom: '1px solid var(--surface-border)', zIndex: 50 }}>
        <button 
          onClick={() => navigate(-1)}
          style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)' }}
        >
          <ArrowLeft size={24} />
        </button>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Seek AI Tutor</span>
        </div>

        <div style={{ width: '24px' }}></div>
      </div>

      {/* Chat History */}
      <div style={{ position: 'fixed', top: '60px', bottom: isKeyboardOpen ? '80px' : 'calc(80px + 64px + env(safe-area-inset-bottom))', left: 0, right: 0, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        

        {messages.map((msg, idx) => (
          <div key={idx} style={{ display: 'flex', justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
            <div 
              style={{ 
                maxWidth: '85%', 
                padding: '1rem', 
                borderRadius: '20px', 
                background: msg.role === 'user' ? 'linear-gradient(135deg, var(--primary-color), var(--accent-color))' : 'var(--surface-color)',
                color: msg.role === 'user' ? 'white' : 'var(--text-primary)',
                border: msg.role === 'user' ? 'none' : '1px solid var(--surface-border)',
                borderBottomRightRadius: msg.role === 'user' ? '4px' : '20px',
                borderBottomLeftRadius: msg.role === 'assistant' ? '4px' : '20px',
                lineHeight: 1.5,
                fontSize: '0.95rem'
              }}
            >
              {msg.role === 'assistant' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', color: 'var(--primary-color)' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 'bold' }}>SEEK</span>
                </div>
              )}
              {msg.content}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="fade-in" style={{ display: 'flex', justifyContent: 'flex-start' }}>
            <div 
              style={{ 
                padding: '1rem', 
                borderRadius: '20px', 
                background: 'var(--surface-color)',
                border: '1px solid var(--surface-border)',
                borderBottomLeftRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                height: '46px'
              }}
            >
              <div className="typing-dots">
                <div className="typing-dot" style={{ backgroundColor: 'var(--primary-color)' }}></div>
                <div className="typing-dot" style={{ backgroundColor: 'var(--primary-color)' }}></div>
                <div className="typing-dot" style={{ backgroundColor: 'var(--primary-color)' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} style={{ height: '20px' }} />
      </div>

      {/* Input Area */}
      <div style={{ position: 'fixed', bottom: isKeyboardOpen ? 0 : 'calc(64px + env(safe-area-inset-bottom))', left: 0, right: 0, height: '80px', padding: '0 1rem', background: 'var(--bg-color)', borderTop: '1px solid var(--surface-border)', zIndex: 40, display: 'flex', alignItems: 'center' }}>
        <div style={{ maxWidth: '800px', width: '100%', margin: '0 auto', display: 'flex', gap: '10px', alignItems: 'center', background: 'var(--surface-color)', padding: '8px', borderRadius: '24px', border: '1px solid var(--surface-border)' }}>
          <input 
            type="text" 
            value={input}
            onFocus={() => setIsKeyboardOpen(true)}
            onBlur={() => setIsKeyboardOpen(false)}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask Seek about your syllabus..."
            style={{ flex: 1, background: 'transparent', border: 'none', color: 'var(--text-primary)', padding: '8px 16px', outline: 'none', fontSize: '1rem' }}
          />
          <button 
            onClick={handleSend}
            style={{ width: '40px', height: '40px', borderRadius: '50%', background: input.trim() ? 'var(--primary-color)' : 'var(--surface-hover)', display: 'flex', justifyContent: 'center', alignItems: 'center', transition: 'all 0.3s ease', border: 'none', cursor: 'pointer' }}
          >
            <Send size={18} color={input.trim() ? 'white' : 'var(--text-secondary)'} style={{ marginLeft: '2px' }} />
          </button>
        </div>
      </div>

    </div>
  );
};

export default SeekAIPage;
