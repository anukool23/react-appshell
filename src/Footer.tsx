import type { ReactNode } from "react";
import { ShellLink } from "./ShellLink.js";
import type { FooterColumn, LinkComponent } from "./types.js";

export interface FooterProps {
  /** Titled link groups. */
  columns?: FooterColumn[];
  /** Copyright / legal line shown in the bottom bar. String or custom node. */
  copyright?: ReactNode;
  /** Extra bottom-bar content (e.g. social icons, legal links). */
  bottom?: ReactNode;
  /** How links render; defaults to a plain <a>. */
  linkComponent?: LinkComponent;
  className?: string;
}

/**
 * Configurable footer with link columns and a bottom bar. Stateless — valid as
 * a Server Component.
 */
export function Footer({
  columns = [],
  copyright,
  bottom,
  linkComponent,
  className,
}: FooterProps) {
  const classes = className ? `appshell-footer ${className}` : "appshell-footer";
  return (
    <footer className={classes}>
      {columns.length > 0 && (
        <div className="appshell-footer__inner">
          {columns.map((column) => (
            <div key={column.heading} className="appshell-footer__col">
              <h3 className="appshell-footer__heading">{column.heading}</h3>
              <ul className="appshell-footer__list">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <ShellLink
                      href={link.href}
                      external={link.external}
                      linkComponent={linkComponent}
                      className="appshell-footer__link"
                    >
                      {link.label}
                    </ShellLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {(copyright || bottom) && (
        <div className="appshell-footer__bottom">
          {copyright && <div className="appshell-footer__copyright">{copyright}</div>}
          {bottom && <div className="appshell-footer__bottom-extra">{bottom}</div>}
        </div>
      )}
    </footer>
  );
}
