import { AlertCircle, AlertTriangle, CheckCircle, Info } from 'lucide-react'

const icons = {
  error: AlertCircle,
  warning: AlertTriangle,
  success: CheckCircle,
  info: Info,
}

const colors = {
  error: { bg: 'rgba(239,68,68,0.08)', border: 'rgba(239,68,68,0.2)', icon: '#f87171', label: '#f87171' },
  warning: { bg: 'rgba(251,191,36,0.08)', border: 'rgba(251,191,36,0.2)', icon: '#fbbf24', label: '#fbbf24' },
  success: { bg: 'rgba(0,255,136,0.08)', border: 'rgba(0,255,136,0.2)', icon: '#00ff88', label: '#00ff88' },
  info: { bg: 'rgba(99,102,241,0.08)', border: 'rgba(99,102,241,0.2)', icon: '#a78bfa', label: '#a78bfa' },
}

export default function IssueCard({ type = 'info', title, description, code }) {
  const c = colors[type]
  const Icon = icons[type]

  return (
    <div style={{
      background: c.bg,
      border: `1px solid ${c.border}`,
      borderRadius: 12,
      padding: '14px 16px',
      display: 'flex',
      gap: 12,
      transition: 'all 0.2s ease',
    }}
    onMouseEnter={e => e.currentTarget.style.transform = 'translateX(4px)'}
    onMouseLeave={e => e.currentTarget.style.transform = 'translateX(0)'}
    >
      <Icon size={18} color={c.icon} style={{ flexShrink: 0, marginTop: 1 }} />
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ fontWeight: 600, fontSize: 13, color: '#e2e8f0' }}>{title}</span>
          {code && (
            <span style={{
              fontSize: 10, fontWeight: 700, fontFamily: 'monospace',
              background: 'rgba(255,255,255,0.06)', color: c.label,
              padding: '1px 6px', borderRadius: 4, letterSpacing: '0.05em'
            }}>
              {code}
            </span>
          )}
        </div>
        <p style={{ fontSize: 12, color: '#64748b', margin: 0, lineHeight: 1.6 }}>{description}</p>
      </div>
    </div>
  )
}
