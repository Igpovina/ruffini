import type { IconName } from "@/app/lib/site";

type IconProps = { className?: string };

/**
 * Lightweight inline SVG icons. Stroke-based so they inherit `currentColor`.
 * Add new icons here and extend `IconName` in lib/site.ts to use them.
 */
const paths: Record<IconName, React.ReactNode> = {
  menu: (
    <>
      <path d="M4 6h16M4 12h16M4 18h10" />
    </>
  ),
  delivery: (
    <>
      <path d="M3 7h11v8H3z" />
      <path d="M14 10h4l3 3v2h-7z" />
      <circle cx="7" cy="18" r="1.6" />
      <circle cx="17.5" cy="18" r="1.6" />
    </>
  ),
  location: (
    <>
      <path d="M12 21s-6.5-5.4-6.5-10.2A6.5 6.5 0 0 1 12 4a6.5 6.5 0 0 1 6.5 6.8C18.5 15.6 12 21 12 21z" />
      <circle cx="12" cy="10.5" r="2.3" />
    </>
  ),
  phone: (
    <path d="M6.6 3.5 9 3l1.6 4.2-1.9 1.4a12 12 0 0 0 5.3 5.3l1.4-1.9L19.6 14l-.5 2.4a2 2 0 0 1-2.2 1.6A14.5 14.5 0 0 1 4 5.7a2 2 0 0 1 1.6-2.2z" />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </>
  ),
  whatsapp: (
    <path d="M12 3.8a8.1 8.1 0 0 0-6.9 12.3L4 20.2l4.2-1.1A8.1 8.1 0 1 0 12 3.8zm0 1.6a6.5 6.5 0 0 1 5.5 9.9 6.5 6.5 0 0 1-8.6 2.3l-.3-.2-2.5.6.7-2.4-.2-.3A6.5 6.5 0 0 1 12 5.4zm-2.4 3c-.2 0-.4 0-.6.3-.2.3-.8.8-.8 1.9s.8 2.2 1 2.4c.1.2 1.6 2.5 4 3.4 2 .8 2.4.7 2.8.6.4 0 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1l-.6-.3-1.4-.7c-.2-.1-.4-.1-.5.1l-.6.8c-.1.2-.3.2-.5.1a5.3 5.3 0 0 1-1.6-1 6 6 0 0 1-1.1-1.4c-.1-.2 0-.3.1-.4l.4-.5.3-.5v-.4l-.7-1.6c-.1-.4-.3-.4-.5-.4z" />
  ),
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.4" />
      <circle cx="16.6" cy="7.4" r="1" fill="currentColor" stroke="none" />
    </>
  ),
};

export function Icon({ name, className }: { name: IconName } & IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
