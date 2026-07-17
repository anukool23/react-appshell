import type { ComponentType, ReactNode } from "react";

/**
 * The single most important type in the library.
 *
 * A "link component" lets a consumer decide how navigation renders. The default
 * is a plain `<a>` — which is exactly what cross-deployment / multi-zone links
 * need (a hard navigation, not a client-side route). A Next.js consumer can
 * pass their `<Link>` for in-app routes instead. Because every link in the
 * library goes through this, the same Header/Footer works in a plain HTML app,
 * a Next.js app, a React Router app — anything.
 *
 * The contract is intentionally the minimum every router's link shares:
 * `href` + `children`, plus an optional `className`.
 */
export interface LinkComponentProps {
  href: string;
  className?: string;
  children: ReactNode;
}

export type LinkComponent = ComponentType<LinkComponentProps>;

/** A single navigable item used across Header and Footer. */
export interface NavLink {
  label: string;
  href: string;
  /** Force a full-page navigation for this item even when a client-side linkComponent is set. */
  external?: boolean;
}

/** Branding shown at the leading edge of the Header. */
export interface BrandConfig {
  /** Text label, or any node (e.g. an inline SVG logo). */
  label: ReactNode;
  /** Where the brand links to. Defaults to "/". */
  href?: string;
}

/** A titled group of links in the Footer. */
export interface FooterColumn {
  heading: string;
  links: NavLink[];
}

/**
 * Theme is expressed purely as CSS custom properties, so it works without
 * Tailwind or any CSS framework and can be overridden per-page. Every field is
 * optional; unset values fall back to the library defaults in styles.css.
 */
export interface AppShellTheme {
  /** Primary brand / accent color (links, active states). */
  primary?: string;
  /** Default foreground text color. */
  foreground?: string;
  /** Muted / secondary text color. */
  muted?: string;
  /** Surface background (header/footer bars). */
  background?: string;
  /** Border / divider color. */
  border?: string;
  /** Max content width for the inner container (e.g. "72rem"). */
  maxWidth?: string;
  /** Base font family for shell chrome. */
  fontFamily?: string;
}
