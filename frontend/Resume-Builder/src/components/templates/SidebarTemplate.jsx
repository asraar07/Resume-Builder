// Assume this is a separate file: Section.jsx
function ExperienceDetail({ item }) {
  // Handle both nested company object and flat item formats
  const isNested = item?.company !== undefined;

  if (isNested) {
    // New nested format: { company, position, dates, bullets }
    return (
      <div className="mb-4 page-break-inside-avoid">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold">{item.company || "Company"}</h3>
            {item.position && <p className="text-sm italic text-gray-600">{item.position}</p>}
          </div>
          {item.dates && <p className="text-xs text-gray-500">{item.dates}</p>}
        </div>

        {item.bullets?.length > 0 && (
          <ul className="list-disc ml-5 mt-1 text-gray-700">
            {item.bullets.map((bullet, i) => (
              <li key={i} className="mb-1 text-sm">{bullet}</li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  // Old format: { title, company, location, dates, description }
  const { title, company, location, dates, description } = item;
  
  return (
    <div className="mb-4">
      <div className="flex justify-between items-start">
        <h3 className="font-bold">
          {title}
          <span className="font-normal italic"> | {company} - {location}</span>
        </h3>
        <p className="text-right text-gray-500 text-xs mt-0.5">{dates}</p>
      </div>

      {description?.length > 0 && (
        <ul className="list-disc ml-5 mt-1 text-gray-700">
          {description.map((point, i) => (
            <li key={i} className="mb-1 text-sm">{point}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Reusable Section component (used for Education and new sections)
function Section({ title, items, component: ItemComponent = ExperienceDetail }) {
  if (!items?.length) return null;
  return (
    <div className="mb-8">
      <h2 className="font-bold uppercase text-lg border-b-2 border-gray-300 pb-1 mb-3">{title}</h2>
      {items.map((item, idx) => (
        // Render the item using the provided component (defaults to ExperienceDetail)
        <ItemComponent key={idx} item={item} />
      ))}
    </div>
  );
}

// --- MAIN TEMPLATE ---
function EducationDetail({ item }) {
  if (!item) return null;

  // 🔥 NEW: Handle old string-based education format
  if (typeof item === "string") {
    return (
      <p className="mb-1 text-sm text-gray-700 page-break-inside-avoid">
        {item}
      </p>
    );
  }

  // New structured format
  return (
    <div className="mb-4 page-break-inside-avoid">
      {item.institution && (
        <h3 className="font-bold">{item.institution}</h3>
      )}

      {(item.degree || item.field) && (
        <p className="italic text-sm text-gray-700">
          {item.degree}
          {item.field ? ` in ${item.field}` : ""}
        </p>
      )}

      {item.graduationYear && (
        <p className="text-xs text-gray-500 mt-1">
          Graduated: {item.graduationYear}
        </p>
      )}
    </div>
  );
}


export default function SidebarTemplate({ data, user }) {
  console.log("EDUCATION DATA:", data.education);
  const u = {
    name: user?.name || "OCTAVIO SILVA",
    title: user?.title || "Customer Service Representative",
    email: user?.email || "",
    phone: user?.phone || "",
    location: user?.location || "",
  };

  return (
    <div className="flex shadow-xl border font-sans text-sm max-w-4xl mx-auto">
      {/* LEFT (Sidebar) */}
      <aside className="w-1/3 bg-gray-900 text-white p-6">
        <h1 className="text-2xl font-bold uppercase tracking-wider">{u.name}</h1>
        <p className="italic mb-4 text-gray-300">{u.title}</p>
        
        {/* Contact Info */}
        <div className="mb-6">
            <h3 className="mt-6 font-bold uppercase border-b border-gray-600 pb-1">Contact</h3>
            <p className="mt-2">{u.email}</p>
            <p>{u.phone}</p>
            <p>{u.location}</p>
        </div>

        {/* Skills Section */}
        {data.skills?.length > 0 && (
          <div className="mb-6">
            <h3 className="font-bold uppercase border-b border-gray-600 pb-1">Skills</h3>
            <ul className="list-disc ml-4 mt-2 space-y-1">
              {data.skills.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
          </div>
        )}
        
        {/* NEW: Optional Extra Section (e.g., Certifications) */}
        {data.certifications?.length > 0 && (
          <div className="mb-6">
            <h3 className="font-bold uppercase border-b border-gray-600 pb-1">Certifications</h3>
            <ul className="list-disc ml-4 mt-2 space-y-1">
              {data.certifications.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        )}
        
      </aside>

      {/* RIGHT (Main Content) */}
      <main className="w-2/3 p-8 bg-white">
        
   {data.summary?.length > 0 && (
  <div className="mb-8">
    <h2 className="font-bold uppercase text-lg border-b-2 border-gray-300 pb-1 mb-3">
      Professional Summary
    </h2>
    {data.summary.map((line, i) => (
      <p key={i} className="mb-2 text-gray-700">
        {line}
      </p>
    ))}
  </div>
)}



        {/* Work Experience: Now uses the detailed ExperienceDetail component */}
        <Section title="Work Experience" items={data.experience} component={ExperienceDetail} />
        
        {/* Education: Uses ExperienceDetail for structure, but you might need a simpler component */}
       <Section title="Education" items={data.education} component={EducationDetail} />


      </main>
    </div>
  );
}

