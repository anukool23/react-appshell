# react-appshell

Brand-agnostic, configurable **app-shell primitives** for React — a `Header`, a `Footer`, and a CSS-variable `ThemeProvider`. No Tailwind, no CSS-in-JS runtime, no baked-in branding. Bring your own router's link.

📖 **[Documentation → forge.anukool.me/react-appshell](https://forge.anukool.me/react-appshell)**

```bash
npm install react-appshell
```

```tsx
import { ThemeProvider, Header, Footer } from "react-appshell";
import "react-appshell/styles.css";

export default function Layout({ children }) {
  return (
    <ThemeProvider theme={{ primary: "#4f46e5" }}>
      <Header
        brand={{ label: "Acme", href: "/" }}
        links={[
          { label: "Blog", href: "/blog" },
          { label: "Pricing", href: "/pricing" },
        ]}
        actions={<a href="/login">Log in</a>}
      />
      {children}
      <Footer
        columns={[
          { heading: "Product", links: [{ label: "Pricing", href: "/pricing" }] },
          { heading: "Company", links: [{ label: "About", href: "/about" }] },
        ]}
        copyright="© 2026 Acme"
      />
    </ThemeProvider>
  );
}
```

## Why the link component is injectable

Every link in the library renders through a `linkComponent` prop that defaults to
a plain `<a>`. That default is deliberate: a plain `<a>` is a **hard navigation**,
which is exactly what you want for links that cross app/deployment boundaries
(e.g. a multi-zone site where `/` and `/app` are separate deployments).

For in-app routes, pass your router's link and get client-side navigation:

```tsx
import Link from "next/link";

<Header
  brand={{ label: "Acme" }}
  links={[{ label: "Blog", href: "/blog" }]}
  linkComponent={Link}      // in-app links use <Link>…
/>
```

Any single link can still force a full navigation with `external: true` — useful
for off-site or cross-zone links even when a `linkComponent` is set:

```tsx
links={[{ label: "Status", href: "https://status.acme.com", external: true }]}
```

Your link component only needs to accept `{ href, className, children }`, so it
works with Next.js `<Link>`, React Router, TanStack Router, or anything else.

## Theming

Theming is pure CSS custom properties. Set them via the `ThemeProvider` `theme`
prop, or override the variables yourself in CSS. Unset values fall back to the
defaults in `styles.css` (which includes a `prefers-color-scheme: dark` block).

| `theme` key | CSS variable | Purpose |
|---|---|---|
| `primary` | `--appshell-primary` | Accent / link hover |
| `foreground` | `--appshell-fg` | Text |
| `muted` | `--appshell-muted` | Secondary text |
| `background` | `--appshell-bg` | Header/footer surface |
| `border` | `--appshell-border` | Dividers |
| `maxWidth` | `--appshell-max-width` | Inner content width |
| `fontFamily` | `--appshell-font` | Chrome font |

`ThemeProvider` renders a `<div class="appshell">` carrying the variables and
needs no client JavaScript, so it stays a valid **React Server Component** in
Next.js App Router. `Header` and `Footer` are likewise stateless.

## Components

- **`<Header>`** — `brand`, `links`, `actions` slot, `linkComponent`.
- **`<Footer>`** — `columns` (titled link groups), `copyright`, `bottom` slot, `linkComponent`.
- **`<ThemeProvider>`** — `theme`, `className`.
- **`<ShellLink>`** — the internal link renderer, exported for reuse.

## Roadmap

v1 ships Header, Footer, ThemeProvider. Interactive pieces (mobile menu, theme
toggle) and layout primitives (Container/PageShell) are planned as opt-in
additions — the CSS-variable + injectable-link foundation stays the same.

## License

MIT
