// Helper function to render a single line of education
function renderEducationItem(edu, idx) {
  const details = [
    edu.institution,
    edu.degree,
    edu.field,
    edu.graduationYear ? `Graduated: ${edu.graduationYear}` : null,
  ].filter(Boolean).join(" • ");

  return (
    <div key={idx} className="mb-2 text-sm page-break-avoid">
      <p className="font-bold">{edu.institution}</p>
      <p className="italic text-gray-700">
        {edu.degree} {edu.field ? `in ${edu.field}` : ""}
      </p>
      {edu.graduationYear && (
        <p className="text-gray-600 text-xs mt-1">
          Graduated: {edu.graduationYear}
        </p>
      )}
    </div>
  );
}

/* ---------------- EDUCATION RENDERER (NESTED OBJECTS) ---------------- */
function renderEducation(education) {
  if (!Array.isArray(education) || education.length === 0) {
    return null;
  }
  
  // Check if the data is the new object format
  const isNested = education[0]?.institution !== undefined;

  if (isNested) {
    // Render new object format
    return education.map((edu, idx) => renderEducationItem(edu, idx));
  } else {
    // Fallback: old format (array of strings)
    return education.map((line, idx) => (
      <p key={idx} className="mb-1 text-sm">{line}</p>
    ));
  }
}

/* ---------------- GENERIC SECTION ---------------- */
// Kept for simplicity, though the template mostly uses custom renderers now
function Section({ title, items }) {
  // Ensure items is an array, handling single strings (e.g., Summary)
  const listItems = Array.isArray(items) ? items : (items ? [items] : []);
  
  if (listItems.length === 0) return null;
  return (
    <div className="mb-4">
      <h2 className="font-bold uppercase border-b border-gray-300 pb-1 mb-2">{title}</h2>
      {listItems.map((i, idx) => (
        <p key={idx} className="mb-1 text-sm">{i}</p>
      ))}
    </div>
  );
}

/* ---------------- EXPERIENCE RENDERER (NESTED BY COMPANY) ---------------- */
function renderExperience(companies) {
  if (!Array.isArray(companies) || companies.length === 0) {
    return null;
  }

  // Check if first item is a company object with nested structure
  const isNested = companies[0]?.company !== undefined;

  if (!isNested) {
    // Fallback: old format (array of strings)
    return companies.map((line, idx) => (
      <p key={idx} className="mb-1 text-sm">{line}</p>
    ));
  }

  // Render nested company objects: Company -> Position -> Dates -> Description
  return companies.map((exp, idx) => (
    <div key={idx} className="mb-5 page-break-avoid">
      {/* 1. Company Name - Bold */}
      {exp.company && (
        <p className="font-bold text-sm mb-1">
          {exp.company}
        </p>
      )}

      {/* 2. Position/Designation - Italic */}
      {exp.position && (
        <p className="italic text-gray-700 text-sm mb-1">
          {exp.position}
        </p>
      )}

      {/* 3. Dates - Right aligned or inline */}
      {/* FIX: Simplified dates check to only use the 'dates' field provided by ProfileForm */}
      {exp.dates && (
        <p className="text-gray-600 text-xs mb-2">
          {exp.dates}
        </p>
      )}

      {/* 4. Description/Bullets */}
      {(
        (exp.bullets && exp.bullets.length > 0) ||
        (typeof exp.description === 'string' && exp.description.trim())
      ) && (
        <div className="ml-4">
          {(exp.bullets && exp.bullets.length > 0
            ? exp.bullets
            : String(exp.description || '')
                .split(/\n|\r\n|\u2022|•/)
                .map(s => s.trim())
                .filter(Boolean)
          ).map((bullet, bidx) => (
            <p key={bidx} className="mb-1 text-gray-800 text-sm leading-tight">
              • {bullet}
            </p>
          ))}
        </div>
      )}
    </div>
  ));
}
/* ---------------- SKILLS RENDERER (CATEGORIZED) ---------------- */
function renderSkills(skills) {
  if (!skills) return null;

  // Case 1: NEW format (object with categories)
  if (!Array.isArray(skills) && typeof skills === "object") {
    return Object.entries(skills).map(([category, items], idx) => (
      <p key={idx} className="mb-1 text-sm">
        <span className="font-semibold">{category}:</span>{" "}
        <span>{items.join(", ")}</span>
      </p>
    ));
  }

  // Case 2: OLD format (array of strings) – fallback
  if (Array.isArray(skills)) {
    return skills.map((skill, idx) => (
      <p key={idx} className="mb-1 text-sm">{skill}</p>
    ));
  }

  return null;
}

// Main Template Component
export default function ClassicTemplate({ data, user }) {
  const u = {
    name: user?.name || "YOUR NAME",
    email: user?.email || "",
    phone: user?.phone || "",
    linkedin: user?.linkedin || "",
  };

  return (
    <div className="bg-white p-10 font-serif text-sm leading-relaxed">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold">{u.name}</h1>
        {(u.email || u.phone || u.linkedin) && (
          <p className="text-gray-600 text-xs mt-1">
            {[u.email, u.phone, u.linkedin].filter(Boolean).join(" • ")}
          </p>
        )}
      </div>

     
   {/* Summary */}
{data.summary && (
  <div className="mb-4 page-break-avoid">
    <h2 className="font-bold uppercase mb-1">
      Summary
    </h2>
    <hr
      style={{
        border: "none",
        borderTop: "2px solid #d1d5db",
        marginTop: "13px",   // same spacing as other sections
        marginBottom: "8px"
      }}
    />
    {(Array.isArray(data.summary) ? data.summary : [data.summary]).map(
      (line, idx) => (
        <p key={idx} className="mb-1 text-sm">
          {line}
        </p>
      )
    )}
  </div>
)}


    
     {/* Skills */}
{data.skills && (
  <div className="mb-4">
  <h2 className="font-bold uppercase mb-1">
  Skills
</h2>
<hr
  style={{
    border: "none",
    borderTop: "2px solid #d1d5db", // thicker line
    marginTop: "13px",              // push down by ~2px
    marginBottom: "8px"
  }}
/>


    {renderSkills(data.skills)}
  </div>
)}


    
      {/* Work Experience */}
{data.experience?.length > 0 && (
  <section className="resume-section mb-4">
    {/* Heading should stick with first company */}
    <div className="page-break-avoid">
      <h2 className="font-bold uppercase mb-1">
        Experience
      </h2>

      <hr
        style={{
          border: "none",
          borderTop: "2px solid #d1d5db",
          marginTop: "13px",
          marginBottom: "8px",
        }}
      />
    </div>

    {/* Single source of truth */}
    {renderExperience(data.experience)}
  </section>
)}


      {/* Education - FIX: Use new custom renderEducation function */}
      {data.education?.length > 0 && (
        <div className="mb-4 page-break-avoid">
          <h2 className="font-bold uppercase mb-1">
  Education
</h2>
<hr
  style={{
    border: "none",
    borderTop: "2px solid #d1d5db",
    marginTop: "13px",
    marginBottom: "8px"
  }}
/>

          {renderEducation(data.education)}
        </div>
      )}
    </div>
  );
}