import type { CSSProperties } from "react";
import { Container } from "./Container";
import TypeScriptLogo from "../assets/tech-icons/TypeScript logo.svg";
import ReactLogo from "../assets/tech-icons/React logo.svg";
import NextjsLogo from "../assets/tech-icons/Next.js logo.svg";
import NodejsLogo from "../assets/tech-icons/nodedotjs-dark.svg";
import FastifyLogo from "../assets/tech-icons/Fastify logo.svg";
import NestjsLogo from "../assets/tech-icons/NestJS logo.svg";
import CLogo from "../assets/tech-icons/C logo.svg";
import RustLogo from "../assets/tech-icons/Rust logo.svg";

interface TechItem {
  name: string;
  icon: string;
  themed?: boolean;
}

const TECH_GROUPS = [
  {
    title: "Frontend",
    items: [
      { name: "TypeScript", icon: TypeScriptLogo },
      { name: "React", icon: ReactLogo },
      { name: "Next.js", icon: NextjsLogo, themed: true },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: NodejsLogo, themed: true },
      { name: "Fastify", icon: FastifyLogo, themed: true },
      { name: "NestJS", icon: NestjsLogo },
    ],
  },
  {
    title: "System Programming",
    items: [
      { name: "C", icon: CLogo },
      { name: "Rust (currenty learning)", icon: RustLogo, themed: true },
    ],
  },
] as const;

function maskStyle(icon: string): CSSProperties {
  const mask = `url("${icon}") center / contain no-repeat`;
  return { mask, WebkitMask: mask };
}

export function TechStack() {
  return (
    <Container className="pt-4 pb-14 md:pt-8 md:pb-20">
      <h2 className="text-[clamp(1.75rem,1.3rem+1.8vw,2.5rem)] font-bold leading-tight text-accent">
        My Tech Stack
      </h2>
      <p className="mt-2 text-[clamp(1rem,0.92rem+0.4vw,1.25rem)] font-medium">
        It's mostly Web Developing, but i am also into systems programming.
      </p>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {TECH_GROUPS.map((group, index) => (
          <article key={group.title} className="rounded-xl border border-border bg-card p-6 xl:p-8">
            <div className="flex items-baseline gap-4">
              <span aria-hidden="true" className="font-tech text-base font-medium text-accent">
                {String(index + 1).padStart(2, "0") + "\\"}
              </span>
              <h3 className="text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] font-bold">
                {group.title}
              </h3>
            </div>

            <ul className="mt-6 flex flex-col gap-5">
              {group.items.map((item: TechItem) => (
                <li key={item.name} className="flex items-center gap-6">
                  {"themed" in item ? (
                    <span
                      aria-hidden="true"
                      style={maskStyle(item.icon)}
                      className="size-9 shrink-0 bg-current text-foreground"
                    />
                  ) : (
                    <img
                      src={item.icon}
                      alt=""
                      aria-hidden="true"
                      draggable={false}
                      className="size-9 shrink-0 object-contain"
                    />
                  )}
                  <span className="text-[clamp(1rem,0.92rem+0.4vw,1.25rem)] font-medium">
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Container>
  );
}
