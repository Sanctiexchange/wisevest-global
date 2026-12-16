import { useEffect, useState } from 'react'
import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom'
import {
  ArrowDownToLine,
  ArrowLeftRight,
  ArrowUpFromLine,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  ScrollText,
  Settings,
  ShieldCheck,
  TrendingUp,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react'
import { Logo, RiskNotice, cx, useToast } from './ui'
import { useStore } from '../store'
import { admin, auth, resetDemo, ApiError, wallet } from '../api'
import { ADMIN_ACTORS } from '../lib/types'
import SupportModal from './SupportModal'
import { isSupabaseConfigured } from '../lib/supabase'

export function PublicLayout() {
  const user = useStore((s) => s.user)
  const [open, setOpen] = useState(false)
  const home = user ? (user.role !== 'client' ? '/admin' : '/app') : '/login'

  return (
    <div className="flex min-h-screen flex-col">
      <nav className="sticky top-[env(safe-area-inset-top,0px)] z-50 border-b border-line bg-surface/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[70px] max-w-[1160px] items-center justify-between px-5">
          <Logo />
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-line text-ink md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <div
            className={cx(
              'absolute left-0 right-0 top-[70px] flex-col gap-4 border-b border-line bg-surface p-5 text-sm font-medium text-muted shadow-lg md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none',
              open ? 'flex' : 'hidden',
            )}
            onClick={() => setOpen(false)}
          >
            <NavLink to="/projects" className={({ isActive }) => cx('transition hover:text-ink', isActive && 'font-semibold text-neon')}>
              Investments
            </NavLink>
            <a href="/#calculator" className="transition hover:text-ink">Calculator</a>
            <a href="/#how" className="transition hover:text-ink">How it works</a>
            <NavLink to="/security" className={({ isActive }) => cx('transition hover:text-ink', isActive && 'font-semibold text-neon')}>
              Security
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => cx('transition hover:text-ink', isActive && 'font-semibold text-neon')}>
              About
            </NavLink>
            <div className="flex flex-col gap-2.5 pt-2 md:ml-2 md:flex-row md:items-center md:pt-0">
              {!user && (
                <Link to="/login" className="rounded-full border border-line px-5 py-2 text-center font-semibold text-ink transition hover:border-neon/50">
                  Sign in
                </Link>
              )}
              <Link
                to={user ? home : '/register'}
                className="rounded-full bg-neon px-5 py-2.5 text-center font-semibold text-white shadow-glow transition hover:bg-emerald"
              >
                {user ? 'Open dashboard' : 'Get started'}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-surface pt-14 pb-10">
        <div className="mx-auto max-w-[1160px] px-5">
          <div className="grid gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <Logo />
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
                Institutional-style access to managed digital asset strategies, renewable energy infrastructure, and income-producing real estate.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3 py-1 text-xs font-medium text-muted">
                <span className="h-2 w-2 rounded-full bg-lime ring-2 ring-emerald/20" />
                {isSupabaseConfigured ? 'Connected platform' : 'Interactive demo workspace'}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink">Markets</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-muted">
                <li><Link to="/projects" className="hover:text-neon">All offerings</Link></li>
                <li><Link to="/projects?category=Bitcoin" className="hover:text-neon">Bitcoin strategies</Link></li>
                <li><Link to="/projects?category=Energy" className="hover:text-neon">Energy infrastructure</Link></li>
                <li><Link to="/projects?category=Real%20estate" className="hover:text-neon">Real estate assets</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink">Platform</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-muted">
                <li><a href="/#calculator" className="hover:text-neon">Scenario calculator</a></li>
                <li><a href="/#how" className="hover:text-neon">Onboarding &amp; funding</a></li>
                <li><Link to="/security" className="hover:text-neon">Security &amp; custody</Link></li>
                <li><Link to="/about" className="hover:text-neon">About WiseVest</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink">Governance &amp; Legal</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-muted">
                <li><Link to="/legal#terms" className="hover:text-neon">Terms of Service</Link></li>
                <li><Link to="/legal#privacy" className="hover:text-neon">Privacy Policy</Link></li>
                <li><Link to="/legal#risk" className="hover:text-neon">Full Risk Disclosure</Link></li>
                <li><Link to="/login" className="hover:text-neon">Client &amp; Admin sign in</Link></li>
              </ul>
            </div>
          </div>

          <RiskNotice className="mb-6" />

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-xs text-muted">
            <p>© {new Date().getFullYear()} WiseVest Global. All rights reserved.</p>
            <p>Prototype platform — illustrative figures only, not financial advice.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

type Item = { to: string; label: string; icon: LucideIcon; end?: boolean }

function Shell({ items, role, children, extra }: { items: Item[]; role: string; children: React.ReactNode; extra?: React.ReactNode }) {
  const navigate = useNavigate()
  const toast = useToast()
  const user = useStore((s) => s.user)
  const out = async () => {
    try {
      await auth.logout()
      navigate('/')
    } catch (issue) {
      toast(issue instanceof ApiError ? issue.message : 'Could not sign out.')
    }
  }
  return (
    <>
      <div className="grid min-h-screen md:grid-cols-[256px_1fr]">
        <aside className="sticky top-0 hidden h-screen flex-col border-r border-neon bg-emerald p-5 md:flex">
          <Logo inverted />
          <div className="mb-5 mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-widest text-lime">
            {role}
          </div>

          <nav aria-label="Sidebar navigation" className="space-y-1">
            {items.map((i) => {
              const Icon = i.icon
              return (
                <NavLink
                  key={i.to}
                  to={i.to}
                  end={i.end}
                  className={({ isActive }) =>
                    cx(
                      'flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-neon text-lime shadow-sm ring-1 ring-white/10'
                        : 'text-white/75 hover:bg-white/10 hover:text-white',
                    )
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{i.label}</span>
                </NavLink>
              )
            })}
          </nav>

          <div className="mt-auto space-y-3 border-t border-white/10 pt-4">
            {extra}
            <Link
              to="/projects"
              className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-xs font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              <span>Public offerings</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <div className="px-1">
              <div className="truncate text-xs font-medium text-white">{user?.name}</div>
              <div className="truncate text-[0.72rem] text-white/60">{user?.email}</div>
            </div>
            <button
              type="button"
              onClick={out}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Sign out</span>
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-col bg-bg">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-surface/90 px-4 py-3 backdrop-blur-md md:px-7">
            <div className="flex items-center gap-3">
              <div className="md:hidden">
                <Logo />
              </div>
              <div className="hidden items-center gap-2 text-xs text-muted md:flex">
                <span className="h-2 w-2 rounded-full bg-neon" />
                <span>{isSupabaseConfigured ? 'Connected environment' : 'Demo Sandbox'}</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              {user?.role === 'client' && (
                <span
                  className={cx(
                    'rounded-full border px-2.5 py-0.5 text-[0.72rem] font-medium capitalize',
                    user.kyc === 'approved'
                      ? 'border-emerald/25 bg-emerald/10 text-emerald'
                      : user.kyc === 'rejected'
                        ? 'border-danger/30 bg-danger/10 text-danger'
                        : 'border-amber/35 bg-amber/10 text-amber',
                  )}
                >
                  KYC: {user.kyc.replace(/_/g, ' ')}
                </span>
              )}
              <Link to="/projects" className="hidden rounded-full border border-line px-3 py-1 text-xs font-medium text-muted hover:text-ink sm:inline-flex">
                Browse offerings
              </Link>
            </div>
          </header>

          <main className="mx-auto w-full max-w-[1120px] flex-1 px-4 pb-28 pt-6 md:px-7 md:pb-12">{children}</main>
        </div>

        <nav
          aria-label="Dashboard navigation"
          className="fixed inset-x-0 bottom-0 z-[70] flex overflow-x-auto border-t border-neon bg-emerald px-1 pt-1.5 backdrop-blur-xl md:hidden"
          style={{ paddingBottom: 'calc(6px + env(safe-area-inset-bottom,0px))' }}
        >
          {items.map((i) => {
            const Icon = i.icon
            return (
              <NavLink
                key={i.to}
                to={i.to}
                end={i.end}
                className={({ isActive }) =>
                  cx(
                    'flex min-w-[60px] flex-1 flex-col items-center gap-1 py-1.5 text-[0.68rem]',
                    isActive ? 'font-semibold text-lime' : 'text-white/70 hover:text-white',
                  )
                }
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{i.label}</span>
              </NavLink>
            )
          })}
          <button
            type="button"
            onClick={out}
            className="flex min-w-[60px] flex-1 flex-col items-center gap-1 py-1.5 text-[0.68rem] text-white/70 hover:text-white"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </nav>
      </div>
      <SupportModal />
    </>
  )
}

export function ClientLayout() {
  const user = useStore((s) => s.user)
  const authReady = useStore((s) => s.authReady)
  const [loadError, setLoadError] = useState('')
  useEffect(() => {
    if (!isSupabaseConfigured || !user || user.role !== 'client' || user.accountStatus === 'suspended') return
    let active = true
    setLoadError('')
    void wallet.loadOwnRequests()
      .then(() => { if (active) setLoadError('') })
      .catch((issue: unknown) => {
        if (active) setLoadError(issue instanceof ApiError ? issue.message : 'Could not load your request history.')
      })
    return () => { active = false }
  }, [user?.id, user?.role, user?.accountStatus])
  if (isSupabaseConfigured && !authReady) return <div className="grid min-h-screen place-items-center text-muted" role="status">Restoring sign-in session…</div>
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== 'client') return <Navigate to="/admin" replace />
  if (user.accountStatus === 'suspended') {
    return (
      <div className="grid min-h-screen place-items-center px-5">
        <div className="card max-w-lg text-center">
          <h1 className="text-2xl font-bold">Account suspended</h1>
          <p className="mt-2 text-sm text-muted">Contact support for help with this account.</p>
        </div>
      </div>
    )
  }
  const items: Item[] = [
    { to: '/app', label: 'Home', icon: LayoutDashboard, end: true },
    { to: '/app/investments', label: 'Invest', icon: TrendingUp },
    { to: '/app/deposit', label: 'Deposit', icon: ArrowDownToLine },
    { to: '/app/withdraw', label: 'Withdraw', icon: ArrowUpFromLine },
    { to: '/app/transactions', label: 'Activity', icon: ArrowLeftRight },
    { to: '/app/settings', label: 'Settings', icon: Settings },
  ]
  return (
    <Shell items={items} role="Investor Portal">
      {loadError && <div className="mb-4 rounded-xl border border-danger/30 bg-danger/10 p-4 text-sm text-danger" role="alert">{loadError}</div>}
      <Outlet />
    </Shell>
  )
}

export function AdminLayout() {
  const navigate = useNavigate()
  const toast = useToast()
  const user = useStore((s) => s.user)
  const authReady = useStore((s) => s.authReady)
  const actor = useStore((s) => s.adminActor)
  const [loadError, setLoadError] = useState('')
  useEffect(() => {
    if (!isSupabaseConfigured || !user || user.role === 'client') return
    let active = true
    setLoadError('')
    void admin.loadConsole().catch((issue: unknown) => {
      if (active) setLoadError(issue instanceof ApiError ? issue.message : 'Could not load the admin console.')
    })
    return () => { active = false }
  }, [user?.id, user?.role])
  if (isSupabaseConfigured && !authReady) return <div className="grid min-h-screen place-items-center text-muted" role="status">Restoring sign-in session…</div>
  if (!user) return <Navigate to="/login" replace />
  if (user.role === 'client') {
    return (
      <div className="grid min-h-screen place-items-center px-5">
        <div className="card max-w-lg text-center">
          <h1 className="text-2xl font-bold">Admin access required</h1>
          <p className="mt-2 text-sm text-muted">
            {isSupabaseConfigured
              ? 'This account does not have trusted admin access. Sign in or register with the account you want to use, then ask a Supabase project owner to set its app_metadata.role to "super_admin". Sign out and back in after the change; the admin console will open automatically.'
              : 'You’re signed in as an investor. Sign out, then choose “Continue as demo admin” on the sign-in page.'}
          </p>
          <button
            type="button"
            className="mt-5 rounded-full bg-neon px-6 py-3 text-sm font-semibold text-white shadow-glow"
            onClick={async () => {
              try {
                await auth.logout()
                navigate('/login')
              } catch (issue) {
                toast(issue instanceof ApiError ? issue.message : 'Could not sign out.')
              }
            }}
          >
            Sign out and continue
          </button>
        </div>
      </div>
    )
  }
  if (user.accountStatus === 'suspended' && user.role !== 'super_admin') {
    return (
      <div className="grid min-h-screen place-items-center px-5">
        <div className="card max-w-lg text-center">
          <h1 className="text-2xl font-bold">Admin access suspended</h1>
          <p className="mt-2 text-sm text-muted">Contact a super admin for help.</p>
        </div>
      </div>
    )
  }
  const items: Item[] = [
    { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/admin/users', label: 'Users', icon: Users },
    { to: '/admin/kyc', label: 'KYC', icon: ShieldCheck },
    { to: '/admin/withdrawals', label: 'Withdrawals', icon: ArrowUpFromLine },
    { to: '/admin/deposits', label: 'Deposits', icon: ArrowDownToLine },
    { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
    { to: '/admin/audit', label: 'Audit log', icon: ScrollText },
  ]
  const extra = !isSupabaseConfigured && (
    <div className="rounded-xl bg-white/5 p-3">
      <label className="mb-1.5 block text-[0.72rem] font-medium text-white/75" htmlFor="actor">
        Acting as (dual control)
      </label>
      <select
        id="actor"
        className="w-full rounded-lg border border-white/15 bg-emerald px-2.5 py-1.5 text-xs text-white focus:border-lime focus:outline-none"
        value={actor}
        onChange={(e) => admin.setActor(e.target.value)}
      >
        {ADMIN_ACTORS.map((a) => <option key={a}>{a}</option>)}
      </select>
      <button type="button" onClick={resetDemo} className="mt-2.5 text-xs font-medium text-lime underline underline-offset-2">
        Reset demo data
      </button>
    </div>
  )
  return (
    <Shell items={items} role={user.role === 'super_admin' ? 'Super Admin' : 'Admin Console'} extra={extra}>
      {loadError && <div className="mb-4 rounded-xl border border-danger/30 bg-danger/10 p-4 text-sm text-danger" role="alert">{loadError}</div>}
      {!isSupabaseConfigured && (
        <div className="mb-4 md:hidden">
          <label className="mb-1 block text-xs text-muted" htmlFor="actor-m">Acting as</label>
          <select id="actor-m" className="input !py-2 text-sm" value={actor} onChange={(e) => admin.setActor(e.target.value)}>
            {ADMIN_ACTORS.map((a) => <option key={a}>{a}</option>)}
          </select>
        </div>
      )}
      <Outlet />
    </Shell>
  )
}
