import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bitcoin,
  Building2,
  CheckCircle2,
  ChevronDown,
  FileText,
  Landmark,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react'
import { money, signed } from '../lib/format'
import { publicProjects } from '../api'
import { isSupabaseConfigured } from '../lib/supabase'
import type { Project } from '../lib/types'
import { useStore } from '../store'
import { CategoryIcon, Progress, Segmented, Tag, cx, riskTone } from '../components/ui'
import { ProjectionChart } from '../components/charts'

const markets = [
  {
    name: 'Bitcoin',
    icon: Bitcoin,
    subtitle: 'Digital Asset Strategies',
    text: 'Structured exposure to Bitcoin holdings and institutional-style mining partnerships with transparent custody reporting.',
    tags: ['High volatility', 'Defined windows'],
    pts: ['Custody & strategy structure disclosed', 'Reported periodic valuations, not promises', 'Flexible entry from $100'],
  },
  {
    name: 'Energy',
    icon: Zap,
    subtitle: 'Clean Energy Infrastructure',
    text: 'Solar generation and distributed community power grids backed by tangible equipment and metered offtake agreements.',
    tags: ['Medium term', 'Asset-backed'],
    pts: ['Site permits & PPA counterparties listed', 'Milestone-based construction updates', 'Clear term and exit framework'],
  },
  {
    name: 'Real estate',
    icon: Building2,
    subtitle: 'Development & Income Property',
    text: 'Titled residential developments and rental property portfolios supported by independent third-party valuations.',
    tags: ['Long term', 'Tangible assets'],
    pts: ['Title & independent valuation summaries', 'Staged build & occupancy updates', 'Defined distribution schedule'],
  },
] as const

const scenarios = ['Loss −15%', 'Low +5%', 'Base +12%', 'High +25%'] as const
const rates: Record<(typeof scenarios)[number], number> = {
  'Loss −15%': -0.15,
  'Low +5%': 0.05,
  'Base +12%': 0.12,
  'High +25%': 0.25,
}

const faqs = [
  {
    q: 'Why is identity verification (KYC) required before depositing or investing?',
    a: 'WiseVest Global enforces identity verification and AML screening before enabling deposits, investments, or withdrawals. This protects investor accounts and aligns with compliance controls modeled across the platform.',
  },
  {
    q: 'How are target returns and reported portfolio values determined?',
    a: 'Target returns represent illustrative project objectives based on offering assumptions—they are never guaranteed. Reported portfolio values update only when administrators record documented valuation changes with a verifiable source note.',
  },
  {
    q: 'What security controls protect withdrawals?',
    a: 'Every withdrawal requires verified KYC status, two-factor authentication (TOTP), and destination validation. Requests exceeding $10,000 automatically enter a dual-approval queue requiring sign-off from two distinct administrators.',
  },
  {
    q: 'Which funding methods are currently supported?',
    a: 'Verified accounts can fund via Bitcoin (BTC), Tether (USDT), and USD Coin (USDC). Traditional bank transfers (wire / SEPA / ACH) are shown on the roadmap as coming soon.',
  },
] as const

const previewProfiles = [
  {
    id: 'balanced',
    label: 'Balanced',
    total: 48500,
    change: '+11.4%',
    mix: [
      { name: 'Energy', pct: 40, color: '#BBEC04' },
      { name: 'Real estate', pct: 35, color: '#34D399' },
      { name: 'Bitcoin', pct: 25, color: '#94A3B8' },
    ],
  },
  {
    id: 'growth',
    label: 'Digital Growth',
    total: 64200,
    change: '+18.2%',
    mix: [
      { name: 'Bitcoin', pct: 55, color: '#BBEC04' },
      { name: 'Energy', pct: 30, color: '#34D399' },
      { name: 'Real estate', pct: 15, color: '#94A3B8' },
    ],
  },
  {
    id: 'income',
    label: 'Real Assets',
    total: 82000,
    change: '+8.9%',
    mix: [
      { name: 'Real estate', pct: 55, color: '#BBEC04' },
      { name: 'Energy', pct: 35, color: '#34D399' },
      { name: 'Bitcoin', pct: 10, color: '#94A3B8' },
    ],
  },
] as const

