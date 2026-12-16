import { cn } from '../lib/cn';

type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  aside?: string;
  dark?: boolean;
};

export function SectionHeading({ index, label, title, aside, dark = false }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-10 flex flex-col gap-5 border-b pb-7 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-10',
        dark ? 'border-paper/15' : 'border-line',
      )}
    >
      <div>
        <p
          className={cn(
            'font-mono text-[11px] uppercase tracking-[0.28em]',
            dark ? 'text-accent-light' : 'text-accent',
          )}
        >
          {index} — {label}
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-[clamp(2rem,4.4vw,3.35rem)] font-semibold leading-[1.03] tracking-[-0.025em]">
          {title}
        </h2>
      </div>
      {aside ? (
        <p className={cn('max-w-sm text-sm leading-relaxed md:text-right', dark ? 'text-paper/65' : 'text-muted')}>
          {aside}
        </p>
      ) : null}
    </div>
  );
}
