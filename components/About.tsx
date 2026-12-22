import { skillGroups } from "@/data/skills";

export default function About() {
  return (
    <div className="surface-ivory band-intro relative z-[2] -mt-10 px-5 pb-40 pt-36 sm:px-8">
      <section id="about" aria-labelledby="about-title" className="mx-auto max-w-5xl">
        <div className="grid gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
          <h2 data-lines id="about-title" className="font-serif text-5xl leading-[1.02] md:text-6xl"><span className="block">Let me <em className="text-emphasis">introduce</em> myself.</span></h2>
          <div className="max-w-[58ch] space-y-5 text-lg leading-relaxed">
            <p>
              I&apos;m a software engineering student at Wisconsin Lutheran College with professional
              experience at Northwestern Mutual and Artisan Partners, where I&apos;ve worked on enterprise
              application modernization, full-stack web development, and distributed cloud-native systems.
            </p>
            <p>
              I enjoy building reliable software, improving developer workflows, and solving technical
              problems across the frontend and backend. My experience spans React, React Native, Java,
              Spring Boot, TypeScript, Python, and modern cloud infrastructure.
            </p>
            <p>
              Outside of my internships, I develop independent software products, including
              cross-platform mobile applications and AI-centered projects. I&apos;m especially interested
              in frontend and full-stack software engineering, with a focus on thoughtful user
              experiences and reliable systems.
            </p>
          </div>
        </div>
        <div id="skills" className="mt-20">
          <h3 className="sr-only">Skills</h3>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <div key={group.name} data-reveal className="border-t border-line pt-4">
                <dt className="font-serif text-2xl leading-tight">{group.name}</dt>
                <dd className="mt-3 text-[0.9375rem] text-muted">{group.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