function HeroPreview() {
  const [profileIdx, setProfileIdx] = useState(0)
  const profile = previewProfiles[profileIdx]

  return (
    <div className="relative rounded-3xl border border-emerald/15 bg-emerald p-6 text-white shadow-elevated md:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="text-[0.7rem] font-semibold uppercase tracking-widest text-lime">Illustrative Portfolio View</span>
          <div className="mt-1 font-head text-3xl font-bold tabular-nums">{money(profile.total, 0)}</div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-lime">
          <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
          {profile.change} modeled
        </span>
      </div>

      <div className="mt-4 flex gap-1.5 rounded-xl bg-white/5 p-1">
        {previewProfiles.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setProfileIdx(idx)}
            className={cx(
              'flex-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition',
              profileIdx === idx ? 'bg-lime text-emerald font-semibold' : 'text-white/70 hover:text-white',
            )}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-xs text-white/70">
          <span>Target Sector Allocation</span>
          <span>3 Active Asset Classes</span>
        </div>
        <div className="flex h-2.5 overflow-hidden rounded-full bg-white/10">
          {profile.mix.map((m) => (
            <div key={m.name} style={{ width: `${m.pct}%`, backgroundColor: m.color }} />
          ))}
        </div>
        <div className="mt-3.5 grid grid-cols-3 gap-2">
          {profile.mix.map((m) => (
            <div key={m.name} className="rounded-xl border border-white/10 bg-white/5 p-2.5">
              <div className="flex items-center gap-1.5 text-[0.72rem] text-white/70">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: m.color }} />
                {m.name}
              </div>
              <div className="mt-1 font-mono text-sm font-semibold tabular-nums">{m.pct}%</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4 text-xs text-white/80">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-lime" aria-hidden="true" />
          <span>KYC &amp; AML gated</span>
        </div>
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-lime" aria-hidden="true" />
          <span>2FA + Dual-Admin</span>
        </div>
      </div>
    </div>
  )
}

function Calculator() {
  const [amount, setAmount] = useState(10000)
  const [years, setYears] = useState(3)
  const [sc, setSc] = useState<(typeof scenarios)[number]>('Base +12%')
  const rate = rates[sc]
  const value = amount * Math.pow(1 + rate, years)
  const delta = value - amount

  const chartData = useMemo(
    () =>
      Array.from({ length: years + 1 }, (_, yr) => ({
        year: yr === 0 ? 'Start' : `Year ${yr}`,
        value: Math.round(amount * Math.pow(1 + rate, yr)),
        principal: amount,
      })),
    [amount, years, rate],
  )

  return (
    <div className="grid gap-8 rounded-3xl border border-line bg-surface p-6 shadow-card lg:grid-cols-[1.05fr_1fr] lg:p-8">
      <div className="flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <label className="lbl !mt-0" htmlFor="amt">Initial allocation</label>
            <span className="font-mono text-lg font-bold tabular-nums text-ink">{money(amount)}</span>
          </div>
          <input
            id="amt"
            type="range"
            min={100}
            max={100000}
            step={100}
            value={amount}
            onChange={(e) => setAmount(+e.target.value)}
            className="mt-2 w-full accent-neon"
          />
          <div className="mt-1 flex justify-between text-[0.72rem] text-muted">
            <span>$100</span>
            <span>$50,000</span>
            <span>$100,000</span>
          </div>

          <label className="lbl mt-6">Scenario (illustrative annual return)</label>
          <Segmented options={scenarios} value={sc} onChange={setSc} />

          <div className="mt-6 flex items-center justify-between">
            <label className="lbl !mt-0" htmlFor="yrs">Investment horizon</label>
            <span className="font-mono text-base font-bold text-ink">{years} {years > 1 ? 'years' : 'year'}</span>
          </div>
          <input
            id="yrs"
            type="range"
            min={1}
            max={5}
            value={years}
            onChange={(e) => setYears(+e.target.value)}
            className="mt-2 w-full accent-neon"
          />
          <div className="mt-1 flex justify-between text-[0.72rem] text-muted">
            <span>1 yr</span>
            <span>3 yrs</span>
            <span>5 yrs</span>
          </div>
        </div>

        <p className="fine mt-6 rounded-xl border border-line bg-bg p-3.5">
          Compounded annually before management/performance fees and taxes. Actual returns can be lower than modeled, including partial or total loss of capital.
        </p>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-line bg-bg p-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <span className="fine uppercase tracking-wider">Illustrative ending value</span>
            <div className="mt-1 font-head text-4xl font-bold tabular-nums text-ink">{money(value)}</div>
          </div>
          <div className={cx('rounded-full px-3 py-1 font-mono text-sm font-semibold tabular-nums', delta >= 0 ? 'bg-emerald/10 text-emerald' : 'bg-danger/10 text-danger')}>
            {signed(delta)} ({delta >= 0 ? '+' : '−'}{Math.abs((delta / amount) * 100).toFixed(1)}%)
          </div>
        </div>
        <ProjectionChart data={chartData} isLoss={rate < 0} />
      </div>
    </div>
  )
}

export default function Landing() {
  const user = useStore((s) => s.user)
  const storedProjects = useStore((s) => s.projects)
  const [liveProjects, setLiveProjects] = useState<Project[] | null>(null)

  useEffect(() => {
    if (!isSupabaseConfigured) return
    let active = true
    void publicProjects
      .list()
      .then((list) => {
        if (active) setLiveProjects(list)
      })
      .catch(() => {
        if (active) setLiveProjects([])
      })
    return () => {
      active = false
    }
  }, [])

  const projects = isSupabaseConfigured ? (liveProjects ?? []) : storedProjects
  const featured = projects.filter((p) => p.status === 'Open').slice(0, 3)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <>
      <header className="relative overflow-hidden border-b border-line bg-grid-subtle pb-20 pt-14 md:pb-24 md:pt-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-neon/10 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-lime/20 blur-[90px]" />

        <div className="relative mx-auto grid max-w-[1160px] items-center gap-12 px-5 lg:grid-cols-[1.15fr_0.95fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-neon/20 bg-surface px-3.5 py-1.5 text-xs font-semibold text-neon shadow-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Bitcoin, Clean Energy &amp; Real Estate Offerings</span>
            </div>
            <h1 className="mt-5 text-[clamp(2.4rem,5.5vw,4.1rem)] font-extrabold leading-[1.06] tracking-tight text-ink">
              Invest in real projects, <span className="text-neon">anywhere in the world.</span>
            </h1>
            <p className="mt-5 max-w-[580px] text-lg leading-relaxed text-muted">
              WiseVest Global gives verified investors transparent access to company-managed strategies across digital assets, renewable power, and titled real estate—with full risk disclosures upfront.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-neon px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-emerald"
              >
                <span>Explore investments</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to={user ? (user.role !== 'client' ? '/admin' : '/app') : '/register'}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-7 py-3.5 text-sm font-semibold text-ink transition hover:border-neon/50"
              >
                {user ? 'Open dashboard' : 'Create investor account'}
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2.5 text-xs font-medium text-muted">
              {[
                'Full documents before committing',
                'KYC & 2FA protected',
                'BTC, USDT & USDC funding',
                'Documented valuations',
              ].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-neon" aria-hidden="true" />
                  {t}
                </span>
              ))}
            </div>
          </div>

          <HeroPreview />
        </div>
      </header>

      <section className="border-b border-line bg-surface py-8">
        <div className="mx-auto grid max-w-[1160px] grid-cols-2 gap-6 px-5 md:grid-cols-4">
          {[
            ['3 Asset Classes', 'Bitcoin, Energy & Real Estate'],
            ['$100 Minimum', 'Accessible entry ticket sizes'],
            ['>$10k Dual Control', 'Two-admin sign-off on large payouts'],
            ['100% Disclosed', 'Fees, terms & risks listed upfront'],
          ].map(([k, v]) => (
            <div key={k} className="border-l-2 border-neon/25 pl-4">
              <div className="font-head text-lg font-bold text-ink md:text-xl">{k}</div>
              <div className="mt-0.5 text-xs text-muted">{v}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1160px] px-5 py-18 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-neon">Asset Classes</span>
            <h2 className="mt-1.5 text-3xl font-bold md:text-4xl">Three markets. One disciplined dashboard.</h2>
            <p className="mt-2 max-w-xl text-muted">
              Every listing details the underlying asset, legal structure, holding period, management fees, and principal risks before you invest.
            </p>
          </div>
          <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm font-semibold text-neon hover:underline">
            <span>Compare all offerings</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {markets.map((c) => {
            const Icon = c.icon
            return (
              <article key={c.name} className="card-interactive flex flex-col justify-between p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-neon">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-muted">{c.subtitle}</span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-ink">{c.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                  <div className="mt-3">
                    {c.tags.map((t) => <Tag key={t}>{t}</Tag>)}
                  </div>
                  <ul className="mt-4 space-y-2 border-t border-line pt-4 text-sm text-muted">
                    {c.pts.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-neon" aria-hidden="true" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to={`/projects?category=${encodeURIComponent(c.name)}`}
                  className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink transition hover:border-neon hover:text-neon"
                >
                  <span>View {c.name.toLowerCase()} projects</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            )
          })}
        </div>
      </section>

      {featured.length > 0 && (
        <section className="border-y border-line bg-surface py-16 md:py-20">
          <div className="mx-auto max-w-[1160px] px-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-neon">Featured Offerings</span>
                <h2 className="mt-1.5 text-3xl font-bold md:text-4xl">Currently open for allocation.</h2>
              </div>
              <Link to="/projects" className="rounded-full border border-line px-5 py-2 text-sm font-semibold text-ink transition hover:border-neon">
                Browse all {projects.filter((p) => p.status !== 'Draft').length} projects
              </Link>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {featured.map((p) => (
                <Link key={p.id} to={`/projects/${p.id}`} className="card-interactive flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-neon">
                        <CategoryIcon category={p.category} projectId={p.id} />
                      </div>
                      <Tag tone={riskTone(p.risk)}>{p.risk} risk</Tag>
                    </div>
                    <div className="mt-4 text-xs font-semibold uppercase tracking-wider text-muted">{p.category}</div>
                    <h3 className="mt-1 text-lg font-bold text-ink">{p.name}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-muted">{p.description}</p>
                  </div>

                  <div className="mt-5 space-y-2.5 border-t border-line pt-4">
                    <div className="flex justify-between text-xs text-muted">
                      <span>Target return</span>
                      <span className="font-semibold text-neon">{p.targetReturn}</span>
                    </div>
                    <div className="flex justify-between text-xs text-muted">
                      <span>Minimum · Term</span>
                      <span className="font-medium text-ink">{money(p.minInvest)} · {p.term}</span>
                    </div>
                    <Progress value={p.raisedPct} />
                    <div className="flex justify-between text-xs text-muted">
                      <span>{p.raisedPct}% funded</span>
                      <span>Goal: {p.goal}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="calculator" className="mx-auto max-w-[1160px] scroll-mt-20 px-5 py-16 md:py-20">
        <span className="text-xs font-bold uppercase tracking-widest text-neon">Scenario Modeling</span>
        <h2 className="mt-1.5 text-3xl font-bold md:text-4xl">
          See the full range, <span className="text-neon">not just the upside.</span>
        </h2>
        <p className="mb-8 mt-2 max-w-2xl text-muted">
          Model illustrative multi-year outcomes across negative, conservative, base, and optimistic scenarios. These projections are mathematical examples, not guarantees.
        </p>
        <Calculator />
      </section>

      <section id="how" className="border-y border-line bg-surface py-16 scroll-mt-20 md:py-20">
        <div className="mx-auto max-w-[1160px] px-5">
          <span className="text-xs font-bold uppercase tracking-widest text-neon">Onboarding &amp; Rails</span>
          <h2 className="mb-8 mt-1.5 text-3xl font-bold md:text-4xl">From verification to portfolio in four steps.</h2>

          <ol className="grid gap-5 md:grid-cols-4">
            {[
              ['Verify identity', 'Create your account and complete KYC document & selfie review so deposits and payouts remain protected.'],
              ['Review offerings', 'Inspect project terms, fee schedules, independent valuations, and explicit risk factors before committing.'],
              ['Fund your balance', 'Deposit using Bitcoin, USDT, or USDC with confirmation tracking. Bank wire support is on the roadmap.'],
              ['Track & withdraw', 'Monitor valuation updates in your portfolio dashboard and request 2FA-secured withdrawals anytime under stated terms.'],
            ].map(([t, d], i) => (
              <li key={t} className="rounded-2xl border border-line bg-bg p-6">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald font-head text-base font-bold text-lime">
                  0{i + 1}
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-2xl border border-line bg-bg p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-ink">Supported settlement rails</h3>
                <p className="text-xs text-muted">Network-verified digital asset funding with bank transfer integration planned.</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {[
                  { label: 'Bitcoin (BTC)', status: 'Active' },
                  { label: 'Tether (USDT)', status: 'Active' },
                  { label: 'USD Coin (USDC)', status: 'Active' },
                  { label: 'Bank Wire / SEPA', status: 'Coming soon' },
                ].map((rail) => (
                  <div key={rail.label} className="flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink">
                    <Landmark className="h-4 w-4 text-neon" aria-hidden="true" />
                    <span>{rail.label}</span>
                    <span className={cx('rounded-full px-2 py-0.5 text-[0.68rem] font-medium', rail.status === 'Active' ? 'bg-emerald/10 text-emerald' : 'bg-surface2 text-muted')}>
                      {rail.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="trust" className="mx-auto max-w-[1160px] scroll-mt-20 px-5 py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-neon">Governance &amp; Controls</span>
            <h2 className="mt-1.5 text-3xl font-bold md:text-4xl">Confidence is built on verification.</h2>
          </div>
          <Link to="/security" className="text-sm font-semibold text-neon hover:underline">
            Explore our security architecture →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: FileText,
              title: 'Documented structures',
              desc: 'Every offering specifies its legal vehicle, underlying asset custody, fee schedule, and exit windows before you commit funds.',
            },
            {
              icon: ShieldCheck,
              title: 'Multi-layered compliance',
              desc: 'Identity & sanctions screening, TOTP two-factor authentication, immutable audit logging, and dual-admin sign-off above $10,000.',
            },
            {
              icon: ShieldAlert,
              title: 'Transparent risk disclosure',
              desc: 'Investments can decline in value. We highlight liquidity constraints, market volatility, and concentration risks upfront.',
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="card p-7">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-neon">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 md:py-20">
        <div className="mx-auto max-w-[860px] px-5">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-neon">FAQ</span>
            <h2 className="mt-1.5 text-3xl font-bold">Common investor questions</h2>
          </div>
          <div className="mt-8 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={item.q} className="rounded-2xl border border-line bg-bg transition">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink md:text-base"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={cx('h-4 w-4 shrink-0 text-muted transition-transform', isOpen && 'rotate-180 text-neon')} />
                  </button>
                  {isOpen && (
                    <div className="border-t border-line px-5 py-4 text-sm leading-relaxed text-muted">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1160px] px-5 py-16">
        <div className="relative overflow-hidden rounded-3xl bg-emerald p-8 text-white shadow-elevated md:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-lime/15 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold md:text-3xl">Ready to explore WiseVest Global?</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/80 md:text-base">
                Browse open offerings or sign in to test the full investor portfolio and compliance operations console.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/projects" className="rounded-full bg-lime px-6 py-3 text-sm font-bold text-emerald transition hover:brightness-95">
                Browse offerings
              </Link>
              <Link to="/login" className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                Sign in / Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
