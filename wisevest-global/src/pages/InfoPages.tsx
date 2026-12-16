import { Link } from 'react-router-dom'
import { CheckCircle2, FileCheck2, Globe2, Lock, Scale, ShieldAlert, ShieldCheck, Users } from 'lucide-react'
import { RiskNotice } from '../components/ui'

export function AboutPage() {
  return (
    <div className="mx-auto max-w-[1040px] px-5 py-14 md:py-20">
      <span className="text-xs font-bold uppercase tracking-widest text-neon">About WiseVest Global</span>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">
        Institutional discipline for <span className="text-neon">multi-asset project investing.</span>
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        WiseVest Global is designed to bridge digital settlement speed with transparent, documented exposure to real-world infrastructure, property, and rules-based digital asset strategies.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[
          {
            icon: Globe2,
            title: 'Global investor access',
            text: 'Built for verified participants worldwide with multi-currency stablecoin & Bitcoin funding rails.',
          },
          {
            icon: Scale,
            title: 'Governance first',
            text: 'Every project begins in draft status and opens only after fee, exit, and risk disclosures are documented.',
          },
          {
            icon: Users,
            title: 'Clear role separation',
            text: 'Investor accounts, operations administrators, and super-admins operate under strict permission boundaries.',
          },
        ].map((item) => {
          const Icon = item.icon
          return (
            <div key={item.title} className="card p-6">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-neon">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-lg font-bold">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </div>
          )
        })}
      </div>

      <div className="card mt-10 p-7 md:p-9">
        <h2 className="text-xl font-bold">Platform architecture &amp; prototype scope</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          WiseVest Global combines a public investor marketplace, an authenticated client portal, and a compliance review console. When configured with Supabase, authentication, project records, KYC document storage, investment allocations, and audit logs persist in Postgres with row-level security. Without external keys, a full interactive sandbox runs locally in the browser.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/projects" className="rounded-full bg-neon px-6 py-2.5 text-sm font-semibold text-white shadow-glow">
            Explore projects
          </Link>
          <Link to="/security" className="rounded-full border border-line px-6 py-2.5 text-sm font-semibold text-ink hover:border-neon">
            Review security controls
          </Link>
        </div>
      </div>
    </div>
  )
}

export function SecurityPage() {
  const controls = [
    {
      icon: ShieldCheck,
      title: 'Mandatory KYC & Sanctions Screening',
      desc: 'Deposits, investments, and withdrawals are gated behind identity verification. Admins inspect submitted government IDs and selfies via short-lived private links.',
    },
    {
      icon: Lock,
      title: 'TOTP Two-Factor Authentication',
      desc: 'Withdrawal requests require verified two-factor authentication (TOTP) to protect balances against unauthorized account access.',
    },
    {
      icon: FileCheck2,
      title: 'Dual-Control Large Withdrawals',
      desc: 'Any withdrawal exceeding $10,000 requires independent sign-off from two separate administrators before authorization is recorded.',
    },
    {
      icon: ShieldAlert,
      title: 'Append-Only Operational Audit Trail',
      desc: 'Every KYC decision, deposit verification, balance credit, project status update, valuation adjustment, and withdrawal action is logged with actor, timestamp, and reason.',
    },
  ]

  return (
    <div className="mx-auto max-w-[1040px] px-5 py-14 md:py-20">
      <span className="text-xs font-bold uppercase tracking-widest text-neon">Security &amp; Compliance</span>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-5xl">
        Built around <span className="text-neon">verifiable controls.</span>
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
        Financial software requires defense-in-depth across onboarding, custody verification, transaction review, and administrative operations.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {controls.map((c) => {
          const Icon = c.icon
          return (
            <div key={c.title} className="card p-7">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-soft text-neon">
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="mt-4 text-lg font-bold">{c.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.desc}</p>
            </div>
          )
        })}
      </div>

      <div className="mt-10 rounded-3xl bg-emerald p-8 text-white">
        <h2 className="text-xl font-bold">Compliance checklist modeled in WiseVest</h2>
        <ul className="mt-4 grid gap-3 text-sm text-white/85 md:grid-cols-2">
          {[
            'No deposit, investment, or payout permitted prior to KYC approval',
            'Deposit credits require required confirmation / admin verification',
            'Project valuations require a documented source note',
            'Investors can log transaction disputes and export CSV statements',
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export function LegalPage() {
  return (
    <div className="mx-auto max-w-[860px] px-5 py-14 md:py-20">
      <span className="text-xs font-bold uppercase tracking-widest text-neon">Legal &amp; Disclosures</span>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">Governance, Terms &amp; Risk Disclosure</h1>
      <p className="mt-3 text-sm text-muted">Last updated: 2026 · Prototype documentation</p>

      <div className="mt-8 space-y-8">
        <section id="risk" className="card scroll-mt-24 p-7">
          <h2 className="text-xl font-bold">Full Risk Disclosure</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Investing in digital assets, energy infrastructure projects, and real estate developments involves substantial risk, including the possible loss of principal. Target returns shown on WiseVest Global are internal objectives based on offering assumptions and are not guaranteed. Past or modeled performance does not guarantee future results.
          </p>
        </section>

        <section id="terms" className="card scroll-mt-24 p-7">
          <h2 className="text-xl font-bold">Terms of Service</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Access to WiseVest Global investment flows is restricted to verified accounts that pass identity and compliance review. This repository operates as a product prototype: no real payment rails, bank transfers, or custody settlements are executed through this interface.
          </p>
        </section>

        <section id="privacy" className="card scroll-mt-24 p-7">
          <h2 className="text-xl font-bold">Privacy Policy</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Identity documents and selfies submitted in demo mode remain strictly in your local browser session and are never transmitted externally. When connected to Supabase, files are stored in a private bucket accessible only via time-limited signed URLs for compliance review.
          </p>
        </section>
      </div>

      <RiskNotice className="mt-8" />
    </div>
  )
}
