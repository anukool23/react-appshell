import { render, screen } from "@testing-library/react";
import type { LinkComponentProps } from "../index.js";
import { Footer, Header, ThemeProvider } from "../index.js";

describe("Header", () => {
  it("renders brand and nav links as plain <a> by default", () => {
    render(
      <Header
        brand={{ label: "Acme", href: "/home" }}
        links={[
          { label: "Blog", href: "/home/blog" },
          { label: "About", href: "/home/about" },
        ]}
      />,
    );

    const brand = screen.getByText("Acme");
    expect(brand.tagName).toBe("A");
    expect(brand.getAttribute("href")).toBe("/home");

    const blog = screen.getByText("Blog");
    expect(blog.tagName).toBe("A");
    expect(blog.getAttribute("href")).toBe("/home/blog");
  });

  it("routes non-external links through an injected linkComponent", () => {
    const CustomLink = ({ href, className, children }: LinkComponentProps) => (
      <a data-custom="true" href={href} className={className}>
        {children}
      </a>
    );

    render(
      <Header
        brand={{ label: "Acme" }}
        links={[
          { label: "In-App", href: "/home/x" },
          { label: "Off-Site", href: "https://example.com", external: true },
        ]}
        linkComponent={CustomLink}
      />,
    );

    // In-app link goes through the custom component…
    expect(screen.getByText("In-App").getAttribute("data-custom")).toBe("true");
    // …but an external link stays a plain <a> (hard navigation).
    expect(screen.getByText("Off-Site").getAttribute("data-custom")).toBeNull();
  });

  it("renders the actions slot", () => {
    render(<Header brand={{ label: "Acme" }} actions={<button>Login</button>} />);
    expect(screen.getByRole("button", { name: "Login" })).toBeTruthy();
  });
});

describe("Footer", () => {
  it("renders columns, links, and copyright", () => {
    render(
      <Footer
        columns={[
          {
            heading: "Product",
            links: [{ label: "Pricing", href: "/home/pricing" }],
          },
        ]}
        copyright="© 2026 Acme"
      />,
    );

    expect(screen.getByText("Product")).toBeTruthy();
    expect(screen.getByText("Pricing").getAttribute("href")).toBe("/home/pricing");
    expect(screen.getByText("© 2026 Acme")).toBeTruthy();
  });
});

describe("ThemeProvider", () => {
  it("emits only the CSS variables that were set", () => {
    const { container } = render(
      <ThemeProvider theme={{ primary: "#ff0000", maxWidth: "80rem" }}>
        <span>child</span>
      </ThemeProvider>,
    );

    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain("appshell");
    expect(root.style.getPropertyValue("--appshell-primary")).toBe("#ff0000");
    expect(root.style.getPropertyValue("--appshell-max-width")).toBe("80rem");
    // A key that wasn't set must not be emitted (falls back to styles.css default).
    expect(root.style.getPropertyValue("--appshell-bg")).toBe("");
  });
});
