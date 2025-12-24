import { useState } from "react";
import axios from "axios";
import mammoth from "mammoth";
import * as pdfjsLib from "pdfjs-dist";
import ResumePreview from "./ResumePreview";
import TemplateSelector from "./TemplateSelector";  
pdfjsLib.GlobalWorkerOptions.workerSrc =
  `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.js`;

export default function ResumeEditor({user}) {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [generatedResume, setGeneratedResume] = useState("");
  const [loading, setLoading] = useState(false);
  const [template, setTemplate] = useState("sidebar");
  const [resumeData, setResumeData] = useState({
  summary: "",
  skills: [],
  experience: [],
  education: [],
});



  // ✅ Parse uploaded resume
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type === "application/pdf") {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

      let text = "";
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        content.items.forEach((item) => {
          text += item.str + " ";
        });
      }
      setResumeText(text);
    } else if (
      file.type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      setResumeText(result.value);
    } else {
      const text = await file.text();
      setResumeText(text);
    }
  };

  // ✅ Generate tailored resume
const handleGenerateResume = async () => {
  setLoading(true);

  try {
    const res = await axios.post("/api/generate", {
      resumeText,
      jobDescription,
    });

    const aiText = res.data.text;

    // 🔥 PARSE AI OUTPUT
    const parsed = parseResume(aiText);

    // 🔥 STORE STRUCTURED DATA
    setResumeData((prev) => ({
      ...prev,
      summary: parsed.summary || "",
      skills: parsed.skills
        ? parsed.skills.split(",").map((s) => s.trim())
        : [],
      // keep experience & education as-is for now
    }));

    // Optional: keep raw text if needed
    setGeneratedResume(aiText);
  } catch (err) {
    console.error(err);
    alert("Failed to generate resume");
  } finally {
    setLoading(false);
  }
};


function parseResume(aiText) {
  const sections = {};
  const regex =
    /(Summary|Skills|Experience|Education)\n([\s\S]*?)(?=\nSummary|\nSkills|\nExperience|\nEducation|$)/g;

  let match;
  while ((match = regex.exec(aiText)) !== null) {
    sections[match[1].toLowerCase()] = match[2].trim();
  }

  return sections;
}

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        AI Resume Tailor
      </h2>

      {/* Upload */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Upload Existing Resume
        </label>
        <input
          type="file"
          onChange={handleFileUpload}
          className="block w-full text-sm text-gray-700
            file:mr-4 file:py-2 file:px-4
            file:rounded-md file:border-0
            file:bg-blue-600 file:text-white
            hover:file:bg-blue-700 cursor-pointer"
        />
        <p className="text-xs text-gray-500 mt-1">
          PDF, DOCX or TXT supported
        </p>
      </div>

      {/* Resume Text */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Resume Content
        </label>
        <textarea
          rows={10}
          value={resumeText}
          onChange={(e) => setResumeText(e.target.value)}
          placeholder="Upload resume or paste content here..."
          className="w-full rounded-md border border-gray-300
            focus:ring-2 focus:ring-blue-500 focus:outline-none
            p-3 text-sm"
        />
      </div>

      {/* Job Description */}
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Job Description
        </label>
        <textarea
          rows={8}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here..."
          className="w-full rounded-md border border-gray-300
            focus:ring-2 focus:ring-blue-500 focus:outline-none
            p-3 text-sm"
        />
      </div>

      {/* Generate Button */}
      <div className="flex justify-end">
        <button
          onClick={handleGenerateResume}
  disabled={loading}
          className={`px-6 py-3 rounded-md font-semibold text-white
            transition-all ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
        >
          {loading ? "Generating..." : "Generate Resume"}
        </button>
      </div>

      {/* Preview */}
      {generatedResume && (
        <div className="mt-10">
         <TemplateSelector value={template} onChange={setTemplate} />

<ResumePreview
    data={resumeData}

  user={user}
  template={template}
/>

        </div>
      )}
    </div>
  );
}
