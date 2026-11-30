import { useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { ArrowLeft, Search } from 'lucide-react';
import { siAstro, siReact, siTailwindcss, siRadixui, siFramer } from 'simple-icons';
import Demo from './showcase/demos';
import { CopyPromptButton } from './showcase/primitives';
import { groups, items } from './showcase/catalog';
import type { Group } from './showcase/catalog';

const stack = [siAstro, siReact, siTailwindcss, siRadixui, siFramer];

export default function ComponentShowcase() {
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState<Group | 'Semua'>('Semua');
  const filtered = items.filter((item) => (group === 'Semua' || item.group === group) && `${item.name} ${item.note} ${item.group}`.toLowerCase().includes(query.toLowerCase().trim()));

  return <MotionConfig reducedMotion="user"><div className="mx-auto max-w-[1440px] px-4 pb-20 text-[var(--ink)] sm:px-6">
    <header className="border-b border-[var(--hairline)] pb-10 pt-8">
      <a href="/labs/" className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--body)] hover:text-[var(--ink)]"><ArrowLeft size={14} /> Kembali ke Labs</a>
      <div className="mt-10 flex flex-wrap items-end justify-between gap-8"><div><h1 className="mt-3 text-4xl font-extrabold tracking-[-.055em] sm:text-6xl">Desain Komponen<span className="text-[var(--primary)]">.</span></h1><p className="mt-4 max-w-xl text-base text-[var(--body)]">Showcase sparepart UI/UX. Coba state, gerak, dan respons setiap komponen.</p><div className="mt-6"><CopyPromptButton /></div></div><div className="flex items-end gap-2 border-l border-[var(--hairline)] pl-5"><strong className="text-4xl font-extrabold tracking-tighter">{items.length}</strong><span className="pb-1 text-xs text-[var(--mute)]">komponen<br />interaktif</span></div></div>
    </header>

    <div className="grid gap-7 pt-8 md:grid-cols-[190px_minmax(0,1fr)] lg:gap-10">
      <aside aria-label="Kategori komponen" className="md:sticky md:top-24 md:self-start"><strong className="hidden text-sm md:block">Jelajahi</strong><nav className="mt-0 flex gap-1 overflow-x-auto pb-2 md:mt-4 md:grid">{(['Semua', ...groups] as const).map((label) => <motion.button key={label} type="button" onClick={() => setGroup(label)} whileHover={{ x: 2 }} whileTap={{ scale: .97 }} className={`flex shrink-0 items-center justify-between gap-3 rounded-md px-3 py-2.5 text-left text-xs font-bold ${group === label ? 'bg-[var(--ink)] text-[var(--on-dark)]' : 'text-[var(--body)] hover:bg-[var(--surface-soft)]'}`}><span>{label}</span><small className="opacity-65">{label === 'Semua' ? items.length : items.filter((item) => item.group === label).length}</small></motion.button>)}</nav><div className="mt-5 border-t border-[var(--hairline-soft)] pt-4"><strong className="text-xs text-[var(--mute)]">Stack</strong><ul className="mt-3 flex flex-wrap gap-3" aria-label="Teknologi yang digunakan">{stack.map((icon) => <li key={icon.slug} title={icon.title}><svg role="img" aria-label={icon.title} viewBox="0 0 24 24" className="size-5 fill-current text-[var(--body)]"><path d={icon.path} /></svg></li>)}</ul></div></aside>

      <section className="min-w-0"><div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><span className="text-[11px] font-extrabold uppercase tracking-[.13em] text-[var(--mute)]">Katalog komponen</span><h2 className="mt-1 text-2xl font-extrabold tracking-tight">{group === 'Semua' ? 'Semua komponen' : group}</h2><p className="mt-1 text-xs text-[var(--mute)]">{filtered.length} komponen ditemukan</p></div><label className="flex w-full items-center gap-2 rounded-lg border border-[var(--hairline)] bg-[var(--surface-card)] px-3 focus-within:ring-1 focus-within:ring-[var(--primary)]/40 sm:w-64"><Search size={17} className="text-[var(--mute)]" /><span className="sr-only">Cari komponen</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari komponen..." className="h-10 min-w-0 w-full bg-transparent text-sm outline-none" /></label></div>
        {filtered.length ? <motion.div layout className="grid gap-4 lg:grid-cols-2">{filtered.map((item) => <motion.article layout key={item.id} id={item.id} initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: .2 }} className="flex min-w-0 flex-col rounded-xl border border-[var(--hairline-soft)] bg-[var(--surface-card)]"><div className="flex items-center justify-between px-5 pt-5"><span className="text-[10px] font-extrabold uppercase tracking-[.14em] text-[var(--mute)]">{item.group}</span><span className="font-mono text-[11px] text-[var(--ash)]">{String(items.indexOf(item) + 1).padStart(2, '0')}</span></div><h3 className="mx-5 mb-5 mt-3 text-xl font-extrabold tracking-tight">{item.name}</h3><div className="flex min-h-40 items-center border-y border-[var(--hairline-soft)] bg-[var(--surface-doc)] px-5 py-6"><Demo id={item.id} /></div></motion.article>)}</motion.div> : <div className="rounded-xl border border-[var(--hairline-soft)] bg-[var(--surface-card)] p-8 text-center"><strong>Tidak ada komponen yang cocok.</strong><p className="mt-1 text-xs text-[var(--mute)]">Coba kata kunci atau kategori lain.</p><motion.button whileHover={{ y: -2 }} className="mt-4 text-sm font-bold text-[var(--link-teal)] underline" onClick={() => { setQuery(''); setGroup('Semua'); }}>Lihat semua</motion.button></div>}
      </section>
    </div>
  </div></MotionConfig>;
}
