import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
  { label: "Blogs", href: "#blogs" },
] as const;

const linkClasses = [
  "relative inline-block font-bold",
  "transition-colors duration-300 hover:text-accent focus-visible:text-accent",
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
  "motion-reduce:transition-none",
  "after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:content-['']",
  "after:origin-left after:scale-x-0 after:bg-accent",
  "after:transition-transform after:duration-300 after:ease-out",
  "hover:after:scale-x-100 focus-visible:after:scale-x-100",
  "motion-reduce:after:transition-none",
].join(" ");

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header className="mx-auto w-full max-w-7xl px-6 pt-6 text-foreground sm:px-10 sm:pt-8 md:px-12 md:pt-10 lg:px-16 lg:pt-16 xl:px-32 xl:pt-24">
      <div className="flex items-center justify-end md:justify-start">
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-14 lg:gap-20 xl:gap-30">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className={`${linkClasses} text-xl lg:text-2xl xl:text-[2rem]`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="relative flex size-11 items-center justify-center rounded-md text-foreground transition-colors duration-300 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none md:hidden"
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
                  className={`${linkClasses} text-xl`}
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
