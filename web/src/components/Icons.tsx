/** Small inline icons. They inherit the text colour; they're decorative, so the link or button text carries the meaning. */
type IconProps = { className?: string };
const base = { 'aria-hidden': true, focusable: false, fill: 'none', stroke: 'currentColor', strokeWidth: 1.75,
  strokeLinecap: 'round', strokeLinejoin: 'round', viewBox: '0 0 24 24', width: 16, height: 16 } as const;

export const ArrowRight = (p: IconProps) => <svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const ArrowLeft = (p: IconProps) => <svg {...base} {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>;
export const ArrowUpRight = (p: IconProps) => <svg {...base} {...p}><path d="M7 17 17 7M8 7h9v9" /></svg>;
export const ArrowDown = (p: IconProps) => <svg {...base} {...p}><path d="M12 5v14M6 13l6 6 6-6" /></svg>;
export const Search = (p: IconProps) => <svg {...base} {...p}><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></svg>;
export const Menu = (p: IconProps) => <svg {...base} {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
export const Plus = (p: IconProps) => <svg {...base} {...p}><path d="M12 6v12M6 12h12" /></svg>;
export const Minus = (p: IconProps) => <svg {...base} {...p}><path d="M6 12h12" /></svg>;
export const Mail = (p: IconProps) => <svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>;
export const Phone = (p: IconProps) => <svg {...base} {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>;
export const ChevronDown = (p: IconProps) => <svg {...base} {...p}><path d="m7 10 5 5 5-5" /></svg>;
export const Close = (p: IconProps) => <svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>;

const brand = { 'aria-hidden': true, focusable: false, viewBox: '0 0 24 24', width: 22, height: 22, fill: 'currentColor' } as const;
const SOCIAL: Record<string, React.ReactNode> = {
  LinkedIn: <path d="M3 3h18v18H3zM6.5 9.5V18h2.8V9.5zM7.9 5.5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2M11 9.5V18h2.8v-4.4c0-1.2.3-2.3 1.7-2.3s1.5 1.3 1.5 2.4V18h2.8v-4.9c0-2.4-.5-4.2-3.3-4.2-1.3 0-2.2.7-2.6 1.4V9.5z" fillRule="evenodd" />,
  Facebook: <path d="M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 12 2" />,
  Instagram: <path d="M12 3c-2.4 0-2.7 0-3.7.1-3.3.1-5.1 2-5.2 5.2C3 9.3 3 9.6 3 12s0 2.7.1 3.7c.1 3.2 2 5.1 5.2 5.2 1 .1 1.3.1 3.7.1s2.7 0 3.7-.1c3.2-.1 5.1-2 5.2-5.2.1-1 .1-1.3.1-3.7s0-2.7-.1-3.7c-.1-3.2-2-5.1-5.2-5.2C14.7 3 14.4 3 12 3m0 1.6c2.4 0 2.7 0 3.6.1 2.4.1 3.6 1.3 3.7 3.7.1.9.1 1.2.1 3.6s0 2.7-.1 3.6c-.1 2.4-1.3 3.6-3.7 3.7-.9.1-1.2.1-3.6.1s-2.7 0-3.6-.1c-2.4-.1-3.6-1.3-3.7-3.7-.1-.9-.1-1.2-.1-3.6s0-2.7.1-3.6c.1-2.4 1.3-3.6 3.7-3.7.9-.1 1.2-.1 3.6-.1m0 2.8a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2m0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6m4.8-8.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2" />,
  X: <path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />,
  YouTube: <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8M10 15V9l5.2 3z" />,
};
export const SocialIcon = ({ platform }: { platform: string }) =>
  SOCIAL[platform] ? <svg {...brand}>{SOCIAL[platform]}</svg> : <span>{platform}</span>;
