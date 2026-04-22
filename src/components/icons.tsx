import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function BaseIcon(props: IconProps) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      {...props}
    />
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </BaseIcon>
  );
}

export function CloudIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M7.5 18h9a4 4 0 0 0 .32-8 5.5 5.5 0 0 0-10.72 1.5A3.5 3.5 0 0 0 7.5 18Z" />
      <path d="M10.5 11.5 12 10l1.5 1.5" />
      <path d="M12 10v6" />
    </BaseIcon>
  );
}

export function CodeIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m8 8-4 4 4 4" />
      <path d="m16 8 4 4-4 4" />
      <path d="m13.5 5-3 14" />
    </BaseIcon>
  );
}

export function InterfaceIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect height="14" rx="2.5" width="18" x="3" y="5" />
      <path d="M7 9h5" />
      <path d="M7 13h10" />
      <path d="M7 17h7" />
    </BaseIcon>
  );
}

export function LeadershipIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="8" r="3" />
      <path d="M5 20a5.5 5.5 0 0 1 14 0" />
      <path d="M4 10h3" />
      <path d="M17 10h3" />
    </BaseIcon>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect height="14" rx="2" width="18" x="3" y="5" />
      <path d="m4 7 8 6 8-6" />
    </BaseIcon>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M7.7 4.8c.5-.5 1.4-.5 1.9 0l1.8 1.8c.5.5.5 1.3.1 1.8l-1 1.2a1 1 0 0 0 0 1.3l2.2 2.2a1 1 0 0 0 1.3 0l1.2-1c.5-.4 1.3-.4 1.8.1l1.8 1.8c.5.5.5 1.4 0 1.9l-1 1c-1.3 1.3-3.4 1.5-4.9.5a25.1 25.1 0 0 1-7.6-7.6c-1-1.5-.8-3.6.5-4.9l1-1Z" />
    </BaseIcon>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 21s6-5.1 6-10a6 6 0 1 0-12 0c0 4.9 6 10 6 10Z" />
      <circle cx="12" cy="11" r="2" />
    </BaseIcon>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect height="18" rx="2" width="18" x="3" y="3" />
      <path d="M8 10v6" />
      <path d="M8 7h.01" />
      <path d="M12 16v-3.4a2.6 2.6 0 0 1 5.2 0V16" />
      <path d="M12 10v6" />
    </BaseIcon>
  );
}

export function GitHubIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M9 19c-4.2 1.3-4.2-2.2-6-2.5" />
      <path d="M15 21v-3.2a2.8 2.8 0 0 0-.8-2c2.6-.3 5.3-1.3 5.3-5.9a4.6 4.6 0 0 0-1.2-3.1 4.3 4.3 0 0 0-.1-3.1s-1-.3-3.2 1.2a11.2 11.2 0 0 0-6 0C6.8 3.4 5.8 3.7 5.8 3.7a4.3 4.3 0 0 0-.1 3.1 4.6 4.6 0 0 0-1.2 3.1c0 4.5 2.7 5.5 5.3 5.9a2.5 2.5 0 0 0-.8 2V21" />
    </BaseIcon>
  );
}
