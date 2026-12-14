'use client';

import { motion } from 'framer-motion';
import { projects, type Project } from '@/lib/data';
import SectionHeader from './ui/SectionHeader';
import Reveal from './ui/Reveal';
import Tilt from './ui/Tilt';

const FLOW_STEPS = [
  { x: 42, y: 62, n: '01', label: 'SCREEN' },
  { x: 147, y: 62, n: '02', label: 'FORMULATE' },
  { x: 252, y: 62, n: '03', label: 'EXPLAIN' },
  { x: 357, y: 62, n: '04', label: 'CONNECT' },
  { x: 357, y: 166, n: '05', label: 'EDA' },
  { x: 252, y: 166, n: '06', label: 'MODEL*' },
  { x: 147, y: 166, n: '07', label: 'DECIDE' },
  { x: 42, y: 166, n: '08', label: 'EXPERIMENT DAG' },
];

function WorkflowViz() {
  return (
    <svg viewBox="0 0 400 220" className="h-[200px] w-full md:h-[240px]" role="img" aria-label="Eight-stage data science workflow; the modelling solution stage is planned">
      <defs>
        <linearGradient id="workflow-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5EE8F5" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#5EE8F5" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <motion.path
        d="M42 62 H357 V166 H42"
        fill="none"
        stroke="url(#workflow-line)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="5 7"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2.2, ease: [0.65, 0, 0.35, 1] }}
      />
      <path d="M349 158 L357 166 L365 158" fill="none" stroke="#5EE8F5" strokeOpacity="0.7" strokeWidth="1.4" />
      {FLOW_STEPS.map((step, i) => (
        <motion.g
          key={step.n}
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.18 + i * 0.11, type: 'spring', stiffness: 180, damping: 16 }}
          style={{ transformOrigin: `${step.x}px ${step.y}px` }}
        >
          <circle cx={step.x} cy={step.y} r="15" fill="#0B1119" stroke={i === 5 ? '#FFB86B' : '#5EE8F5'} strokeOpacity={i === 5 ? 0.65 : 0.8} />
          <text x={step.x} y={step.y + 3.5} fill={i === 5 ? '#FFB86B' : '#EAFBFD'} fontSize="9" textAnchor="middle" fontFamily="monospace">{step.n}</text>
          <text x={step.x} y={step.y + (i < 4 ? 31 : -27)} fill={i === 5 ? '#FFB86B' : '#F5F6FA'} fillOpacity="0.7" fontSize="8.5" textAnchor="middle" letterSpacing="1" fontFamily="monospace">{step.label}</text>
          {i === 5 && <text x={step.x} y={step.y + 42} fill="#FFB86B" fillOpacity="0.65" fontSize="7" textAnchor="middle" fontFamily="monospace">PLANNED</text>}
        </motion.g>
      ))}
      <text x="200" y="213" fill="#F5F6FA" fillOpacity="0.35" fontSize="8" textAnchor="middle" letterSpacing="2" fontFamily="monospace">HUMAN FEEDBACK · BEFORE / AFTER EVERY STAGE</text>
    </svg>
  );
}
function Status({ s }: { s: string }) {
  const live = s === 'Live' || s === 'In flight';
  return (
    <span
      className={`flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.2em] ${
        live ? 'border-go/30 bg-go/10 text-go' : 'border-white/10 text-star/45'
      }`}
    >
      {live && <span className="h-1.5 w-1.5 rounded-full bg-go" />}
      {s}
    </span>
  );
}

function Card({ p }: { p: Project }) {
  return (
    <Tilt className="panel flex flex-col rounded-[28px] p-7 md:p-9" max={p.feature ? 4 : 7}>
      <div className="flex items-center justify-between gap-4" style={{ transform: 'translateZ(30px)' }}>
        <span className="eyebrow">{p.kind}</span>
        <Status s={p.status} />
      </div>
      {p.feature && (
        <div className="mt-6" style={{ transform: 'translateZ(50px)' }}>
          <WorkflowViz />
        </div>
      )}
      <div className="mt-auto pt-10" style={{ transform: 'translateZ(40px)' }}>
        {p.metric && (
          <div className="mb-5 flex items-baseline gap-3">
            <span className="font-mono text-5xl font-medium tracking-tight text-ion">{p.metric.v}</span>
            <span className="text-sm text-star/45">{p.metric.l}</span>
          </div>
        )}
        <h3 className={`${p.feature ? 'text-3xl md:text-[2.6rem]' : 'text-2xl md:text-[1.75rem]'} font-semibold leading-tight tracking-[-0.03em]`}>
          {p.name}
        </h3>
        <p className={`mt-3 leading-relaxed text-star/55 ${p.feature ? 'max-w-2xl text-[17px]' : 'text-[15px]'}`}>{p.desc}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        {p.href && (
          <a
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-medium text-ion transition-colors hover:text-star"
          >
            {p.linkLabel ?? 'Explore project'} <span aria-hidden>↗</span>
          </a>
        )}
      </div>
    </Tilt>
  );
}

const SPANS = ['md:col-span-6', 'md:col-span-3', 'md:col-span-3', 'md:col-span-3', 'md:col-span-3'];

export default function Payload() {
  return (
    <section id="payload" data-sector="Payload" data-index="04" className="relative py-28 md:py-40">
      <div className="shell">
        <SectionHeader
          index="04"
          label="Selected work — built end to end"
          title={<>Ideas turned into<br />working systems.</>}
          kicker="A selection of applied AI, data-science tooling, agent evaluation and product engineering — from research workflows to real products."
        />
        <div className="grid gap-5 md:grid-cols-6">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 0.08} className={SPANS[i]}>
              <Card p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
