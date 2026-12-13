"use client";

import { Props } from "@/types/props";

const normalizeUrl = (url: string) =>
  url.startsWith("http://") || url.startsWith("https://")
    ? url
    : `https://${url}`;

export default function TemplateOne({ data }: Props) {
  const {
    personalInfo,
    educations,
    experiences,
    projects,
    skills,
    certificates,
    achievements,
  } = data;

  console.log("experiences", experiences);

  return (
    <div className="resume-sheet max-w-[850px] mx-auto bg-white px-6 py-5 text-[13px] leading-[1.35] text-black font-sans">
      {/* Header */}
      <header className="mb-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h1 className="text-[22px] font-bold tracking-tight leading-none whitespace-nowrap">
            {personalInfo.fullName}
          </h1>

          <div className="text-gray-700 text-right flex flex-wrap items-center justify-end gap-x-1.5">
            {personalInfo.email && (
              <a
                href={`mailto:${personalInfo.email}`}
                className="underline hover:text-black"
              >
                {personalInfo.email}
              </a>
            )}
            {personalInfo.linkedin && (
              <>
                <span>•</span>
                <a
                  href={normalizeUrl(personalInfo.linkedin)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-black"
                >
                  LinkedIn
                </a>
              </>
            )}
            {personalInfo.github && (
              <>
                <span>•</span>
                <a
                  href={normalizeUrl(personalInfo.github)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-black"
                >
                  GitHub
                </a>
              </>
            )}
            {personalInfo.portfolio && (
              <>
                <span>•</span>
                <a
                  href={normalizeUrl(personalInfo.portfolio)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-black"
                >
                  Portfolio
                </a>
              </>
            )}
            {personalInfo.phone && (
              <>
                <span>•</span>
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                  className="underline hover:text-black"
                >
                  {personalInfo.phone}
                </a>
              </>
            )}
            {personalInfo.location && (
              <>
                <span>•</span>
                <span>{personalInfo.location}</span>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-3">
          <h2 className="text-[13px] font-bold uppercase mb-[2px]">Summary</h2>
          <hr className="border-black border-t mb-1" />
          <p className="text-gray-800 whitespace-pre-line break-words">
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experiences.length > 0 && (
        <section className="mb-3">
          <h2 className="text-[13px] font-bold uppercase mb-[2px]">
            Experience
          </h2>
          <hr className="border-black border-t mb-1" />

          <div className="space-y-2">
            {experiences.map((exp) => (
              <div key={exp.id} className="space-y-0.5">
                {/* Top row: Job Title + Company + Dates */}
                <div className="flex justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <span className="font-bold break-words">
                      {exp.jobTitle}
                    </span>
                    <span className="text-gray-800 ml-1 break-words">
                      {exp.company}
                    </span>
                  </div>

                  <span className="text-right text-gray-600 whitespace-nowrap">
                    {exp.startDate}–{exp.endDate || " Present"}
                  </span>
                </div>

                {/* Description on its own line */}
                {exp.description && (
                  <p className="text-gray-700 text-[12px] whitespace-pre-line break-words">
                    {exp.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <section className="mb-3">
          <h2 className="text-[13px] font-bold uppercase mb-[2px]">
            Projects
          </h2>
          <hr className="border-black border-t mb-1" />

          <div className="space-y-2">
            {projects.map((proj) => (
              <div key={proj.id} className="space-y-0.5">
                {/* Top row: Title + Tech Stack + Dates */}
                <div className="flex justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <span className="font-bold break-words">
                      {proj.title}
                    </span>
                    {proj.techStack && (
                      <span className="text-gray-800 ml-1 text-[12px] italic break-words">
                        ({proj.techStack})
                      </span>
                    )}
                  </div>

                  {proj.startDate && proj.endDate && <span className="text-right text-gray-600 whitespace-nowrap">
                    {proj.startDate}–{proj.endDate}
                  </span>}
                </div>

                {/* Description on its own line */}
                {proj.description && (
                  <p className="text-gray-700 text-[12px] whitespace-pre-line break-words">
                    {proj.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section className="mb-3">
          <h2 className="text-[13px] font-bold uppercase mb-[2px]">Skills</h2>
          <hr className="border-black border-t mb-1" />

          <ul
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              columnGap: "16px",
              rowGap: "4px",
            }}
            className="text-[12px] list-none p-0 m-0"
          >
            {skills.map((skill) => (
              <li
                key={skill.id}
                style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}
                className="text-gray-800 min-w-0 break-words"
              >
                <span aria-hidden="true">•</span>
                <span className="min-w-0">
                  <span className="font-medium">{skill.skillName}</span>
                  {skill.level && (
                    <span className="text-gray-600">{` — ${skill.level}`}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Education */}
      {educations.length > 0 && (
        <section className="mb-3">
          <h2 className="text-[13px] font-bold uppercase mb-[2px]">
            Education
          </h2>
          <hr className="border-black border-t mb-1" />

          <div className="space-y-2">
            {educations.map((edu) => (
              <div key={edu.id} className="space-y-0.5">
                {/* Top row: Degree + School + Dates */}
                <div className="flex justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <span className="font-bold break-words">
                      {edu.degree}
                    </span>
                    <span className="text-gray-800 ml-1 break-words">
                      {edu.school}
                    </span>
                  </div>

                  <span className="text-right text-gray-600 whitespace-nowrap">
                    {edu.startYear}–{edu.endYear}
                  </span>
                </div>

                {/* Description on its own line */}
                {edu.description && (
                  <p className="text-gray-700 text-[12px] whitespace-pre-line break-words">
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certificates */}
      {certificates.length > 0 && (
        <section className="mb-3">
          <h2 className="text-[13px] font-bold uppercase mb-[2px]">
            Certificates
          </h2>
          <hr className="border-black border-t mb-1" />

          <div className="space-y-1">
            {certificates.map((cert) => (
              <div key={cert.id} className="flex justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <span className="font-medium break-words">
                    {cert.title}
                  </span>
                  {cert.issuer && (
                    <span className="text-gray-800 ml-1 break-words">
                      {cert.issuer}
                    </span>
                  )}
                </div>

                {cert.year && (
                  <span className="text-right text-gray-600 whitespace-nowrap">
                    {cert.year}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <section className="mb-3">
          <h2 className="text-[13px] font-bold uppercase mb-[2px]">
            Achievements
          </h2>
          <hr className="border-black border-t mb-1" />

          <div className="space-y-1">
            {achievements.map((ach) => (
              <div key={ach.id} className="space-y-0.5">
                <div className="flex justify-between gap-3">
                  <span className="font-bold break-words">
                    {ach.title}
                  </span>
                  {ach.year && (
                    <span className="text-right text-gray-600 whitespace-nowrap">
                      {ach.year}
                    </span>
                  )}
                </div>

                {ach.description && (
                  <p className="text-gray-700 text-[12px] whitespace-pre-line break-words">
                    {ach.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
