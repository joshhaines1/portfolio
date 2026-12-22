import Image from "next/image";
import { Fragment } from "react";
import { projects } from "@/data/projects";
import { stats } from "@/data/stats";

export default function Projects() {
  return (
    <div className="surface-ivory band-projects mt-28 px-5 pb-48 pt-36 sm:px-8">
      <section id="portfolio" aria-labelledby="portfolio-title" className="mx-auto max-w-5xl">
        <h2 data-lines id="portfolio-title" className="text-center font-serif text-5xl leading-[1.02] md:text-7xl"><span className="block">Personal <em className="text-emphasis">Development</em></span></h2>

        <dl id="stats" className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 border-y border-line py-10 text-center lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} data-reveal className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-[0.9375rem] text-muted">{stat.label}</dt>
              <dd data-count className="font-serif text-5xl tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-20 grid gap-x-16 gap-y-20 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.name} data-reveal>
              <header className="flex items-center gap-5 border-b border-line pb-6">
                <Image src={project.image} alt="" width={80} height={80} className="size-20 rounded-[22%]" />
                <div>
                  <h3 className="font-serif text-4xl leading-none">{project.name}</h3>
                  <p className="mt-2 font-serif text-xl italic leading-tight text-emphasis">{project.subtitle}</p>
                  <p className="mt-1 text-[0.9375rem] tabular-nums text-muted">{project.dates}</p>
                </div>
              </header>
              <p className="mt-6">{project.summary}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className="mt-6 text-[0.9375rem] text-muted">
                <span className="font-semibold text-charcoal">Built with </span>
                {project.tech.map((item, index) => (
                  <Fragment key={item}>
                    {index > 0 && ", "}
                    <span className="whitespace-nowrap">{item}</span>
                  </Fragment>
                ))}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
