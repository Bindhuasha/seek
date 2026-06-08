import React from 'react';
import { CheckCircle, Circle, Clock } from 'lucide-react';

const TasksPage = () => {
  return (
    <div className="page-container fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Your Study Tasks</h2>
        <span style={{ padding: '6px 12px', background: 'rgba(59, 130, 246, 0.2)', color: 'var(--accent-color)', borderRadius: '20px', fontSize: '0.9rem', fontWeight: 'bold' }}>
          2 Tasks Pending
        </span>
      </div>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <CheckCircle size={28} color="var(--success-color)" />
          <div style={{ flex: 1 }}>
            <h3 style={{ textDecoration: 'line-through', color: 'var(--text-secondary)', marginBottom: '4px' }}>Read Chapter 1: Introduction</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> Completed Yesterday</p>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', borderLeft: '4px solid var(--warning-color)' }}>
          <Circle size={28} color="var(--warning-color)" />
          <div style={{ flex: 1 }}>
            <h3 style={{ marginBottom: '4px' }}>Complete Quiz 1</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> Due Today, 11:59 PM</p>
          </div>
          <button className="btn-primary">Play Quiz</button>
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', opacity: 0.6 }}>
          <Circle size={28} color="var(--text-secondary)" />
          <div style={{ flex: 1 }}>
            <h3 style={{ marginBottom: '4px' }}>Read Chapter 2</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> Locked until Quiz 1 is complete</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TasksPage;
