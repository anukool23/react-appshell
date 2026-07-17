import type { ReactNode } from "react";
import { ShellLink } from "./ShellLink.js";
import type { BrandConfig, LinkComponent, NavLink } from "./types.js";

export interface HeaderProps {
  /** Leading brand / logo. */
  brand: BrandConfig;
  /** Primary navigation items. */
  links?: NavLink[];
  /**
   * Trailing slot — e.g. a login button, or an auth-aware user menu. Kept as a
   * render slot (not baked-in auth) so the library stays brand/app-agnostic.
   */
  actions?: ReactNode;
  /** How links render; defaults to a plain <a>. Pass e.g. Next's <Link> for in-zone nav. */
  linkComponent?: LinkComponent;
  className?: string;
}

/**
 * Configurable top bar. Stateless and presentational — no client JS — so it is
 * valid as a Server Component and carries no interactivity assumptions. A mobile
 * menu toggle can be layered on later as a separate opt-in client component.
 */
export function Header({ brand, links = [], actions, linkComponent, className }: HeaderProps) {
  const classes = className ? `appshell-header ${className}` : "appshell-header";
  return (
    <header className={classes}>
      <div className="appshell-header__inner">
        <ShellLink
          href={brand.href ?? "/"}
          linkComponent={linkComponent}
          className="appshell-brand"
        >
          {brand.label}
        </ShellLink>

        {links.length > 0 && (
          <nav className="appshell-nav" aria-label="Primary">
            {links.map((link) => (
              <ShellLink
                key={link.href}
                href={link.href}
                external={link.external}
                linkComponent={linkComponent}
                className="appshell-nav__link"
              >
                {link.label}
              </ShellLink>
            ))}
          </nav>
        )}

        {actions && <div className="appshell-header__actions">{actions}</div>}
      </div>
    </header>
  );
}
