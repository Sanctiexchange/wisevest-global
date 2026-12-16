import { createContext, useCallback, useContext, useEffect, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { ArrowLeft, Bitcoin, Building2, CheckCircle2, Cpu, Home, Loader2, ShieldAlert, Sun, X, Zap } from 'lucide-react'
import type { Category } from '../lib/types'

export const cx = (...c: ClassValue[]) => twMerge(clsx(c))

export function Logo({
  to = '/',
  className,
  inverted = false,
}: {
  to?: string
  className?: string
  inverted?: boolean
}) {
  return (
    <Link to={to} className={cx('inline-flex items-center gap-2.5 font-head text-lg font-bold tracking-tight', inverted ? 'text-white' : 'text-ink', className)}>
      <span
        className={cx(
          'grid h-8 w-8 place-items-center rounded-xl shadow-sm',
          inverted ? 'bg-lime text-emerald' : 'bg-emerald text-lime',
        )}
        aria-hidden="true"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M4 7L9.5 17L12 12L14.5 17L20 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="5.5" r="1.5" fill="currentColor" />
        </svg>
      </span>
      <span className="flex items-baseline gap-1">
        <span>
          Wise<span className={inverted ? 'text-lime' : 'text-neon'}>Vest</span>
        </span>
        <span className={cx('text-[0.68rem] font-semibold uppercase tracking-widest', inverted ? 'text-white/60' : 'text-muted')}>
          Global
        </span>
      </span>
    </Link>
  )
}

export function CategoryIcon({ category, projectId, className }: { category: Category; projectId?: string; className?: string }) {
  const iconClass = cx('h-5 w-5', className)
  if (projectId === 'btc-m') return <Cpu className={iconClass} />
  if (projectId === 'solar') return <Sun className={iconClass} />
  if (projectId === 'rent') return <Home className={iconClass} />
  if (category === 'Bitcoin') return <Bitcoin className={iconClass} />
  if (category === 'Energy') return <Zap className={iconClass} />
  return <Building2 className={iconClass} />
}

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'danger' | 'accent'
  block?: boolean
  loading?: boolean
}

export function Button({ variant = 'primary', block, loading, className, children, disabled, ...rest }: BtnProps) {
  return (
    <button
      {...rest}
      disabled={disabled || loading}
      className={cx(
        'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.9rem] font-semibold transition duration-150 hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0',
        variant === 'primary' && 'bg-neon text-white shadow-glow hover:bg-emerald',
        variant === 'accent' && 'bg-lime text-emerald shadow-sm hover:brightness-95',
        variant === 'ghost' && 'border border-line bg-surface text-ink hover:border-neon/50 hover:bg-surface2/60',
        variant === 'danger' && 'border border-danger/35 bg-danger/5 text-danger hover:bg-danger/10',
        block && 'mt-5 w-full',
        className,
      )}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {loading ? 'Working…' : children}
    </button>
  )
}

export function Tag({ children, tone = 'default', className }: { children: ReactNode; tone?: 'default' | 'ok' | 'warn' | 'bad'; className?: string }) {
  return (
    <span
      className={cx(
        'mr-1.5 mt-1 inline-flex items-center rounded-full border px-2.5 py-0.5 text-[0.72rem] font-medium',
        tone === 'default' && 'border-neon/20 bg-brand-soft text-neon',
        tone === 'ok' && 'border-emerald/25 bg-emerald/10 text-emerald',
        tone === 'warn' && 'border-amber/35 bg-amber/10 text-amber',
        tone === 'bad' && 'border-danger/30 bg-danger/10 text-danger',
        className,
      )}
    >
      {children}
    </span>
  )
}

export const riskTone = (r: string) => (r === 'High' ? 'bad' : 'warn') as 'bad' | 'warn'

