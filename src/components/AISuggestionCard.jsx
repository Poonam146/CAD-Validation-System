import { Sparkles, ChevronRight } from 'lucide-react'

export default function AISuggestionCard({ suggestions = [], loading = false }) {
  return (
    <div className="glass-card" style={{ padding: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: 'linear-gradient(135deg, #7c3aed, #4f46e5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 0 16px rgba(124,58,237,0.4)',
        }}>
          <Sparkles size={16} color="#fff" />
        </div>
        <div>
          <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#e2e8f0' }}>AI Recommendations</h3>
          <p style={{ margin: 0, fontSize: 11, color: '#475569' }}>Powered by OpenAI GPT-4</p>
        </div>
        <span className="badge badge-info" style={{ marginLeft: 'auto' }}>AI</span>
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{
              height: 56, borderRadius: 10,
              background: 'rgba(255,255,255,0.04)',
              animation: 'pulse 1.5s ease-in-out infinite',
            }} />
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {suggestions.map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'flex-start', gap: 12,
              padding: '12px 14px',
              background: 'rgba(124,58,237,0.06)',
              border: '1px solid rgba(124,58,237,0.15)',
              borderRadius: 10,
              transition: 'all 0.2s ease',
              cursor: 'default',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(124,58,237,0.1)'
              e.currentTarget.style.borderColor = 'rgba(124,58,237,0.3)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(124,58,237,0.06)'
              e.currentTarget.style.borderColor = 'rgba(124,58,237,0.15)'
            }}
            >
              <div style={{
                width: 22, height: 22, borderRadius: 6,
                background: 'rgba(124,58,237,0.3)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 700, color: '#a78bfa',
                flexShrink: 0,
              }}>
                {i + 1}
              </div>
              <p style={{ margin: 0, fontSize: 13, color: '#cbd5e1', lineHeight: 1.6, flex: 1 }}>{s}</p>
              <ChevronRight size={14} color="#4f46e5" style={{ flexShrink: 0, marginTop: 3 }} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
