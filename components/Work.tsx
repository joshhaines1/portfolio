import Image from "next/image";
import { education } from "@/data/education";
import { experience } from "@/data/experience";

// Every box has the same structure: who and when on the left, what on the right.
function Entry({ aside, children, name }: { name: string; aside: React.ReactNode; children: React.ReactNode }) {
  return (
    <li data-reveal className="tile grid gap-6 md:grid-cols-[2fr_3fr] md:gap-12">
      <div>
        <h4 className="font-serif text-4xl leading-none">{name}</h4>
        {aside}
      </div>
      <div>{children}</div>
    </li>
  );
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-muted">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

const headingClass = "font-serif text-5xl leading-none md:text-6xl";
const titleClass = "mt-4 font-serif text-xl italic leading-snug text-emphasis";
const metaClass = "mt-2 text-[0.9375rem] tabular-nums text-muted";

export default function Work() {
  return (
    <div className="px-5 pt-20 sm:px-8">
      <section id="resume" aria-labelledby="resume-title" className="mx-auto max-w-5xl space-y-24">
        <h2 id="resume-title" className="sr-only">
          More of my credentials.
        </h2>

        <div>
          <h3 data-lines className={headingClass}><span className="block">Work Experience</span></h3>
          <ol className="mt-8 space-y-4">
            {experience.map((job) => (
              <Entry
                key={job.company}
                name={job.company}
                aside={
                  <>
                    <p className={titleClass}>{job.title}</p>
                    <p className={metaClass}>{job.dates}</p>
                    <p className="text-[0.9375rem] text-muted">{job.type}</p>
                    {job.logo ? (
                      <Image src={job.logo} alt="" width={96} height={96} className="mt-6 size-24 rounded-sm" />
                    ) : (
                      // Stands in for a logo that hasn't been supplied yet.
                      <div className="mt-6 flex size-24 items-center justify-center rounded-sm border border-dashed border-muted text-center text-sm text-muted">
                        Logo
                        <br />
                        96 × 96
                      </div>
                    )}
                  </>
                }
              >
                <p>{job.summary}</p>
                <Points items={job.points} />
                <p className="mt-5 text-[0.9375rem] text-muted">{job.tech.join(", ")}</p>
              </Entry>
            ))}
          </ol>
        </div>

        <div>
          <h3 data-lines className={headingClass}><span className="block">Education</span></h3>
          <ol className="mt-8">
            <Entry
              name={education.school}
              aside={
                <>
                  <p className={titleClass}>{education.degree}</p>
                  <p className={metaClass}>{education.dates}</p>
                  <p className="text-[0.9375rem] text-muted">{education.details}</p>
                </>
              }
            >
              <p>{education.summary}</p>
              <Points items={education.honors} />
            </Entry>
          </ol>
        </div>
      </section>
    </div>
  );
}
