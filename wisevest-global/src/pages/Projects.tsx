import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Eye, FileText, Search, ShieldAlert } from 'lucide-react'
import { useStore } from '../store'
import { publicProjects, wallet, ApiError } from '../api'
import { money, parseAmount } from '../lib/format'
import type { Project } from '../lib/types'
import { Button, CategoryIcon, Check, Empty, Field, Modal, Progress, RiskNotice, Tag, cx, riskTone, useToast } from '../components/ui'
import { isSupabaseConfigured } from '../lib/supabase'

const filters = ['All', 'Bitcoin', 'Energy', 'Real estate'] as const

export function ProjectCard({ p }: { p: Project }) {
  return (
    <Link to={`/projects/${p.id}`} className="card-interactive flex flex-col justify-between gap-4 p-6">
      <div>
        <div className="flex items-center justify-between">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-neon">
            <CategoryIcon category={p.category} projectId={p.id} className="h-6 w-6" />
          </div>
          <Tag tone={riskTone(p.risk)}>{p.risk} risk</Tag>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <Tag>{p.category}</Tag>
          <span className="text-xs font-medium text-muted">{p.term}</span>
        </div>
        <h2 className="mt-2 font-head text-xl font-bold text-ink">{p.name}</h2>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted">{p.description}</p>
      </div>

      <div className="space-y-2.5 border-t border-line pt-4">
        {[
          ['Target return', p.targetReturn],
          ['Minimum entry', money(p.minInvest)],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between text-sm text-muted">
            <span>{k}</span>
            <b className="font-semibold text-ink">{v}</b>
          </div>
        ))}
        <Progress value={p.raisedPct} />
        <div className="flex justify-between text-xs text-muted">
          <span>{p.status === 'Open' ? `${p.raisedPct}% funded` : p.status}</span>
          <span>Goal {p.goal}</span>
        </div>
      </div>
    </Link>
  )
}

export function ProjectsPage() {
  const projects = useStore((s) => s.projects)
  const [params, setParams] = useSearchParams()
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [loadError, setLoadError] = useState('')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<'featured' | 'funded' | 'min_asc'>('featured')

  const cat = params.get('category') ?? 'All'

  const list = useMemo(() => {
    const q = search.trim().toLowerCase()
    const filtered = projects.filter((p) => {
      if (p.status === 'Draft') return false
      if (cat !== 'All' && p.category !== cat) return false
      if (!q) return true
      return [p.name, p.category, p.description, p.risk].some((v) => v.toLowerCase().includes(q))
    })
    if (sort === 'funded') return [...filtered].sort((a, b) => b.raisedPct - a.raisedPct)
    if (sort === 'min_asc') return [...filtered].sort((a, b) => a.minInvest - b.minInvest)
    return filtered
  }, [projects, cat, search, sort])

  const load = useCallback(async () => {
    setLoading(true)
    setLoadError('')
    try {
      useStore.setState({ projects: await publicProjects.list() })
    } catch (issue) {
      setLoadError(issue instanceof ApiError ? issue.message : 'Could not load projects.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (isSupabaseConfigured) void load()
  }, [load])

  return (
    <div className="mx-auto max-w-[1160px] px-5 pb-20 pt-10 md:pt-14">
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-widest text-neon">Investment Marketplace</span>
        <h1 className="mt-1.5 text-[clamp(1.9rem,4.5vw,2.9rem)] font-extrabold leading-tight">
          Choose your <span className="text-neon">next project.</span>
        </h1>
        <p className="mt-2 text-muted">Every listing publishes its structure, fees, exit windows, and risk disclosures before you commit funds.</p>
      </div>

      <div className="my-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={cat === f}
              onClick={() => setParams(f === 'All' ? {} : { category: f })}
              className={cx(
                'rounded-full border px-5 py-2 text-sm font-medium transition',
                cat === f ? 'border-neon bg-neon text-white shadow-sm' : 'border-line bg-surface text-muted hover:border-neon/40 hover:text-ink',
              )}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex w-full flex-wrap gap-2.5 sm:w-auto">
          <div className="relative flex-1 sm:w-56">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              type="search"
              aria-label="Search offerings"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input !py-2 !pl-9 text-sm"
            />
          </div>
          <select
            aria-label="Sort projects"
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="input !w-auto !py-2 text-sm"
          >
            <option value="featured">Sort: Featured</option>
            <option value="funded">Most funded</option>
            <option value="min_asc">Lowest minimum</option>
          </select>
        </div>
      </div>

      {loading ? (
        <p role="status" className="py-16 text-center text-muted">Loading projects…</p>
      ) : loadError ? (
        <div className="rounded-xl border border-danger/30 bg-danger/5 p-5 text-sm" role="alert">
          <p>{loadError}</p>
          <Button variant="ghost" className="mt-3 !px-4 !py-2" onClick={() => void load()}>Try again</Button>
        </div>
      ) : list.length === 0 ? (
        <div className="card">
          <Empty>No offerings match your current filter. <button type="button" className="font-semibold text-neon underline" onClick={() => { setSearch(''); setParams({}) }}>Reset filters</button></Empty>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <ProjectCard key={p.id} p={p} />)}
        </div>
      )}
      <RiskNotice className="mt-10" />
    </div>
  )
}

