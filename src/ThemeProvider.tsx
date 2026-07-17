import type { CSSProperties, ReactNode } from "react";
import type { AppShellTheme } from "./types.js";

export interface ThemeProviderProps {
  theme?: AppShellTheme;
  className?: string;
  children: ReactNode;
}

/**
 * Maps an AppShellTheme onto CSS custom properties. Theming is pure CSS
 * variables (no Tailwind, no CSS-in-JS runtime), so it works in any app, can be
 * overridden per-page, and — importantly — needs no client JavaScript, so this
 * stays a valid React Server Component in Next.js App Router.
 *
 * Only keys the consumer set are emitted; everything else falls back to the
 * defaults declared on `.appshell` in styles.css.
 */
const CSS_VAR_BY_KEY: Record<keyof AppShellTheme, string> = {
  primary: "--appshell-primary",
  foreground: "--appshell-fg",
  muted: "--appshell-muted",
  background: "--appshell-bg",
  border: "--appshell-border",
  maxWidth: "--appshell-max-width",
  fontFamily: "--appshell-font",
};

function toCssVars(theme: AppShellTheme | undefined): CSSProperties {
  const vars: Record<string, string> = {};
  if (theme) {
    for (const key of Object.keys(theme) as (keyof AppShellTheme)[]) {
      const value = theme[key];
      if (value !== undefined) vars[CSS_VAR_BY_KEY[key]] = value;
    }
  }
  return vars as CSSProperties;
}

export function ThemeProvider({ theme, className, children }: ThemeProviderProps) {
  const classes = className ? `appshell ${className}` : "appshell";
  return (
    <div className={classes} style={toCssVars(theme)}>
      {children}
    </div>
  );
}
