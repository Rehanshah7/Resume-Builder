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

// Register fonts (using built-in fonts for simplicity)
Font.register({
  family: "Helvetica",
  fonts: [{ src: "Helvetica" }, { src: "Helvetica-Bold", fontWeight: "bold" }],
});

const styles = StyleSheet.create({
  page: {
    padding: 15,
    fontFamily: "Helvetica",
    fontSize: 10,
    lineHeight: 1.25,
    color: "#000",
  },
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
    fontSize: 17,
    fontWeight: "bold",
  },
  contact: {
    fontSize: 8.5,
    color: "#444",
    textAlign: "right",
  },
  linksRow: {
    fontSize: 8.5,
    color: "#444",
  },
  link: {
    color: "#444",
    textDecoration: "none",
  },
  section: {
    marginBottom: 5, // Reduced spacing between sections
  },
  sectionTitle: {
    fontSize: 10, // Increased title font size for visibility
    fontWeight: "bold",
    textTransform: "uppercase",
    marginBottom: 3,
    borderBottomWidth: 0.5,
    borderBottomColor: "#000",
    paddingBottom: 2,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  rowText: {
    fontSize: 9, // Adjusted text size for rows
  },
  description: {
    fontSize: 9, // Slightly larger description font size
    color: "#333",
    marginTop: 2, // Reduced top margin for better fitting
    textAlign: "justify",
  },
  skillsContainer: {
    marginTop: 2,
  },
  skillItem: {
    fontSize: 9,
    marginBottom: 2,
  },
});

interface PDFTemplateProps {
  data: ResumeData;
}

const normalizeUrl = (url: string) =>
  url.startsWith("http://") || url.startsWith("https://")
    ? url
    : `https://${url}`;

const formatDisplayUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export function TemplateThreePDF({ data }: PDFTemplateProps) {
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
        {/* Header */}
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

        {/* Summary */}
        {personalInfo.summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Summary</Text>
            <Text style={styles.description}>{personalInfo.summary}</Text>
          </View>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experience</Text>
            {experiences.map((exp) => {
              const companyText = exp.company.startsWith("- ")
                ? exp.company.slice(2)
                : exp.company;
              return (
                <View key={exp.id} style={{ marginBottom: 6 }}>
                  <View style={styles.row}>
                    <Text style={styles.rowText}>
                      <Text style={{ fontWeight: "bold" }}>{exp.jobTitle}</Text>
                      {companyText ? ` - ${companyText}` : ""}
                    </Text>
                    <Text style={styles.rowText}>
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

        {/* Projects */}
        {projects.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Projects</Text>
            {projects.map((proj) => (
              <View key={proj.id} style={{ marginBottom: 4 }}>
                <View style={styles.row}>
                  <Text style={styles.rowText}>
                    <Text style={{ fontWeight: "bold" }}>{proj.title}</Text>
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
                    <Text style={styles.rowText}>
                      {proj.duration || `${proj.startDate} – ${proj.endDate}`}
                    </Text>
                  )}
                </View>
                {proj.techStack && (
                  <Text
                    style={{
                      fontSize: 8.5,
                      color: "#444",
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

        {/* Skills */}
        {skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={styles.skillsContainer}>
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
                  <Text key={skill.id} style={styles.skillItem}>
                    {hasCategory ? (
                      <>
                        <Text style={{ fontWeight: "bold" }}>{category}</Text>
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

        {/* Education */}
        {educations.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {educations.map((edu) => (
              <View key={edu.id} style={{ marginBottom: 2 }}>
                <View style={styles.row}>
                  <Text style={styles.rowText}>
                    <Text style={{ fontWeight: "bold" }}>{edu.degree}</Text>
                    {" - "}
                    {edu.school}
                  </Text>
                  <Text style={styles.rowText}>
                    {edu.startYear} – {edu.endYear}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Certificates */}
        {/* Certificates */}
        {certificates.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Certificates</Text>

            {certificates.map((cert) => (
              <View key={cert.id} style={{ marginBottom: 2 }}>
                <View style={styles.row}>
                  <Text style={styles.rowText}>
                    <Text style={{ fontWeight: "bold" }}>{cert.title}</Text>
                    {cert.issuer ? ` — ${cert.issuer}` : ""}
                  </Text>

                  {cert.year && <Text style={styles.rowText}>{cert.year}</Text>}
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Achievements */}
        {/* Achievements */}
        {achievements.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Achievements</Text>

            {achievements.map((ach) => (
              <View key={ach.id} style={{ marginBottom: 2 }}>
                <View style={styles.row}>
                  <Text style={styles.rowText}>
                    <Text style={{ fontWeight: "bold" }}>{ach.title}</Text>
                  </Text>

                  {ach.year && <Text style={styles.rowText}>{ach.year}</Text>}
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
