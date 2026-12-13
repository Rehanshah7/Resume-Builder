"use client";
import { useResume } from "@/context/ResumeContext";
import PersonalInfoForm from "./PersonalInfoForm";
import TemplateOne from "@/templates/TemplateOne";
import { useState } from "react";
import TemplateTwo from "@/templates/TemplateTwo";
import EducationForm from "./EducationForm";
import ExperienceForm from "./ExperienceForm";
import ProjectsForm from "./ProjectsForm";
import SkillsForm from "./SkillsForm";
import CertificatesForm from "./CertificatesForm";
import AchievementsForm from "./AchievementsForm";

export default function ResumeBuilderLayout() {
  const { resumeData } = useResume();

  const [selectedTemplate, setSelectedTemplate] = useState<"one" | "two">(
    "one",
  );

  const handleDownloadPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen print:min-h-0 flex flex-col">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-white px-6 py-3 print:hidden">
        <h1 className="text-lg font-semibold text-gray-800">Resume Builder</h1>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="px-4 py-1.5 rounded bg-black text-white hover:bg-gray-800 text-sm font-medium cursor-pointer"
          >
            Download Single-Page PDF
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2">
        {/* Left: Form Section */}
        <div className="border-r p-6 print:hidden">
          <h2 className="text-xl font-semibold mb-4"> Personal Information</h2>
          <div className="flex gap-2 mb-6">
            <button
              className={`px-3 py-1 border rounded ${selectedTemplate === "one" && "bg-black text-white"
                } cursor-pointer`}
              onClick={() => setSelectedTemplate("one")}
            >
              Template 1
            </button>

            <button
              className={`px-3 py-1 border rounded ${selectedTemplate === "two" && "bg-black text-white"
                } cursor-pointer`}
              onClick={() => setSelectedTemplate("two")}
            >
              Template 2
            </button>
          </div>
          <div className="text-gray-500">
            <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
            <PersonalInfoForm />

            <hr className="my-6" />

            <h2 className="text-xl font-semibold mb-4">Experience</h2>
            <ExperienceForm />

            <hr className="my-6" />

            <h2 className="text-xl font-semibold mb-4">Projects</h2>
            <ProjectsForm />

            <hr className="my-6" />

            <h2 className="text-xl font-semibold mb-4">Skills</h2>
            <SkillsForm />

            <hr className="my-6" />

            <h2 className="text-xl font-semibold mb-4">Education</h2>
            <EducationForm />

            <hr className="my-6" />

            <h2 className="text-xl font-semibold mb-4">
              Certificates & Achievements
            </h2>
            <CertificatesForm />
            <div className="mt-4">
              <AchievementsForm />
            </div>
          </div>
        </div>

        {/* Right: Preview Section */}
        <div className="p-6 bg-gray-100 overflow-auto print:p-0 print:bg-white print:overflow-visible print:col-span-2">
          <h2 className="text-xl text-gray-400 font-semibold mb-4 print:hidden">
            Live Preview
          </h2>

          {selectedTemplate === "one" && <TemplateOne data={resumeData} />}

          {selectedTemplate === "two" && <TemplateTwo data={resumeData} />}
        </div>
      </div>
    </div>
  );
}
