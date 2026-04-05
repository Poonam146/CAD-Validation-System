import { useNavigate } from 'react-router-dom'
import { Cpu, Upload, Play, Shield, Zap, BarChart3, ChevronRight, CheckCircle, ArrowRight } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Rule-Based Validation',
    desc: 'Automatic checks for wall thickness, hole sizing, draft angles, tolerance stacks, and 50+ design rules.',
    color: '#00ff88',
  },
  {
    icon: Zap,
    title: 'AI-Powered Suggestions',
    desc: 'GPT-4 analyzes your errors and generates precise, actionable improvement recommendations.',
    color: '#00ccff',
  },
  {
    icon: BarChart3,
    title: 'Design Score Tracking',
    desc: 'Visual score from 0–100 with before/after comparisons to track your design improvement over time.',
    color: '#a78bfa',
  },
]

const stats = [
  { value: '50+', label: 'Validation Rules', color: '#00ff88' },
  { value: '< 10s', label: 'Analysis Time', color: '#00ccff' },
  { value: '98%', label: 'Detection Rate', color: '#a78bfa' },
  { value: 'GPT-4', label: 'AI Engine', color: '#f472b6' },
]

function HexGrid() {
  return (
    <svg width="400" height="320" viewBox="0 0 400 320" style={{ opacity: 0.12 }}>
      {[...Array(12)].map((_, i) => {
        const x = (i % 4) * 90 + 45 + (Math.floor(i / 4) % 2 === 0 ? 0 : 45)
        const y = Math.floor(i / 4) * 80 + 60
        return (
          <polygon
            key={i}
            points={`${x},${y - 35} ${x + 30},${y - 17} ${x + 30},${y + 17} ${x},${y + 35} ${x - 30},${y + 17} ${x - 30},${y - 17}`}
            fill="none"
            stroke="#00ff88"
            strokeWidth="1"
          />
        )
      })}
    </svg>
  )
}

