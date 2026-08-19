import type { ComponentPropsWithoutRef, ReactNode } from "react";

/** The single alignment rail every section shares. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

/** Small numbered section label, e.g. "01 — About". */
export function SectionLabel({
  index,
  children,
  tone = "light",
  className = "",
}: {
  index?: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const base = tone === "dark" ? "text-ash-light" : "text-ash";
  return (
    <p
      className={`flex items-center gap-3 font-label text-[11px] uppercase tracking-[0.22em] ${base} ${className}`}
    >
      {index ? <span className="text-clay">{index}</span> : null}
      <span
        aria-hidden="true"
        className={`h-px w-8 ${tone === "dark" ? "bg-rule-dark" : "bg-rule"}`}
      />
      <span>{children}</span>
    </p>
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={`h-4 w-4 ${className}`}
    >
      <path
        d="M4 10h11M10.5 5l4.5 5-4.5 5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={`h-4 w-4 ${className}`}
    >
      <path
        d="M6.2 3.5 7.8 7 6.4 8.5a9.6 9.6 0 0 0 5.1 5.1L13 12.2l3.5 1.6v2.4c0 .7-.6 1.3-1.3 1.2C8.4 16.9 3.1 11.6 2.8 4.8c0-.7.5-1.3 1.2-1.3h2.2Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type ButtonLinkProps = ComponentPropsWithoutRef<"a"> & {
  variant?: "solid" | "outline" | "light";
  children: ReactNode;
};

/** Shared CTA styling — one button language across the whole page. */
export function ButtonLink({
  variant = "solid",
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  const variants = {
    solid:
      "bg-ink text-bone border border-ink hover:bg-clay hover:border-clay",
    outline:
      "bg-transparent text-ink border border-ink/25 hover:border-ink/60 hover:bg-ink/[0.04]",
    light:
      "bg-bone/0 text-bone border border-bone/35 hover:bg-bone hover:text-ink hover:border-bone",
  } as const;

  return (
    <a
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[13px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
