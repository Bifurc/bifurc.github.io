import { useId } from "react";

type IconProps = { className?: string };

/** Four Windows panes in Microsoft's brand blue. */
export function WindowsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="#0078D4"
        d="M2 4.6 10.4 3.4v7.9H2zM11.5 3.25 22 1.7v9.6H11.5zM2 12.4h8.4v7.9L2 19.1zM11.5 12.4H22v9.9l-10.5-1.5z"
      />
    </svg>
  );
}

/** The Apple logo, in the text colour so it reads on light and dark. */
export function AppleIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
      />
    </svg>
  );
}

/** The Microsoft Store bag, with the four-colour tile. */
export function MicrosoftStoreIcon({ className }: IconProps) {
  const gradient = useId();

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2FA6F5" />
          <stop offset="1" stopColor="#0A5FD0" />
        </linearGradient>
      </defs>
      <path
        d="M8 8V6.5a4 4 0 0 1 8 0V8"
        fill="none"
        stroke="#7DB9F5"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        fill={`url(#${gradient})`}
        d="M3.2 8h17.6a.8.8 0 0 1 .8.86l-1.1 11.2A2.4 2.4 0 0 1 18.1 22H5.9a2.4 2.4 0 0 1-2.4-1.94L2.4 8.86A.8.8 0 0 1 3.2 8z"
      />
      <path fill="#F25022" d="M7.6 11.4h4.1v4.1H7.6z" />
      <path fill="#7FBA00" d="M12.3 11.4h4.1v4.1h-4.1z" />
      <path fill="#00A4EF" d="M7.6 16.1h4.1v4.1H7.6z" />
      <path fill="#FFB900" d="M12.3 16.1h4.1v4.1h-4.1z" />
    </svg>
  );
}

/** A simplified Tux: dark body, light belly, orange beak and feet. */
export function LinuxIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="#23262B"
        d="M12 1.5c-2.5 0-3.6 2.2-3.6 4.6 0 1.4-.4 2.2-1.2 3.4C6 11.3 4.6 13.5 4.6 16c0 1.4.5 2.3 1.4 2.9-.2 1.2.6 2.1 1.8 2.1h8.4c1.2 0 2-.9 1.8-2.1.9-.6 1.4-1.5 1.4-2.9 0-2.5-1.4-4.7-2.6-6.5-.8-1.2-1.2-2-1.2-3.4 0-2.4-1.1-4.6-3.6-4.6z"
      />
      <path
        fill="#F2F2F2"
        d="M12 9.2c-1.7 0-3 1.7-3 4.3 0 2.7 1.1 5.2 3 5.2s3-2.5 3-5.2c0-2.6-1.3-4.3-3-4.3z"
      />
      <circle cx="10.4" cy="5.7" r=".9" fill="#fff" />
      <circle cx="13.6" cy="5.7" r=".9" fill="#fff" />
      <circle cx="10.5" cy="5.8" r=".4" fill="#111" />
      <circle cx="13.5" cy="5.8" r=".4" fill="#111" />
      <path fill="#F5A623" d="M10.2 7.2c.6-.5 3-.5 3.6 0 .2.9-1 1.7-1.8 1.7s-2-.8-1.8-1.7z" />
      <path
        fill="#F5A623"
        d="M4.6 21.2c-.4-1 .7-1.8 2-1.9 1.2 0 2 .6 2.1 1.4.1.8-.8 1.1-2.2 1.1-.9 0-1.7-.1-1.9-.6zM19.4 21.2c.4-1-.7-1.8-2-1.9-1.2 0-2 .6-2.1 1.4-.1.8.8 1.1 2.2 1.1.9 0 1.7-.1 1.9-.6z"
      />
    </svg>
  );
}

/** The Debian swirl, in Debian red. */
export function DebianIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M13.2 3.2c-4.3-.6-8 2.6-8 6.9 0 3.6 2.7 6.4 6.1 6.4 2.8 0 4.9-2 4.9-4.6 0-2.2-1.6-3.8-3.6-3.8-1.7 0-3 1.2-3 2.8 0 1.2.9 2.1 2 2.1.8 0 1.5-.5 1.5-1.3"
        fill="none"
        stroke="#D70A53"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M14.5 19.3c3.5-1 5.8-4.1 5.6-8"
        fill="none"
        stroke="#D70A53"
        strokeWidth="1.9"
        strokeLinecap="round"
        opacity=".6"
      />
    </svg>
  );
}

/** Google Chrome: red, green and yellow wedges around a blue lens. */
export function ChromeIcon({ className }: IconProps) {
  const clip = useId();

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <defs>
        <clipPath id={clip}>
          <circle cx="12" cy="12" r="11.5" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="24" height="24" fill="#EA4335" />
        <path fill="#34A853" d="M12 12-.12 5v14L12 26z" />
        <path fill="#FBBC04" d="M12 12v14l12.12-7V5z" />
        <path fill="#EA4335" d="M12 12-.12 5 12-2l12.12 7z" />
      </g>
      <circle cx="12" cy="12" r="5.6" fill="#fff" />
      <circle cx="12" cy="12" r="4.3" fill="#4285F4" />
    </svg>
  );
}

/** Mozilla Firefox, as a flame-coloured disc with the fox's swirl cut in. */
export function FirefoxIcon({ className }: IconProps) {
  const base = useId();
  const flame = useId();

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <defs>
        <linearGradient id={base} x1=".85" y1=".1" x2=".15" y2=".9">
          <stop offset="0" stopColor="#FFE226" />
          <stop offset=".35" stopColor="#FF7139" />
          <stop offset=".7" stopColor="#E31587" />
          <stop offset="1" stopColor="#7C2AE8" />
        </linearGradient>
        <radialGradient id={flame} cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#FFBD4F" />
          <stop offset="1" stopColor="#FF4F5E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="12" cy="12" r="10.8" fill={`url(#${base})`} />
      <circle cx="12" cy="12" r="10.8" fill={`url(#${flame})`} />
      <path
        fill="#321C64"
        d="M12.4 6.2c3.3 0 5.9 2.3 5.9 5.6 0 3.5-2.8 6.2-6.4 6.2-3 0-5.4-2-5.4-4.9 0-2.2 1.6-3.8 3.6-3.8 1.6 0 2.8 1.1 2.8 2.5 0 1-.8 1.8-1.8 1.8-.7 0-1.3-.5-1.3-1.2 0-.5.3-.9.8-1.1-.9-.2-1.7.6-1.7 1.7 0 1.5 1.3 2.6 3 2.6 2 0 3.5-1.6 3.5-3.6 0-2.5-2-4.4-4.6-4.4-.7 0-1.4.2-2 .5.8-1.2 2-2 3.6-2z"
        opacity=".85"
      />
    </svg>
  );
}
