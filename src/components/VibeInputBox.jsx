import React from 'react';

const VibeInputBox = ({ promptData, setPromptData, onCopy }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setPromptData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="glass-dark glow-hover" style={{
      padding: '2.5rem',
      borderRadius: '24px',
      width: '100%',
      maxWidth: '600px',
      display: 'flex',
      flexDirection: 'column',
      gap: '1.5rem',
      transition: 'var(--transition)',
      border: '1px solid var(--border-glass)'
    }}>
      <div style={{ marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Prompt <span style={{ color: 'var(--accent)' }}>Builder</span></h3>
        <p style={{ fontSize: '0.9rem', opacity: '0.6' }}>Define your objective precisely for better results.</p>
      </div>

      <div className="input-field">
        <label>Expertise / Domain</label>
        <input 
          type="text" 
          name="domain" 
          value={promptData.domain} 
          onChange={handleChange}
          placeholder="e.g. Expert in Marketing; Senior Software Engineer..." 
          style={{ width: '100%' }}
        />
      </div>

      <div className="input-field">
        <label>Goal</label>
        <input 
          type="text" 
          name="goal" 
          value={promptData.goal} 
          onChange={handleChange}
          placeholder="e.g. Write a marketing email for a new SaaS" 
          style={{ width: '100%' }}
        />
      </div>

      <div className="input-field">
        <label>Context</label>
        <textarea 
          name="context" 
          value={promptData.context} 
          onChange={handleChange}
          placeholder="e.g. Target audience: busy developers; Product: productivity tool..." 
          style={{ width: '100%', minHeight: '80px', resize: 'vertical' }}
        />
      </div>

      <div className="input-field">
        <label>Constraints</label>
        <textarea 
          name="constraints" 
          value={promptData.constraints} 
          onChange={handleChange}
          placeholder="e.g. Tone should be professional but friendly; Under 200 words..." 
          style={{ width: '100%', minHeight: '80px', resize: 'vertical' }}
        />
      </div>

      <div className="input-field">
        <label>Output Format</label>
        <input 
          type="text" 
          name="format" 
          value={promptData.format} 
          onChange={handleChange}
          placeholder="e.g. Markdown table, Bullet points, JSON" 
          style={{ width: '100%' }}
        />
      </div>

      <div className="utility-bar" style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginTop: '0.5rem'
      }}>
        <button 
          className="btn btn-outline" 
          style={{ flexGrow: 1, marginRight: '0.5rem' }}
          onClick={() => setPromptData({ domain: '', goal: '', context: '', constraints: '', format: '' })}
        >
          Clear
        </button>
        <button 
          className="btn btn-primary" 
          style={{ flexGrow: 2 }}
          onClick={onCopy}
        >
          Copy All
        </button>

      </div>

    </div>
  );
};

export default VibeInputBox;
