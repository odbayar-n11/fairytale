const svg = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }

export const IconBook = ({ small }: { small?: boolean }) => (
  <svg {...svg} width={small ? 15 : 20} height={small ? 15 : 20}><path d="M12 6c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5v-13c-3-.5-6 0-8 1.5z" /><path d="M12 6v13" /></svg>
)
export const IconGrid = () => <svg {...svg}><rect x="4" y="4" width="6" height="6" rx="1.5" /><rect x="14" y="4" width="6" height="6" rx="1.5" /><rect x="4" y="14" width="6" height="6" rx="1.5" /><rect x="14" y="14" width="6" height="6" rx="1.5" /></svg>
export const IconSearch = () => <svg {...svg}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4-4" /></svg>
export const IconMenu = () => <svg {...svg}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
export const IconDots = () => <svg {...svg}><circle cx="5" cy="12" r="1.3" fill="currentColor" /><circle cx="12" cy="12" r="1.3" fill="currentColor" /><circle cx="19" cy="12" r="1.3" fill="currentColor" /></svg>
export const IconPrev = () => <svg {...svg} width={22} height={22}><path d="m15 5-7 7 7 7" /></svg>
export const IconNext = () => <svg {...svg} width={22} height={22}><path d="m9 5 7 7-7 7" /></svg>
export const IconClose = () => <svg {...svg}><path d="M6 6l12 12M18 6 6 18" /></svg>
