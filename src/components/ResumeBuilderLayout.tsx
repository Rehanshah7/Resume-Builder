"use client";
import { useResume } from "@/context/ResumeContext";
import PersonalInfoForm from "./PersonalInfoForm";
import TemplateOne from "@/templates/TemplateOne";
import { useEffect, useRef, useState } from "react";
import TemplateTwo from "@/templates/TemplateTwo";
import TemplateThree from "@/templates/TemplateThree";
import EducationForm from "./EducationForm";
import ExperienceForm from "./ExperienceForm";
import ProjectsForm from "./ProjectsForm";
import SkillsForm from "./SkillsForm";
import CertificatesForm from "./CertificatesForm";
import AchievementsForm from "./AchievementsForm";
import { defaultResumeData, emptyResumeData } from "@/types/resumeContext";
import { ResumeData } from "@/types/resume";

const TEMPLATE_THREE_STORAGE_KEY = "resume-builder-template-three";
const MAIN_STORAGE_KEY = "resume-builder-main";

export default function ResumeBuilderLayout() {
  const { resumeData, setResumeData } = useResume();

  const [selectedTemplate, setSelectedTemplate] = useState<
    "one" | "two" | "three"
  >("one");
  const [savedNotice, setSavedNotice] = useState(false);
  const [clearCount, setClearCount] = useState(0);

  const mainDataRef = useRef<ResumeData>(defaultResumeData);
  const templateThreeDataRef = useRef<ResumeData>(emptyResumeData);

  useEffect(() => {
    try {
      const savedMain = localStorage.getItem(MAIN_STORAGE_KEY);
      if (savedMain) {
        const parsedMain = JSON.parse(savedMain) as ResumeData;
        mainDataRef.current = parsedMain;
        setResumeData(parsedMain);
      }
      const savedThree = localStorage.getItem(TEMPLATE_THREE_STORAGE_KEY);
      if (savedThree) {
        templateThreeDataRef.current = JSON.parse(savedThree) as ResumeData;
      }
    } catch {
      // Ignore invalid localStorage data
    }
  }, [setResumeData]);

  const handleSelectTemplate = (template: "one" | "two" | "three") => {
    if (template === selectedTemplate) return;

    if (selectedTemplate !== "three" && template === "three") {
      mainDataRef.current = resumeData;
      try {
        const savedThree = localStorage.getItem(TEMPLATE_THREE_STORAGE_KEY);
        if (savedThree) {
          const parsedThree = JSON.parse(savedThree) as ResumeData;
          templateThreeDataRef.current = parsedThree;
          setResumeData(parsedThree);
        } else {
          templateThreeDataRef.current = emptyResumeData;
          setResumeData(emptyResumeData);
        }
      } catch {
        setResumeData(templateThreeDataRef.current);
      }
    } else if (selectedTemplate === "three" && template !== "three") {
      templateThreeDataRef.current = resumeData;
      setResumeData(mainDataRef.current);
    }

    setSelectedTemplate(template);
  };

  const handleSaveInfo = () => {
    try {
      if (selectedTemplate === "three") {
        templateThreeDataRef.current = resumeData;
        localStorage.setItem(
          TEMPLATE_THREE_STORAGE_KEY,
          JSON.stringify(resumeData),
        );
      } else {
        mainDataRef.current = resumeData;
        localStorage.setItem(MAIN_STORAGE_KEY, JSON.stringify(resumeData));
      }
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2000);
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleClearTemplateThree = () => {
    templateThreeDataRef.current = emptyResumeData;
    try {
      localStorage.removeItem(TEMPLATE_THREE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setResumeData(emptyResumeData);
    setClearCount((c) => c + 1);
  };

  const handleDownloadPdf = () => {
    window.print();
  };

  const formKey =
    selectedTemplate === "three" ? `three-${clearCount}` : "main";

  return (
    <div className="min-h-screen print:min-h-0 flex flex-col">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-white px-6 py-3 print:hidden">
        <h1 className="text-lg font-semibold text-gray-800">Resume Builder</h1>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleSaveInfo}
            className="px-4 py-1.5 rounded border border-gray-800 text-gray-800 hover:bg-gray-100 text-sm font-medium cursor-pointer"
          >
            {savedNotice ? "Saved ✓" : "Save Info"}
          </button>
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="px-4 py-1.5 rounded bg-black text-white hover:bg-gray-800 text-sm font-medium cursor-pointer"
          >
            Download Single-Page PDF
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 print:block">
        {/* Left: Form Section */}
        <div className="border-r p-6 print:hidden">
          <h2 className="text-xl font-semibold mb-4"> Personal Information</h2>
          <div className="flex flex-wrap gap-2 mb-6">
            <button
              className={`px-3 py-1 border rounded ${
                selectedTemplate === "one" && "bg-black text-white"
              } cursor-pointer`}
              onClick={() => handleSelectTemplate("one")}
            >
              Template 1
            </button>

            <button
              className={`px-3 py-1 border rounded ${
                selectedTemplate === "two" && "bg-black text-white"
              } cursor-pointer`}
              onClick={() => handleSelectTemplate("two")}
            >
              Template 2
            </button>

            <button
              className={`px-3 py-1 border rounded ${
                selectedTemplate === "three" && "bg-black text-white"
              } cursor-pointer`}
              onClick={() => handleSelectTemplate("three")}
            >
              Template 3
            </button>

            {selectedTemplate === "three" && (
              <button
                type="button"
                onClick={handleClearTemplateThree}
                className="px-3 py-1 border border-red-300 text-red-600 hover:bg-red-50 rounded text-sm cursor-pointer ml-auto"
              >
                Clear Empty Form
              </button>
            )}
          </div>
          <div key={formKey} className="text-gray-500">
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
        <div className="p-6 bg-gray-100 overflow-auto print:p-0 print:bg-white print:overflow-visible">
          <h2 className="text-xl text-gray-400 font-semibold mb-4 print:hidden">
            Live Preview
          </h2>

          {selectedTemplate === "one" && <TemplateOne data={resumeData} />}

          {selectedTemplate === "two" && <TemplateTwo data={resumeData} />}

          {selectedTemplate === "three" && <TemplateThree data={resumeData} />}
        </div>
      </div>
    </div>
  );
}
