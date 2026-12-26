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
export const IconMail = () => <svg {...svg} width={18} height={18}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 8 8 5 8-5" /></svg>
export const IconUser = () => <svg {...svg} width={18} height={18}><circle cx="12" cy="8" r="4" /><path d="M4.5 20c1-3.5 4-5 7.5-5s6.5 1.5 7.5 5" /></svg>
export const IconEye = ({ off }: { off?: boolean }) => <svg {...svg} width={18} height={18}><path d="M2.5 12C5 7.5 8.5 5.5 12 5.5s7 2 9.5 6.5c-2.5 4.5-6 6.5-9.5 6.5s-7-2-9.5-6.5z" /><circle cx="12" cy="12" r="2.8" />{off && <path d="M4 20 20 4" />}</svg>
