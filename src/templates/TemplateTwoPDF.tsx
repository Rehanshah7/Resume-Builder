import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
  Link,
} from "@react-pdf/renderer";
import { ResumeData } from "@/types/resume";

// Register fonts
Font.register({
  family: "Helvetica",
  fonts: [{ src: "Helvetica" }, { src: "Helvetica-Bold", fontWeight: "bold" }],
});

const styles = StyleSheet.create({
  page: {
    padding: 20,
    fontFamily: "Helvetica",
    fontSize: 9,
    lineHeight: 1.25,
    color: "#000",
  },

  /* ================= HEADER ================= */

  header: {
    marginBottom: 8,
    flexDirection: "column",
  },

  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: 2,
  },

  name: {
    fontSize: 14,
    fontWeight: "bold",
  },

  contact: {
    fontSize: 8,
    color: "#4B5563",
    textAlign: "right",
  },

  linksRow: {
    fontSize: 8,
    color: "#4B5563",
  },

  link: {
    color: "#000",
    textDecoration: "none",
  },

  /* ================= SECTIONS ================= */

  section: {
    marginBottom: 6,
  },

  sectionTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },

  sectionTitleWrapper: {
    borderWidth: 0.5,
    borderColor: "#9CA3AF",
    borderRadius: 20,
    paddingVertical: 2,
    paddingHorizontal: 6,
    backgroundColor: "#9CA3AF",
    marginRight: 8,
  },

  sectionTitleText: {
    fontSize: 9,
    fontWeight: "bold",
    textTransform: "uppercase",
  },

  sectionTitleLine: {
    flex: 1,
    borderTopWidth: 0.5,
    borderColor: "#9CA3AF",
  },

  /* ================= CONTENT ================= */

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  jobTitle: {
    fontWeight: "bold",
  },

  dateText: {
    color: "#6B7280",
    fontSize: 9,
  },

  description: {
    fontSize: 9,
    color: "#374151",
  },

  skillGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  skillItem: {
    width: "33.33%",
    fontSize: 9,
  },
});

/* ================= COMPONENT OUTSIDE ================= */
const SectionTitle = ({ title }: { title: string }) => (
  <View style={styles.sectionTitleContainer}>
    <View style={styles.sectionTitleWrapper}>
      <Text style={styles.sectionTitleText}>{title}</Text>
    </View>
    <View style={styles.sectionTitleLine} />
  </View>
);

/* ================= MAIN PDF TEMPLATE ================= */
interface PDFTemplateProps {
  data: ResumeData;
}

const normalizeUrl = (url: string) =>
  url.startsWith("http://") || url.startsWith("https://")
    ? url
    : `https://${url}`;

const formatDisplayUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export function TemplateTwoPDF({ data }: PDFTemplateProps) {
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
    <Document>
      <Page size="A4" style={styles.page}>
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Text style={styles.name}>{personalInfo.fullName}</Text>

            <Text style={styles.contact}>
              <Link src={`mailto:${personalInfo.email}`} style={styles.link}>
                {personalInfo.email}
              </Link>

              {personalInfo.phone && (
                <>
                  {" • "}
                  <Link
                    src={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
                    style={styles.link}
                  >
                    {personalInfo.phone}
                  </Link>
                </>
              )}

              {personalInfo.location && ` • ${personalInfo.location}`}
            </Text>
          </View>

          <Text style={styles.linksRow}>
            {personalInfo.linkedin && (
              <Link
                src={normalizeUrl(personalInfo.linkedin)}
                style={styles.link}
              >
                {formatDisplayUrl(personalInfo.linkedin)}
              </Link>
            )}

            {personalInfo.github && (
              <>
                {personalInfo.linkedin && " • "}
                <Link
                  src={normalizeUrl(personalInfo.github)}
                  style={styles.link}
                >
                  {formatDisplayUrl(personalInfo.github)}
                </Link>
              </>
            )}

            {personalInfo.portfolio && (
              <>
                {(personalInfo.linkedin || personalInfo.github) && " • "}
                <Link
                  src={normalizeUrl(personalInfo.portfolio)}
                  style={styles.link}
                >
                  {formatDisplayUrl(personalInfo.portfolio)}
                </Link>
              </>
            )}
          </Text>
        </View>

        {/* ================= SUMMARY ================= */}
        {personalInfo.summary && (
          <View style={styles.section}>
            <SectionTitle title="Summary" />
            <Text style={styles.description}>{personalInfo.summary}</Text>
          </View>
        )}

        {/* ================= EXPERIENCE ================= */}
        {experiences.length > 0 && (
          <View style={styles.section}>
            <SectionTitle title="Experience" />

            {experiences.map((exp) => {
              const companyText = exp.company.startsWith("- ")
                ? exp.company.slice(2)
                : exp.company;
              return (
                <View key={exp.id} style={{ marginBottom: 6 }}>
                  <View style={styles.row}>
                    <Text>
                      <Text style={styles.jobTitle}>{exp.jobTitle}</Text>
                      {companyText ? ` - ${companyText}` : ""}
                    </Text>
                    <Text style={styles.dateText}>
                      {exp.startDate} – {exp.endDate || "Present"}
                    </Text>
                  </View>

                  {exp.description && (
                    <Text style={styles.description}>{exp.description}</Text>
                  )}
                </View>
              );
            })}
          </View>
        )}

        {/* ================= PROJECTS ================= */}
        {projects.length > 0 && (
          <View style={styles.section}>
            <SectionTitle title="Projects" />

            {projects.map((proj) => (
              <View key={proj.id} style={{ marginBottom: 4 }}>
                <View style={styles.row}>
                  <Text>
                    <Text style={styles.jobTitle}>{proj.title}</Text>
                    {(proj.liveUrl || proj.link) && (
                      <>
                        {" "}
                        <Link
                          src={normalizeUrl((proj.liveUrl || proj.link)!)}
                          style={styles.link}
                        >
                          [Live Demo]
                        </Link>
                      </>
                    )}
                    {proj.githubUrl && (
                      <>
                        {" "}
                        <Link
                          src={normalizeUrl(proj.githubUrl)}
                          style={styles.link}
                        >
                          [GitHub]
                        </Link>
                      </>
                    )}
                  </Text>

                  {(proj.duration || (proj.startDate && proj.endDate)) && (
                    <Text style={styles.dateText}>
                      {proj.duration || `${proj.startDate} – ${proj.endDate}`}
                    </Text>
                  )}
                </View>

                {proj.techStack && (
                  <Text
                    style={{
                      fontSize: 8.5,
                      color: "#4B5563",
                      fontStyle: "italic",
                      marginTop: 1,
                    }}
                  >
                    Tech Stack: {proj.techStack}
                  </Text>
                )}

                {proj.description && (
                  <Text style={styles.description}>{proj.description}</Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* ================= SKILLS ================= */}
        {skills.length > 0 && (
          <View style={styles.section}>
            <SectionTitle title="Skills" />

            <View>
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
                  <Text
                    key={skill.id}
                    style={{ fontSize: 9, marginBottom: 2, color: "#374151" }}
                  >
                    {hasCategory ? (
                      <>
                        <Text style={{ fontWeight: "bold", color: "#000" }}>
                          {category}
                        </Text>
                        {items}
                      </>
                    ) : (
                      `• ${skill.skillName}`
                    )}
                  </Text>
                );
              })}
            </View>
          </View>
        )}

        {/* ================= EDUCATION ================= */}
        {educations.length > 0 && (
          <View style={styles.section}>
            <SectionTitle title="Education" />

            {educations.map((edu) => (
              <View key={edu.id} style={{ marginBottom: 6 }}>
                <View style={styles.row}>
                  <Text>
                    <Text style={styles.jobTitle}>{edu.degree}</Text> -{" "}
                    {edu.school}
                  </Text>
                  <Text style={styles.dateText}>
                    {edu.startYear} – {edu.endYear}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* ================= CERTIFICATES ================= */}
        {certificates.length > 0 && (
          <View style={styles.section}>
            <SectionTitle title="Certificates" />

            {certificates.map((cert) => (
              <View key={cert.id} style={{ marginBottom: 4 }}>
                <View style={styles.row}>
                  <Text>
                    <Text style={styles.jobTitle}>{cert.title}</Text>
                    {cert.issuer && ` — ${cert.issuer}`}
                  </Text>
                  {cert.year && (
                    <Text style={styles.dateText}>{cert.year}</Text>
                  )}
                </View>
              </View>
            ))}
          </View>
        )}

        {/* ================= ACHIEVEMENTS ================= */}
        {achievements.length > 0 && (
          <View>
            <SectionTitle title="Achievements" />

            {achievements.map((ach) => (
              <View key={ach.id} style={{ marginBottom: 6 }}>
                <View style={styles.row}>
                  <Text style={styles.jobTitle}>{ach.title}</Text>
                  {ach.year && <Text style={styles.dateText}>{ach.year}</Text>}
                </View>

                {ach.description && (
                  <Text style={styles.description}>{ach.description}</Text>
                )}
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
}
