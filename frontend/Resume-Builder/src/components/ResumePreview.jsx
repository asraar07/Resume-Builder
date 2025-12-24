import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import React, { useState, useRef } from "react"; // Added useRef and useState

import ClassicTemplate from "./templates/ClassicTemplate";
import SidebarTemplate from "./templates/SidebarTemplate";
import { parseResume } from "../utils/parseResume";
import { exportResumeAsDocx } from "../utils/exportDocx";

export default function ResumePreview({ content, user, template, data }) {
  const [isEditing, setIsEditing] = useState(false); // Toggle state
  const [isDownloading, setIsDownloading] = useState(false);
  const resumeRef = useRef(null); // Ref for cleaner DOM access

  if (!content && !data) return null;

  const resumeData = data || parseResume(content);

  /* -------------------- PDF DOWNLOAD LOGIC -------------------- */
  const downloadPdf = async () => {
    // Turn off editing mode before capturing
    setIsEditing(false);
    
    // Small delay to ensure browser exits edit mode UI (like focus rings)
    setTimeout(async () => {
      const element = resumeRef.current;
      if (!element) return;

      setIsDownloading(true);
      try {
        const clonedElement = element.cloneNode(true);
        const tempDiv = document.createElement("div");
        tempDiv.style.position = "absolute";
        tempDiv.style.left = "-9999px";
        tempDiv.appendChild(clonedElement);
        document.body.appendChild(tempDiv);

        // Remove oklch colors (Your existing cleaning logic)
        clonedElement.querySelectorAll("*").forEach((el) => {
          const computed = window.getComputedStyle(el);
          if (computed.color?.includes("oklch")) el.style.color = "#111827";
          if (computed.backgroundColor?.includes("oklch")) el.style.backgroundColor = "#ffffff";
          // ... rest of your existing style cleaning logic
        });

        const canvas = await html2canvas(clonedElement, {
          scale: 2, // Increased scale for better PDF quality
          backgroundColor: "#ffffff",
          useCORS: true,
        });

        document.body.removeChild(tempDiv);

        const pdf = new jsPDF({ orientation: "p", unit: "pt", format: "a4" });
        const pageWidth = pdf.internal.pageSize.getWidth();
        const imgWidth = pageWidth;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;

        pdf.addImage(canvas.toDataURL("image/jpeg", 1.0), "JPEG", 0, 0, imgWidth, imgHeight);
        pdf.save("Resume.pdf");
      } catch (error) {
        console.error("PDF download failed:", error);
      } finally {
        setIsDownloading(false);
      }
    }, 100);
  };

  const renderTemplate = () => {
    switch (template) {
      case "sidebar": return <SidebarTemplate data={resumeData} user={user} />;
      case "classic":
      default: return <ClassicTemplate data={resumeData} user={user} />;
    }
  };

  return (
    <div className="mt-10">
      {/* Control Bar */}
      <div className="flex justify-between items-center mb-4 max-w-[794px] mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">
            {isEditing ? "📝 Editing Mode" : "👁️ Preview Mode"}
          </span>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className={`px-4 py-1 rounded text-sm font-bold transition ${
              isEditing ? "bg-orange-100 text-orange-700 border border-orange-300" : "bg-gray-100 text-gray-700 border border-gray-300"
            }`}
          >
            {isEditing ? "Finish Editing" : "Edit Text Directly"}
          </button>
        </div>
      </div>

      {/* THE SOURCE OF TRUTH */}
      <div
        id="resume-preview"
        ref={resumeRef}
        contentEditable={isEditing}
        suppressContentEditableWarning={true} // Prevents React warnings
        className={`bg-white mx-auto transition-all ${
          isEditing ? "ring-4 ring-blue-100 outline-none cursor-text" : ""
        }`}
        style={{ width: "794px", minHeight: "1123px" }}
      >
        {renderTemplate()}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end mt-6 gap-3">
        <button
          onClick={downloadPdf}
          disabled={isDownloading}
          className={`text-white px-6 py-2 rounded-md font-semibold ${
            isDownloading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {isDownloading ? "Downloading..." : "Download PDF"}
        </button>
        <button
          onClick={() => exportResumeAsDocx(resumeData, user)}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md font-semibold"
        >
          Download DOCX
        </button>
      </div>
    </div>
  );
}