const TABS = ['Overview', 'Documents', 'Updates', 'Risks'] as const
const DOCS = [
  { title: 'Information memorandum', kind: 'Offering Summary', summary: 'Details the investment objective, target asset exposure, operating partners, and governance structure.' },
  { title: 'Legal structure and ownership', kind: 'SPV / Custody Memo', summary: 'Outlines how investor allocations are ring-fenced and held under custodian or SPV arrangements.' },
  { title: 'Independent valuation or audit', kind: 'Valuation Policy', summary: 'Explains the periodic valuation cadence and third-party verification benchmarks used for reported value.' },
  { title: 'Fee schedule', kind: 'Cost Disclosure', summary: 'Full breakdown of management fees, performance carry, and any redemption or administrative charges.' },
  { title: 'Full risk disclosure', kind: 'Risk Memorandum', summary: 'Comprehensive analysis of market volatility, liquidity constraints, counterparty exposure, and total-loss risk.' },
] as const

function Scenarios({ amount }: { amount: number }) {
  if (!Number.isFinite(amount) || amount <= 0) return null
  return (
    <>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {([['Loss (−20%)', -0.2], ['Base (+10%)', 0.1], ['High (+20%)', 0.2]] as const).map(([k, r]) => (
          <div key={k} className="rounded-xl border border-line bg-bg p-2.5 text-center text-xs text-muted">
            <span>{k}</span>
            <b className={cx('mt-0.5 block font-mono text-[0.9rem] tabular-nums', r < 0 ? 'text-danger' : 'text-neon')}>
              {r < 0 ? '−' : '+'}{money(Math.abs(amount * r))}
            </b>
          </div>
        ))}
      </div>
      <p className="fine mt-2">Illustrative annual outcomes only. Not a forecast.</p>
    </>
  )
}

