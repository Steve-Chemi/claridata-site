import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  primary:
    "gradient-brand text-white shadow-lg shadow-blue-500/25 hover:opacity-90 focus-visible:outline-blue-500",
  secondary:
    "border border-navy-200 text-navy-700 hover:border-blue-500 hover:text-blue-500 dark:border-navy-600 dark:text-navy-100 dark:hover:border-cyan-400 dark:hover:text-cyan-400 focus-visible:outline-blue-500",
  ghost:
    "text-blue-500 hover:text-violet-500 dark:text-cyan-400 dark:hover:text-cyan-300",
};

export function CtaLink({
  href,
  variant = "primary",
  children,
  external = false,
  className = "",
}: {
  href: string;
  variant?: keyof typeof styles;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
  const cls = `${base} ${styles[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
