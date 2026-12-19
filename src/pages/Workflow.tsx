import { useT } from '@/i18n'
import SectionHeading from '@/components/SectionHeading'
import { systems } from '@/data/site'

// The three cron jobs that form the current weekend cycle (v0.4 planner/reviewer/
// retrospective pipeline is paused since 2026-08-11 — kept in Hermes cron, disabled).
const cycle = [
  { phase: 'Daily Focus', schedule: 'weekend, hourly slots', role: 'Pick highest-value task → recover debris → execute → measure → publish report', color: '#6366f1' },
  { phase: 'CICD Builder', schedule: 'weekend, hourly slots', role: 'Drain ROADMAP → implement → test → commit → push', color: '#06b6d4' },
  { phase: 'Auto-Publish', schedule: '30 min after each cycle', role: 'Commit & push new reports so evidence is public', color: '#10b981' },
]

export default function WorkflowPage() {
  const t = useT()

  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 -z-10 h-[28rem] bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.12),transparent_42%)]" />
        <div className="layout-grid space-y-8 py-16 lg:py-24">
          <div className="max-w-3xl space-y-4">
            <span className="eyebrow">{t['wf.eyebrow']}</span>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              {t['wf.title']}
            </h1>
            <p className="text-lg leading-8 text-slate-600">
              {t['wf.subtitle']}
            </p>
          </div>

          {/* Cycle diagram */}
          <div className="panel-surface overflow-x-auto p-8">
            <CycleDiagram />
          </div>
        </div>
      </section>

      {/* Cycle details */}
      <section className="section-band section-band-muted">
        <div className="layout-grid space-y-8 py-12 lg:py-16">
          <SectionHeading
            eyebrow={t['wf.cycle.eyebrow']}
            title={t['wf.cycle.title']}
            description={t['wf.cycle.desc']}
          />
          <div className="grid gap-5 lg:grid-cols-4">
            {cycle.map((c, i) => (
              <article className="panel-surface space-y-4" key={c.phase}>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl text-xs font-bold ${c.color === '#6366f1' ? 'text-white' : 'text-slate-950'}`}
                    style={{ backgroundColor: c.color }}
                  >
                    {i + 1}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
                    {c.schedule}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-950">{c.phase}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{c.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Systems topology */}
      <section className="layout-grid space-y-8 py-12 lg:py-16">
        <SectionHeading
          eyebrow={t['wf.sys.eyebrow']}
          title={t['wf.sys.title']}
          description={t['wf.sys.desc']}
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {systems.map((sys) => (
            <article className="panel-soft space-y-2" key={sys.name}>
              <h3 className="text-base font-semibold text-slate-950">{sys.name}</h3>
              <p className="text-sm text-slate-600">{sys.role}</p>
              <p className="text-xs font-mono text-[var(--brand)]">{sys.stack}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Decision flow */}
      <section className="section-band section-band-soft">
        <div className="layout-grid space-y-8 py-12 lg:py-16">
          <SectionHeading
            eyebrow={t['wf.flow.eyebrow']}
            title={t['wf.flow.title']}
            description={t['wf.flow.desc']}
          />
          <div className="panel-surface overflow-x-auto p-8">
            <DecisionFlow />
          </div>
        </div>
      </section>
    </div>
  )
}

/* --- SVG diagrams: native, no libs --- */

function CycleDiagram() {
  const labels = useT()
  // Three cron nodes around the backlog; clockwise arrows; badge mirrors the paused state.
  const nodes = [
    { ...cycle[0], x: 400, y: 92 },   // Daily Focus — top
    { ...cycle[1], x: 655, y: 350 },  // CICD Builder — bottom right
    { ...cycle[2], x: 145, y: 350 },  // Auto-Publish — bottom left
  ]

  return (
    <svg viewBox="0 0 800 470" className="mx-auto w-full" role="img" aria-label="Engineering cycle topology">
      <defs>
        <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#cbd5e1" />
        </marker>
      </defs>

      {/* Dashed spokes center → nodes (ends hidden by node shapes) */}
      {nodes.map((n) => (
        <line key={`c-${n.phase}`} x1={400} y1={272} x2={n.x} y2={n.y}
          stroke="#e2e8f0" strokeWidth="1.5" strokeDasharray="4 4" />
      ))}

      {/* Clockwise arrows: top → right → curve under badge → left → top */}
      <ArrowLine from={nodes[0]} to={nodes[1]} />
      <path d="M 655 404 Q 400 500 145 404" fill="none" stroke="#cbd5e1" strokeWidth="2" markerEnd="url(#arrowhead)" />
      <ArrowLine from={nodes[2]} to={nodes[0]} />

      {/* Center: backlog */}
      <rect x={295} y={240} width={210} height={64} rx={14} fill="#0f172a" stroke="#1e293b" strokeWidth="2" />
      <text x={400} y={268} textAnchor="middle" fill="white" fontSize="14" fontWeight="600">Backlog</text>
      <text x={400} y={289} textAnchor="middle" fill="#94a3b8" fontSize="10">{labels['wf.d.backlog.sub'] || 'ROADMAP · priority order'}</text>

      {/* Paused badge — status mirrors reality */}
      <rect x={280} y={375} width={240} height={34} rx={17} fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
      <text x={400} y={396} textAnchor="middle" fill="#92400e" fontSize="10.5" fontWeight="600">{labels['wf.d.paused'] || 'Cycles paused since 2026-12-11'}</text>

      {/* Node bubbles */}
      {nodes.map((n) => (
        <g key={n.phase}>
          <circle cx={n.x} cy={n.y} r="54" fill="white" stroke={n.color} strokeWidth="2.5" />
          <text x={n.x} y={n.y - 2} textAnchor="middle" fill="#0f172a" fontSize="11.5" fontWeight="700">{n.phase}</text>
          <text x={n.x} y={n.y + 16} textAnchor="middle" fill="#64748b" fontSize="9">{n.schedule}</text>
        </g>
      ))}
    </svg>
  )
}

function ArrowLine({ from, to }: { from: { x: number; y: number; r?: number }, to: { x: number; y: number; r?: number } }) {
  // Shorten line so arrow doesn't overlap circles
  const dx = to.x - from.x, dy = to.y - from.y
  const len = Math.sqrt(dx * dx + dy * dy)
  const ux = dx / len, uy = dy / len
  const fromR = 62, toR = 62 // circle radius (54) + arrowhead clearance
  return (
    <line
      x1={from.x + ux * fromR} y1={from.y + uy * fromR}
      x2={to.x - ux * toR} y2={to.y - uy * toR}
      stroke="#cbd5e1" strokeWidth="2" markerEnd="url(#arrowhead)"
    />
  )
}

function DecisionFlow() {
  const labels = useT()
  // Horizontal flow: Pick → Execute → Measure → Report → [Published | Blocked]
  const steps = [
    { label: labels['wf.s.ready'] || 'Pick', sub: labels['wf.s.ready.sub'] || 'ROADMAP / backlog', color: '#6366f1' },
    { label: labels['wf.s.execute'] || 'Execute', sub: labels['wf.s.execute.sub'] || '1 task / cycle', color: '#06b6d4' },
    { label: labels['wf.s.measure'] || 'Measure', sub: labels['wf.s.measure.sub'] || '≥1 metric', color: '#0d9488' },
    { label: labels['wf.s.report'] || 'Report', sub: labels['wf.s.report.sub'] || 'docs/reports/', color: '#10b981' },
  ]
  const w = 150, h = 64, gap = 30, startX = 40, y = 40
  const ends = [
    { label: labels['wf.s.done'] || 'Published', sub: labels['wf.s.done.sub'] || 'auto-push to main', color: '#22c55e', x: 520, y: 172 },
    { label: labels['wf.s.blocked'] || 'Blocked', sub: labels['wf.s.blocked.sub'] || 'needs human', color: '#f43f5e', x: 690, y: 172 },
  ]

  return (
    <svg viewBox="0 0 880 240" className="mx-auto w-full" role="img" aria-label="Task decision flow">
      <defs>
        <marker id="arrow2" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="#94a3b8" />
        </marker>
      </defs>

      {/* Horizontal steps */}
      {steps.map((s, i) => {
        const x = startX + i * (w + gap)
        return (
          <g key={s.label}>
            <rect x={x} y={y} width={w} height={h} rx="10" fill="white" stroke={s.color} strokeWidth="2" />
            <text x={x + w / 2} y={y + 26} textAnchor="middle" fontSize="13" fontWeight="600" fill="#0f172a">{s.label}</text>
            <text x={x + w / 2} y={y + 46} textAnchor="middle" fontSize="10" fill="#64748b">{s.sub}</text>
            {i < steps.length - 1 && (
              <line x1={x + w} y1={y + h / 2} x2={x + w + gap} y2={y + h / 2}
                stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrow2)" />
            )}
          </g>
        )
      })}

      {/* Report drops to the outcome split — anchored under the Report box */}
      <line x1={655} y1={y + h} x2={655} y2={148}
        stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrow2)" />
      <line x1={655} y1={148} x2={ends[0].x + w / 2} y2={ends[0].y - 4} stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrow2)" />
      <line x1={655} y1={148} x2={ends[1].x + w / 2} y2={ends[1].y - 4} stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrow2)" />

      {/* Outcome nodes */}
      {ends.map((e) => (
        <g key={e.label}>
          <rect x={e.x} y={e.y} width={w} height={56} rx="10" fill={e.color + '15'} stroke={e.color} strokeWidth="2" />
          <text x={e.x + w / 2} y={e.y + 23} textAnchor="middle" fontSize="13" fontWeight="700" fill={e.color}>{e.label}</text>
          <text x={e.x + w / 2} y={e.y + 41} textAnchor="middle" fontSize="10" fill="#64748b">{e.sub}</text>
        </g>
      ))}
    </svg>
  )
}
