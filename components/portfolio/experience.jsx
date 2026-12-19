import { ArrowUpRight } from "lucide-react";
import { DEVELOPER_EXPERIENCE } from "@/lib/content/experience";
import { Eyebrow, RichText, SectionTitle, TagList } from "./primitives";

const MONTHS = "jan feb mar apr may jun jul aug sep oct nov dec".split(" ");

// "April 2024" / "Apr 2024" -> "2024-04", the machine-readable form for
// <time dateTime>. Throws on anything else so a bad label fails the build.
function toMonthDate(label) {
  const [month, year] = label.trim().split(/\s+/);
  const index = MONTHS.indexOf(month?.slice(0, 3).toLowerCase());
  if (index === -1 || !/^\d{4}$/.test(year ?? "")) {
    throw new Error(`Unrecognised experience date: "${label}"`);
  }
  return `${year}-${String(index + 1).padStart(2, "0")}`;
}

// "Apr 2024" -> <time>, "Present" stays text.
function MonthDate({ label }) {
  return label === "Present" ? (
    label
  ) : (
    <time dateTime={toMonthDate(label)}>{label}</time>
  );
}

// A "Mar 2026 – Present" style range. The dash is hidden from screen readers
// (often read as "dash" or skipped) and a visually hidden "to" stands in.
function Period({ text }) {
  const [start, end] = text.split(" – ");
  if (!end) return text;
  return (
    <>
      <MonthDate label={start} />
      <span aria-hidden> – </span>
      <span className="sr-only"> to </span>
      <MonthDate label={end} />
    </>
  );
}

function ProjectList({ projects }) {
  return (
    <ul className="mt-4 space-y-6">
      {projects.map((project) => (
        <li key={project.name}>
          {project.link ? (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="pf-tap group inline text-sm font-medium text-pf-accent transition-colors hover:text-pf-text"
            >
              {project.name.slice(0, project.name.lastIndexOf(" ") + 1)}
              {/* Last word and arrow stay together so a wrapped title keeps the arrow beside it. */}
              <span className="whitespace-nowrap">
                {project.name.slice(project.name.lastIndexOf(" ") + 1)}
                <ArrowUpRight
                  aria-hidden
                  className="ml-1.5 inline-block size-3.5 align-[-0.125em] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <p className="text-sm font-medium text-pf-accent">{project.name}</p>
          )}
          <ul className="mt-2.5 space-y-2.5">
            {project.highlights.map((point) => (
              <li
                key={point}
                className="flex gap-3 text-sm leading-relaxed text-pf-muted"
              >
                <span
                  aria-hidden
                  className="mt-2 size-1 shrink-0 rounded-full bg-pf-muted"
                />
                <span>
                  <RichText text={point} />
                </span>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="border-b border-pf-border"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:px-8 md:py-24 lg:grid-cols-[1fr_2fr]">
        <div>
          <Eyebrow>Professional experience</Eyebrow>
          <SectionTitle id="experience-title" className="mt-3">
            Where I&apos;ve
            <br />
            made an impact.
          </SectionTitle>
        </div>

        <ol className="relative">
          {DEVELOPER_EXPERIENCE.map((job, i) => {
            const single = job.positions.length === 1;
            return (
              <li
                key={job.company}
                className="relative grid gap-x-8 pb-16 pl-8 last:pb-0 md:grid-cols-[7rem_1fr] md:pl-0"
              >
                {/* Timeline rail + dot. Rail sits left on mobile, between columns on desktop. */}
                {i < DEVELOPER_EXPERIENCE.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute bottom-0 left-[5px] top-2 w-px bg-pf-border md:left-[calc(7rem+1rem+5px)]"
                  />
                )}
                <span
                  aria-hidden
                  className="absolute left-0 top-1.5 size-[11px] rounded-full border-2 border-pf-bg bg-pf-accent md:left-[calc(7rem+1rem)]"
                />

                <p className="font-code text-xs uppercase leading-relaxed tracking-[0.12em] text-pf-muted">
                  <time dateTime={toMonthDate(job.start)}>{job.start}</time>
                  {/* aria-label is ignored on a plain span: hide the dash
                      and give screen readers the word instead. */}
                  <span aria-hidden> – </span>
                  <span className="sr-only"> to </span>
                  <br className="hidden md:block" />
                  {job.end === "Present" ? (
                    job.end
                  ) : (
                    <time dateTime={toMonthDate(job.end)}>{job.end}</time>
                  )}
                </p>

                <div className="mt-2 md:mt-0 md:pl-8">
                  <h3 className="text-lg font-medium text-pf-text">
                    {job.company}
                    <span className="font-normal text-pf-muted">
                      {" "}
                      · {job.location}
                    </span>
                  </h3>
                  {single && (
                    <p className="text-sm text-pf-muted">
                      {job.positions[0].role}
                    </p>
                  )}
                  <p className="mt-3 font-display text-[17px] italic text-pf-text/85">
                    {job.tagline}
                  </p>

                  {/* Several positions at one company read as one progression:
                      newest on top, joined by a short inner rail. */}
                  <ol
                    className={
                      single
                        ? "mt-1"
                        : "relative mt-6 space-y-10 border-l border-pf-border/70 pl-5"
                    }
                  >
                    {job.positions.map((position) => (
                      <li key={position.role} className="relative">
                        {!single && (
                          <>
                            <span
                              aria-hidden
                              className={`absolute -left-6 top-1.5 size-[7px] rounded-full ${position.promoted ? "bg-pf-accent" : "bg-pf-muted"}`}
                            />
                            <h4 className="text-[15px] font-medium leading-snug text-pf-text">
                              {/* The last word and the badge never separate, so
                                  the badge can't wrap onto a line of its own. */}
                              {position.role.split(" ").slice(0, -2).join(" ")}{" "}
                              <span className="whitespace-nowrap">
                                {position.role.split(" ").slice(-2).join("\u00a0")}
                                {position.promoted && (
                                  <span className="ml-2.5 inline-block rounded-full border border-pf-accent/40 bg-pf-accent/10 px-2 py-0.5 align-middle font-code text-xs uppercase tracking-[0.14em] text-pf-accent">
                                    Promoted
                                  </span>
                                )}
                              </span>
                            </h4>
                            <p className="mt-1.5 font-code text-xs uppercase tracking-[0.12em] text-pf-muted">
                              <Period text={position.period} />
                            </p>
                          </>
                        )}
                        <ProjectList projects={position.projects} />
                      </li>
                    ))}
                  </ol>

                  {job.tech && (
                    <TagList
                      items={job.tech}
                      label={`Technologies used at ${job.company}`}
                      className="mt-8"
                    />
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
