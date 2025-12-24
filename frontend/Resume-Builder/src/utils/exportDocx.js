import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
} from "docx";
import { saveAs } from "file-saver";

export async function exportResumeAsDocx(data, user) {
  const doc = new Document({
    sections: [
      {
        children: [
          /* ================= HEADER ================= */
          new Paragraph({
            text: user.name,
            heading: HeadingLevel.HEADING_1,
          }),

          new Paragraph({
            text: [user.email, user.phone, user.linkedin]
              .filter(Boolean)
              .join(" | "),
          }),

          spacer(),

          /* ================= SUMMARY ================= */
          sectionTitle("SUMMARY"),
          new Paragraph(data.summary.join(" ")),

          spacer(),

          /* ================= SKILLS ================= */
          sectionTitle("SKILLS"),
          ...renderSkillsDocx(data.skills),

          spacer(),

          /* ================= EXPERIENCE ================= */
          sectionTitle("EXPERIENCE"),
          ...renderExperienceDocx(data.experience),

          spacer(),

          /* ================= EDUCATION ================= */
          sectionTitle("EDUCATION"),
          ...renderEducationDocx(data.education),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, "Resume.docx");
}

/* ---------- Helpers ---------- */

const spacer = () =>
  new Paragraph({
    spacing: { after: 200 },
  });

const sectionTitle = (text) =>
  new Paragraph({
    text,
    heading: HeadingLevel.HEADING_2,
  });

function renderSkillsDocx(skills) {
  if (!skills) return [];

  // Categorized skills object
  if (typeof skills === "object" && !Array.isArray(skills)) {
    return Object.entries(skills).map(
      ([category, items]) =>
        new Paragraph({
          children: [
            new TextRun({ text: `${category}: `, bold: true }),
            new TextRun(items.join(", ")),
          ],
        })
    );
  }

  return [];
}

function renderExperienceDocx(experience) {
  if (!Array.isArray(experience)) return [];

  return experience.flatMap((exp) => [
    new Paragraph({
      children: [
        new TextRun({ text: exp.position, bold: true }),
        new TextRun(` | ${exp.company} | ${exp.dates}`),
      ],
    }),

    ...exp.bullets.map(
      (b) =>
        new Paragraph({
          text: `• ${b}`,
          indent: { left: 720 },
        })
    ),

    spacer(),
  ]);
}

function renderEducationDocx(education) {
  if (!Array.isArray(education)) return [];

  return education.map(
    (edu) =>
      new Paragraph({
        children: [
          new TextRun({ text: edu.institution, bold: true }),
          new TextRun(` — ${edu.degree}`),
        ],
      })
  );
}
