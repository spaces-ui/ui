import { classNames } from '@spaces-ui/utils';
import { SvgIcon, type SvgIconProps } from './SvgIcon';

export function LogoIcon(props: SvgIconProps) {
  return (
    <SvgIcon
      width="128"
      height="32"
      viewBox="0 0 128 32"
      fill="none"
      className={classNames(props.className, 'no-uwu')}
      display="block"
      {...props}
    >
      <rect width="32" height="32" rx="9" fill="#4F46E5" />
      <g transform="rotate(-24 16 16)">
        <ellipse cx="16" cy="16" rx="12.5" ry="4.4" stroke="#fff" strokeWidth="2" />
        <circle cx="16" cy="16" r="6.2" fill="#fff" stroke="#4F46E5" strokeWidth="1.6" />
        <path d="M3.5 16a12.5 4.4 0 0 0 25 0" stroke="#fff" strokeWidth="2" />
      </g>
      <circle cx="25.3" cy="8.6" r="1.8" fill="#C7D2FE" />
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
