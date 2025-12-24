export default function TemplateSelector({ value, onChange }) {
  const templates = [
    { id: "classic", label: "Classic (ATS Safe)" },
    { id: "sidebar", label: "Sidebar (Professional)" },
  ];

  return (
    <div className="mb-6">
      <label className="block font-semibold mb-2">Resume Template</label>
      <div className="flex gap-3">
        {templates.map((t) => (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={`px-4 py-2 border rounded-md ${
              value === t.id
                ? "bg-blue-600 text-white"
                : "bg-white hover:bg-gray-100"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
