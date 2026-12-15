import Link from "next/link";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link className={`brand ${light ? "brand-light" : ""}`} href="/" aria-label="AWA Migration Plugin home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 36 36" fill="none">
          <path d="M7 18a11 11 0 0 1 18.8-7.8l2.4-2.4v9h-9l3.5-3.5A6.6 6.6 0 1 0 24.6 22H29a11 11 0 0 1-22-4Z" fill="currentColor" />
          <path d="M29 18a11 11 0 0 1-18.8 7.8l-2.4 2.4v-9h9l-3.5 3.5A6.6 6.6 0 1 0 11.4 14H7a11 11 0 0 1 22 4Z" fill="#06B6D4" />
        </svg>
      </span>
      <span><b>AWA</b> Migration Plugin</span>
    </Link>
  );
}
