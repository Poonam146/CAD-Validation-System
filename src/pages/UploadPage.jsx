import { useState, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Upload, FileBox, X, CheckCircle, Cpu, ArrowLeft,
  FileText, AlertCircle, ChevronRight, Loader
} from 'lucide-react'
import Navbar from '../components/Navbar'
import { validateCAD } from '../utils/cadValidator'
import { getAISuggestions } from '../utils/openai'

const SUPPORTED = ['.step', '.stp', '.stl', '.obj', '.iges', '.igs']

export default function UploadPage() {
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [file, setFile] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [progress, setProgress] = useState(0)
  const [step, setStep] = useState('')
  const [error, setError] = useState('')

  const handleFile = (f) => {
    setError('')
    const ext = '.' + f.name.split('.').pop().toLowerCase()
    if (!SUPPORTED.includes(ext)) {
      setError(`Unsupported format. Please use: ${SUPPORTED.join(', ')}`)
      return
    }
    setFile(f)
  }

  const onDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragging(false)
    const f = e.dataTransfer.files[0]
    if (f) handleFile(f)
  }, [])

  const onDragOver = (e) => { e.preventDefault(); setIsDragging(true) }
  const onDragLeave = () => setIsDragging(false)

  const analyzeFile = async () => {
    if (!file) return
    setAnalyzing(true)
    setProgress(0)

    const steps = [
      { msg: 'Parsing CAD geometry…', pct: 20 },
      { msg: 'Running rule-based checks…', pct: 45 },
      { msg: 'Checking tolerances & constraints…', pct: 65 },
      { msg: 'Generating AI recommendations…', pct: 85 },
      { msg: 'Compiling results…', pct: 95 },
    ]

    for (const s of steps) {
      setStep(s.msg)
      setProgress(s.pct)
      await new Promise(r => setTimeout(r, 500))
    }

    try {
      const validation = validateCAD(file.name)
      const suggestions = await getAISuggestions(validation.errors, validation.warnings, file.name)
      setProgress(100)
      setStep('Complete!')
      await new Promise(r => setTimeout(r, 400))

      // Store results and navigate
      sessionStorage.setItem('cadResults', JSON.stringify({
        ...validation,
        suggestions,
        filename: file.name,
        timestamp: new Date().toISOString(),
      }))
      navigate('/dashboard')
    } catch (err) {
      setError('Analysis failed. Please try again.')
      setAnalyzing(false)
    }
  }

  const formatSize = (b) => {
    if (b < 1024) return b + ' B'
    if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB'
    return (b / (1024 * 1024)).toFixed(1) + ' MB'
  }

  return (
    <Navbar>
      <div style={{ padding: '40px 48px', minHeight: '100vh' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 40 }}>
          <button onClick={() => navigate('/')} style={{
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 10, padding: '8px 16px', color: '#64748b', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 6, fontSize: 13,
            transition: 'all 0.2s',
          }}
            onMouseEnter={e => e.currentTarget.style.color = '#e2e8f0'}
            onMouseLeave={e => e.currentTarget.style.color = '#64748b'}
          >
            <ArrowLeft size={14} /> Back to Home
          </button>
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: '#e2e8f0', fontFamily: 'Poppins, sans-serif' }}>
              Upload CAD Design
            </h1>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: '#475569' }}>
              Drop your file and let AI analyze it for you
            </p>
          </div>
        </div>

        <div style={{ maxWidth: 820, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Drop Zone */}
          <div
            className={`dropzone ${isDragging ? 'active' : ''}`}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onClick={() => !file && inputRef.current?.click()}
            style={{ padding: '60px 40px', textAlign: 'center', position: 'relative' }}
          >
            <input
              ref={inputRef}
              type="file"
              accept={SUPPORTED.join(',')}
              style={{ display: 'none' }}
              onChange={e => e.target.files[0] && handleFile(e.target.files[0])}
            />

            {!file ? (
              <>
                <div style={{
                  width: 72, height: 72, borderRadius: 20,
                  background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px',
                }}>
                  <Upload size={30} color="#00ff88" />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: 18, color: '#e2e8f0', margin: '0 0 10px' }}>
                  Drag & drop your CAD file
                </h3>
                <p style={{ fontSize: 14, color: '#475569', margin: '0 0 24px' }}>
                  or click to browse files
                </p>
                <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                  {SUPPORTED.map(ext => (
                    <span key={ext} className="badge badge-info">{ext.toUpperCase()}</span>
                  ))}
                </div>
              </>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
                <div style={{
                  width: 72, height: 72, borderRadius: 20,
                  background: 'rgba(0,255,136,0.1)', border: '1px solid rgba(0,255,136,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <FileBox size={32} color="#00ff88" />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: '#e2e8f0', marginBottom: 6 }}>{file.name}</div>
                  <div style={{ fontSize: 13, color: '#475569' }}>{formatSize(file.size)}</div>
                </div>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span className="badge badge-success"><CheckCircle size={10} /> Ready to analyze</span>
                  <button
                    onClick={e => { e.stopPropagation(); setFile(null) }}
                    style={{
                      background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)',
                      borderRadius: 6, padding: '4px 10px', color: '#f87171',
                      cursor: 'pointer', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4,
                    }}
                  >
                    <X size={12} /> Remove
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Error */}
          {error && (
            <div style={{
              display: 'flex', gap: 10, alignItems: 'center',
              background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
              borderRadius: 10, padding: '12px 16px',
            }}>
              <AlertCircle size={16} color="#f87171" />
              <span style={{ fontSize: 13, color: '#f87171' }}>{error}</span>
            </div>
          )}

          {/* Analyzing progress */}
          {analyzing && (
            <div className="glass-card" style={{ padding: 28 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
                <Loader size={20} color="#00ff88" style={{ animation: 'spin 1s linear infinite' }} />
                <span style={{ fontSize: 14, color: '#e2e8f0', fontWeight: 600 }}>{step}</span>
                <span style={{ marginLeft: 'auto', fontSize: 13, color: '#00ff88', fontWeight: 700 }}>{progress}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>

              {/* Analysis steps */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 20 }}>
                {[
                  'Geometry parsing',
                  'Rule validation',
                  'Tolerance checks',
                  'AI suggestions',
                  'Report generation',
                ].map((s, i) => {
                  const stepPcts = [20, 45, 65, 85, 100]
                  const done = progress >= stepPcts[i]
                  const active = progress >= (stepPcts[i - 1] || 0) && !done
                  return (
                    <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 18, height: 18, borderRadius: '50%',
                        background: done ? '#00ff88' : active ? 'rgba(0,255,136,0.2)' : 'rgba(255,255,255,0.06)',
                        border: `2px solid ${done ? '#00ff88' : active ? '#00ff88' : 'rgba(255,255,255,0.1)'}`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0, transition: 'all 0.4s',
                      }}>
                        {done && <CheckCircle size={10} color="#0a0a0f" />}
                        {active && <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#00ff88' }} />}
                      </div>
                      <span style={{ fontSize: 13, color: done ? '#00ff88' : active ? '#e2e8f0' : '#334155', transition: 'color 0.4s' }}>
                        {s}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Info cards */}
          {!analyzing && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
              {[
                { icon: Cpu, title: '50+ Rules', desc: 'Wall thickness, holes, draft angles, symmetry', color: '#00ff88' },
                { icon: FileText, title: 'AI Analysis', desc: 'GPT-4 powered recommendation engine', color: '#a78bfa' },
                { icon: CheckCircle, title: 'Instant Score', desc: 'Design scored 0–100 with improvement tips', color: '#00ccff' },
              ].map(({ icon: Icon, title, desc, color }) => (
                <div key={title} className="glass-card" style={{ padding: 20 }}>
                  <Icon size={20} color={color} style={{ marginBottom: 10 }} />
                  <div style={{ fontWeight: 700, fontSize: 14, color: '#e2e8f0', marginBottom: 4 }}>{title}</div>
                  <div style={{ fontSize: 12, color: '#475569', lineHeight: 1.5 }}>{desc}</div>
                </div>
              ))}
            </div>
          )}

          {/* CTA */}
          {!analyzing && (
            <div style={{ display: 'flex', gap: 16, justifyContent: 'flex-end' }}>
              <button
                onClick={() => {
                  // Load demo data directly
                  sessionStorage.removeItem('cadResults')
                  navigate('/dashboard')
                }}
                className="outline-btn"
                id="load-demo-btn"
                style={{ padding: '14px 28px', fontSize: 14 }}
              >
                Load Demo
              </button>
              <button
                id="analyze-btn"
                onClick={analyzeFile}
                disabled={!file}
                className="neon-btn"
                style={{
                  padding: '14px 36px', fontSize: 15,
                  display: 'flex', alignItems: 'center', gap: 8,
                  opacity: file ? 1 : 0.4, cursor: file ? 'pointer' : 'not-allowed',
                }}
              >
                <Cpu size={18} />
                Analyze Design
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </Navbar>
  )
}
