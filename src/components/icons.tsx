import type { SVGProps } from "react";

export function PageTableSimIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="3" width="7" height="18" rx="1" />
      <path d="M10 7h1.5a2.5 2.5 0 0 1 0 5h-1" />
      <path d="M10 12h2a2 2 0 0 1 0 4h-2" />
      <path d="M17.5 15.5l3-3-3-3" />
      <path d="M14 12.5h6.5" />
    </svg>
  );
}
