import React, { useState } from "react";
import axios from "axios";
import ResumePreview from "./ResumePreview";
import TemplateSelector from "./TemplateSelector";

export default function ResumeGenerator({ user, profile }) {
  const [jobDescription, setJobDescription] = useState("");
  const [generatedResume, setGeneratedResume] = useState("");
  const [loading, setLoading] = useState(false);
  const [template, setTemplate] = useState("classic");
  const [previewData, setPreviewData] = useState(null);
const API_BASE = "https://resume-builder-2-h06j.onrender.com";

  const generateTailoredResume = async () => {
    if (!jobDescription.trim()) {
      alert("Please paste a job description");
      return;
    }

    setLoading(true);
    try {
      // Auto-generate a tailored summary using AI (falls back to stored summary)
      let aiSummary = profile.summary || "";
      try {
        const sumRes = await axios.post(`${API_BASE}/api/generate-summary`, { profile, jobDescription });
        if (sumRes?.data?.summary) aiSummary = sumRes.data.summary.trim();
      } catch (sumErr) {
        console.warn('AI summary generation failed, using existing summary', sumErr);
      }

      // Format profile as resume text for the API
      const profileText = `
NAME: ${profile.name}
CONTACT: ${profile.phone || ""} | ${profile.email} | ${profile.linkedin || ""} | ${profile.github || ""}
LOCATION: ${profile.location || ""}

SUMMARY
${aiSummary || profile.summary || ""}

SKILLS
${profile.skills.join(", ") || ""}

EXPERIENCE
${profile.experience
  .map(
    (exp) => `
${exp.company}
${exp.position}
${exp.dates || `${exp.startDate} - ${exp.endDate || "Present"}`}
${exp.bullets && exp.bullets.length > 0 ? exp.bullets.map(b => `• ${b}`).join("\n") : ""}
`
  )
  .join("\n") || ""}

EDUCATION
${profile.education
  .map(
    (edu) => `
${edu.institution}
${edu.degree} ${edu.field ? `in ${edu.field}` : ""}
${edu.graduationYear ? `(${edu.graduationYear})` : ""}
`
  )
  .join("\n") || ""}
`;

      const res = await axios.post(`${API_BASE}/api/generate`, {
        resumeText: profileText,
        jobDescription,
      });

      setGeneratedResume(res.data.text || "");
    } catch (err) {
      console.error("Generation failed:", err);
      alert("Failed to generate resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Transform stored profile into template-friendly data shape
  const transformProfile = (p) => {
    if (!p) return { summary: [], skills: [], experience: [], education: [] };
    const summary = typeof p.summary === 'string' ? p.summary.split('\n').map(s => s.trim()).filter(Boolean) : (p.summary || []);
    const skills = p.skills || [];
    const experience = (p.experience || []).map((e) => ({
      company: e.company || '',
      position: e.position || '',
      dates: e.dates || (e.startDate && ((e.startDate.includes('/')? e.startDate : (() => { const parts = e.startDate.split('-'); return parts[1] + '/' + parts[0]; })()) + ' - ' + (e.endDate ? (e.endDate.includes('/')? e.endDate : (() => { const parts = e.endDate.split('-'); return parts[1] + '/' + parts[0]; })()) : 'Present'))),
      bullets: (e.bullets && e.bullets.length > 0)
        ? e.bullets
        : (typeof e.description === 'string' && e.description.trim()
            ? e.description.split(/\n|\r\n|\u2022|•/).map(s => s.trim()).filter(Boolean)
            : []),
    }));
    const education = (p.education || []).map((edu) => {
      const parts = [];
      if (edu.degree) parts.push(edu.degree + (edu.field ? ` in ${edu.field}` : ''));
      if (edu.institution) parts.push(edu.institution);
      if (edu.graduationYear) parts.push(`(${edu.graduationYear})`);
      return parts.join(' — ');
    });
    return { summary, skills, experience, education };
  };

  return (
    <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-3xl font-bold mb-2 text-gray-800">
        Generate Tailored Resume 🚀
      </h2>
      <p className="text-gray-600 mb-8">
        Your profile is ready. Paste a job description below and we'll generate a tailored resume.
      </p>

      {/* JOB DESCRIPTION INPUT */}
      <div className="mb-8">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Job Description *
        </label>
        <textarea
          rows={10}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description here..."
          className="w-full border rounded-lg p-4 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* GENERATE BUTTON */}
      <div className="flex justify-end mb-8">
        <button
          onClick={generateTailoredResume}
          disabled={loading || !jobDescription.trim()}
          className={`px-8 py-3 rounded-lg font-semibold text-white transition-all ${
            loading || !jobDescription.trim()
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Generating..." : "Generate Resume"}
        </button>
        <button
          onClick={() => {
            setPreviewData(transformProfile(profile));
            setGeneratedResume("");
          }}
          className="ml-4 px-6 py-3 rounded-lg font-semibold bg-gray-200 text-gray-800 hover:bg-gray-300"
        >
          Preview Profile
        </button>
      </div>

      {/* PREVIEW */}
      {(generatedResume || previewData) && (
        <div className="border-t pt-8">
          <div className="mb-4">
            <TemplateSelector value={template} onChange={setTemplate} />
          </div>

          {generatedResume ? (
            <ResumePreview
              content={generatedResume}
              user={{
                name: profile.name,
                email: profile.email,
                phone: profile.phone,
                linkedin: profile.linkedin,
              }}
              template={template}
            />
          ) : (
            <ResumePreview
              data={previewData}
              user={{
                name: profile.name,
                email: profile.email,
                phone: profile.phone,
                linkedin: profile.linkedin,
              }}
              template={template}
            />
          )}
        </div>
      )}
    </div>
  );
}
