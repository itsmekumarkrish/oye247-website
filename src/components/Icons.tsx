import type { SVGProps } from "react";

export function BrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="5"
        fill="#1D4ED8"
      />
      <rect
        x="6.5"
        y="6.5"
        width="15"
        height="15"
        rx="2.5"
        stroke="#FFFFFF"
        strokeWidth="1.75"
      />
      <path
        d="M11.5 14H16.5M14 11.5V16.5"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LayersIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M10 3L2.5 7L10 11L17.5 7L10 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 10.5L10 14.5L17.5 10.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 14L10 18L17.5 14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ServerIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <rect
        x="3"
        y="3"
        width="14"
        height="5.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect
        x="3"
        y="11.5"
        width="14"
        height="5.5"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="6" cy="5.75" r="0.9" fill="currentColor" />
      <circle cx="6" cy="14.25" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function CloudIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6.2 15.5H14.2C16.2 15.5 17.7 14 17.7 12.1C17.7 10.3 16.4 8.9 14.7 8.7C14.1 6.1 11.8 4.2 9.1 4.2C6 4.2 3.5 6.7 3.5 9.8C3.5 10 3.5 10.3 3.6 10.5C2.5 11.1 2 12.1 2 13.2C2 14.5 3.1 15.5 4.4 15.5H6.2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CpuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}>
      <rect
        x="5.5"
        y="5.5"
        width="9"
        height="9"
        rx="1.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M8 2.5V5.5M12 2.5V5.5M8 14.5V17.5M12 14.5V17.5M2.5 8H5.5M2.5 12H5.5M14.5 8H17.5M14.5 12H17.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArrowRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M3.5 8H12.5M12.5 8L8.75 4.25M12.5 8L8.75 11.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8 12.5V3.5M8 3.5L4.25 7.25M8 3.5L11.75 7.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10 2C5.58 2 2 5.64 2 10.14c0 3.6 2.29 6.65 5.47 7.73.4.07.55-.18.55-.39 0-.19-.01-.82-.01-1.49-2.01.38-2.53-.5-2.69-.96-.09-.23-.48-.96-.82-1.15-.28-.15-.68-.53-.01-.54.63-.01 1.08.59 1.23.83.72 1.23 1.87.88 2.33.67.07-.53.28-.88.51-1.08-1.78-.2-3.64-.9-3.64-4.01 0-.89.31-1.62.82-2.19-.08-.2-.36-1.03.08-2.14 0 0 .67-.22 2.2.84a7.5 7.5 0 0 1 4 0c1.53-1.06 2.2-.84 2.2-.84.44 1.11.16 1.94.08 2.14.51.57.82 1.29.82 2.19 0 3.12-1.87 3.81-3.65 4.01.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.47.55.39A8.13 8.13 0 0 0 18 10.14C18 5.64 14.42 2 10 2Z"
      />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M5.19 6.67a1.52 1.52 0 1 1 0-3.04 1.52 1.52 0 0 1 0 3.04ZM3.88 7.89h2.62v8.43H3.88V7.89Zm4.26 0h2.51v1.15h.04c.35-.66 1.2-1.36 2.48-1.36 2.65 0 3.14 1.75 3.14 4.02v4.62h-2.62v-4.1c0-.98-.02-2.24-1.36-2.24-1.37 0-1.58 1.07-1.58 2.17v4.17H8.14V7.89Z" />
    </svg>
  );
}

export function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M14.75 3.25h2.3l-5.02 5.74L18 16.75h-4.63l-3.63-4.74-4.15 4.74H3.28l5.37-6.14L3 3.25h4.75l3.28 4.33 3.72-4.33Zm-.81 12.13h1.27L6.97 4.55H5.6l8.34 10.83Z" />
    </svg>
  );
}
