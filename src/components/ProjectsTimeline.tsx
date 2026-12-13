import { Container } from "./Container";

const PROJECTS = [
  {
    name: "Summer School",
    description:
      "Registration website for the Open Minds Club's Summer School. It handled 700 concurrent users and 500 registrants, around 1,500 unique visitors in total.",
    role: "Built several pages, implemented all the animations and designed a few screens.",
    link: { label: "Visit website", href: "https://example.com" },
    screenshot: "/projects/summer-school.png",
  },
  {
    name: "Puzzle Game",
    description:
      "A compact puzzle game that doubles as a showcase: solving it reveals the club members' projects and their work.",
    role: "Supervised the project and built the backend.",
    link: {
      label: "Source code",
      href: "https://github.com/your-handle/puzzle-game",
    },
    screenshot: "/projects/puzzle-game.png",
  },
  {
    name: "Notepad Editor in C",
    description:
      "A line editor inspired by Ed, driven entirely by keyboard shortcuts, with linked lists, file I/O and undo/redo. My very first computer science project.",
    role: "",
    link: {
      label: "Source code",
      href: "https://github.com/your-handle/notepad-c",
    },
    screenshot: "/projects/notepad-c.png",
  },
];

export default function ProjectsTimeline() {
  return (
    <Container>
      <h2>My Projects</h2>
      <p>Web applications and command-line tools I've built.</p>

      {PROJECTS.map((project) => (
        <article key={project.name}>
          <div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            {project.role && <p>My role: {project.role}</p>}
            <a href={project.link.href}>{project.link.label}</a>
          </div>
          <img src={project.screenshot} alt={`${project.name} screenshot`} />
        </article>
      ))}
    </Container>
  );
}
