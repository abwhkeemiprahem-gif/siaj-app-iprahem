import React from 'react';

export default function DomainPanel({ titleAr, titleEn, actions = [], children }) {
  return (
    <section className="p-6 bg-black/40 border border-zinc-800 rounded-lg shadow-glow-blue">
      <header className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">{titleAr}</h2>
          <div className="text-xs text-zinc-400 tracking-widest">{titleEn}</div>
        </div>
        <div className="flex gap-2">
          {actions.map(a => (
            <button
              key={a.id}
              onClick={a.handler}
              className="px-3 py-1 bg-white/5 rounded hover:bg-white/10 text-sm"
              aria-label={a.label}
            >
              {a.label}
            </button>
          ))}
        </div>
      </header>

      <div>{children}</div>
    </section>
  );
}
