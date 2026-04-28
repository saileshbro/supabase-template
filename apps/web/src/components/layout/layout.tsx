import { Activity, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/todos", label: "Todos" },
  { href: "/contact", label: "Contact" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, left: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <div className="pointer-events-auto w-full max-w-5xl">
          <nav className="flex justify-between items-center gap-3 px-4 sm:px-6 py-2.5 bg-background/40 backdrop-blur-xl rounded-full border border-border shadow-2xl">
            <Link to="/" className="flex items-center gap-3 shrink-0">
              <span className="w-7 h-7 sm:w-8 sm:h-8 bg-primary rounded flex items-center justify-center text-primary-foreground text-xs font-bold">
                ST
              </span>
              <span className="text-foreground font-bold tracking-tight hidden sm:block">
                supabase-template
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1 px-4 py-1 rounded-full border border-border bg-muted/40">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    location.pathname === link.href
                      ? "text-foreground bg-muted"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-3 shrink-0">
              <ThemeToggle />
              <Link
                to="/signup"
                className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
              >
                Get started
              </Link>
            </div>

            <div className="flex md:hidden items-center gap-2 shrink-0">
              <ThemeToggle />
              <button
                type="button"
                className="p-2 text-muted-foreground hover:text-foreground rounded-full"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </nav>

          <Activity mode={mobileMenuOpen ? "visible" : "hidden"} name="mobile-nav">
            <div className="md:hidden mt-2 rounded-2xl border border-border bg-background/95 backdrop-blur-xl shadow-2xl overflow-hidden">
              <div className="px-4 py-3 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      location.pathname === link.href
                        ? "text-foreground bg-muted"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-2 border-t border-border">
                  <Link
                    to="/signup"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full rounded-full bg-primary px-5 py-2 text-center text-sm font-medium text-primary-foreground hover:opacity-90"
                  >
                    Get started
                  </Link>
                </div>
              </div>
            </div>
          </Activity>
        </div>
      </div>

      <main className="pt-24">{children}</main>

      <footer className="border-t border-border bg-background">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <Link to="/" className="flex items-center gap-2">
              <span className="w-7 h-7 bg-primary rounded flex items-center justify-center text-primary-foreground text-xs font-bold">
                ST
              </span>
              <span className="font-bold tracking-tight">supabase-template</span>
            </Link>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
              <Link to="/terms" className="hover:text-foreground transition-colors">Terms</Link>
              <Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link>
            </div>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} supabase-template
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
