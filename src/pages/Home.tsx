import { Container } from "../components/Container";
import { Contacts } from "../components/Contacts";
import { MoonSurface } from "../components/MoonSurface";
import ProjectsTimeline from "../components/ProjectsTimeline";
import { TechStack } from "../components/TechStack";

const NAME_LETTERS = [
  { char: "A", effect: "origin-bottom hover:scale-y-125 hover:text-accent" },
  { char: "y", effect: "origin-left hover:scale-x-110" },
  { char: "m", effect: "hover:rotate-180 hover:translate-y-[15px]" },
  { char: "e", effect: "origin-left hover:scale-x-125" },
  { char: "n", effect: "origin-bottom hover:-rotate-12" },
] as const;

const letterClasses =
  "relative inline-block transition-all duration-[0.5s] ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:z-10 motion-reduce:transition-none";

export function Home() {
  return (
    <main>
      <section id="about">
        <Container className="pt-12 pb-8 md:pt-24 md:pb-12">
          <div className="flex flex-col gap-6 font-medium md:gap-10">
            <h1
              aria-label="Hi, I'm Aymen"
              className="font-bold text-[clamp(2.25rem,1.4rem+3.6vw,4.5rem)] leading-[1.1]"
            >
              Hi, I'm{" "}
              {NAME_LETTERS.map(({ char, effect }) => (
                <span key={char} className={`${letterClasses} ${effect}`}>
                  {char}
                </span>
              ))}
            </h1>
            <p className="max-w-[45ch] font-medium text-[clamp(1rem,0.9rem+0.45vw,1.375rem)] leading-relaxed">
              My name is Guerniche Aymen Abderahime, i am a 2nd Ingeniorat in Computer Science
            </p>
            <p className="max-w-[45ch] font-medium text-[clamp(1rem,0.9rem+0.45vw,1.375rem)] leading-relaxed">
              I build websites and web apps for businesses in Algeria. As well as create specialized
              software for people.
            </p>
          </div>
        </Container>
      </section>
      <MoonSurface />
      <section id="tech" className="bg-card">
        <TechStack></TechStack>
        <ProjectsTimeline></ProjectsTimeline>
      </section>
      <MoonSurface bottom />
      <Contacts />
    </main>
  );
}
