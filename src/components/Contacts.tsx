import { Container } from "./Container";
import WhatsappLogo from "../assets/socials/WhatsApp.svg";
import GithubLogo from "../assets/socials/GitHub.svg";
import EmailLogo from "../assets/socials/Email.svg";
import PhoneLogo from "../assets/socials/Phone number.svg";

const EXTERNAL_LINK_PROPS = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "My Projects", href: "#tech" },
  { label: "Contact", href: "#contact" },
  { label: "Coming Soon", href: "#soon" },
] as const;

// `position` is relative to the (cropped) orbit area below: viewBox "0 60 1000 360".
const CONTACTS = [
  {
    label: "Email",
    href: "mailto:hello@example.com",
    icon: EmailLogo,
    external: false,
    position: "min-[760px]:left-[31%] min-[760px]:top-[27%]",
  },
  {
    label: "Phone",
    href: "tel:+213000000000",
    icon: PhoneLogo,
    external: false,
    position: "min-[760px]:left-[77%] min-[760px]:top-[12%]",
  },
  {
    label: "GitHub",
    href: "https://github.com/your-handle",
    icon: GithubLogo,
    external: true,
    position: "min-[760px]:left-[65%] min-[760px]:top-[70%]",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/213000000000",
    icon: WhatsappLogo,
    external: true,
    position: "min-[760px]:left-[17%] min-[760px]:top-[84%]",
  },
];

const iconClasses = [
  "block h-auto w-full max-w-[5.25rem] select-none",
  "transition-transform duration-300 ease-out",
  "group-hover:scale-105",
  "group-focus-visible:scale-105",
  "group-active:scale-95",
  "motion-reduce:transform-none motion-reduce:transition-none",
  "motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100",
  "min-[760px]:w-[clamp(5.25rem,8.5vw,7.5rem)] min-[760px]:max-w-none",
].join(" ");

const linkClasses = [
  "group relative block rounded-full",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
].join(" ");

// Desktop-only tooltip; stays in the DOM (screen-reader only) on mobile.
const tooltipClasses = [
  "pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 -translate-x-1/2",
  "origin-bottom whitespace-nowrap rounded-lg border border-accent/50 px-4 py-1.5",
  "bg-[color-mix(in_srgb,var(--color-accent)_12%,var(--color-card))]",
  "text-base font-medium",
  "translate-y-1 scale-95 opacity-0",
  "transition-[opacity,translate,scale] duration-200 ease-out",
  "group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100",
  "group-focus-visible:translate-y-0 group-focus-visible:scale-100 group-focus-visible:opacity-100",
  "motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:transition-none",
  "max-[759px]:sr-only",
].join(" ");

const navLinkClasses = [
  "relative inline-block font-bold",
  "text-center",
  "transition-colors duration-300 hover:text-accent focus-visible:text-accent",
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
  "motion-reduce:transition-none",
  "after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:content-['']",
  "after:origin-left after:scale-x-0 after:bg-accent",
  "after:transition-transform after:duration-300 after:ease-out",
  "hover:after:scale-x-100 focus-visible:after:scale-x-100",
  "motion-reduce:after:transition-none",
  "aria-[current=location]:text-accent",
].join(" ");

export function Contacts() {
  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="pt-14 pb-12 min-[760px]:pt-20 min-[760px]:pb-14"
      >
        <Container>
          <h2 id="contact-heading" className="text-[2rem] font-bold">
            Reach Out to Me!
          </h2>
          <p className="mt-2 max-w-[38rem] text-xl text-muted">
            Have a project in mind? I'd love to hear from you.
          </p>

          <div className="relative mt-8 min-[760px]:mt-6">
            <svg
              aria-hidden="true"
              focusable="false"
              viewBox="0 60 1000 360"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 hidden h-full w-full min-[760px]:block"
            >
              <ellipse
                cx="500"
                cy="240"
                rx="460"
                ry="110"
                transform="rotate(-8 500 240)"
                fill="none"
                stroke="var(--color-border)"
                strokeWidth="1"
                opacity="0.6"
              />
              <ellipse
                cx="500"
                cy="240"
                rx="500"
                ry="129"
                transform="rotate(-8 500 240)"
                fill="none"
                stroke="var(--color-border)"
                strokeWidth="1"
                strokeDasharray="2 7"
                opacity="0.45"
              />
              <circle cx="150" cy="80" r="1.6" fill="var(--color-accent)" opacity="0.45" />
              <circle cx="860" cy="75" r="1.4" fill="var(--color-accent)" opacity="0.5" />
              <circle cx="880" cy="350" r="1.5" fill="var(--color-accent)" opacity="0.35" />
              <circle cx="250" cy="400" r="1.5" fill="var(--color-border)" opacity="0.8" />
              <circle cx="720" cy="410" r="1.4" fill="var(--color-border)" opacity="0.8" />
              <circle cx="60" cy="250" r="1.2" fill="var(--color-border)" />
            </svg>

            <ul className="relative grid grid-cols-4 items-center justify-items-center gap-1 min-[760px]:block min-[760px]:h-[clamp(15rem,27vw,21rem)]">
              {CONTACTS.map((contact) => (
                <li
                  key={contact.label}
                  className={`min-w-0 max-[759px]:w-full max-[759px]:flex max-[759px]:justify-center min-[760px]:absolute min-[760px]:-translate-x-1/2 min-[760px]:-translate-y-1/2 ${contact.position}`}
                >
                  <a
                    href={contact.href}
                    {...(contact.external ? EXTERNAL_LINK_PROPS : {})}
                    className={linkClasses}
                  >
                    <img src={contact.icon} alt="" draggable={false} className={iconClasses} />
                    <span role="tooltip" className={tooltipClasses}>
                      {contact.label}
                    </span>
                    {contact.external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <footer>
        <Container>
          <div className="flex justify-end border-t border-muted pt-5 pb-8">
            <nav aria-label="Footer">
              <ul className="flex items-center gap-6 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      aria-current={link.href === "#contact" ? "location" : undefined}
                      className={navLinkClasses}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Container>
      </footer>
    </>
  );
}
