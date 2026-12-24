"use client";

import { Props } from "@/types/props";

const normalizeUrl = (url: string) =>
  url.startsWith("http://") || url.startsWith("https://")
    ? url
    : `https://${url}`;

const formatDisplayUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function TemplateThree({ data }: Props) {
  const {
    personalInfo,
    educations,
    experiences,
    projects,
    skills,
    certificates,
    achievements,
  } = data;

  return (
    <div className="resume-sheet max-w-[850px] mx-auto bg-white px-6 py-5 text-[13px] leading-[1.35] text-black font-sans">
      {/* Header */}
      <header className="mb-3">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
            <h1 className="text-[22px] font-bold tracking-tight leading-none whitespace-nowrap">
              {personalInfo.fullName}
            </h1>

            <div className="text-gray-700 text-[12px] flex flex-wrap items-center gap-x-1.5">
              {personalInfo.email && (
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="no-underline hover:text-black"
                >
                  {personalInfo.email}
                </a>
              )}
              {personalInfo.phone && (
                <>
                  <span>•</span>
                  <a
                    href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                    className="no-underline hover:text-black"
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

          <div className="text-gray-700 text-[11.5px] flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
            {personalInfo.linkedin && (
              <a
                href={normalizeUrl(personalInfo.linkedin)}
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline hover:text-black break-all"
              >
                {formatDisplayUrl(personalInfo.linkedin)}
              </a>
            )}
            {personalInfo.github && (
              <>
                {personalInfo.linkedin && <span>•</span>}
                <a
                  href={normalizeUrl(personalInfo.github)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline hover:text-black break-all"
                >
                  {formatDisplayUrl(personalInfo.github)}
                </a>
              </>
            )}
            {personalInfo.portfolio && (
              <>
                {(personalInfo.linkedin || personalInfo.github) && (
                  <span>•</span>
                )}
                <a
                  href={normalizeUrl(personalInfo.portfolio)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline hover:text-black break-all"
                >
                  {formatDisplayUrl(personalInfo.portfolio)}
                </a>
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
                <div className="flex justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <span className="font-bold break-words">
                      {proj.title}
                    </span>
                    {(proj.liveUrl || proj.link) && (
                      <a
                        href={normalizeUrl((proj.liveUrl || proj.link)!)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-1.5 text-[11px] text-gray-700 underline hover:text-black whitespace-nowrap"
                      >
                        [Live Demo]
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={normalizeUrl(proj.githubUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-1.5 text-[11px] text-gray-700 underline hover:text-black whitespace-nowrap"
                      >
                        [GitHub]
                      </a>
                    )}
                  </div>

                  {(proj.duration || (proj.startDate && proj.endDate)) && (
                    <span className="text-right text-gray-600 whitespace-nowrap">
                      {proj.duration || `${proj.startDate}–${proj.endDate}`}
                    </span>
                  )}
                </div>

                {proj.techStack && (
                  <p className="text-gray-800 text-[11.5px] italic break-words">
                    Tech Stack: {proj.techStack}
                  </p>
                )}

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

          <ul className="text-[12px] list-none p-0 m-0 space-y-1">
            {skills.map((skill) => {
              const colonIndex = skill.skillName.indexOf(":");
              const hasCategory = colonIndex > 0;
              const category = hasCategory
                ? skill.skillName.slice(0, colonIndex + 1)
                : "";
              const items = hasCategory
                ? skill.skillName.slice(colonIndex + 1)
                : skill.skillName;

              return (
                <li
                  key={skill.id}
                  className="text-gray-800 min-w-0 break-words leading-[1.35]"
                >
                  {hasCategory ? (
                    <>
                      <span className="font-bold text-black">{category}</span>
                      <span>{items}</span>
                    </>
                  ) : (
                    <>
                      <span aria-hidden="true" className="mr-1.5">
                        •
                      </span>
                      <span className="font-medium">{skill.skillName}</span>
                    </>
                  )}
                  {skill.level && (
                    <span className="text-gray-600">{` — ${skill.level}`}</span>
                  )}
                </li>
              );
            })}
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
        <section className="mb-0">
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
