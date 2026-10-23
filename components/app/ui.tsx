// components/app/ui.tsx — building blocks shared by every page of the client and admin areas
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { statusLabel, statusTone } from '@/lib/labels';

/* ---------- page header ---------- */

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="font-wide text-2xl leading-tight text-paper sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1.5 max-w-2xl text-[15px] text-white/60">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

/* ---------- panels ---------- */

export function Panel({
  title,
  action,
  children,
  className,
  bodyClassName,
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={cn('flex flex-col rounded-3xl bg-zinc-900 ring-1 ring-white/[0.06]', className)}>
      {(title || action) && (
        <header className="flex items-center justify-between gap-3 px-5 pt-5 sm:px-6">
          {title && <h2 className="font-wide text-base text-paper">{title}</h2>}
          {action && <div className="shrink-0 whitespace-nowrap">{action}</div>}
        </header>
      )}
      <div className={cn('flex flex-1 flex-col p-5 sm:p-6', bodyClassName)}>{children}</div>
    </section>
  );
}

/* ---------- status ---------- */

const TONES = {
  neutral: 'bg-white/[0.07] text-white/70',
  info: 'bg-sky-400/15 text-sky-200',
  progress: 'bg-accent-400/15 text-accent-200',
  success: 'bg-emerald-400/15 text-emerald-200',
  warning: 'bg-amber-400/15 text-amber-200',
  danger: 'bg-red-400/15 text-red-200',
};

export function StatusPill({ status, className }: { status: string; className?: string }) {
  return (
    <span className={cn('inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium', TONES[statusTone(status)], className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {statusLabel(status)}
    </span>
  );
}

/* ---------- figures ---------- */

export function StatTile({ label, value, icon: Icon, hint, href }: { label: string; value: React.ReactNode; icon: LucideIcon; hint?: string; href?: string }) {
  const body = (
    <>
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-300">
          <Icon className="h-5 w-5" />
        </span>
        {hint && <span className="text-xs text-white/45">{hint}</span>}
      </div>
      <p className="font-wide mt-5 text-2xl tabular-nums text-paper sm:text-3xl">{value}</p>
      <p className="mt-1 text-sm text-white/60">{label}</p>
    </>
  );
  const cls = 'flex flex-col rounded-3xl bg-zinc-900 p-5 ring-1 ring-white/[0.06] transition-colors';
  return href ? (
    <Link href={href} className={cn(cls, 'hover:bg-zinc-800')}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

/* ---------- empty states: explain the next step, never a blank box ---------- */

export function EmptyState({
  icon: Icon,
  title,
  text,
  children,
  className,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-1 flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-white/10 px-6 py-10 text-center', className)}>
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-500/15 text-accent-300">
        <Icon className="h-6 w-6" />
      </span>
      <div>
        <p className="font-wide text-base text-paper">{title}</p>
        <p className="mx-auto mt-1.5 max-w-sm text-sm text-white/55">{text}</p>
      </div>
      {children && <div className="flex flex-wrap justify-center gap-2">{children}</div>}
    </div>
  );
}

/* ---------- form fields ---------- */

const control =
  'w-full rounded-xl bg-zinc-950 px-4 py-3 text-[15px] text-paper ring-1 ring-white/10 placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-accent-500 transition-shadow';

export function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-sm font-medium text-white/80">{label}</span>
      {children}
      {hint && <span className="text-xs text-white/45">{hint}</span>}
    </label>
  );
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(control, props.className)} />;
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={4} {...props} className={cn(control, 'resize-y', props.className)} />;
}

export function SelectInput({
  options,
  placeholder,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { options: readonly { value: string; label: string }[]; placeholder?: string }) {
  return (
    <select {...props} className={cn(control, 'appearance-none bg-[length:16px] bg-[position:right_1rem_center] bg-no-repeat pr-10', props.className)}
      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23ffffff99' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}>
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((o) => (
        <option key={o.value} value={o.value} className="bg-zinc-900">
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function Notice({ tone, children }: { tone: 'success' | 'error'; children: React.ReactNode }) {
  return (
    <p
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn(
        'rounded-xl px-4 py-3 text-sm',
        tone === 'success' ? 'bg-emerald-400/10 text-emerald-200' : 'bg-red-400/10 text-red-200'
      )}
    >
      {children}
    </p>
  );
}

export { Sheet } from './Sheet';

/* ---------- loading ---------- */

/** shown the moment a menu item is clicked, while the page's data is on its way */
export function PageSkeleton() {
  const block = 'animate-pulse rounded-3xl bg-zinc-900 ring-1 ring-white/[0.06]';
  return (
    <div className="flex flex-col gap-6 lg:gap-8" aria-busy="true" aria-label="Chargement">
      <div className="flex flex-col gap-3">
        <div className="h-8 w-56 animate-pulse rounded-xl bg-white/[0.07] sm:h-9" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded-lg bg-white/[0.05]" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={cn(block, 'h-28')} />
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-3">
        <div className={cn(block, 'h-72 xl:col-span-2')} />
        <div className={cn(block, 'h-72')} />
      </div>
    </div>
  );
}
