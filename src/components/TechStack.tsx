import { Container } from "./Container";
import TypeScriptLogo from "../assets/tech-icons/TypeScript logo.svg";
import ReactLogo from "../assets/tech-icons/React logo.svg";
import NextjsLogo from "../assets/tech-icons/Next.js logo.svg";
import NodejsLogo from "../assets/tech-icons/nodedotjs-dark.svg";
import FastifyLogo from "../assets/tech-icons/Fastify logo.svg";
import NestjsLogo from "../assets/tech-icons/NestJS logo.svg";
import CLogo from "../assets/tech-icons/C logo.svg";
import RustLogo from "../assets/tech-icons/Rust logo.svg";

const TECH_GROUPS = [
  {
    title: "Frontend",
    items: [
      { name: "TypeScript", icon: TypeScriptLogo },
      { name: "React", icon: ReactLogo },
      { name: "Next.js", icon: NextjsLogo },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: NodejsLogo },
      { name: "Fastify", icon: FastifyLogo },
      { name: "NestJS", icon: NestjsLogo },
    ],
  },
  {
    title: "System Programming",
    items: [
      { name: "C", icon: CLogo },
      { name: "Rust", icon: RustLogo },
    ],
  },
] as const;

export function TechStack() {
  return (
    <Container className="pt-4 pb-14 md:pt-8 md:pb-20">
      <h2 className="text-[2rem] font-bold text-accent">My Tech Stack</h2>
      <p className="mt-2 text-xl font-medium">
        It's mostly Web Developing, but i am also into systems programming.
      </p>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {TECH_GROUPS.map((group, index) => (
          <article key={group.title} className="rounded-xl border border-border bg-card p-6 xl:p-8">
            <div className="flex items-baseline gap-4">
              <span aria-hidden="true" className="font-tech text-base font-medium text-accent">
                {String(index + 1).padStart(2, "0") + "\\"}
              </span>
              <h3 className="text-xl font-bold">{group.title}</h3>
            </div>

            <ul className="mt-6 flex flex-col gap-5">
              {group.items.map(({ name, icon }) => (
                <li key={name} className="flex items-center gap-6">
                  <img
                    src={icon}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="size-9 shrink-0 object-contain"
                  />
                  <span className="text-xl font-medium">{name}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Container>
  );
}
