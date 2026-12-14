import { Container } from "./Container";
import SummerSchool from "../assets/projects-sites/summer-school.png";
import PuzzleGame from "../assets/projects-sites/omc-canvas.png";
import Notepad from "../assets/projects-sites/c-project.png";

const PROJECTS = [
  {
    name: "Summer School",
    description:
      "Registration website for the Open Minds Club's Summer School. It handled 700 concurrent users and 500 registrants, around 1,500 unique visitors in total.",
    role: "Built several pages, implemented all the animations and designed a few screens.",
    link: {
      label: "Visit website",
      href: "https://summer-school-v3.vercel.app/",
    },
    screenshot: SummerSchool,
  },
  {
    name: "Puzzle Game",
    description:
      "A compact puzzle game that doubles as a showcase: solving it reveals the club members' projects and their work.",
    role: "Supervised the project and built the backend.",
    link: {
      label: "Visit website",
      href: "https://omc-canvas.vercel.app/",
    },
    screenshot: PuzzleGame,
  },
  {
    name: "Notepad Editor in C",
    category: "Text editor",
    description:
      "A line editor inspired by Ed, driven entirely by keyboard shortcuts, with linked lists, file I/O and undo/redo. My very first computer science project.",
    role: "",
    link: {
      label: "Source code",
      href: "https://github.com/ayumenissweet/NotePad-Editor-in-C",
    },
    screenshot: Notepad,
  },
];

export default function ProjectsTimeline() {
  return (
    <Container>
      <header className="pb-12 min-[760px]:pb-16">
        <h2 className="text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)] font-bold leading-tight text-accent">
          My Projects
        </h2>
        <p className="mt-2 max-w-[38rem] text-[clamp(1rem,0.92rem+0.4vw,1.25rem)] font-medium">
          Web applications and command-line tools I've built.
        </p>
      </header>

      <ol className="relative flex flex-col gap-12 before:absolute before:inset-y-0 before:left-0 before:border-l before:border-dotted before:border-border before:opacity-60 before:content-[''] min-[760px]:gap-20 min-[760px]:before:left-1/2">
        {PROJECTS.map((project, index) => {
          const reversed = index % 2 === 1;

          return (
            <li
              key={project.name}
              className={`relative grid grid-cols-1 gap-5 pl-7 before:hidden min-[760px]:grid-cols-2 min-[760px]:items-center min-[760px]:gap-x-10 lg:gap-x-16 min-[760px]:pl-0 min-[760px]:before:absolute min-[760px]:before:top-1/2 min-[760px]:before:block min-[760px]:before:border-t min-[760px]:before:border-border min-[760px]:before:opacity-40 min-[760px]:before:content-[''] ${
                reversed
                  ? "min-[760px]:before:left-1/2 min-[760px]:before:right-0"
                  : "min-[760px]:before:left-0 min-[760px]:before:right-1/2"
              }`}
            >
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-0 z-10 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent bg-card after:absolute after:top-1/2 after:left-1/2 after:size-1 after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:bg-accent after:content-[''] min-[760px]:left-1/2"
              />

              <article
                className={`relative z-[1] w-full rounded-xl border border-border bg-background p-5 sm:p-6 min-[760px]:row-start-1 min-[760px]:max-w-[27rem] lg:p-8 ${
                  reversed
                    ? "min-[760px]:col-start-2 min-[760px]:justify-self-end"
                    : "min-[760px]:col-start-1 min-[760px]:justify-self-start"
                }`}
              >
                <h3 className="mt-2.5 text-[clamp(1.25rem,1.1rem+0.7vw,1.625rem)] font-bold leading-snug">
                  {project.name}
                </h3>
                <p className="mt-3 text-base leading-relaxed">{project.description}</p>
                {project.role && (
                  <p className="mt-3.5 text-sm leading-relaxed text-muted">
                    <span className="font-semibold text-foreground">My role:</span> {project.role}
                  </p>
                )}
                <div className="mt-6 border-t border-border pt-5">
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    href={project.link.href}
                    className="inline-flex items-center gap-2 rounded-sm text-base font-semibold text-accent transition-colors hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent motion-reduce:transition-none"
                  >
                    {project.link.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>

              <figure
                className={`order-first m-0 w-full overflow-hidden rounded-xl border border-border bg-background min-[760px]:row-start-1 min-[760px]:max-w-[32rem] min-[760px]:order-none ${
                  reversed
                    ? "min-[760px]:col-start-1 min-[760px]:justify-self-start"
                    : "min-[760px]:col-start-2 min-[760px]:justify-self-end"
                }`}
              >
                <div
                  aria-hidden="true"
                  className="flex items-center gap-1.5 border-b border-border bg-card px-3 py-2.5"
                >
                  <span className="size-2 rounded-full bg-border" />
                  <span className="size-2 rounded-full bg-border" />
                  <span className="size-2 rounded-full bg-border" />
                </div>
                <img
                  src={project.screenshot}
                  alt={`${project.name} screenshot`}
                  width={1600}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="block aspect-[16/9] w-full bg-background object-cover object-top"
                />
              </figure>
            </li>
          );
        })}
      </ol>
    </Container>
  );
}
