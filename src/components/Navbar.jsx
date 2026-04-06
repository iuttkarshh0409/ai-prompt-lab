import React from 'react';

const Navbar = () => {
  return (
    <nav className="glass" style={{
      position: 'sticky',
      top: 0,
      height: 'var(--nav-height)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 2rem',
      zIndex: 100,
      borderTop: 'none',
      borderLeft: 'none',
      borderRight: 'none'
    }}>
      <div className="logo" style={{
        fontFamily: 'var(--font-serif)',
        fontSize: '1.5rem',
        fontWeight: 'bold',
        color: 'white',
        letterSpacing: '-0.02em'
      }}>
        AI Prompt <span style={{ color: 'var(--accent)' }}>Lab</span>
      </div>
      
      <div className="nav-links" style={{
        display: 'flex',
        gap: '2rem',
        fontFamily: 'var(--font-tech)',
        fontSize: '0.9rem'
      }}>
        <a href="#builder" className="hover-accent">Builder</a>
        <a href="#templates" className="hover-accent">Templates</a>
        <a href="#saved" className="hover-accent">Saved</a>
      </div>

      <button className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.8rem' }}>
        New Prompt
      </button>

      <style dangerouslySetInnerHTML={{ __html: `
        .hover-accent:hover {
          color: var(--accent) !important;
        }
      `}} />
    </nav>
  );
};

export default Navbar;
