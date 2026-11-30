import { forwardRef, useId, useState } from 'react';
import type { ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { HTMLMotionProps } from 'motion/react';
import * as Select from '@radix-ui/react-select';
import * as Switch from '@radix-ui/react-switch';
import * as Checkbox from '@radix-ui/react-checkbox';
import * as Dialog from '@radix-ui/react-dialog';
import * as Popover from '@radix-ui/react-popover';
import { Check, ChevronDown, ChevronUp, Copy, FileCode2, X } from 'lucide-react';

const ease = [0.32, 0.72, 0, 1] as const;
export const fieldClass = 'w-full rounded-md border border-[var(--hairline)] bg-[var(--surface-card)] px-3 py-2 text-sm text-[var(--ink)] outline-none transition-none placeholder:text-[var(--ash)] focus:border-[var(--primary-pressed)] focus:ring-1 focus:ring-[var(--primary)]/25';
export const labelClass = 'flex w-full max-w-[320px] flex-col gap-1.5 text-xs font-bold text-[var(--ink)]';

type ButtonProps = Omit<HTMLMotionProps<'button'>, 'ref'> & { variant?: 'primary' | 'secondary' | 'ghost'; compact?: boolean };
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ variant = 'secondary', compact = false, className = '', children, ...props }, ref) {
  const reduced = useReducedMotion();
  const primary = variant === 'primary';
  const ghost = variant === 'ghost';
  const shadow = primary ? '0 3px 0 var(--button-primary-shadow), 0 4px 0 rgba(35,37,29,.14)' : '0 3px 0 var(--button-neutral-shadow), 0 4px 0 rgba(35,37,29,.12)';
  const hoverShadow = primary ? '0 4px 0 var(--button-primary-shadow-hover), 0 5px 0 rgba(35,37,29,.12)' : '0 4px 0 var(--button-neutral-shadow-hover), 0 5px 0 rgba(35,37,29,.1)';
  return <motion.button
    ref={ref}
    type="button"
    {...props}
    className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-extrabold leading-tight text-[var(--ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary-pressed)] disabled:cursor-not-allowed disabled:opacity-50 ${compact ? 'min-h-9 px-3 text-xs' : 'min-h-11 px-5 text-sm'} ${ghost ? 'border-2 border-transparent bg-transparent' : primary ? 'border-2 border-[var(--button-primary-border)] border-t-[var(--button-primary-border-top)] bg-[var(--primary)]' : 'border-2 border-[var(--button-neutral-border)] border-t-[var(--button-neutral-border-top)] bg-[var(--button-neutral-face)]'} ${className}`}
    style={{ boxShadow: ghost ? 'none' : shadow, ...props.style }}
    whileHover={props.disabled || reduced ? undefined : { y: -3, boxShadow: ghost ? 'none' : hoverShadow, scale: 1.015 }}
    whileTap={props.disabled || reduced ? undefined : { y: 4, scale: 0.97, boxShadow: ghost ? 'none' : primary ? '0 1px 0 var(--button-primary-shadow)' : '0 1px 0 var(--button-neutral-shadow)' }}
    transition={{ duration: 0.18, ease }}
  >{children}</motion.button>;
});

export function Segmented({ options, value, onChange, label }: { options: string[]; value: string; onChange: (value: string) => void; label: string }) {
  const id = useId();
  const reduced = useReducedMotion();
  return <div role="group" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-lg border border-[var(--hairline-soft)] bg-[var(--surface-soft)] p-1">
    {options.map((option) => <motion.button key={option} type="button" aria-pressed={value === option} onClick={() => onChange(option)} whileTap={reduced ? undefined : { scale: .95 }} className="relative isolate rounded-md px-3 py-2 text-xs font-bold text-[var(--body)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--primary-pressed)]">
      {value === option && <motion.span layoutId={`${id}-selection`} className="absolute inset-0 -z-10 rounded-md border border-[var(--hairline)] bg-[var(--surface-card)] shadow-sm" transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 450, damping: 36 }} />}{option}
    </motion.button>)}
  </div>;
}

export function CopyAction({ value, inline = false }: { value: string; inline?: boolean }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);
  const reduced = useReducedMotion();
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setCopied(true); setError(false); window.setTimeout(() => setCopied(false), 1900); }
    catch { setError(true); window.setTimeout(() => setError(false), 1900); }
  };
  return <div className={`inline-flex max-w-full items-center gap-2 ${inline ? 'rounded-lg border border-[var(--hairline-soft)] bg-[var(--surface-soft)] p-1 pl-3' : ''}`}>
    <code className={`truncate font-mono text-xs ${inline ? 'text-[var(--body)]' : 'rounded-md border border-[var(--hairline-soft)] bg-[var(--surface-soft)] px-3 py-2.5'}`}>{value}</code>
    <Button compact onClick={copy} aria-label={`Salin ${value}`} className="overflow-hidden !px-2.5">
      <AnimatePresence mode="wait" initial={false}><motion.span key={copied ? 'check' : error ? 'error' : 'copy'} initial={reduced ? false : { rotate: -35, scale: .5, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} exit={reduced ? undefined : { rotate: 35, scale: .5, opacity: 0 }} transition={{ duration: .2, ease }} className="inline-flex items-center gap-1.5">{copied ? <Check size={15} strokeWidth={3} /> : error ? <X size={15} /> : <Copy size={15} />}{!inline && <span>{copied ? 'Tersalin!' : error ? 'Gagal' : 'Salin'}</span>}</motion.span></AnimatePresence>
    </Button>
    <span className="sr-only" role="status">{copied ? 'Berhasil disalin' : error ? 'Gagal menyalin' : ''}</span>
  </div>;
}

export function CopyPromptButton() {
  const [open, setOpen] = useState(false);
  const [content, setContent] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'copied' | 'error'>('idle');
  const reduced = useReducedMotion();
  const showPrompt = async () => {
    setState('loading');
    try {
      const response = await fetch('/design.xml');
      if (!response.ok) throw new Error('Gagal memuat design.xml');
      setContent(await response.text());
      setOpen(true);
      setState('idle');
    } catch {
      setState('error');
      window.setTimeout(() => setState('idle'), 2400);
    }
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(content); setState('copied'); }
    catch { setState('error'); }
  };
  return <div className="inline-flex flex-wrap items-center gap-3"><Button variant="primary" onClick={showPrompt} disabled={state === 'loading'} aria-label="Lihat prompt design.xml"><AnimatePresence mode="wait" initial={false}><motion.span key={state} initial={reduced ? false : { opacity: 0, rotate: -25, scale: .7 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={reduced ? undefined : { opacity: 0, rotate: 25, scale: .7 }} transition={{ duration: .18, ease }} className="inline-flex items-center gap-2">{state === 'error' ? <X size={17} /> : state === 'loading' ? <Copy size={17} /> : <FileCode2 size={17} />}{state === 'error' ? 'Gagal memuat' : state === 'loading' ? 'Memuat...' : 'Copy prompt'}</motion.span></AnimatePresence></Button><span className="sr-only" role="status">{state === 'error' ? 'Gagal memuat design.xml' : ''}</span><Dialog.Root open={open} onOpenChange={setOpen}><Dialog.Portal><Dialog.Overlay style={{ position: 'fixed', inset: 0, zIndex: 90, backgroundColor: 'rgb(35 37 29 / 55%)' }} /><Dialog.Content style={{ position: 'fixed', top: '50%', left: '50%', zIndex: 91, transform: 'translate(-50%, -50%)' }} className="flex max-h-[85vh] w-[min(760px,calc(100vw-32px))] flex-col rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] p-5 shadow-2xl outline-none"><Dialog.Title className="text-lg font-extrabold text-[var(--ink)]">Prompt design.xml</Dialog.Title><Dialog.Description className="mt-1 text-xs text-[var(--mute)]">Isi lengkap pedoman desain komponen.</Dialog.Description><pre className="mt-4 min-h-0 flex-1 overflow-auto rounded-lg border border-[var(--hairline-soft)] bg-[var(--surface-doc)] p-4 text-xs leading-relaxed text-[var(--body)]"><code>{content}</code></pre><div className="mt-4 flex justify-end gap-2"><Dialog.Close asChild><Button>Tutup</Button></Dialog.Close><Button variant="primary" onClick={copy}>{state === 'copied' ? <Check size={16} /> : <Copy size={16} />}{state === 'copied' ? 'Tersalin!' : 'Copy isi XML'}</Button></div></Dialog.Content></Dialog.Portal></Dialog.Root></div>;
}

export function AnimatedCheckbox({ label }: { label: string }) {
  const [checked, setChecked] = useState(false);
  const reduced = useReducedMotion();
  return <label className="inline-flex cursor-pointer items-center gap-3 text-sm text-[var(--ink)]"><Checkbox.Root asChild checked={checked} onCheckedChange={(value) => setChecked(value === true)} aria-label={label}><motion.button type="button" whileTap={reduced ? undefined : { scale: .82, rotate: -8 }} animate={{ scale: checked ? [1, 1.12, 1] : 1 }} transition={{ duration: .28 }} className={`grid size-5 place-items-center rounded-md border-2 ${checked ? 'border-[var(--button-primary-border)] bg-[var(--primary)]' : 'border-[var(--hairline)] bg-[var(--surface-card)]'}`}><Checkbox.Indicator asChild><motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-[var(--ink)]"><Check size={14} strokeWidth={3} /></motion.span></Checkbox.Indicator></motion.button></Checkbox.Root>{label}</label>;
}

export function AnimatedSwitch({ label }: { label: string }) {
  const [checked, setChecked] = useState(true);
  const reduced = useReducedMotion();
  return <div className="inline-flex items-center gap-4 text-sm text-[var(--ink)]"><span>{label}</span><Switch.Root asChild checked={checked} onCheckedChange={setChecked} aria-label={label}><motion.button type="button" whileTap={reduced ? undefined : { scale: .9 }} animate={{ backgroundColor: checked ? 'var(--primary)' : 'var(--hairline)' }} className="relative h-7 w-12 rounded-full border border-[var(--hairline)] p-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary-pressed)]"><motion.span animate={{ x: checked ? 20 : 0 }} transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 30 }} className="block size-[18px] rounded-full bg-[var(--surface-card)] shadow-sm" /><AnimatePresence>{checked && !reduced && <motion.span key="splash" initial={{ scale: .5, opacity: .5 }} animate={{ scale: 1.8, opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: .35 }} className="pointer-events-none absolute inset-0 rounded-full border-2 border-[var(--primary)]" />}</AnimatePresence></motion.button></Switch.Root></div>;
}

export function CustomSelect() {
  return <label className={labelClass}>Varian komponen<Select.Root defaultValue="primary"><Select.Trigger className={`${fieldClass} flex items-center justify-between text-left`} aria-label="Varian komponen"><Select.Value /><Select.Icon><ChevronDown size={16} /></Select.Icon></Select.Trigger><Select.Portal><Select.Content position="popper" sideOffset={6} className="z-[80] min-w-[220px] overflow-hidden rounded-lg border border-[var(--hairline)] bg-[var(--surface-card)] p-1 shadow-lg"><motion.div initial={{ opacity: 0, y: -5, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .17, ease }}><Select.ScrollUpButton className="grid place-items-center"><ChevronUp size={14} /></Select.ScrollUpButton><Select.Viewport>{[['primary', 'Primary'], ['secondary', 'Secondary'], ['ghost', 'Ghost']].map(([value, text]) => <Select.Item key={value} value={value} className="relative flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-sm text-[var(--ink)] outline-none data-[highlighted]:bg-[var(--surface-soft)]"><Select.ItemText>{text}</Select.ItemText><Select.ItemIndicator><Check size={14} /></Select.ItemIndicator></Select.Item>)}</Select.Viewport></motion.div></Select.Content></Select.Portal></Select.Root></label>;
}

export function Modal({ trigger, title, children }: { trigger: ReactNode; title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  return <Dialog.Root open={open} onOpenChange={setOpen}><Dialog.Trigger asChild>{trigger}</Dialog.Trigger><Dialog.Portal forceMount><div><AnimatePresence>{open && <><Dialog.Overlay asChild forceMount><motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .2 }} className="fixed inset-0 z-[90]" style={{ backgroundColor: 'color-mix(in srgb, var(--ink) 55%, transparent)' }} /></Dialog.Overlay><Dialog.Content asChild forceMount><motion.div initial={reduced ? false : { opacity: 0, scale: .94, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, scale: .96, y: 10 }} transition={{ duration: .24, ease }} className="fixed left-1/2 top-1/2 z-[91] w-[min(420px,calc(100vw-32px))] rounded-xl border border-[var(--hairline)] bg-[var(--surface-card)] p-6 shadow-2xl" style={{ translate: '-50% -50%' }}><div><div className="mb-4 flex items-start justify-between gap-4"><Dialog.Title className="text-xl font-extrabold tracking-tight text-[var(--ink)]">{title}</Dialog.Title><Dialog.Close asChild><Button compact aria-label="Tutup dialog" className="!min-h-8 !px-2"><X size={16} /></Button></Dialog.Close></div><Dialog.Description className="text-sm text-[var(--body)]">{children}</Dialog.Description><div className="mt-6 flex justify-end gap-2"><Dialog.Close asChild><Button compact>Batal</Button></Dialog.Close><Dialog.Close asChild><Button compact variant="primary">Simpan pilihan</Button></Dialog.Close></div></div></motion.div></Dialog.Content></>}</AnimatePresence></div></Dialog.Portal></Dialog.Root>;
}

export function PopoverPanel({ trigger, children }: { trigger: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <Popover.Root open={open} onOpenChange={setOpen}><Popover.Trigger asChild>{trigger}</Popover.Trigger><Popover.Portal><Popover.Content sideOffset={8} className="z-[80] w-60 rounded-lg border border-[var(--hairline)] bg-[var(--surface-card)] p-4 shadow-xl"><motion.div initial={{ opacity: 0, scale: .94, y: -5 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .18, ease }}>{children}</motion.div><Popover.Arrow className="fill-[var(--surface-card)]" /></Popover.Content></Popover.Portal></Popover.Root>;
}
