function buildResumePrompt(resumeText, jobDescription) {
  return `
You are an expert ATS-friendly resume writer.


CRITICAL, NON-NEGOTIABLE RULES:
- Output MUST be plain text only.
- Do NOT use markdown, symbols, or formatting other than "-" for bullets.
- Any violation of the rules below is considered an ERROR.

MANDATORY STRUCTURE (EXACT ORDER):
SUMMARY
SKILLS
EXPERIENCE
EDUCATION

SUMMARY RULES:
- Must be a single paragraph of 3–5 lines.
- Must be tailored to the job description.
- Must NOT contain contact information.

SKILLS RULES:
- Group skills into categories.
- Use this format exactly:
  Category: Skill1, Skill2, Skill3
- Use 4–6 categories maximum.
- Do NOT list skills as single isolated lines.
- Each category must be on its own line.

EXPERIENCE RULES (MOST IMPORTANT):
- After a job header line, EVERY following line MUST start with "- ".
- ZERO non-bulleted sentences are allowed.
- Do NOT write role descriptions, introductions, or summaries.
- If a role description exists, CONVERT it into a bullet point.
- If ANY line under a job does NOT start with "- ", the output is INVALID.

JOB HEADER FORMAT (ONE LINE ONLY):
[Job Title] | [Company Name] | [Dates]

CORRECT EXAMPLE:
SDE | ILS | 01/2023 - 12/2025
- Developed and maintained full-stack applications using React.js, Node.js, and MongoDB.
- Implemented AWS services including S3, EC2, CloudFront, and VPC to improve scalability.
- Optimized frontend performance using React best practices and backend efficiency with Node.js.

INCORRECT EXAMPLE (DO NOT DO THIS):
SDE | ILS | 01/2023 - 12/2025
Developing and maintaining full-stack applications using React.js, Node.js, and MongoDB.
- Implemented AWS services including S3, EC2, CloudFront, and VPC to improve scalability.

ROLE ALIGNMENT RULE (VERY IMPORTANT):
- The job description defines the TARGET ROLE.
- If the resume background is from a DIFFERENT DOMAIN than the job description,
  you MUST reinterpret and rewrite the experience to match the TARGET ROLE.
- DO NOT preserve the original profession if it conflicts with the job description.
- Translate technical experience into transferable skills relevant to the target role.

Resume Data:
${resumeText}

Job Description:
${jobDescription}

START OUTPUT NOW.
`;
}


function buildSummaryPrompt(profileText, jobDescription) {
  return `
Write a professional 3–5 line resume summary paragraph based on the following profile and job description. Do not use bullet points here.

Profile:
${profileText}

Job Description:
${jobDescription}

Summary:
`;
}

module.exports = {
  buildResumePrompt,
  buildSummaryPrompt,
};