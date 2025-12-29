import React, { useState, useEffect } from "react";
import axios from "axios";

export default function ProfileForm({ user, onProfileSaved, initialData = null }) {
  const [loading, setLoading] = useState(false);
  const [currentlyWorking, setCurrentlyWorking] = useState(false);
const API_BASE = "https://resume-builder-2-h06j.onrender.com";

  const [profile, setProfile] = useState(initialData || {
    name: "",
    email: user?.email || "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    summary: "",
    skills: [],
    experience: [],
    education: [],
  });

  const [skillInput, setSkillInput] = useState("");
  const [expForm, setExpForm] = useState({
    company: "",
    position: "",
    startDate: "",
    endDate: "",
    bullets: [],
    bulletInput: "",
  });

  const [eduForm, setEduForm] = useState({
    institution: "",
    degree: "",
    field: "",
    graduationYear: "",
  });

  // Load profile if exists and not in edit mode
  useEffect(() => {
    if (!initialData) {
      loadProfile();
    }
  }, [user?.uid, initialData]);

  const loadProfile = async () => {
    if (!user?.uid) return;
    try {
      const res = await axios.get(`/api/profile/${user.uid}`);
      if (res.data) {
        setProfile(res.data);
      }
    } catch (err) {
      console.log("No existing profile found");
    }
  };

  const handleSaveProfile = async () => {
    if (!profile.name || !profile.email) {
      alert("Name and email are required");
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API_BASE}/api/profile`, {
        uid: user.uid,
        ...profile,
      });
      alert("Profile saved successfully!");
      onProfileSaved(profile);
    } catch (err) {
      alert("Failed to save profile: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const addSkill = () => {
    if (skillInput.trim()) {
      setProfile({
        ...profile,
        skills: [...profile.skills, skillInput.trim()],
      });
      setSkillInput("");
    }
  };

  const removeSkill = (idx) => {
    setProfile({
      ...profile,
      skills: profile.skills.filter((_, i) => i !== idx),
    });
  };

  const addExperienceBullet = () => {
    if (expForm.bulletInput.trim()) {
      setExpForm({
        ...expForm,
        bullets: [...expForm.bullets, expForm.bulletInput.trim()],
        bulletInput: "",
      });
    }
  };

  const removeExperienceBullet = (idx) => {
    setExpForm({
      ...expForm,
      bullets: expForm.bullets.filter((_, i) => i !== idx),
    });
  };
const handleCurrentlyWorkingToggle = (e) => {
  const checked = e.target.checked;
  setCurrentlyWorking(checked);
  setExpForm({
    ...expForm,
    endDate: checked ? "" : expForm.endDate, // clear if checked
  });
};

const addExperience = () => {
  if (expForm.company && expForm.position && expForm.startDate) {
    const [year, month] = expForm.startDate.split("-");
    const endPart = currentlyWorking
      ? "Present"
      : expForm.endDate
      ? `${expForm.endDate.split("-")[1]}/${expForm.endDate.split("-")[0]}`
      : "Present";

    const dates = `${month}/${year} - ${endPart}`;

    setProfile({
      ...profile,
      experience: [
        ...profile.experience,
        {
          company: expForm.company,
          position: expForm.position,
          startDate: expForm.startDate,
          endDate: endPart, // saves "Present" if checked
          dates,
          bullets: expForm.bullets,
        },
      ],
    });

    setCurrentlyWorking(false);
    setExpForm({
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      bullets: [],
      bulletInput: "",
    });
  }
};


  const removeExperience = (idx) => {
    setProfile({
      ...profile,
      experience: profile.experience.filter((_, i) => i !== idx),
    });
  };

  const addEducation = () => {
    if (eduForm.institution && eduForm.degree) {
      setProfile({
        ...profile,
        education: [
          ...profile.education,
          {
            institution: eduForm.institution,
            degree: eduForm.degree,
            field: eduForm.field,
            graduationYear: eduForm.graduationYear,
          },
        ],
      });
      setEduForm({
        institution: "",
        degree: "",
        field: "",
        graduationYear: "",
      });
    }
  };

  const removeEducation = (idx) => {
    setProfile({
      ...profile,
      education: profile.education.filter((_, i) => i !== idx),
    });
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-3xl font-bold mb-8 text-gray-800">
        {initialData ? "Edit Your Profile ✏️" : "Build Your Profile ✨"}
      </h2>

      {/* PERSONAL INFO */}
      <section className="mb-8">
        <h3 className="text-xl font-bold mb-4 text-gray-700">Personal Information</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name *"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="email"
            placeholder="Email *"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="tel"
            placeholder="Phone"
            value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="text"
            placeholder="Location"
            value={profile.location}
            onChange={(e) => setProfile({ ...profile, location: e.target.value })}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="url"
            placeholder="LinkedIn URL"
            value={profile.linkedin}
            onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="url"
            placeholder="GitHub URL"
            value={profile.github}
            onChange={(e) => setProfile({ ...profile, github: e.target.value })}
            className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Summary */}
        <div className="mt-4">
          <textarea
            placeholder="Professional Summary"
            value={profile.summary}
            onChange={(e) => setProfile({ ...profile, summary: e.target.value })}
            rows="4"
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* AI summary generation moved to Resume generation flow */}
      </section>

      {/* SKILLS */}
      <section className="mb-8">
        <h3 className="text-xl font-bold mb-4 text-gray-700">Skills</h3>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            // FIX: Updated placeholder to guide user toward category:skill format
            placeholder="Add a skill (e.g., Languages: Python, JS or Tools: AutoCAD)"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addSkill()}
            className="flex-1 border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button
            onClick={addSkill}
            className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {profile.skills.map((skill, idx) => (
            <div
              key={idx}
              className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full flex items-center gap-2"
            >
              {skill}
              <button
                onClick={() => removeSkill(idx)}
                className="text-blue-600 hover:text-blue-800 font-bold"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="mb-8">
        <h3 className="text-xl font-bold mb-4 text-gray-700">Work Experience</h3>
        <div className="space-y-4 mb-4">
          <input
            type="text"
            placeholder="Company Name *"
            value={expForm.company}
            onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="text"
            placeholder="Position/Title *"
            value={expForm.position}
            onChange={(e) => setExpForm({ ...expForm, position: e.target.value })}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="month"
              placeholder="Start Date *"
              value={expForm.startDate}
              onChange={(e) => setExpForm({ ...expForm, startDate: e.target.value })}
              className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <input
              type="month"
              placeholder="End Date (leave blank for current)"
              value={expForm.endDate}
              onChange={(e) => setExpForm({ ...expForm, endDate: e.target.value })}
              className="border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <div className="flex items-center gap-2 mt-2">
  <input
    type="checkbox"
    checked={currentlyWorking}
    onChange={handleCurrentlyWorkingToggle}
    className="w-4 h-4"
  />
  <label className="text-sm text-gray-700 font-medium">
    I am currently working here
  </label>
</div>

          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Achievements/Bullet Points</label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                placeholder="Add a bullet point"
                value={expForm.bulletInput}
                onChange={(e) => setExpForm({ ...expForm, bulletInput: e.target.value })}
                onKeyPress={(e) => e.key === "Enter" && addExperienceBullet()}
                className="flex-1 border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <button
                onClick={addExperienceBullet}
                className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700"
              >
                Add
              </button>
            </div>
            <div className="space-y-2">
              {expForm.bullets.map((bullet, idx) => (
                <div key={idx} className="bg-blue-50 p-2 rounded flex justify-between items-center">
                  <span className="text-sm">• {bullet}</span>
                  <button
                    onClick={() => removeExperienceBullet(idx)}
                    className="text-red-600 hover:text-red-800 text-sm font-bold"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={addExperience}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 w-full"
          >
            Add Experience
          </button>
        </div>

        {/* Experience List */}
        <div className="space-y-3">
          {profile.experience.map((exp, idx) => (
            <div key={idx} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-gray-800">{exp.company}</p>
                  <p className="text-gray-600">{exp.position}</p>
                  <p className="text-sm text-gray-500">
                    {exp.dates || `${exp.startDate} to ${exp.endDate || "Present"}`}
                  </p>
                  {exp.bullets && exp.bullets.length > 0 && (
                    <ul className="mt-2 ml-4 space-y-1">
                      {exp.bullets.map((bullet, bidx) => (
                        <li key={bidx} className="text-sm text-gray-700">• {bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <button
                  onClick={() => removeExperience(idx)}
                  className="text-red-600 hover:text-red-800 font-bold"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="mb-8">
        <h3 className="text-xl font-bold mb-4 text-gray-700">Education</h3>
        <div className="space-y-4 mb-4">
          <input
            type="text"
            placeholder="Institution *"
            value={eduForm.institution}
            onChange={(e) => setEduForm({ ...eduForm, institution: e.target.value })}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="text"
            placeholder="Degree *"
            value={eduForm.degree}
            onChange={(e) => setEduForm({ ...eduForm, degree: e.target.value })}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="text"
            placeholder="Field of Study"
            value={eduForm.field}
            onChange={(e) => setEduForm({ ...eduForm, field: e.target.value })}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="number"
            placeholder="Graduation Year"
            value={eduForm.graduationYear}
            onChange={(e) => setEduForm({ ...eduForm, graduationYear: e.target.value })}
            className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button
            onClick={addEducation}
            className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
          >
            Add Education
          </button>
        </div>

        {/* Education List */}
        <div className="space-y-3">
          {profile.education.map((edu, idx) => (
            <div key={idx} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-bold text-gray-800">{edu.institution}</p>
                  <p className="text-gray-600">
                    {edu.degree} {edu.field ? `in ${edu.field}` : ""}
                  </p>
                  {edu.graduationYear && (
                    <p className="text-sm text-gray-500">Graduated: {edu.graduationYear}</p>
                  )}
                </div>
                <button
                  onClick={() => removeEducation(idx)}
                  className="text-red-600 hover:text-red-800 font-bold"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SAVE BUTTON */}
      <div className="flex justify-end gap-4">
        {initialData && (
          <button
            onClick={() => {
              setProfile(initialData);
              onProfileSaved(initialData);
            }}
            className="px-8 py-3 rounded-lg font-semibold text-gray-700 border border-gray-300 hover:bg-gray-50 transition-all"
          >
            Cancel
          </button>
        )}
        <button
          onClick={handleSaveProfile}
          disabled={loading}
          className={`px-8 py-3 rounded-lg font-semibold text-white transition-all ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Saving..." : "Save Profile"}
        </button>
      </div>
    </div>
  );
}