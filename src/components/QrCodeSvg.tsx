import React from 'react';

interface QrCodeSvgProps {
  value: string;
  size?: number;
}

/**
 * Deterministic SVG QR-like visual matrix (no external network dependencies).
 * Includes authentic 3-corner finder patterns and hashed data modules derived
 * from the member's UPI deep link so each friend displays a distinct QR code.
 */
export const QrCodeSvg: React.FC<QrCodeSvgProps> = ({ value, size = 156 }) => {
  const grid = 21;
  const cells: React.ReactElement[] = [];

  // Deterministic simple hash
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isInFinder = (r: number, c: number) => {
    const topLeft = r < 7 && c < 7;
    const topRight = r < 7 && c >= grid - 7;
    const bottomLeft = r >= grid - 7 && c < 7;
    return topLeft || topRight || bottomLeft;
  };

  const isTiming = (r: number, c: number) => (r === 6 || c === 6) && !isInFinder(r, c);

  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      if (isInFinder(r, c)) continue;

      let fill = false;
      if (isTiming(r, c)) {
        fill = (r + c) % 2 === 0;
      } else {
        const seed = Math.imul(hash ^ (r * 31 + c * 17), 2654435761) >>> 0;
        fill = seed % 10 < 5;
      }

      if (fill) {
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={c + 1}
            y={r + 1}
            width={0.94}
            height={0.94}
            rx={0.18}
            fill="#111827"
          />
        );
      }
    }
  }

  const renderFinder = (x: number, y: number, key: string) => (
    <g key={key} transform={`translate(${x}, ${y})`}>
      <rect x={0} y={0} width={7} height={7} rx={1.1} fill="#111827" />
      <rect x={1} y={1} width={5} height={5} rx={0.7} fill="#FFFFFF" />
      <rect x={2} y={2} width={3} height={3} rx={0.45} fill="#FC8019" />
    </g>
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${grid + 2} ${grid + 2}`}
      role="img"
      aria-label="UPI payment QR code"
      style={{ display: 'block', borderRadius: 12, background: '#FFFFFF' }}
    >
      <rect x={0} y={0} width={grid + 2} height={grid + 2} fill="#FFFFFF" />
      {renderFinder(1, 1, 'tl')}
      {renderFinder(grid - 6, 1, 'tr')}
      {renderFinder(1, grid - 6, 'bl')}
      {cells}
    </svg>
  );
};

