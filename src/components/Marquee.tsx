const items = [
  'Pengembangan Website',
  'TypeScript',
  'IT Support',
  'Pengelolaan Konten',
  'Basis Data',
  'Jaringan',
  'Perangkat Keras',
  'Kepemimpinan',
];

export function Marquee() {
  const list = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-ink bg-ink py-4 text-paper" aria-label="Ringkasan keahlian">
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {list.map((label, index) => (
          <span key={`${label}-${index}`} className="flex items-center gap-8" aria-hidden={index >= items.length ? 'true' : undefined}>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-paper/85">{label}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-accent-light" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
