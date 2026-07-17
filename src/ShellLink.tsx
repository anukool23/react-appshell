import type { ReactNode } from "react";
import type { LinkComponent } from "./types.js";

export interface ShellLinkProps {
  href: string;
  /** Force a plain <a> (full-page nav) even when a linkComponent is supplied. */
  external?: boolean;
  linkComponent?: LinkComponent;
  className?: string;
  children: ReactNode;
}

/**
 * Renders a link through the consumer's linkComponent when provided, otherwise
 * a plain <a>. `external` always falls back to <a> — cross-zone / off-site
 * links must be hard navigations, not client-side routes. This is the single
 * choke point that makes the library router-agnostic.
 */
export function ShellLink({
  href,
  external,
  linkComponent: Link,
  className,
  children,
}: ShellLinkProps) {
  if (Link && !external) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
