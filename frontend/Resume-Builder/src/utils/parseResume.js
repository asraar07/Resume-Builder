// 🔥 MOST POWERFUL GENERIC RESUME PARSER WITH NESTED WORK EXPERIENCE
function isJobHeader(line) {
  return /\|/.test(line) && /\d{1,2}\/\d{4}/.test(line);
}
export function parseResume(text) {
  const result = {
    summary: [],
    skills: [],
    experience: [], 
    education: [],
    projects: [],
    certifications: [],
    other: [],
  };


  // 1️⃣ Normalization
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  // 2️⃣ Define flexible section patterns
  const SECTION_PATTERNS = [
    { key: "summary", regex: /^(summary|about me|professional profile|profile)$/i },
    { key: "skills", regex: /^(skills|technical skills|core skills|competencies)$/i },
    { key: "experience", regex: /^(experience|work experience|employment|career history|professional experience)$/i },
    { key: "education", regex: /^(education|academic|academics|qualifications)$/i },
    { key: "projects", regex: /^(projects|personal projects|technical projects)$/i },
    { key: "certifications", regex: /^(certifications|certificates|courses)$/i },
  ];

  let current = "summary"; 
  let experienceLines = []; 

  // 3️⃣ Iterate through lines
  for (const line of lines) {
    let matchedSection = SECTION_PATTERNS.find((s) => s.regex.test(line));

    if (matchedSection) {
      if (current === "experience" && experienceLines.length > 0) {
        result.experience = parseExperienceLines(experienceLines);
      }
      current = matchedSection.key;
      experienceLines = [];
      continue;
    }

    if (current === "experience") {
      // ✅ FIX: Keep the original line (including bullets) for the experience helper
      experienceLines.push(line);
    } else {
      // For other sections, we strip leading bullets
      const cleanLine = line.replace(/^[-•●▪︎*]+/g, "").trim();
      if (result[current]) {
        result[current].push(cleanLine);
      } else {
        result.other.push(cleanLine);
      }
    }
  }

  // Finalize experience section
  if (current === "experience" && experienceLines.length > 0) {
    result.experience = parseExperienceLines(experienceLines);
  }

  return result;
}

// Helper: Parse experience lines into nested company objects
function parseExperienceLines(lines) {
  const companies = [];
  let currentCompany = null;

  for (const rawLine of lines) {
    const line = rawLine.replace(/^[-•●▪︎*]\s*/, "").trim();
    if (!line) continue;

    // 🔥 NEW JOB DETECTION (THIS FIXES EVERYTHING)
    if (isJobHeader(line)) {
      // Save previous job
      if (currentCompany) {
        companies.push(currentCompany);
      }

      const [position, company, dates] = line.split("|").map(s => s.trim());

      currentCompany = {
        company,
        position,
        dates,
        bullets: [],
      };

      continue;
    }

    // Bullet / description lines
    if (currentCompany) {
      currentCompany.bullets.push(line);
    }
  }

  // Push last job
  if (currentCompany) {
    companies.push(currentCompany);
  }

  return companies;
}
