import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis
} from 'recharts'
import { BarChart3, TrendingUp, PieChart as PieIcon, Target } from 'lucide-react'
import Navbar from '../components/Navbar'

const errorDist = [
  { name: 'Wall Thickness', count: 8, fill: '#f87171' },
  { name: 'Hole Sizing', count: 6, fill: '#fb923c' },
  { name: 'Draft Angle', count: 5, fill: '#fbbf24' },
  { name: 'Tolerance', count: 4, fill: '#a78bfa' },
  { name: 'Symmetry', count: 3, fill: '#60a5fa' },
  { name: 'Fillet Radius', count: 7, fill: '#f472b6' },
]

const trendData = [
  { version: 'v1.0', score: 42, errors: 9, warnings: 7 },
  { version: 'v1.2', score: 55, errors: 6, warnings: 6 },
  { version: 'v1.5', score: 61, errors: 5, warnings: 5 },
  { version: 'v2.0', score: 68, errors: 4, warnings: 4 },
  { version: 'v2.3', score: 72, errors: 3, warnings: 3 },
  { version: 'v2.5 (AI)', score: 89, errors: 1, warnings: 1 },
]

const categoryRadar = [
  { subject: 'Thickness', A: 55, fullMark: 100 },
  { subject: 'Tolerances', A: 78, fullMark: 100 },
  { subject: 'Holes', A: 60, fullMark: 100 },
  { subject: 'Draft', A: 70, fullMark: 100 },
  { subject: 'Symmetry', A: 82, fullMark: 100 },
  { subject: 'Fillets', A: 50, fullMark: 100 },
]

const weeklyErrors = [
  { day: 'Mon', errors: 12, fixed: 8 },
  { day: 'Tue', errors: 9, fixed: 7 },
  { day: 'Wed', errors: 15, fixed: 11 },
  { day: 'Thu', errors: 6, fixed: 6 },
  { day: 'Fri', errors: 10, fixed: 9 },
  { day: 'Sat', errors: 4, fixed: 4 },
  { day: 'Sun', errors: 7, fixed: 5 },
]

const PIE_COLORS = ['#f87171', '#fbbf24', '#00ff88']
const statusDist = [
  { name: 'Critical', value: 3 },
  { name: 'Warning', value: 3 },
  { name: 'Passed', value: 44 },
]

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#1c1c28', border: '1px solid rgba(255,255,255,0.1)',
      borderRadius: 10, padding: '10px 14px', fontSize: 12,
    }}>
      {label && <div style={{ color: '#64748b', marginBottom: 6, fontWeight: 600 }}>{label}</div>}
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color || '#e2e8f0', marginBottom: 2 }}>
          {p.name}: <strong>{p.value}</strong>
        </div>
      ))}
    </div>
  )
}

function ChartCard({ title, icon: Icon, color, children }) {
  return (
    <div className="glass-card" style={{ padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
        <div style={{ width: 32, height: 32, borderRadius: 8, background: `${color}15`, border: `1px solid ${color}25`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={16} color={color} />
        </div>
        <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#e2e8f0' }}>{title}</h3>
      </div>
      {children}
    </div>
  )
}

export default function AnalyticsPage() {
  const [activeIdx, setActiveIdx] = useState(null)

  return (
    <Navbar>
      <div style={{ padding: '32px 40px', minHeight: '100vh' }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: '#e2e8f0', fontFamily: 'Poppins, sans-serif' }}>
            Analytics Dashboard
          </h1>
          <p style={{ margin: '6px 0 0', fontSize: 13, color: '#475569' }}>
            Track design improvement trends and error distribution across all versions
          </p>
        </div>

        {/* KPI row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
          {[
            { label: 'Avg Score', value: '72/100', delta: '+17', color: '#00ff88' },
            { label: 'Total Analyses', value: '24', delta: '+4 this week', color: '#00ccff' },
            { label: 'Errors Fixed', value: '45', delta: '91% fix rate', color: '#a78bfa' },
            { label: 'Time Saved', value: '~8 hrs', delta: 'vs manual review', color: '#f472b6' },
          ].map(({ label, value, delta, color }) => (
            <div key={label} className="glass-card" style={{ padding: 20 }}>
              <div style={{ fontSize: 11, color: '#475569', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>{label}</div>
              <div style={{ fontSize: 26, fontWeight: 800, color, fontFamily: 'Poppins, sans-serif', lineHeight: 1 }}>{value}</div>
              <div style={{ fontSize: 12, color: '#334155', marginTop: 6 }}>{delta}</div>
            </div>
          ))}
        </div>

        {/* Charts row 1 */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, marginBottom: 24 }}>
          <ChartCard title="Design Score Improvement Trend" icon={TrendingUp} color="#00ff88">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={trendData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="version" stroke="#334155" fontSize={11} tick={{ fill: '#475569' }} />
                <YAxis stroke="#334155" fontSize={11} tick={{ fill: '#475569' }} domain={[30, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone" dataKey="score" name="Score"
                  stroke="#00ff88" strokeWidth={2.5}
                  dot={{ fill: '#00ff88', r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#00ff88', strokeWidth: 2, stroke: 'rgba(0,255,136,0.3)' }}
                />
                <Line
                  type="monotone" dataKey="errors" name="Errors"
                  stroke="#f87171" strokeWidth={1.5} strokeDasharray="4 2"
                  dot={{ fill: '#f87171', r: 3, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Issue Status Distribution" icon={PieIcon} color="#a78bfa">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={statusDist}
                  cx="50%" cy="50%"
                  innerRadius={60} outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                  onMouseEnter={(_, idx) => setActiveIdx(idx)}
                  onMouseLeave={() => setActiveIdx(null)}
                >
                  {statusDist.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={PIE_COLORS[i]}
                      opacity={activeIdx === null || activeIdx === i ? 1 : 0.5}
                      stroke="none"
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  formatter={(v) => <span style={{ color: '#94a3b8', fontSize: 12 }}>{v}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Charts row 2 */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <ChartCard title="Error Distribution by Category" icon={BarChart3} color="#00ccff">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={errorDist} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="name" stroke="#334155" fontSize={10} tick={{ fill: '#475569' }} angle={-15} textAnchor="end" height={40} />
                <YAxis stroke="#334155" fontSize={11} tick={{ fill: '#475569' }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" name="Errors" radius={[6, 6, 0, 0]}>
                  {errorDist.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Design Quality Radar" icon={Target} color="#f472b6">
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart cx="50%" cy="50%" outerRadius={90} data={categoryRadar}>
                <PolarGrid stroke="rgba(255,255,255,0.06)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 11 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: '#334155', fontSize: 9 }} />
                <Radar
                  name="Quality"
                  dataKey="A"
                  stroke="#00ff88"
                  fill="#00ff88"
                  fillOpacity={0.12}
                  strokeWidth={1.5}
                />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Weekly bar chart */}
        <div style={{ marginTop: 24 }}>
          <ChartCard title="Weekly Errors Detected vs Fixed" icon={BarChart3} color="#fbbf24">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyErrors} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="day" stroke="#334155" fontSize={11} tick={{ fill: '#475569' }} />
                <YAxis stroke="#334155" fontSize={11} tick={{ fill: '#475569' }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend formatter={(v) => <span style={{ color: '#94a3b8', fontSize: 12 }}>{v}</span>} />
                <Bar dataKey="errors" name="Detected" fill="#f87171" radius={[4, 4, 0, 0]} fillOpacity={0.8} />
                <Bar dataKey="fixed" name="Fixed" fill="#00ff88" radius={[4, 4, 0, 0]} fillOpacity={0.8} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>
    </Navbar>
  )
}