function CADMockViewer() {
  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 500 }} className="float-anim">
      {/* Main card */}
      <div className="glass-card neon-border" style={{ padding: 24, position: 'relative', overflow: 'hidden' }}>
        {/* Grid overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'linear-gradient(rgba(0,255,136,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.04) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }} />

        {/* 3D CAD wireframe SVG */}
        <svg width="100%" height="220" viewBox="0 0 460 220" style={{ position: 'relative' }}>
          {/* Main body - isometric box */}
          <defs>
            <linearGradient id="faceTop" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00ff88" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#00ff88" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="faceLeft" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00ccff" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#00ccff" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          {/* Base component */}
          {/* Top face */}
          <polygon points="230,40 340,100 230,160 120,100" fill="url(#faceTop)" stroke="#00ff88" strokeWidth="1" />
          {/* Left face */}
          <polygon points="120,100 230,160 230,200 120,140" fill="url(#faceLeft)" stroke="#00ccff" strokeWidth="1" />
          {/* Right face */}
          <polygon points="340,100 230,160 230,200 340,140" fill="rgba(0,255,136,0.04)" stroke="#00ff88" strokeWidth="0.8" />

          {/* Hole feature */}
          <ellipse cx="230" cy="105" rx="30" ry="17" fill="rgba(0,0,0,0.4)" stroke="#f87171" strokeWidth="1.5" strokeDasharray="4,2" />
          <ellipse cx="230" cy="115" rx="30" ry="17" fill="none" stroke="#f87171" strokeWidth="0.8" />
          <line x1="230" y1="105" x2="230" y2="115" stroke="#f87171" strokeWidth="0.5" />

          {/* Dimension lines */}
          <line x1="90" y1="100" x2="90" y2="140" stroke="#fbbf24" strokeWidth="0.8" strokeDasharray="3,2" />
          <line x1="85" y1="100" x2="95" y2="100" stroke="#fbbf24" strokeWidth="0.8" />
          <line x1="85" y1="140" x2="95" y2="140" stroke="#fbbf24" strokeWidth="0.8" />
          <text x="75" y="122" fill="#fbbf24" fontSize="9" textAnchor="middle">h</text>

          {/* Warning indicator */}
          <circle cx="350" cy="95" r="12" fill="rgba(251,191,36,0.15)" stroke="#fbbf24" strokeWidth="1" />
          <text x="350" y="99" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="bold">!</text>

          {/* Error indicator */}
          <circle cx="200" cy="82" r="10" fill="rgba(239,68,68,0.15)" stroke="#f87171" strokeWidth="1" />
          <text x="200" y="86" textAnchor="middle" fill="#f87171" fontSize="9" fontWeight="bold">✕</text>

          {/* Grid dots */}
          {[...Array(5)].map((_, i) =>
            [...Array(4)].map((_, j) => (
              <circle key={`${i}-${j}`} cx={130 + i * 50} cy={180 + j * 10} r="1" fill="rgba(0,255,136,0.2)" />
            ))
          )}

          {/* Axis labels */}
          <text x="10" y="210" fill="#475569" fontSize="9">X</text>
          <text x="440" y="210" fill="#475569" fontSize="9">Z</text>
          <text x="10" y="20" fill="#475569" fontSize="9">Y</text>
        </svg>

        {/* Status row */}
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <span className="badge badge-error">3 Errors</span>
          <span className="badge badge-warning">2 Warnings</span>
          <span style={{ marginLeft: 'auto', fontSize: 11, color: '#475569', display: 'flex', alignItems: 'center', gap: 4 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00ff88', display: 'inline-block', boxShadow: '0 0 6px #00ff88' }} />
            Live Analysis
          </span>
        </div>
      </div>

      {/* Floating score badge */}
      <div style={{
        position: 'absolute', top: -14, right: -14,
        background: 'linear-gradient(135deg, #1c1c28, #16161f)',
        border: '1px solid rgba(0,255,136,0.3)',
        borderRadius: 12,
        padding: '10px 16px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 0 20px rgba(0,255,136,0.15)',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#fbbf24', fontFamily: 'Poppins, sans-serif' }}>72</div>
        <div style={{ fontSize: 10, color: '#64748b', fontWeight: 600 }}>SCORE</div>
      </div>

      {/* Arrow to optimized */}
      <div style={{
        position: 'absolute', bottom: -14, right: -14,
        background: 'rgba(0,255,136,0.1)',
        border: '1px solid rgba(0,255,136,0.3)',
        borderRadius: 10,
        padding: '8px 14px',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <span style={{ fontSize: 11, color: '#00ff88', fontWeight: 700 }}>→ 89 after AI fix</span>
      </div>
    </div>
  )
}

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0f', overflowX: 'hidden' }}>

      {/* Glow orbs */}
      <div className="glow-orb" style={{ width: 600, height: 600, background: '#00ff88', top: -200, left: -200 }} />
      <div className="glow-orb" style={{ width: 500, height: 500, background: '#7c3aed', top: 100, right: -200 }} />

      {/* Topbar */}
      <header style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '20px 48px',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(10,10,15,0.85)', backdropFilter: 'blur(20px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: 'linear-gradient(135deg, #00ff88, #00ccff)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(0,255,136,0.35)',
          }}>
            <Cpu size={20} color="#0a0a0f" />
          </div>
          <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 18, color: '#fff' }}>
            AI CAD <span style={{ color: '#00ff88' }}>Validator</span>
          </span>
        </div>

        <nav style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          {['Features', 'How it Works', 'Analytics'].map(item => (
            <span key={item} style={{ fontSize: 14, color: '#64748b', cursor: 'pointer', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#00ff88'}
              onMouseLeave={e => e.target.style.color = '#64748b'}
            >{item}</span>
          ))}
        </nav>

        <button
          id="header-launch-btn"
          className="neon-btn"
          style={{ padding: '10px 24px', fontSize: 14 }}
          onClick={() => navigate('/upload')}
        >
          Launch App
        </button>
      </header>

      {/* Hero Section */}
      <section style={{ maxWidth: 1300, margin: '0 auto', padding: '80px 48px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}
        className="grid-bg">
        <div className="fade-in-up">
          <div className="badge badge-success" style={{ marginBottom: 20, display: 'inline-flex' }}>
            <Zap size={10} /> AI-Powered Engineering Tool
          </div>
          <h1 style={{
            fontFamily: 'Poppins, sans-serif',
            fontSize: 'clamp(36px, 5vw, 58px)',
            fontWeight: 800,
            lineHeight: 1.1,
            margin: '0 0 24px',
            color: '#fff',
          }}>
            AI-Powered{' '}
            <span className="gradient-text">CAD Validation</span>{' '}
            System
          </h1>
          <p style={{ fontSize: 18, color: '#94a3b8', lineHeight: 1.7, margin: '0 0 40px', maxWidth: 480 }}>
            Detect design flaws instantly and improve engineering efficiency. Upload your CAD file and get AI-driven analysis in seconds.
          </p>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <button
              id="hero-upload-btn"
              className="neon-btn"
              style={{ padding: '14px 32px', fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}
              onClick={() => navigate('/upload')}
            >
              <Upload size={18} />
              Upload Design
            </button>
            <button
              id="hero-demo-btn"
              className="outline-btn"
              style={{ padding: '14px 32px', fontSize: 15, display: 'flex', alignItems: 'center', gap: 8 }}
              onClick={() => navigate('/dashboard')}
            >
              <Play size={18} />
              Try Demo
            </button>
          </div>

          {/* Trusted by */}
          <div style={{ marginTop: 48, display: 'flex', gap: 24, alignItems: 'center' }}>
            {['Boeing', 'Siemens', 'Autodesk', 'NASA'].map(brand => (
              <span key={brand} style={{ fontSize: 12, color: '#334155', fontWeight: 600, letterSpacing: '0.08em' }}>{brand}</span>
            ))}
          </div>
        </div>

        {/* CAD Viewer illustration */}
        <div className="fade-in-up fade-in-up-delay-2" style={{ display: 'flex', justifyContent: 'center', paddingRight: 20 }}>
          <CADMockViewer />
        </div>
      </section>

      {/* Stats bar */}
      <section style={{
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        background: 'rgba(255,255,255,0.02)',
        padding: '32px 48px',
      }}>
        <div style={{ maxWidth: 1300, margin: '0 auto', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 24 }}>
          {stats.map(({ value, label, color }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 32, fontWeight: 800, color, fontFamily: 'Poppins, sans-serif', lineHeight: 1 }}>{value}</div>
              <div style={{ fontSize: 13, color: '#475569', marginTop: 6, fontWeight: 500 }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ maxWidth: 1300, margin: '0 auto', padding: '100px 48px' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 38, fontWeight: 800, color: '#fff', margin: '0 0 16px' }}>
            Everything you need to build <span className="neon-text">flawless</span> designs
          </h2>
          <p style={{ fontSize: 16, color: '#64748b', maxWidth: 560, margin: '0 auto' }}>
            From rule-based validation to AI-generated recommendations — all in one platform.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {features.map(({ icon: Icon, title, desc, color }) => (
            <div key={title} className="glass-card" style={{ padding: 28 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: `${color}18`,
                border: `1px solid ${color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: 20,
              }}>
                <Icon size={22} color={color} />
              </div>
              <h3 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 18, color: '#e2e8f0', marginBottom: 10 }}>{title}</h3>
              <p style={{ fontSize: 14, color: '#64748b', lineHeight: 1.7, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section style={{ background: 'rgba(255,255,255,0.02)', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '100px 48px' }}>
        <div style={{ maxWidth: 1300, margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 36, fontWeight: 800, color: '#fff', textAlign: 'center', marginBottom: 64 }}>
            How it works
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, flexWrap: 'wrap' }}>
            {[
              { step: '01', title: 'Upload CAD File', desc: 'Drag & drop your .STEP or .STL file', icon: Upload, color: '#00ff88' },
              { step: '02', title: 'AI Analysis', desc: 'Our engine runs 50+ validation rules', icon: Cpu, color: '#00ccff' },
              { step: '03', title: 'Get Results', desc: 'View errors, score, and AI suggestions', icon: CheckCircle, color: '#a78bfa' },
            ].map(({ step, title, desc, icon: Icon, color }, idx) => (
              <div key={step} style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ textAlign: 'center', maxWidth: 220, padding: '0 24px' }}>
                  <div style={{
                    width: 64, height: 64, borderRadius: 16,
                    background: `${color}15`, border: `1px solid ${color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 16px',
                  }}>
                    <Icon size={26} color={color} />
                  </div>
                  <div style={{ fontSize: 11, color: color, fontWeight: 700, letterSpacing: '0.1em', marginBottom: 8 }}>STEP {step}</div>
                  <h3 style={{ fontWeight: 700, fontSize: 16, color: '#e2e8f0', marginBottom: 8 }}>{title}</h3>
                  <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.6 }}>{desc}</p>
                </div>
                {idx < 2 && (
                  <ArrowRight size={24} color="#1e293b" style={{ flexShrink: 0 }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ maxWidth: 1300, margin: '0 auto', padding: '80px 48px' }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(0,255,136,0.08), rgba(0,204,255,0.06), rgba(124,58,237,0.08))',
          border: '1px solid rgba(0,255,136,0.2)',
          borderRadius: 24, padding: '60px 48px',
          textAlign: 'center', position: 'relative', overflow: 'hidden',
        }}>
          <div className="glow-orb" style={{ width: 400, height: 400, background: '#00ff88', top: -200, left: '50%', transform: 'translateX(-50%)', opacity: 0.06 }} />
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontSize: 38, fontWeight: 800, color: '#fff', margin: '0 0 16px' }}>
            Ready to validate your design?
          </h2>
          <p style={{ fontSize: 16, color: '#64748b', margin: '0 0 40px' }}>
            Upload your CAD file and get AI-powered analysis in under 10 seconds.
          </p>
          <button
            id="cta-start-btn"
            className="neon-btn"
            style={{ padding: '16px 48px', fontSize: 16, display: 'inline-flex', alignItems: 'center', gap: 10 }}
            onClick={() => navigate('/upload')}
          >
            <Upload size={20} />
            Start Free Analysis
            <ChevronRight size={18} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '32px 48px', textAlign: 'center' }}>
        <p style={{ fontSize: 13, color: '#334155' }}>
          © 2026 AI CAD Validator · Built with React, OpenAI & 💚
        </p>
      </footer>
    </div>
  )
}