export function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const storedProject = useStore((s) => s.projects.find((p) => p.id === id))
  const [backendProject, setBackendProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(isSupabaseConfigured)
  const [loadError, setLoadError] = useState('')
  const user = useStore((s) => s.user)
  const cash = useStore((s) => s.cash)
  const [tab, setTab] = useState<(typeof TABS)[number]>('Overview')
  const [amount, setAmount] = useState('')
  const [err, setErr] = useState('')
  const [open, setOpen] = useState(false)
  const [previewDoc, setPreviewDoc] = useState<(typeof DOCS)[number] | null>(null)

  useEffect(() => {
    if (!isSupabaseConfigured || !id) return
    let active = true
    setLoading(true)
    setLoadError('')
    void publicProjects.getById(id).then((project) => {
      if (active) setBackendProject(project)
    }).catch((issue: unknown) => {
      if (active) setLoadError(issue instanceof ApiError ? issue.message : 'Could not load this project.')
    }).finally(() => {
      if (active) setLoading(false)
    })
    return () => { active = false }
  }, [id])

  const project = isSupabaseConfigured ? backendProject : storedProject
  if (loading) return <div className="mx-auto max-w-[1160px] px-5 py-20 text-muted" role="status">Loading project…</div>
  if (loadError) return <div className="mx-auto max-w-[1160px] px-5 py-20" role="alert">{loadError} <Link className="text-neon underline" to="/projects">Back to projects</Link></div>
  if (!project) return <div className="mx-auto max-w-[1160px] px-5 py-20">Project not found. <Link className="text-neon underline" to="/projects">Back to projects</Link></div>

  const p = project
  const amt = parseAmount(amount || String(p.minInvest))

  const start = () => {
    if (!user) return navigate('/login')
    if (user.role !== 'client') return setErr('Sign in with an investor account to invest.')
    if (user.kyc !== 'approved') return setErr('Complete identity verification before you invest.')
    if (p.status !== 'Open') return setErr('This project is not open for investment.')
    if (!Number.isFinite(amt) || amt < p.minInvest) return setErr(`Minimum is ${money(p.minInvest)}.`)
    if (amt > cash) return setErr('Amount exceeds your available balance. Deposit funds first.')
    setErr('')
    setOpen(true)
  }

  const panel = (
    <div className="card border-neon/20 bg-surface p-6 shadow-elevated">
      <h2 className="text-lg font-bold text-ink">Invest in this project</h2>
      <p className="mt-1 text-xs text-muted">Review disclosures and allocate from your verified balance.</p>
      <Field label="Allocation amount (USD)" htmlFor="amt" error={err}>
        <input id="amt" inputMode="decimal" className="input font-mono" placeholder={String(p.minInvest)} value={amount} onChange={(e) => setAmount(e.target.value)} />
      </Field>
      <div className="fine">
        {user?.role === 'client' ? `${isSupabaseConfigured ? 'Test balance' : 'Available'}: ${money(cash)} · ` : ''}
        Minimum: {money(p.minInvest)}
      </div>
      <Scenarios amount={amt} />
      {isSupabaseConfigured && <p className="fine mt-2">Investments use test balance only; no payment is processed.</p>}
      <Button block onClick={start}>{user ? 'Review & continue' : 'Sign in to invest'}</Button>
      {user?.role === 'client' && cash < p.minInvest && (
        <Link to="/app/deposit" className="mt-3 block text-center text-sm font-semibold text-neon hover:underline">
          Deposit funds first →
        </Link>
      )}
    </div>
  )

  return (
    <div className="mx-auto max-w-[1160px] px-5 pb-28 pt-8 md:pt-10">
      <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-neon">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All projects
      </Link>

      <div className="mt-5 grid items-start gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-neon">
              <CategoryIcon category={p.category} projectId={p.id} />
            </div>
            <Tag>{p.category}</Tag>
            <Tag tone={riskTone(p.risk)}>{p.risk} risk</Tag>
            <Tag tone={p.status === 'Open' ? 'ok' : 'warn'}>{p.status}</Tag>
          </div>
          <h1 className="mt-3 text-[clamp(1.9rem,4.5vw,2.75rem)] font-extrabold leading-tight text-ink">{p.name}</h1>
          <p className="mt-2.5 text-base leading-relaxed text-muted">{p.description}</p>

          <div className="my-6 grid grid-cols-2 gap-3.5 md:grid-cols-4">
            {[
              ['Target return', p.targetReturn, true],
              ['Term', p.term, false],
              ['Minimum', money(p.minInvest), false],
              ['Funded', `${p.raisedPct}%`, false],
            ].map(([k, v, g]) => (
              <div key={String(k)} className="card p-4">
                <div className="text-xs text-muted">{k}</div>
                <div className={cx('mt-1 font-head text-lg font-bold tabular-nums', g && 'text-neon')}>{v}</div>
              </div>
            ))}
          </div>

          <div className="mb-6 flex gap-1 overflow-x-auto border-b border-line" role="tablist">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={cx(
                  'whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition',
                  tab === t ? 'border-neon text-neon' : 'border-transparent text-muted hover:text-ink',
                )}
              >
                {t}
              </button>
            ))}
          </div>

          {tab === 'Overview' && (
            <>
              <div className="card space-y-3 text-sm">
                {[
                  ['Fees', p.fees],
                  ['Exit terms', p.exit],
                  ['Funding goal', p.goal],
                  ['Last valuation update', p.lastValuation],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-line pb-2.5 text-muted last:border-0 last:pb-0">
                    <span>{k}</span>
                    <b className="text-right font-medium text-ink">{v}</b>
                  </div>
                ))}
                <div className="pt-2">
                  <div className="mb-1.5 flex justify-between text-xs text-muted">
                    <span>Round progress</span>
                    <span className="font-semibold text-ink">{p.raisedPct}% of {p.goal}</span>
                  </div>
                  <Progress value={p.raisedPct} />
                </div>
              </div>
              <p className="fine mt-3">
                Target returns are the company’s objectives based on its assumptions. They are not guaranteed and actual results may be lower, including a loss of capital.
              </p>
            </>
          )}

          {tab === 'Documents' && (
            <div className="card divide-y divide-line">
              {DOCS.map((d) => (
                <div key={d.title} className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                  <div className="flex items-start gap-3">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-soft text-neon">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-ink">{d.title}</div>
                      <div className="fine">{d.kind} · Sample prototype brief</div>
                    </div>
                  </div>
                  <Button type="button" variant="ghost" className="!px-4 !py-1.5 text-xs" onClick={() => setPreviewDoc(d)}>
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    Preview
                  </Button>
                </div>
              ))}
              <p className="fine pt-3.5">Attach verified legal offering PDFs before production launch.</p>
            </div>
          )}

          {tab === 'Updates' && (
            <div className="card">
              <ul className="border-l-2 border-line pl-5 text-sm text-muted">
                {[
                  ['Funding open', 'Round opened to identity-verified investors.', true],
                  ['Due diligence complete', 'Legal structure, fee schedule, and risk summary reviewed.', true],
                  ['Next milestone', 'Round close and capital deployment update.', false],
                ].map(([t, d, done]) => (
                  <li key={String(t)} className="relative pb-6 last:pb-0">
                    <span className={cx('absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2', done ? 'border-neon bg-neon' : 'border-line bg-surface')} />
                    <b className="block text-ink">{t}</b>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === 'Risks' && (
            <div className="space-y-3">
              {[...p.risks, { title: 'Total capital loss', text: 'You may lose some or all of the money you invest.' }].map((r) => (
                <div key={r.title} className="flex items-start gap-3 rounded-2xl border border-danger/25 bg-danger/5 p-4 text-sm text-muted">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-danger" aria-hidden="true" />
                  <div>
                    <b className="block text-ink">{r.title}</b>
                    {r.text}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="hidden lg:sticky lg:top-24 lg:block">{panel}</aside>
      </div>

      <div className="mt-8 lg:hidden">{panel}</div>
      <InvestModal open={open} onClose={() => setOpen(false)} project={p} amount={amt} />

      <Modal open={!!previewDoc} onClose={() => setPreviewDoc(null)} wide>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neon">
          <FileText className="h-4 w-4" />
          {previewDoc?.kind}
        </div>
        <h2 className="mt-1 text-xl font-bold text-ink">{previewDoc?.title} — {p.name}</h2>
        <div className="mt-4 space-y-3 rounded-2xl border border-line bg-bg p-5 text-sm leading-relaxed text-muted">
          <p>{previewDoc?.summary}</p>
          <div className="grid gap-2 border-t border-line pt-3 text-xs">
            <div className="flex justify-between"><span>Asset category</span><b className="text-ink">{p.category}</b></div>
            <div className="flex justify-between"><span>Management &amp; fee terms</span><b className="text-ink">{p.fees}</b></div>
            <div className="flex justify-between"><span>Exit / liquidity terms</span><b className="text-ink">{p.exit}</b></div>
            <div className="flex justify-between"><span>Last valuation date</span><b className="text-ink">{p.lastValuation}</b></div>
          </div>
          <p className="fine border-t border-line pt-3">
            Prototype notice: this is a structured summary view. Replace with audited PDF offering documentation prior to live capital raising.
          </p>
        </div>
        <Button block onClick={() => setPreviewDoc(null)}>Close preview</Button>
      </Modal>
    </div>
  )
}

function InvestModal({ open, onClose, project: p, amount }: { open: boolean; onClose: () => void; project: Project; amount: number }) {
  const navigate = useNavigate()
  const toast = useToast()
  const [c, setC] = useState([false, false, false, false])
  const [ref, setRef] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const close = () => {
    setRef('')
    setC([false, false, false, false])
    setErr('')
    onClose()
  }
  const confirm = async () => {
    if (!c.every(Boolean)) return setErr('Please confirm all statements to continue.')
    setBusy(true)
    try {
      setRef(await wallet.invest(p.id, amount))
      toast('Investment confirmed')
    } catch (x) {
      setErr(x instanceof ApiError ? x.message : 'Something went wrong.')
    } finally {
      setBusy(false)
    }
  }
  const statements = [
    'I have read the project documents and risk disclosure.',
    'I understand I may lose some or all of this investment and that returns are not guaranteed.',
    `I understand the exit terms: ${p.exit.toLowerCase()}.`,
    'I am investing money I can afford to lose.',
  ]
  return (
    <Modal open={open} onClose={close}>
      {ref ? (
        <div className="text-center">
          <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-neon text-white shadow-glow">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-bold">Investment confirmed</h2>
          <p className="mt-2 text-sm text-muted">{money(amount)} in {p.name} is confirmed and now visible in your portfolio.</p>
          <div className="fine mt-2 font-mono">Reference: {ref}</div>
          <Button block onClick={() => { close(); navigate('/app/investments') }}>View my investments</Button>
        </div>
      ) : (
        <>
          <h2 className="text-xl font-bold">Review your investment</h2>
          <dl className="mt-3 rounded-2xl border border-line bg-bg px-4 py-1 text-sm">
            {[
              ['Project', p.name],
              ['Amount', money(amount)],
              ['Term', p.term],
              ['Fees', p.fees],
              ['Exit', p.exit],
              ['Paid from', isSupabaseConfigured ? 'Test balance' : 'Available balance'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-line py-2.5 last:border-0">
                <dt className="text-muted">{k}</dt>
                <dd className="max-w-[60%] text-right font-medium text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          {statements.map((s, i) => (
            <Check key={s} checked={c[i]} onChange={(v) => setC(c.map((x, j) => (j === i ? v : x)))}>
              {s}
            </Check>
          ))}
          <div className="err" role="alert">{err}</div>
          <Button block loading={busy} onClick={confirm}>Confirm investment</Button>
          <Button variant="ghost" block className="!mt-3" onClick={close}>Cancel</Button>
        </>
      )}
    </Modal>
  )
}
