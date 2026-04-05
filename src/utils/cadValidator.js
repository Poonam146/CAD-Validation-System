// Mock rule-based CAD validation engine
export function validateCAD(filename = 'design.step') {
  const errors = []
  const warnings = []

  // Simulate rule-based checks
  const checks = [
    {
      id: 'THK-001',
      type: 'error',
      title: 'Wall Thickness Below Minimum',
      description: 'Wall thickness of 0.8mm detected in section B-12. Minimum required is 1.5mm for structural integrity.',
    },
    {
      id: 'HOL-002',
      type: 'error',
      title: 'Hole Diameter Mismatch',
      description: 'Hole at position (45.2, 12.7) has diameter 3.2mm. Standard fastener requires 4.0mm minimum clearance.',
    },
    {
      id: 'RAD-003',
      type: 'warning',
      title: 'Sharp Edge Detected',
      description: 'Fillet radius < 0.5mm detected on outer edge. Recommend increasing to 1.0mm to reduce stress concentration.',
    },
    {
      id: 'TOL-004',
      type: 'warning',
      title: 'Tolerance Stack-up Risk',
      description: 'Tolerance stack-up in assembly chain may exceed ±0.05mm. Review datum references for component alignment.',
    },
    {
      id: 'DRF-005',
      type: 'warning',
      title: 'Draft Angle Insufficient',
      description: 'Draft angle of 0.3° detected in cavity. Recommend minimum 1.5° for mold release without defects.',
    },
    {
      id: 'SYM-006',
      type: 'error',
      title: 'Symmetry Constraint Violation',
      description: 'Feature at datum A is off-center by 0.34mm — exceeds allowed asymmetry of 0.1mm per design spec.',
    },
  ]

  checks.forEach(c => {
    if (c.type === 'error') errors.push(c)
    else warnings.push(c)
  })

  const errorCount = errors.length
  const warningCount = warnings.length
  const score = Math.max(20, 100 - errorCount * 12 - warningCount * 5 + Math.floor(Math.random() * 6))

  return { errors, warnings, score, filename }
}

// Mock AI suggestions (used when API key not set)
export const MOCK_SUGGESTIONS = [
  'Increase wall thickness in section B-12 from 0.8mm to 1.5mm to meet structural tolerance and prevent part failure under load.',
  'Resize bolt holes at position (45.2, 12.7) to 4.2mm diameter to accommodate standard M4 fasteners with proper clearance.',
  'Apply 1.0mm fillets to all outer edges to reduce stress concentration factor by approximately 35% and improve fatigue life.',
  'Add a 1.5° draft angle to all cavity walls to ensure clean mold release and reduce tooling wear during production.',
  'Introduce a symmetry datum reference A–B to control assembly alignment and prevent tolerance stack-up beyond ±0.05mm.',
  'Consider using a ribbed structure in thin-wall sections to increase stiffness-to-weight ratio without adding material thickness.',
]
