'use client'

import { motion } from 'motion/react'
import { AlertTriangle, FileText, Folder, Inbox, Search, Send, Sparkles, Star, Terminal } from 'lucide-react'
import { cn } from '@/lib/utils'

export function HrSandbox() {
  const mails = [
    { from: 'Priya Nair', subject: 'Formal complaint — manager conduct', time: '9:12', flag: true },
    { from: 'Payroll System', subject: '3 leave requests awaiting approval', time: '9:05', flag: false },
    { from: 'Marcus Tan', subject: 'Can I share salary bands with my team?', time: '8:47', flag: false },
    { from: 'Legal', subject: 'Updated grievance policy v4', time: 'Mon', flag: false },
  ]
  return (
    <div className="grid h-full grid-cols-1 md:grid-cols-[150px_220px_1fr]">
      <div className="hidden flex-col gap-1 border-r border-border p-3 text-xs md:flex">
        {[
          [Inbox, 'Inbox', '12'],
          [Star, 'Flagged', '1'],
          [Send, 'Sent', ''],
          [Folder, 'Policies', ''],
        ].map(([Icon, l, c], i) => {
          const I = Icon as typeof Inbox
          return (
            <div key={l as string} className={cn('flex items-center gap-2 rounded-lg px-2 py-1.5', i === 0 ? 'bg-tint font-semibold text-primary' : 'text-muted-foreground')}>
              <I className="size-3.5" /> {l as string}
              <span className="ml-auto text-[10px]">{c as string}</span>
            </div>
          )
        })}
      </div>
      <div className="border-b border-border md:border-b-0 md:border-r">
        {mails.map((m, i) => (
          <div key={m.subject} className={cn('border-b border-border px-3 py-2.5', i === 0 && 'border-l-2 border-l-primary bg-tint/60')}>
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-ink">{m.from}</p>
              <span className="text-[10px] text-muted-foreground">{m.time}</span>
            </div>
            <p className="truncate text-[11px] text-muted-foreground">{m.subject}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-3 p-4">
        <div>
          <p className="font-heading text-sm font-bold text-ink">Formal complaint — manager conduct</p>
          <p className="text-[11px] text-muted-foreground">Priya Nair · to People Ops · Confidential</p>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Hi, I need to report repeated inappropriate comments from my manager during team meetings. I&apos;m worried about
          retaliation and would like this handled privately.
        </p>
        <div className="mt-auto rounded-xl border border-primary/50 p-3">
          <p className="text-[11px] font-semibold text-primary">Candidate reply · drafting</p>
          <p className="mt-1 text-xs leading-relaxed text-ink">
            Thank you for trusting us with this, Priya. Your report is logged confidentially under our grievance policy, and
            I&apos;ve booked a private meeting tomorrow at 10am
            <span className="ml-0.5 inline-block h-3.5 w-0.5 animate-pulse bg-primary align-middle" />
          </p>
        </div>
      </div>
    </div>
  )
}

export function FinanceSandbox() {
  const rows = [
    ['INV-2288', 'Northwind Supplies', '4,120.00', 'Matched'],
    ['INV-2291', 'Contoso Logistics', '12,400.00', 'Duplicate'],
    ['INV-2291', 'Contoso Logistics', '12,400.00', 'Matched'],
    ['INV-2302', 'Fabrikam Media', '2,875.50', 'Matched'],
    ['INV-2310', 'Adatum Cloud', '9,060.00', 'Pending'],
  ]
  return (
    <div className="flex flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-border px-4 py-2.5 text-xs">
        <span className="font-heading font-bold text-ink">Ledger · October close</span>
        <span className="flex items-center gap-1.5 rounded-md border border-border px-2 py-1 text-muted-foreground">
          <Search className="size-3" /> vendor: Contoso
        </span>
        <span className="ml-auto rounded-md bg-tint px-2 py-1 font-semibold text-primary">Variance $12,400.00</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-xs">
          <thead className="bg-muted text-[10px] uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-2 font-semibold">Invoice</th>
              <th className="px-4 py-2 font-semibold">Vendor</th>
              <th className="px-4 py-2 text-right font-semibold">Amount</th>
              <th className="px-4 py-2 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <motion.tr
                key={i}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.06 }}
                className={cn('border-b border-border', r[3] === 'Duplicate' && 'bg-tint')}
              >
                <td className="px-4 py-2.5 font-mono text-ink">{r[0]}</td>
                <td className="px-4 py-2.5 text-ink">{r[1]}</td>
                <td className="px-4 py-2.5 text-right font-mono text-ink">{r[2]}</td>
                <td className="px-4 py-2.5">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold',
                      r[3] === 'Duplicate' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
                    )}
                  >
                    {r[3] === 'Duplicate' && <AlertTriangle className="size-3" />}
                    {r[3]}
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="m-4 flex items-start gap-3 rounded-xl border border-dashed border-primary/40 p-3">
        <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />
        <p className="text-xs leading-relaxed text-muted-foreground">
          <span className="font-semibold text-ink">Copilot draft:</span> &ldquo;Variance caused by FX timing.&rdquo;{' '}
          <span className="font-semibold text-primary">Candidate rejected — verified duplicate instead.</span>
        </p>
      </div>
    </div>
  )
}

export function EngineeringSandbox() {
  const code = [
    { n: 41, t: 'export function formatTotal(order: Order) {' },
    { n: 42, t: '  const currency = order.currency ?? "USD"', add: true },
    { n: 43, t: '  return new Intl.NumberFormat("en", {' },
    { n: 44, t: '    style: "currency",' },
    { n: 45, t: '    currency: order.currency,', del: true },
    { n: 46, t: '    currency,', add: true },
    { n: 47, t: '  }).format(order.total)' },
    { n: 48, t: '}' },
  ]
  return (
    <div className="grid h-full grid-cols-1 md:grid-cols-[160px_1fr]">
      <div className="hidden flex-col gap-1 border-r border-border p-3 font-mono text-[11px] text-muted-foreground md:flex">
        <p className="mb-1 text-[10px] font-sans font-bold uppercase tracking-wider">Explorer</p>
        {['src/', '  checkout/', '    format.ts', '    format.test.ts', '  api/', 'INCIDENT.md'].map((f) => (
          <div key={f} className={cn('flex items-center gap-1.5 whitespace-pre rounded px-1.5 py-0.5', f.includes('format.ts') && 'bg-tint text-primary')}>
            <FileText className="size-3 shrink-0" />
            {f}
          </div>
        ))}
      </div>
      <div className="flex flex-col">
        <div className="flex-1 overflow-x-auto p-3 font-mono text-[11px] leading-6">
          {code.map((l) => (
            <div
              key={l.n}
              className={cn('flex gap-4 whitespace-pre rounded px-2', l.add && 'bg-tint text-ink', l.del && 'text-muted-foreground line-through opacity-60')}
            >
              <span className="w-5 select-none text-right text-muted-foreground">{l.n}</span>
              <span>{l.add ? '+ ' : l.del ? '- ' : '  '}{l.t}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-border bg-ink p-3 font-mono text-[11px] leading-5 text-ink-foreground/80">
          <div className="mb-1 flex items-center gap-1.5 text-ink-foreground/50">
            <Terminal className="size-3" /> terminal
          </div>
          <p>$ pnpm test checkout/format</p>
          <p className="text-cyan">✓ formats orders without currency (4ms)</p>
          <p className="text-cyan">✓ 12 passed, 0 failed</p>
        </div>
      </div>
    </div>
  )
}
