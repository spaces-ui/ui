import { SvgIcon, type SvgIconProps } from './SvgIcon';

export function LogoIcon(props: SvgIconProps) {
  return (
    <SvgIcon width="128" height="32" viewBox="0 0 128 32" fill="none" display="block" {...props}>
      <rect width="32" height="32" rx="9" fill="#4F46E5" />
      <g transform="rotate(-24 16 16)">
        <ellipse cx="16" cy="16" rx="12.5" ry="4.4" stroke="#fff" strokeWidth="2" />
        <circle cx="16" cy="16" r="6.2" fill="#fff" stroke="#4F46E5" strokeWidth="1.6" />
        <path d="M3.5 16a12.5 4.4 0 0 0 25 0" stroke="#fff" strokeWidth="2" />
      </g>
      <text
        x="40"
        y="22.5"
        fill="currentColor"
        fontFamily="-apple-system, system-ui, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
        fontSize="17"
        fontWeight="700"
      >
        Spaces UI
      </text>
    </SvgIcon>
  );
}
