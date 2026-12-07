export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M1 8h13M9 3l5 5-5 5" />
    </svg>
  );
}

const ink = "#0B0D12", violet = "#6B4BFF";

// One icon per service, in the same order as `services` in lib/data.ts.
export const serviceIcons = [
  <svg key="hs" viewBox="0 0 40 40" fill="none" stroke={ink} strokeWidth="1.4" aria-hidden="true">
    <path d="M4 26h32M8 26l4-9h14l6 9M11 26a4 4 0 1 0 8 0M23 26a4 4 0 1 0 8 0" />
    <path d="M14 17l2-5h6" stroke={violet} />
  </svg>,
  <svg key="sc" viewBox="0 0 40 40" fill="none" stroke={ink} strokeWidth="1.4" aria-hidden="true">
    <path d="M20 5c7 0 12 5 12 12 0 5-3 8-6 10v7H14v-7c-3-2-6-5-6-10 0-7 5-12 12-12z" />
    <path d="M15 18c2-3 8-3 10 0" stroke={violet} />
  </svg>,
  <svg key="gr" viewBox="0 0 40 40" fill="none" stroke={ink} strokeWidth="1.4" aria-hidden="true">
    <path d="M6 30 20 6l14 24z" />
    <path d="M13 18h14M20 6v24M9.5 24h21" stroke={violet} />
  </svg>,
  <svg key="pr" viewBox="0 0 40 40" fill="none" stroke={ink} strokeWidth="1.4" aria-hidden="true">
    <rect x="8" y="22" width="24" height="10" />
    <path d="M12 22v-6h16v6M16 16v-6h8v6" />
    <path d="M4 32h32" stroke={violet} />
  </svg>,
];
