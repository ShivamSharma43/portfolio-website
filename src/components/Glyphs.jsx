// Drawn symbols for the skills that are ideas, not products, and so have no
// logo of their own: SQL, system design, operating systems and the like.

const shapes = {
  sql: (
    <>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.8" />
      <path d="M5 5.5v13c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-13" />
      <path d="M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8" />
    </>
  ),
  dbms: (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10M15 9.5v10" />
    </>
  ),
  events: (
    <>
      <path d="M13 2.5 5.5 13.5H11l-1 8 7.5-11H12z" />
    </>
  ),
  tree: (
    <>
      <circle cx="12" cy="5" r="2.2" />
      <circle cx="6" cy="13" r="2.2" />
      <circle cx="18" cy="13" r="2.2" />
      <circle cx="3.5" cy="20" r="1.6" />
      <circle cx="9" cy="20" r="1.6" />
      <path d="M10.6 6.7 7.4 11.3M13.4 6.7l3.2 4.6M5.2 15l-1.1 3.5M7 15l1.4 3.5" />
    </>
  ),
  system: (
    <>
      <rect x="8.5" y="2.5" width="7" height="5" rx="1.2" />
      <rect x="2.5" y="16.5" width="7" height="5" rx="1.2" />
      <rect x="14.5" y="16.5" width="7" height="5" rx="1.2" />
      <path d="M12 7.5V12M6 16.5V12h12v4.5" />
    </>
  ),
  os: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" />
      <path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" />
    </>
  ),
  objects: (
    <>
      <path d="M12 2.8 20 7.2v9.6l-8 4.4-8-4.4V7.2z" />
      <path d="M4 7.2l8 4.4 8-4.4M12 11.6v9.6" />
    </>
  ),
  network: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9z" />
    </>
  )
};

export default function Glyph({name}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shapes[name]}
    </svg>
  );
}
