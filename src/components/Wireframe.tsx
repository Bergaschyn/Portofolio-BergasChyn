import type { ReactNode } from 'react';
import { cn } from '../lib/cn';
import type { Tone } from '../lib/data';

type ToneStyle = {
  solid: string;
  mid: string;
  soft: string;
  softer: string;
  text: string;
};

const toneStyles: Record<Tone, ToneStyle> = {
  orange: {
    solid: 'bg-accent',
    mid: 'bg-accent/55',
    soft: 'bg-accent-soft',
    softer: 'bg-accent/15',
    text: 'text-accent',
  },
  teal: {
    solid: 'bg-teal',
    mid: 'bg-teal/55',
    soft: 'bg-teal-soft',
    softer: 'bg-teal/15',
    text: 'text-teal',
  },
  blue: {
    solid: 'bg-blue',
    mid: 'bg-blue/55',
    soft: 'bg-blue-soft',
    softer: 'bg-blue/15',
    text: 'text-blue',
  },
};

function Bar({ className }: { className?: string }) {
  return <div className={cn('rounded-full', className)} />;
}

function MiniNav({ tone }: { tone: ToneStyle }) {
  return (
    <div className="flex items-center gap-1">
      <span className={cn('h-2 w-2 shrink-0 rounded-[2px]', tone.solid)} />
      <Bar className="h-[3px] w-4 bg-ink/25" />
      <Bar className="h-[3px] w-4 bg-ink/25" />
      <Bar className="h-[3px] w-4 bg-ink/25" />
      <span className={cn('ml-auto h-3 w-7 rounded-full', tone.solid)} />
    </div>
  );
}

function VariantOne({ tone }: { tone: ToneStyle }) {
  return (
    <div className="flex h-full flex-col gap-2">
      <MiniNav tone={tone} />
      <div className="grid flex-1 grid-cols-[1.15fr_0.85fr] gap-2">
        <div className="flex flex-col justify-center rounded-md bg-white p-2 shadow-sm">
          <Bar className="h-1.5 w-3/4 bg-ink/70" />
          <Bar className="mt-1.5 h-1.5 w-1/2 bg-ink/70" />
          <Bar className="mt-2 h-1 w-full bg-ink/15" />
          <Bar className="mt-1 h-1 w-5/6 bg-ink/15" />
          <div className="mt-2 flex gap-1">
            <span className={cn('h-3.5 w-9 rounded-full', tone.solid)} />
            <span className="h-3.5 w-9 rounded-full border border-ink/20 bg-white" />
          </div>
        </div>
        <div className={cn('relative overflow-hidden rounded-md', tone.soft)}>
          <div className="absolute inset-0 opacity-50 [background-image:repeating-linear-gradient(45deg,transparent,transparent_5px,rgba(20,23,28,0.1)_5px,rgba(20,23,28,0.1)_6px)]" />
          <div className="absolute bottom-2 right-2 h-5 w-5 rounded-full bg-white/80" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((item) => (
          <div key={item} className="rounded-md bg-white p-1.5 shadow-sm">
            <div className={cn('h-5 rounded-[3px]', item === 1 ? tone.soft : tone.softer)} />
            <Bar className="mt-1 h-[3px] w-4/5 bg-ink/35" />
            <Bar className="mt-1 h-[3px] w-3/5 bg-ink/15" />
          </div>
        ))}
      </div>
    </div>
  );
}

function VariantTwo({ tone }: { tone: ToneStyle }) {
  return (
    <div className="flex h-full flex-col gap-2">
      <MiniNav tone={tone} />
      <div className={cn('relative flex-1 overflow-hidden rounded-md', tone.soft)}>
        <div className="absolute inset-0 [background-image:radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.7),transparent_55%)]" />
        <div className="absolute bottom-2 left-2 right-8">
          <Bar className="h-1.5 w-2/3 bg-white" />
          <Bar className="mt-1 h-1.5 w-1/2 bg-white/90" />
          <span className={cn('mt-1.5 inline-block h-3 w-10 rounded-full', tone.solid)} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-md bg-white p-2 shadow-sm">
          <Bar className="h-1 w-3/4 bg-ink/60" />
          <Bar className="mt-1 h-1 w-full bg-ink/15" />
          <Bar className="mt-1 h-1 w-5/6 bg-ink/15" />
        </div>
        <div className={cn('rounded-md', tone.softer)} />
      </div>
    </div>
  );
}

