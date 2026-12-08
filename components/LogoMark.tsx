// The JM ligature logo: the M's first leg runs to the baseline and hooks left into the J.
// Each bar is split once on the diagonal into two tones, like a low-poly model with its edges showing.
// `gap` must match the background behind the mark: it draws the thin cut lines between facets.
const FACETS: [string, number][] = [
  ["34,12 46,12 34,88", 1], ["46,12 46,88 34,88", .72],
  ["16,76 34,76 16,88", .72], ["34,76 34,88 16,88", 1],
  ["16,60 27,60 16,76", 1], ["27,60 27,76 16,76", .72],
  ["46,12 63,34 63,58", .72], ["46,12 63,58 46,37", 1],
  ["80,12 80,37 63,58", .72], ["80,12 63,58 63,34", 1],
  ["80,12 92,12 92,88", 1], ["80,12 92,88 80,88", .72],
];

export default function LogoMark({ fg = "#6B4BFF", gap = "#0B0D12", size = 30 }: { fg?: string; gap?: string; size?: number }) {
  return (
    <svg viewBox="14 10 80 80" width={size} height={size} aria-hidden="true">
      {FACETS.map(([pts, o]) => (
        <polygon key={pts} points={pts} fill={fg} fillOpacity={o} stroke={gap} strokeWidth={2} strokeLinejoin="round" />
      ))}
    </svg>
  );
}
