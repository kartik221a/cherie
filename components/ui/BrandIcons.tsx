/** Brand icons (removed from lucide-react) drawn in the same 24×24 stroke style. */

type IconProps = {
  size?: number;
  className?: string;
  fill?: string;
  "aria-hidden"?: boolean | "true" | "false";
};

export function InstagramIcon({ size = 16, className, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...rest}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function YoutubeIcon({ size = 16, className, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...rest}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 4.2-2.7 24.13 24.13 0 0 1 10.6 0 2 2 0 0 1 4.2 2.7 24.12 24.12 0 0 1 0 10 2 2 0 0 1-4.2 2.7 24.13 24.13 0 0 1-10.6 0 2 2 0 0 1-4.2-2.7" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}
