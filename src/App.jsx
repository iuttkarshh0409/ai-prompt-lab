import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import VibeInputBox from './components/VibeInputBox';
import PromptPreview from './components/PromptPreview';
import './App.css';

function App() {
  const [promptData, setPromptData] = useState({
    domain: '',
    goal: '',
    context: '',
    constraints: '',
    format: ''
  });

  const [generatedPrompt, setGeneratedPrompt] = useState('');

  // Live Prompt Engine Logic
  useEffect(() => {
    const { domain, goal, context, constraints, format } = promptData;
    
    // Only generate if at least one field is filled
    if (!domain && !goal && !context && !constraints && !format) {
      setGeneratedPrompt('');
      return;
    }

    const output = `You are an expert in ${domain || '[DOMAIN]'}.

Your task is to:
${goal || '[GOAL]'}

Context:
${context || '[CONTEXT]'}

Constraints:
${constraints || '[CONSTRAINTS]'}

Output Format:
${format || '[FORMAT]'}

Ensure clarity, structure, and completeness.`;

    setGeneratedPrompt(output);
  }, [promptData]);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPrompt);
    alert('Prompt copied to clipboard!');
  };

  return (
    <div className="app-wrapper">
      <Navbar />
      
      <main>
        {/* Hero Section / Command Center */}
        <section id="builder" style={{ 
          minHeight: 'calc(100vh - var(--nav-height))',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4rem 0'
        }}>
          <div className="container" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '3rem',
            alignItems: 'start'
          }}>
            <div className="fade-in">
              <VibeInputBox 
                promptData={promptData} 
                setPromptData={setPromptData} 
                onCopy={handleCopy}
              />
            </div>

            
            <div className="fade-in" style={{ animationDelay: '0.2s' }}>
              <PromptPreview 
                generatedPrompt={generatedPrompt} 
                onCopy={handleCopy}
              />
            </div>
          </div>
        </section>

        {/* Integration Bar */}
        <section className="glass" style={{
          margin: '2rem auto',
          maxWidth: '800px',
          borderRadius: '100px',
          padding: '1rem 2rem',
          display: 'flex',
          alignItems: 'center',
          gap: '2rem',
          justifyContent: 'center',
          color: 'rgba(255,255,255,0.5)',
          fontFamily: 'var(--font-tech)',
          fontSize: '0.8rem'
        }}>
          <span style={{ color: 'white', fontWeight: 'bold' }}>COMPATIBLE WITH</span>
          <span>CHATGPT</span>
          <span>CLAUDE</span>
          <span>GEMINI</span>
          <span>MIDJOURNEY</span>
        </section>

        {/* Templates Section */}
        <section id="templates" style={{ 
          background: 'var(--bg-surface)', 
          color: 'var(--bg-deep)',
          padding: '6rem 0'
        }}>
          <div className="container">
            <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Ready-to-use <span style={{ color: 'var(--accent)' }}>Templates</span></h2>
              <p style={{ opacity: '0.7', maxWidth: '600px', margin: '0 auto' }}>
                Accelerate your workflow with pre-structured prompt architectures for common use cases.
              </p>
            </header>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '2rem'
            }}>
              {[
                { 
                  title: 'Resume Builder', 
                  desc: 'Craft professional, ATS-friendly resumes and cover letters.',
                  data: {
                    domain: 'Professional Career Coach and Resume Expert',
                    goal: 'Optimize my existing resume for a [TARGET ROLE] position.',
                    context: 'The user has 5 years of experience in [INDUSTRY]. Target companies are [TECH/FINANCE/ETC]. Current resume is provided in the next message.',
                    constraints: 'Highlight quantifiable achievements. Use strong action verbs. Ensure ATS compatibility. Keep it under 2 pages.',
                    format: 'A detailed analysis of improvements + a rewrite of the Experience section.'
                  }
                },
                { 
                  title: 'Code Architect', 
                  desc: 'Design scalable system architectures and clean code patterns.',
                  data: {
                    domain: 'Senior Software Architect',
                    goal: 'Design a system architecture for a [APP TYPE] that needs to handle [SCALE].',
                    context: 'Tech stack: [REACT/NODE/POSTGRES]. Budget is limited, so prioritize cost-effectiveness.',
                    constraints: 'Include a database schema. Explain trade-offs between monolithic and microservices. Mention security best practices.',
                    format: 'Markdown with Mermaid diagram syntax for architecture.'
                  }
                },
                { 
                  title: 'Research Analyst', 
                  desc: 'Synthesize complex information into structured summaries.',
                  data: {
                    domain: 'Specialized Research Analyst',
                    goal: 'Summarize the latest developments in [TOPIC] from the last 12 months.',
                    context: 'The summary is for a C-suite executive who needs high-level insights but with data backing.',
                    constraints: 'No jargon. Use bullet points for key takeaways. Include a "So What?" section for business impact.',
                    format: 'Executive Summary (max 500 words).'
                  }
                }
              ].map((template, i) => (
                <div key={i} className="glass glow-hover" style={{
                  padding: '2rem',
                  borderRadius: '16px',
                  background: 'white',
                  border: '1px solid rgba(0,0,0,0.05)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                  textAlign: 'left',
                  transition: 'var(--transition)'
                }}>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', fontFamily: 'var(--font-serif)' }}>{template.title}</h4>
                  <p style={{ fontSize: '0.9rem', opacity: '0.6', marginBottom: '1.5rem' }}>{template.desc}</p>
                  <button 
                    className="btn btn-outline" 
                    style={{ color: 'var(--accent)', borderColor: 'var(--accent)', width: '100%' }}
                    onClick={() => {
                       setPromptData(template.data);
                       window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    Use Template
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Saved Prompts Section */}
        <section id="saved" style={{ padding: '6rem 0' }}>
          <div className="container">
             <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Saved <span style={{ color: 'var(--accent)' }}>Library</span></h2>
              <p style={{ color: 'rgba(255,255,255,0.5)', maxWidth: '600px', margin: '0 auto' }}>
                Your personal repository of finely tuned prompt architectures.
              </p>
            </header>
            
            <div className="glass-dark" style={{ 
              borderRadius: '24px', 
              padding: '2rem',
              textAlign: 'center',
              borderStyle: 'dashed'
            }}>
               <p style={{ opacity: 0.5, fontFamily: 'var(--font-tech)' }}>NO SAVED PROMPTS YET</p>
               <button className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Create First Prompt</button>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" style={{ padding: '6rem 0', borderTop: '1px solid var(--border-glass)' }}>
          <div className="container">
            <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem' }}>Common <span style={{ color: 'var(--accent)' }}>Questions</span></h2>
            <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {[
                { q: "What is structured prompting?", a: "Structured prompting involves breaking down your request into logical components like Persona, Context, Constraints, and Format. This helps AI models understand the nuance of your request and produce more accurate, useful outputs." },
                { q: "Why use AI Prompt Lab?", a: "AI Prompt Lab provides a dedicated workspace to iterate on your prompts with real-time feedback and pre-built architectures, ensuring you get the most out of LLMs like GPT-4, Claude, and Gemini." },
                { q: "How do I save my prompts?", a: "Currently, you can copy your generated prompts to your clipboard. We are working on a local storage feature that will allow you to save your library directly to your browser." }
              ].map((item, i) => (
                <div key={i} className="glass" style={{ padding: '1.5rem', borderRadius: '12px' }}>
                  <h4 style={{ marginBottom: '0.5rem', color: 'var(--accent)' }}>{item.q}</h4>
                  <p style={{ opacity: '0.7', fontSize: '0.95rem' }}>{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>


      <footer style={{ 
        padding: '4rem 0', 
        borderTop: '1px solid var(--border-glass)',
        textAlign: 'center',
        opacity: 0.5,
        fontSize: '0.8rem',
        fontFamily: 'var(--font-tech)'
      }}>
        © 2026 AI PROMPT LAB — THE STRUCTURED WORKSPACE FOR PROMPT ENGINEERS
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .fade-in {
          animation: fadeIn 0.8s ease forwards;
          opacity: 0;
          transform: translateY(20px);
        }
        @keyframes fadeIn {
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 1024px) {
          .container { grid-template-columns: 1fr !important; }
        }
      `}} />
    </div>
  );
}

export default App;

