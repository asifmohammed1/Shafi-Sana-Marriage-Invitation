import React from 'react';

interface PetalSpec {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  swayDuration: number;
  swayDistance: number;
  variant: 0 | 1 | 2;
  palette: 'blush' | 'rose' | 'crimson' | 'peach';
  opacity: number;
  blur?: boolean;
}

const PETALS: PetalSpec[] = [
  { id: 1, left: 6, size: 15, duration: 9.5, delay: -1.2, swayDuration: 3.4, swayDistance: 24, variant: 0, palette: 'blush', opacity: 0.85 },
  { id: 2, left: 14, size: 12, duration: 11.2, delay: -6.4, swayDuration: 4.1, swayDistance: -20, variant: 1, palette: 'rose', opacity: 0.72, blur: true },
  { id: 3, left: 22, size: 18, duration: 8.8, delay: -3.5, swayDuration: 3.1, swayDistance: 28, variant: 2, palette: 'crimson', opacity: 0.82 },
  { id: 4, left: 29, size: 13, duration: 10.6, delay: -8.1, swayDuration: 3.8, swayDistance: -22, variant: 0, palette: 'peach', opacity: 0.78 },
  { id: 5, left: 37, size: 16, duration: 9.2, delay: -2.0, swayDuration: 3.3, swayDistance: 26, variant: 1, palette: 'blush', opacity: 0.86 },
  { id: 6, left: 45, size: 11, duration: 12.0, delay: -5.3, swayDuration: 4.5, swayDistance: -18, variant: 2, palette: 'rose', opacity: 0.68, blur: true },
  { id: 7, left: 53, size: 17, duration: 8.6, delay: -7.2, swayDuration: 3.2, swayDistance: 24, variant: 0, palette: 'rose', opacity: 0.84 },
  { id: 8, left: 61, size: 14, duration: 10.4, delay: -0.8, swayDuration: 3.9, swayDistance: -26, variant: 1, palette: 'crimson', opacity: 0.78 },
  { id: 9, left: 68, size: 19, duration: 9.0, delay: -4.6, swayDuration: 3.5, swayDistance: 22, variant: 2, palette: 'blush', opacity: 0.88 },
  { id: 10, left: 76, size: 12, duration: 11.5, delay: -9.0, swayDuration: 4.2, swayDistance: -20, variant: 0, palette: 'peach', opacity: 0.74, blur: true },
  { id: 11, left: 83, size: 16, duration: 9.6, delay: -2.9, swayDuration: 3.6, swayDistance: 25, variant: 1, palette: 'rose', opacity: 0.82 },
  { id: 12, left: 91, size: 14, duration: 10.8, delay: -6.0, swayDuration: 3.7, swayDistance: -24, variant: 2, palette: 'crimson', opacity: 0.80 },
  { id: 13, left: 18, size: 15, duration: 10.1, delay: -4.2, swayDuration: 3.5, swayDistance: 20, variant: 1, palette: 'blush', opacity: 0.82 },
  { id: 14, left: 42, size: 13, duration: 11.0, delay: -8.8, swayDuration: 4.0, swayDistance: -24, variant: 0, palette: 'crimson', opacity: 0.76 },
  { id: 15, left: 64, size: 15, duration: 9.4, delay: -1.7, swayDuration: 3.2, swayDistance: 26, variant: 2, palette: 'peach', opacity: 0.84 },
  { id: 16, left: 87, size: 13, duration: 11.6, delay: -5.1, swayDuration: 4.3, swayDistance: -19, variant: 0, palette: 'blush', opacity: 0.76, blur: true },
  { id: 17, left: 33, size: 17, duration: 9.8, delay: -6.9, swayDuration: 3.4, swayDistance: 22, variant: 2, palette: 'rose', opacity: 0.84 },
  { id: 18, left: 72, size: 14, duration: 10.3, delay: -3.1, swayDuration: 3.8, swayDistance: -25, variant: 1, palette: 'blush', opacity: 0.80 },
];

const PALETTES: Record<PetalSpec['palette'], [string, string, string]> = {
  blush: ['#ffd6e4', '#f497b6', '#d8668c'],
  rose: ['#ffc7d8', '#e8769b', '#b8426a'],
  crimson: ['#f7a3b9', '#d94c72', '#9c2246'],
  peach: ['#ffe0d6', '#f6a89e', '#d66e6a'],
};

const PETAL_PATHS: [string, string, string] = [
  'M12 2 C18 2, 22 8, 20 15 C18 20, 14 23, 11 23 C7 22, 3 17, 4 11 C5 5, 8 2, 12 2 Z',
  'M13 2 C19 4, 22 10, 19 16 C16 21, 10 23, 7 20 C4 16, 4 9, 8 4 C9.5 2.5, 11 1.5, 13 2 Z',
  'M11 2 C16 1, 21 6, 21 12 C21 18, 15 22, 10 21 C5 20, 3 14, 5 8 C6.5 4.5, 8.5 2.5, 11 2 Z',
];

export const FallingRosePetals: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none z-[15]"
    >
      {PETALS.map((petal) => {
        const [light, mid, dark] = PALETTES[petal.palette];
        const gradId = `petal-grad-${petal.id}`;

        return (
          <div
            key={petal.id}
            className="rose-petal-fall"
            style={
              {
                left: `${petal.left}%`,
                animationDuration: `${petal.duration}s`,
                animationDelay: `${petal.delay}s`,
              } as React.CSSProperties
            }
          >
            <div
              className="rose-petal-sway"
              style={
                {
                  animationDuration: `${petal.swayDuration}s`,
                  animationDelay: `${petal.delay}s`,
                  ['--sway-x' as string]: `${petal.swayDistance}px`,
                } as React.CSSProperties
              }
            >
              <svg
                width={petal.size}
                height={petal.size}
                viewBox="0 0 24 24"
                fill="none"
                style={{
                  opacity: petal.opacity,
                  filter: petal.blur
                    ? 'blur(0.6px)'
                    : 'drop-shadow(0 2px 3px rgba(128, 52, 74, 0.18))',
                }}
              >
                <defs>
                  <radialGradient id={gradId} cx="35%" cy="30%" r="75%">
                    <stop offset="0%" stopColor={light} />
                    <stop offset="55%" stopColor={mid} />
                    <stop offset="100%" stopColor={dark} />
                  </radialGradient>
                </defs>
                <path d={PETAL_PATHS[petal.variant]} fill={`url(#${gradId})`} />
              </svg>
            </div>
          </div>
        );
      })}
    </div>
  );
};
