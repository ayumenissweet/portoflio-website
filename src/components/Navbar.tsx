import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "My Projects", href: "#tech" },
  { label: "Contact", href: "#contact" },
  { label: "Coming Soon", href: "#soon" },
] as const;

const LIGHT_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-sun preview-icon"><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>`;
const DARK_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-moon preview-icon"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>`;

const THEME_STORAGE_KEY = "theme";
const THEME_ANIMATION_MS = 500;

// Fluid link size: 18px on small tablets, grows smoothly, capped at 28px on huge screens.
const desktopLinkSize = "text-[clamp(1.125rem,0.8rem+0.9vw,1.75rem)]";

const linkClasses = [
  "relative inline-block whitespace-nowrap font-bold",
  "transition-colors duration-300 hover:text-accent focus-visible:text-accent",
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
  "motion-reduce:transition-none",
  "after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:content-['']",
  "after:origin-left after:scale-x-0 after:bg-accent",
  "after:transition-transform after:duration-300 after:ease-out",
  "hover:after:scale-x-100 focus-visible:after:scale-x-100",
  "motion-reduce:after:transition-none",
].join(" ");

const iconButtonBase =
  "relative flex size-11 shrink-0 items-center justify-center rounded-md text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

// Burger keeps the accent color on hover.
const burgerButtonClasses = `${iconButtonBase} transition-colors duration-300 hover:text-accent motion-reduce:transition-none`; /** Saved choice first, then the OS preference. Dark is the base theme. */
function getInitialIsLight(): boolean {
  if (typeof window === "undefined") return false;

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "light") return true;
    if (stored === "dark") return false;
  } catch {
    // Storage can be blocked (private mode, strict settings). Fall through.
  }

  return window.matchMedia("(prefers-color-scheme: light)").matches;
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLight, setIsLight] = useState(getInitialIsLight);
  const animationTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Apply the theme: `.light` on <html> overrides the dark defaults.
  useEffect(() => {
    document.documentElement.classList.toggle("light", isLight);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isLight ? "light" : "dark");
    } catch {
      // Ignore: the theme still works for this session.
    }
  }, [isLight]);

  useEffect(() => () => window.clearTimeout(animationTimer.current), []);

  const toggleTheme = () => {
    const root = document.documentElement;

    // `.theme-animating` enables the color transitions in index.css, and is
    // removed afterwards so it never interferes with normal hover effects.
    root.classList.add("theme-animating");
    window.clearTimeout(animationTimer.current);
    animationTimer.current = window.setTimeout(
      () => root.classList.remove("theme-animating"),
      THEME_ANIMATION_MS,
    );

    setIsLight((light) => !light);
  };

  return (
    <header className="text-foreground">
      <div className="flex items-center justify-end gap-6 md:justify-between">
        <nav aria-label="Primary" className="hidden min-w-0 md:block">
          <ul className="flex items-center gap-[clamp(1.5rem,4vw,5rem)]">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className={`${linkClasses} ${desktopLinkSize}`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile: theme toggle sits left of the burger. Desktop: far right. */}
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
            className={`${iconButtonBase} group`}
          >
            <span
              aria-hidden="true"
              className="flex items-center justify-center group-hover:animate-[theme-icon-spin_700ms_ease-in-out] group-focus-visible:animate-[theme-icon-spin_700ms_ease-in-out] motion-reduce:animate-none"
              dangerouslySetInnerHTML={{
                __html: isLight ? DARK_ICON : LIGHT_ICON,
              }}
            />
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`${burgerButtonClasses} md:hidden`}
          >
            <span aria-hidden="true" className="flex w-6 flex-col gap-1.25">
              <span
                className={`h-0.5 w-full rounded-full bg-current transition-transform duration-300 ease-out motion-reduce:transition-none ${
                  isOpen ? "translate-y-1.75 rotate-45" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full rounded-full bg-current transition-opacity duration-200 ease-out motion-reduce:transition-none ${
                  isOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`h-0.5 w-full rounded-full bg-current transition-transform duration-300 ease-out motion-reduce:transition-none ${
                  isOpen ? "-translate-y-1.75 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        inert={!isOpen}
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none md:hidden ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0">
          <ul className="flex flex-col items-start gap-4 pt-6 pb-2">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className={`${linkClasses} text-[clamp(1.125rem,1rem+0.8vw,1.375rem)]`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
