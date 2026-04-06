import React from 'react';

const PromptPreview = ({ generatedPrompt, onCopy }) => {
  return (
    <div className="glass glow-hover" style={{
      padding: '2.5rem',
      borderRadius: '24px',
      width: '100%',
      maxWidth: '600px',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      transition: 'var(--transition)',
      border: '1px solid var(--border-glass)',
      position: 'relative',
      minHeight: '400px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Live <span style={{ color: 'var(--accent)' }}>Preview</span></h3>
        <button 
          className="btn btn-outline" 
          onClick={onCopy}
          style={{ padding: '6px 12px', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}
        >
          Copy
        </button>
      </div>

      <div 
        key={generatedPrompt}
        className="typing-effect"
        style={{
          flex: 1,
          background: 'rgba(0, 0, 0, 0.2)',
          borderRadius: '12px',
          padding: '1.5rem',
          fontFamily: 'var(--font-tech)',
          fontSize: '0.95rem',
          whiteSpace: 'pre-wrap',
          color: '#d1d5db',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          lineHeight: '1.8',
          overflowY: 'auto'
        }}
      >
        {generatedPrompt || 'Your structured prompt will appear here as you type...'}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .typing-effect {
          animation: typeIn 0.3s ease-out;
        }
        @keyframes typeIn {
          from { opacity: 0.5; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}} />


      <div style={{ 
        fontSize: '0.8rem', 
        opacity: '0.4', 
        fontFamily: 'var(--font-tech)', 
        display: 'flex', 
        gap: '1rem' 
      }}>
        <span>CHARACTERS: {generatedPrompt.length}</span>
        <span>WORDS: {generatedPrompt.split(/\s+/).filter(w => w.length > 0).length}</span>
      </div>
    </div>
  );
};

export default PromptPreview;
