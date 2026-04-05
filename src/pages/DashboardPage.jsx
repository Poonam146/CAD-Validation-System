import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  RefreshCw, Download, Share2, TrendingUp, AlertCircle,
  AlertTriangle, CheckCircle, Cpu, Clock, FileBox, ChevronUp, Sparkles
} from 'lucide-react'
import Navbar from '../components/Navbar'
import ScoreRing from '../components/ScoreRing'
import IssueCard from '../components/IssueCard'
import AISuggestionCard from '../components/AISuggestionCard'
import { validateCAD, MOCK_SUGGESTIONS } from '../utils/cadValidator'

// Demo data used when no real upload exists
function getDemoData() {
  const v = validateCAD('turbine_bracket_v3.step')
  return {
    ...v,
    suggestions: MOCK_SUGGESTIONS,
    filename: 'turbine_bracket_v3.step',
    timestamp: new Date().toISOString(),
  }
}

function CADPreview({ filename }) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: 380 }}>
      {/* Grid */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: 16,
        backgroundImage: 'linear-gradient(rgba(0,255,136,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.05) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }} />

      <svg width="100%" height="380" viewBox="0 0 500 380" style={{ position: 'relative' }}>
        <defs>
          <linearGradient id="topFace" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#00ff88" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#00ff88" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="sideFace" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00ccff" stopOpacity="0.07" />
            <stop offset="100%" stopColor="#00ccff" stopOpacity="0.02" />
          </linearGradient>
          <filter id="glow2">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* Main body */}
        <polygon points="250,60 390,140 250,220 110,140" fill="url(#topFace)" stroke="#00ff88" strokeWidth="1.2" filter="url(#glow2)" />
        <polygon points="110,140 250,220 250,300 110,220" fill="url(#sideFace)" stroke="#00ccff" strokeWidth="1" />
        <polygon points="390,140 250,220 250,300 390,220" fill="rgba(0,255,136,0.04)" stroke="#00ff88" strokeWidth="0.8" />

        {/* Bracket arm */}
        <polygon points="390,140 430,120 430,200 390,220" fill="rgba(0,204,255,0.06)" stroke="#00ccff" strokeWidth="0.8" />
        <line x1="430" y1="120" x2="430" y2="200" stroke="#00ccff" strokeWidth="1" />

        {/* Holes */}
        <ellipse cx="250" cy="145" rx="35" ry="20" fill="rgba(0,0,0,0.5)" stroke="#f87171" strokeWidth="1.5" strokeDasharray="4,2" />
        <ellipse cx="250" cy="155" rx="35" ry="20" fill="none" stroke="#f87171" strokeWidth="0.6" opacity="0.5" />

        {/* Bolt holes */}
        <circle cx="165" cy="140" r="6" fill="rgba(0,0,0,0.4)" stroke="#fbbf24" strokeWidth="1" />
        <circle cx="335" cy="140" r="6" fill="rgba(0,0,0,0.4)" stroke="#fbbf24" strokeWidth="1" />

        {/* Dimension annotations */}
        <line x1="70" y1="140" x2="70" y2="220" stroke="#fbbf24" strokeWidth="0.8" strokeDasharray="3,2" />
        <line x1="64" y1="140" x2="76" y2="140" stroke="#fbbf24" strokeWidth="0.8" />
        <line x1="64" y1="220" x2="76" y2="220" stroke="#fbbf24" strokeWidth="0.8" />
        <text x="54" y="183" fill="#fbbf24" fontSize="9" textAnchor="middle">H</text>

        <line x1="110" y1="340" x2="390" y2="340" stroke="#64748b" strokeWidth="0.8" strokeDasharray="3,2" />
        <line x1="110" y1="334" x2="110" y2="346" stroke="#64748b" strokeWidth="0.8" />
        <line x1="390" y1="334" x2="390" y2="346" stroke="#64748b" strokeWidth="0.8" />
        <text x="250" y="356" fill="#64748b" fontSize="9" textAnchor="middle">W = 280mm</text>

        {/* Error markers */}
        <circle cx="200" cy="100" r="12" fill="rgba(239,68,68,0.2)" stroke="#f87171" strokeWidth="1.2" />
        <text x="200" y="105" textAnchor="middle" fill="#f87171" fontSize="10" fontWeight="bold">✕</text>
        <line x1="212" y1="100" x2="232" y2="100" stroke="#f87171" strokeWidth="0.8" strokeDasharray="2,2" />
        <text x="235" y="103" fill="#f87171" fontSize="8">THK-001</text>

        <circle cx="380" cy="110" r="11" fill="rgba(251,191,36,0.2)" stroke="#fbbf24" strokeWidth="1.2" />
        <text x="380" y="114" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="bold">!</text>
        <text x="395" y="113" fill="#fbbf24" fontSize="8">RAD-003</text>

        {/* Axes */}
        <text x="18" y="370" fill="#334155" fontSize="8">X</text>
        <text x="480" y="370" fill="#334155" fontSize="8">Z</text>
        <text x="18" y="30" fill="#334155" fontSize="8">Y</text>

        {/* Corner dots */}
        {[110, 250, 390].map(x => (
          <circle key={x} cx={x} cy={140} r="3" fill="#00ff88" opacity="0.5" />
        ))}
      </svg>

      {/* File tag */}
      <div style={{
        position: 'absolute', bottom: 12, left: 12,
        background: 'rgba(10,10,15,0.85)', backdropFilter: 'blur(8px)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: 8, padding: '6px 12px',
        display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <FileBox size={14} color="#00ff88" />
        <span style={{ fontSize: 12, color: '#94a3b8', fontFamily: 'monospace' }}>{filename}</span>
      </div>

      {/* Live badge */}
      <div style={{
        position: 'absolute', top: 12, right: 12,
        background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.25)',
        borderRadius: 6, padding: '4px 10px',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00ff88', boxShadow: '0 0 6px #00ff88', flexShrink: 0 }} />
        <span style={{ fontSize: 11, color: '#00ff88', fontWeight: 600 }}>Analyzed</span>
      </div>
    </div>
  )
}

function ScoreComparison({ before, after }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
      {/* Before */}
      <div style={{ textAlign: 'center' }}>
        <ScoreRing score={before} size={100} strokeWidth={9} />
        <div style={{ fontSize: 12, color: '#475569', marginTop: 8, fontWeight: 600 }}>Current</div>
      </div>

      {/* Arrow */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.25)',
          borderRadius: 8, padding: '6px 14px',
        }}>
          <TrendingUp size={14} color="#00ff88" />
          <span style={{ fontSize: 12, color: '#00ff88', fontWeight: 700 }}>+{after - before}</span>
        </div>
        <span style={{ fontSize: 18, color: '#334155' }}>→</span>
      </div>

      {/* After */}
      <div style={{ textAlign: 'center' }}>
        <ScoreRing score={after} size={100} strokeWidth={9} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 8, justifyContent: 'center' }}>
          <span style={{ fontSize: 12, color: '#00ff88', fontWeight: 600 }}>Optimized</span>
          <Sparkles size={12} color="#00ff88" />
        </div>
      </div>
    </div>
  )
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [activeTab, setActiveTab] = useState('errors')
  const [timestamp, setTimestamp] = useState('')

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem('cadResults')
      const d = stored ? JSON.parse(stored) : getDemoData()
      setData(d)
      setTimestamp(new Date(d.timestamp).toLocaleTimeString())
    } catch {
      setData(getDemoData())
    }
  }, [])

  if (!data) {
    return (
      <Navbar>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
          <div className="spinner" />
        </div>
      </Navbar>
    )
  }

  const optimizedScore = Math.min(100, data.score + 17)

  return (
    <Navbar>
      <div style={{ padding: '32px 40px', minHeight: '100vh' }}>
        {/* Top header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: '#e2e8f0', fontFamily: 'Poppins, sans-serif' }}>
              Design Validation Report
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6 }}>
              <span style={{ fontSize: 13, color: '#475569' }}>{data.filename}</span>
              <span style={{ color: '#1e293b' }}>·</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#475569' }}>
                <Clock size={12} /> {timestamp}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => navigate('/upload')} className="outline-btn"
              style={{ padding: '10px 18px', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
              <RefreshCw size={14} /> Re-analyze
            </button>
            <button className="outline-btn" id="export-btn"
              style={{ padding: '10px 18px', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Download size={14} /> Export PDF
            </button>
            <button className="neon-btn" id="share-btn"
              style={{ padding: '10px 18px', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Share2 size={14} /> Share Report
            </button>
          </div>
        </div>

        {/* Stats KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
          {[
            { label: 'Design Score', value: data.score + '/100', sub: 'Current rating', color: data.score >= 80 ? '#00ff88' : data.score >= 60 ? '#fbbf24' : '#f87171', icon: Cpu },
            { label: 'Critical Errors', value: data.errors.length, sub: 'Require fixing', color: '#f87171', icon: AlertCircle },
            { label: 'Warnings', value: data.warnings.length, sub: 'Recommended fix', color: '#fbbf24', icon: AlertTriangle },
            { label: 'AI Suggestions', value: data.suggestions.length, sub: 'Improvements found', color: '#a78bfa', icon: Sparkles },
          ].map(({ label, value, sub, color, icon: Icon }) => (
            <div key={label} className="glass-card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ fontSize: 12, color: '#475569', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{label}</span>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={14} color={color} />
                </div>
              </div>
              <div style={{ fontSize: 28, fontWeight: 800, color, fontFamily: 'Poppins, sans-serif', lineHeight: 1 }}>{value}</div>
              <div style={{ fontSize: 11, color: '#334155', marginTop: 6 }}>{sub}</div>
            </div>
          ))}
        </div>

        {/* Main grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }}>
          {/* CAD Preview */}
          <div className="glass-card" style={{ padding: 20 }}>
            <h3 style={{ margin: '0 0 16px', fontSize: 14, fontWeight: 700, color: '#e2e8f0' }}>
              3D Model Preview
            </h3>
            <CADPreview filename={data.filename} />
          </div>

          {/* Right panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Score comparison */}
            <div className="glass-card" style={{ padding: 24 }}>
              <h3 style={{ margin: '0 0 20px', fontSize: 14, fontWeight: 700, color: '#e2e8f0', display: 'flex', alignItems: 'center', gap: 8 }}>
                <TrendingUp size={16} color="#00ff88" />
                Score — Before vs After AI Fix
              </h3>
              <ScoreComparison before={data.score} after={optimizedScore} />

              {/* Improvement tag */}
              <div style={{
                marginTop: 20, padding: '12px 16px',
                background: 'rgba(0,255,136,0.06)', border: '1px solid rgba(0,255,136,0.2)',
                borderRadius: 10, display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <ChevronUp size={16} color="#00ff88" />
                <span style={{ fontSize: 13, color: '#94a3b8' }}>
                  Applying AI suggestions would raise your score by{' '}
                  <strong style={{ color: '#00ff88' }}>+{optimizedScore - data.score} points</strong> — reaching{' '}
                  <strong style={{ color: '#00ff88' }}>Optimized</strong> status.
                </span>
              </div>
            </div>

            {/* Issue tabs */}
            <div className="glass-card" style={{ padding: 20 }}>
              {/* Tab bar */}
              <div style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,0.04)', borderRadius: 10, padding: 4, marginBottom: 16 }}>
                {[
                  { id: 'errors', label: `Errors (${data.errors.length})`, color: '#f87171' },
                  { id: 'warnings', label: `Warnings (${data.warnings.length})`, color: '#fbbf24' },
                ].map(tab => (
                  <button
                    key={tab.id}
                    id={`tab-${tab.id}`}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      flex: 1, padding: '8px 12px', borderRadius: 8,
                      background: activeTab === tab.id ? 'rgba(255,255,255,0.06)' : 'transparent',
                      border: activeTab === tab.id ? '1px solid rgba(255,255,255,0.1)' : '1px solid transparent',
                      color: activeTab === tab.id ? tab.color : '#475569',
                      fontSize: 13, fontWeight: 600, cursor: 'pointer',
                      transition: 'all 0.2s',
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Issues list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 280, overflowY: 'auto', paddingRight: 4 }}>
                {(activeTab === 'errors' ? data.errors : data.warnings).map(issue => (
                  <IssueCard
                    key={issue.id}
                    type={issue.type}
                    title={issue.title}
                    description={issue.description}
                    code={issue.id}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* AI Suggestions */}
        <AISuggestionCard suggestions={data.suggestions} loading={false} />

        {/* Result summary */}
        <div style={{
          marginTop: 24, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16,
        }}>
          {[
            {
              title: 'Passed Checks',
              value: `${50 - data.errors.length - data.warnings.length}/50`,
              sub: 'Validation rules passed successfully',
              color: '#00ff88',
              icon: CheckCircle,
            },
            {
              title: 'Manufacturability',
              value: data.score >= 75 ? 'Good' : data.score >= 55 ? 'Fair' : 'Poor',
              sub: 'Overall manufacture readiness',
              color: data.score >= 75 ? '#00ff88' : data.score >= 55 ? '#fbbf24' : '#f87171',
              icon: Cpu,
            },
            {
              title: 'Next Step',
              value: 'Apply Fixes',
              sub: 'Click Re-analyze after applying suggestions',
              color: '#a78bfa',
              icon: TrendingUp,
            },
          ].map(({ title, value, sub, color, icon: Icon }) => (
            <div key={title} className="glass-card" style={{ padding: 20, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}15`, border: `1px solid ${color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={18} color={color} />
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#475569', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{title}</div>
                <div style={{ fontSize: 18, fontWeight: 800, color, fontFamily: 'Poppins, sans-serif' }}>{value}</div>
                <div style={{ fontSize: 12, color: '#334155', marginTop: 4, lineHeight: 1.5 }}>{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Navbar>
  )
}