export function Progress({ value }: { value: number }) {
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div className="h-2 overflow-hidden rounded-full bg-surface2" role="progressbar" aria-valuenow={clamped} aria-valuemin={0} aria-valuemax={100}>
      <div className="h-full rounded-full bg-gradient-to-r from-emerald to-neon transition-all duration-300" style={{ width: `${clamped}%` }} />
    </div>
  )
}

export function Field({ label, error, children, htmlFor }: { label: string; error?: string; children: ReactNode; htmlFor?: string }) {
  return (
    <div>
      <label className="lbl" htmlFor={htmlFor}>{label}</label>
      {children}
      <div className="err" role="alert">{error}</div>
    </div>
  )
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  labels,
  disabledOptions = [],
}: {
  options: readonly T[]
  value: T
  onChange: (v: T) => void
  labels?: Record<string, string>
  disabledOptions?: readonly T[]
}) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup">
      {options.map((o) => {
        const disabled = disabledOptions.includes(o)
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={value === o}
            aria-disabled={disabled}
            disabled={disabled}
            onClick={() => onChange(o)}
            className={cx(
              'rounded-xl border px-2.5 py-2.5 text-[0.82rem] font-medium transition',
              disabled
                ? 'cursor-not-allowed border-line bg-surface2/50 text-muted/60'
                : value === o
                  ? 'border-neon bg-brand-soft text-neon ring-1 ring-neon'
                  : 'border-line bg-surface text-muted hover:border-neon/35 hover:text-ink',
            )}
          >
            {labels?.[o] ?? o}
          </button>
        )
      })}
    </div>
  )
}

export function Modal({ open, onClose, children, wide }: { open: boolean; onClose: () => void; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', h)
    return () => document.removeEventListener('keydown', h)
  }, [open, onClose])
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/60 p-4 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        className={cx(
          'max-h-[92vh] w-full overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-elevated',
          wide ? 'max-w-2xl' : 'max-w-md',
        )}
      >
        <div className="-mt-1 mb-3 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back"
            className="grid h-8 w-8 place-items-center rounded-full text-muted transition hover:bg-surface2 hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="grid h-8 w-8 place-items-center rounded-full text-muted transition hover:bg-surface2 hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Check({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-[0.84rem] text-muted">
      <input
        type="checkbox"
        className="mt-0.5 h-[18px] w-[18px] flex-none rounded accent-neon"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>{children}</span>
    </label>
  )
}

/* ---- Toasts ---- */
const ToastCtx = createContext<(m: string) => void>(() => {})
export const useToast = () => useContext(ToastCtx)
export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState('')
  const show = useCallback((m: string) => {
    setMsg(m)
    window.setTimeout(() => setMsg(''), 3000)
  }, [])
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div
        aria-live="polite"
        className={cx(
          'pointer-events-none fixed bottom-24 left-1/2 z-[130] flex -translate-x-1/2 items-center gap-2 rounded-full border border-neon/30 bg-emerald px-5 py-3 text-sm font-medium text-white shadow-elevated transition duration-200 md:bottom-8',
          msg ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
        )}
      >
        <CheckCircle2 className="h-4 w-4 text-lime" aria-hidden="true" />
        <span>{msg}</span>
      </div>
    </ToastCtx.Provider>
  )
}

export function RiskNotice({ className }: { className?: string }) {
  return (
    <div className={cx('flex items-start gap-2.5 rounded-xl border border-line bg-surface2/60 px-4 py-3 text-[0.76rem] leading-relaxed text-muted', className)}>
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
      <p>
        Risk warning: investments, including digital assets, energy infrastructure, and real estate, can lose value and you may lose some or all of your capital. Target returns are objectives, not guarantees. Platform data shown is for evaluation and demonstration purposes.
      </p>
    </div>
  )
}

export function PageTitle({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-ink md:text-[1.75rem]">{title}</h1>
        {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
      </div>
      {action}
    </div>
  )
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="py-10 text-center text-sm text-muted">{children}</div>
}
