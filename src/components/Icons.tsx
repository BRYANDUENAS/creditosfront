import type { CSSProperties, ReactNode } from "react";

interface IconProps {
  size?: number;
  stroke?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

const Icon = ({ children, size = 20, stroke = 2, className = "", style }: IconProps) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden="true">
    {children}
  </svg>
);

type P = Omit<IconProps, "children">;

export const IconDashboard = (p: P) => (<Icon {...p}><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></Icon>);
export const IconOperaciones = (p: P) => (<Icon {...p}><path d="M3.5 5.5 5 7l2.5-2.5" /><path d="M3.5 12 5 13.5 7.5 11" /><path d="M3.5 18.5 5 20l2.5-2.5" /><path d="M11 6h10" /><path d="M11 12.5h10" /><path d="M11 19h10" /></Icon>);
export const IconReportes = (p: P) => (<Icon {...p}><path d="M3 3v18h18" /><rect x="7" y="11" width="3" height="6" rx="1" /><rect x="12.5" y="7" width="3" height="10" rx="1" /><rect x="18" y="13" width="3" height="4" rx="1" /></Icon>);
export const IconSparkles = (p: P) => (<Icon {...p}><path d="M12 3l1.9 4.6L18.5 9.5 13.9 11.4 12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3Z" /><path d="M19 14l.8 2 2 .8-2 .8L19 20l-.8-2-2-.8 2-.8.8-2Z" /><path d="M5 14l.7 1.7L7.4 16.4 5.7 17l-.7 1.8L4.3 17l-1.8-.6 1.8-.7L5 14Z" /></Icon>);
export const IconSettings = (p: P) => (<Icon {...p}><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" /></Icon>);
export const IconSearch = (p: P) => (<Icon {...p}><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></Icon>);
export const IconSun = (p: P) => (<Icon {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" /></Icon>);
export const IconMoon = (p: P) => (<Icon {...p}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></Icon>);
export const IconPlus = (p: P) => (<Icon {...p}><path d="M12 5v14M5 12h14" /></Icon>);
export const IconPencil = (p: P) => (<Icon {...p}><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></Icon>);
export const IconTrash = (p: P) => (<Icon {...p}><path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" /><path d="M10 11v6M14 11v6" /></Icon>);
export const IconChevronLeft = (p: P) => (<Icon {...p}><path d="m15 18-6-6 6-6" /></Icon>);
export const IconChevronRight = (p: P) => (<Icon {...p}><path d="m9 18 6-6-6-6" /></Icon>);
export const IconChevronDown = (p: P) => (<Icon {...p}><path d="m6 9 6 6 6-6" /></Icon>);
export const IconChevronsLeft = (p: P) => (<Icon {...p}><path d="m11 17-5-5 5-5M18 17l-5-5 5-5" /></Icon>);
export const IconCalendar = (p: P) => (<Icon {...p}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></Icon>);
export const IconClose = (p: P) => (<Icon {...p}><path d="M18 6 6 18M6 6l12 12" /></Icon>);
export const IconCheck = (p: P) => (<Icon {...p}><path d="M20 6 9 17l-5-5" /></Icon>);
export const IconTrendUp = (p: P) => (<Icon {...p}><path d="M22 7 13.5 15.5 8.5 10.5 2 17" /><path d="M16 7h6v6" /></Icon>);
export const IconTrendDown = (p: P) => (<Icon {...p}><path d="M22 17 13.5 8.5 8.5 13.5 2 7" /><path d="M16 17h6v-6" /></Icon>);
export const IconFilter = (p: P) => (<Icon {...p}><path d="M22 3H2l8 9.5V19l4 2v-8.5L22 3Z" /></Icon>);
export const IconMenu = (p: P) => (<Icon {...p}><path d="M4 6h16M4 12h16M4 18h16" /></Icon>);
export const IconSend = (p: P) => (<Icon {...p}><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" /></Icon>);
export const IconWallet = (p: P) => (<Icon {...p}><path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2" /><path d="M21 12a2 2 0 0 0-2-2h-4a2 2 0 0 0 0 4h4a2 2 0 0 0 2-2Z" /></Icon>);
export const IconLayers = (p: P) => (<Icon {...p}><path d="m12 2 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 17l9 5 9-5" /></Icon>);
export const IconPercent = (p: P) => (<Icon {...p}><path d="M19 5 5 19" /><circle cx="6.5" cy="6.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" /></Icon>);
export const IconCalendarClock = (p: P) => (<Icon {...p}><path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" /><path d="M16 2v4M8 2v4M3 10h18" /><circle cx="17.5" cy="16.5" r="4.5" /><path d="M17.5 14.8v1.7l1.1 1.1" /></Icon>);
export const IconBell = (p: P) => (<Icon {...p}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></Icon>);
export const IconShield = (p: P) => (<Icon {...p}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /></Icon>);
export const IconDownload = (p: P) => (<Icon {...p}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="M7 10l5 5 5-5M12 15V3" /></Icon>);
export const IconChart = (p: P) => (<Icon {...p}><path d="M3 3v18h18" /><path d="m7 14 3-4 3 3 4-6" /></Icon>);