function VariantThree({ tone }: { tone: ToneStyle }) {
  return (
    <div className="flex h-full flex-col gap-2">
      <MiniNav tone={tone} />
      <div className="flex flex-1 flex-col items-center justify-center rounded-md bg-white p-2 text-center shadow-sm">
        <span className={cn('h-2.5 w-10 rounded-full', tone.softer)} />
        <Bar className="mt-2 h-2 w-3/4 bg-ink/70" />
        <Bar className="mt-1 h-2 w-1/2 bg-ink/70" />
        <Bar className="mt-2 h-1 w-2/3 bg-ink/15" />
        <span className={cn('mt-2 h-3.5 w-12 rounded-full', tone.solid)} />
      </div>
      <div className="flex items-center justify-between gap-2 px-1">
        {[0, 1, 2, 3].map((item) => (
          <Bar key={item} className={cn('h-2 w-8', item === 0 ? tone.mid : 'bg-ink/15')} />
        ))}
      </div>
    </div>
  );
}

function VariantFour({ tone }: { tone: ToneStyle }) {
  return (
    <div className="flex h-full gap-2">
      <div className="flex w-[26%] flex-col gap-1.5 rounded-md bg-white p-1.5 shadow-sm">
        <span className={cn('h-2 w-2 rounded-[2px]', tone.solid)} />
        {[0, 1, 2, 3, 4].map((item) => (
          <Bar key={item} className={cn('h-[3px] w-full', item === 0 ? 'bg-ink/50' : 'bg-ink/15')} />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <MiniNav tone={tone} />
        <div className="grid flex-1 grid-cols-2 gap-2">
          {[0, 1, 2, 3].map((item) => (
            <div key={item} className="rounded-md bg-white p-1.5 shadow-sm">
              <div className={cn('h-6 rounded-[3px]', item % 2 === 0 ? tone.soft : tone.softer)} />
              <Bar className="mt-1 h-[3px] w-4/5 bg-ink/35" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function VariantFive({ tone }: { tone: ToneStyle }) {
  return (
    <div className="flex h-full flex-col gap-2">
      <MiniNav tone={tone} />
      <div className="grid flex-1 grid-cols-2 gap-2">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="flex flex-col overflow-hidden rounded-md bg-white shadow-sm">
            <div className={cn('h-8', item === 2 ? tone.soft : tone.softer)} />
            <div className="p-1.5">
              <Bar className="h-[3px] w-4/5 bg-ink/45" />
              <Bar className="mt-1 h-[3px] w-3/5 bg-ink/15" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VariantSix({ tone }: { tone: ToneStyle }) {
  return (
    <div className="flex h-full flex-col gap-2">
      <MiniNav tone={tone} />
      <div className={cn('relative flex-1 overflow-hidden rounded-md', tone.soft)}>
        <div className="absolute inset-0 opacity-40 [background-image:repeating-linear-gradient(90deg,transparent,transparent_10px,rgba(20,23,28,0.08)_10px,rgba(20,23,28,0.08)_11px)]" />
        <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-full bg-white p-1 shadow-sm">
          <Bar className="h-2 flex-1 bg-ink/15" />
          <Bar className="h-2 w-8 bg-ink/15" />
          <span className={cn('h-4 w-9 rounded-full', tone.solid)} />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[0, 1, 2].map((item) => (
          <div key={item} className="overflow-hidden rounded-md bg-white shadow-sm">
            <div className={cn('h-6', item === 0 ? tone.soft : tone.softer)} />
            <div className="p-1">
              <Bar className="h-[3px] w-4/5 bg-ink/45" />
              <Bar className="mt-1 h-[3px] w-1/2 bg-ink/15" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VariantSeven({ tone }: { tone: ToneStyle }) {
  return (
    <div className="flex h-full flex-col gap-2">
      <MiniNav tone={tone} />
      <div className="grid flex-1 grid-cols-[1.1fr_0.9fr] gap-2">
        <div className="flex flex-col justify-center rounded-md bg-white p-2 shadow-sm">
          <span className={cn('h-2 w-8 rounded-full', tone.softer)} />
          <Bar className="mt-2 h-2 w-full bg-ink/65" />
          <Bar className="mt-1 h-2 w-3/4 bg-ink/65" />
          <Bar className="mt-2 h-1 w-full bg-ink/15" />
          <Bar className="mt-1 h-1 w-5/6 bg-ink/15" />
          <span className={cn('mt-2 h-3.5 w-10 rounded-full', tone.solid)} />
        </div>
        <div className={cn('relative overflow-hidden rounded-md', tone.soft)}>
          <div className="absolute inset-0 [background-image:linear-gradient(rgba(20,23,28,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(20,23,28,0.08)_1px,transparent_1px)] [background-size:12px_12px]" />
          <span className="absolute left-[22%] top-[30%] h-2 w-2 rounded-full bg-ink/70 ring-4 ring-white/50" />
          <span className="absolute left-[62%] top-[58%] h-2 w-2 rounded-full bg-ink/70 ring-4 ring-white/50" />
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-md bg-white p-1.5 shadow-sm">
        <div className={cn('h-5 w-8 rounded-[3px]', tone.softer)} />
        <div className="flex-1">
          <Bar className="h-[3px] w-3/4 bg-ink/40" />
          <Bar className="mt-1 h-[3px] w-1/2 bg-ink/15" />
        </div>
        <span className={cn('h-3 w-8 rounded-full', tone.solid)} />
      </div>
    </div>
  );
}

function VariantEight({ tone }: { tone: ToneStyle }) {
  return (
    <div className="flex h-full flex-col gap-2">
      <MiniNav tone={tone} />
      <div className="grid flex-1 grid-cols-[1.6fr_0.7fr] gap-1.5">
        <div className={cn('relative overflow-hidden rounded-md', tone.soft)}>
          <div className="absolute inset-0 opacity-40 [background-image:repeating-linear-gradient(45deg,transparent,transparent_6px,rgba(20,23,28,0.08)_6px,rgba(20,23,28,0.08)_7px)]" />
        </div>
        <div className="flex flex-col gap-1.5">
          <div className={cn('flex-1 rounded-md', tone.softer)} />
          <div className={cn('flex-1 rounded-md', tone.soft)} />
        </div>
      </div>
      <div className="grid grid-cols-[1.3fr_0.7fr] gap-2">
        <div className="rounded-md bg-white p-2 shadow-sm">
          <Bar className="h-1.5 w-2/3 bg-ink/65" />
          <Bar className="mt-1 h-1 w-full bg-ink/15" />
          <Bar className="mt-1 h-1 w-4/5 bg-ink/15" />
        </div>
        <div className={cn('rounded-md p-2', tone.solid)}>
          <Bar className="h-1 w-1/2 bg-white/70" />
          <Bar className="mt-1 h-1.5 w-3/4 bg-white" />
          <span className="mt-1.5 block h-2.5 w-full rounded-full bg-white/90" />
        </div>
      </div>
    </div>
  );
}

const variants: Record<number, (props: { tone: ToneStyle }) => ReactNode> = {
  1: VariantOne,
  2: VariantTwo,
  3: VariantThree,
  4: VariantFour,
  5: VariantFive,
  6: VariantSix,
  7: VariantSeven,
  8: VariantEight,
};

type WireframeProps = {
  variant: number;
  tone: Tone;
  className?: string;
};

export function Wireframe({ variant, tone, className }: WireframeProps) {
  const style = toneStyles[tone];
  const Variant = variants[variant] ?? VariantOne;

  return (
    <div
      className={cn(
        'relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-ink/10 bg-[#fbf8f1] p-2.5',
        className,
      )}
      aria-hidden="true"
    >
      <Variant tone={style} />
    </div>
  );
}

type BrowserFrameProps = {
  label: string;
  children: ReactNode;
};

export function BrowserFrame({ label, children }: BrowserFrameProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-ink/12 bg-white/70 shadow-sm">
      <div className="flex items-center gap-2 border-b border-ink/10 bg-paper-deep/60 px-3 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="h-2 w-2 rounded-full bg-ink/20" />
          <i className="h-2 w-2 rounded-full bg-ink/20" />
          <i className="h-2 w-2 rounded-full bg-ink/20" />
        </span>
        <span className="ml-1 flex-1 truncate rounded-md bg-white/80 px-2 py-1 font-mono text-[9px] tracking-wide text-muted">
          {label}
        </span>
      </div>
      <div className="p-2.5">{children}</div>
    </div>
  );
}
