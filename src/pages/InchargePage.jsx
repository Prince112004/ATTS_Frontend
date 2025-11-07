// src/pages/InchargePage.js

import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

// Component Imports
import Navbaar from "../components/Navbaar";
import GenerateTable from "../components/GenerateTable";
import ViewTable from "../components/ViewTable";
import ViewData from "../components/ViewData";
import UpdateData from "../components/UpdateData";
import ShowListOfTable from "./ShowListOfTable";
import AddTeacher from "../components/AddTeacher";
import AddSubject from "../components/AddSubject";
import AssignTeacher from "../components/AssignTeacher";
import TableModal from "../components/TableModal";

import {addTeacher,addSubject,getInchargeData,assignHod} from "../api/inchargeApi"

const InchargePage = () => {
  const navigate = useNavigate();

  const [showTopDiv, setShowTopDiv] = useState(false);
  // const [isFirstForm, setIsFirstForm] = useState(true); // Replaced with currentStep
  const [currentStep, setCurrentStep] = useState(1); // 1: Teacher, 2: Subject, 3: Assign

  const [teachers, setTeachers] = useState([
    {
      id: "SP-ECE",
      teacher: "Dr. Shirinagar Paddar",
      specialization: "ECE",
      subject_id: "EC500",
    },
    {
      id: "SJ-CSE",
      teacher: "Prof. S. Jha",
      specialization: "CSE",
      subject_id: "CS100",
    },
  ]);

  const [subjects, setSubjects] = useState([
    {
      id: "CS100",
      subject: "Data Structures",
      credit: 4,
      type: "Theory",
      branch: "CSE",
      year: "B.Tech 2",
    },
    {
      id: "EC500",
      subject: "Digital Logic Design",
      credit: 3,
      type: "Theory",
      branch: "ECE",
      year: "B.Tech 3",
    },
  ]);

  const [assignments, setAssignments] = useState([]);

  const handleGenerateClick = () => {
    // setIsFirstForm(true); // Old
    setCurrentStep(1); // Always start modal at step 1
    setShowTopDiv(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCloseTopDiv = () => setShowTopDiv(false);

  useEffect(() => {
    document.body.style.overflow = showTopDiv ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showTopDiv]);

  const handleAddTeacher = (newTeachers) => {
    setTeachers((prev) => [
      ...prev,
      ...(Array.isArray(newTeachers) ? newTeachers : [newTeachers]),
    ]);
  };
  const handleEditTeacher = (updatedTeacher) => {
    setTeachers((prev) =>
      prev.map((t) => (t.id === updatedTeacher.id ? updatedTeacher : t))
    );
  };
  const handleDeleteTeacher = (teacherId) => {
    setTeachers((prev) => prev.filter((t) => t.id !== teacherId));
  };
  const handleAddSubject = (newSubjects) => {
    setSubjects((prev) => [
      ...prev,
      ...(Array.isArray(newSubjects) ? newSubjects : [newSubjects]),
    ]);
  };
  const handleEditSubject = (updatedSubject) => {
    setSubjects((prev) =>
      prev.map((s) => (s.id === updatedSubject.id ? updatedSubject : s))
    );
  };
  const handleDeleteSubject = (subjectId) => {
    setSubjects((prev) => prev.filter((s) => s.id !== subjectId));
  };

  // Old handler - replaced by handleGoToStep2 and handleGoToStep3
  // const handleProceedToNextStep = (e) => { ... };

  // NEW: Handler for Step 1 -> Step 2
  const handleGoToStep2 = async (e) => {
    e.preventDefault();
    if (teachers.length === 0) {
      toast.warn("Please add at least one teacher to proceed.");
      return;
    }
    //====================================================================================================
    //here write the logic for backend api routing for saving the teacher detail 
    try{
      const data=await addTeacher(teachers);
      toast.success(data.message || "Teacher Data saved");
      setCurrentStep(2);
    }catch(err){
      toast.error(err);
    }
    
    //====================================================================================================
    // toast.success("Teachers saved! Now add subjects.");
    // setCurrentStep(2);
  };

  // NEW: Handler for Step 2 -> Step 3
  const handleGoToStep3 = async (e) => {
    e.preventDefault();
    if (subjects.length === 0) {
      toast.warn("Please add at least one subject to proceed.");
      return;
    }
    //====================================================================================================
    //here write the logic for backend api routing for saving the Subject detail 
    try{
      const data=await addSubject(subjects);
      toast.success(data.message || "Teacher Data saved");
      setCurrentStep(2);
    }catch(err){
      toast.error(err);
    }


    //====================================================================================================
    // toast.success("Subjects saved! Proceeding to assignment.");
    // setCurrentStep(3);
  };

  const handleFinalSubmit = (e) => {
    e.preventDefault();

    if (assignments.length === 0) {
      toast.warn("Please make at least one assignment before saving.");
      return;
    }

    //====================================================================================================
    //here write the logic for backend api routing for saving the other detail 
    //====================================================================================================

    console.log("=========================================");
    console.log("✅ FINAL CONFIGURATION SAVED:");
    console.log("👨‍🏫 Teachers:", teachers);
    console.log("📚 Subjects:", subjects);
    console.log("🔗 Assignments:", assignments);
    console.log("=========================================");

    toast.success("All data saved successfully!");
    handleCloseTopDiv();
  };
  const navigateToList = () => {};

  // NEW: Titles for each step
  const stepTitles = [
    "Step 1: Enter Teacher Details",
    "Step 2: Enter Subject Details",
    "Step 3: Assign Teachers",
  ];

  return (
    <>
      {/* Custom Stylish Scrollbar */}
      <style>{`
        /* Stylish custom scrollbar for dark theme */
        ::-webkit-scrollbar {
          width: 10px;
          height: 10px;
        }
        ::-webkit-scrollbar-track {
          background: #1f2937; /* gray-800 */
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #2563eb, #1e40af); /* blue-600 to blue-800 */
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #3b82f6, #1d4ed8); /* brighter on hover */
        }

        /* Firefox scrollbar */
        * {
          scrollbar-width: thin;
          scrollbar-color: #2563eb #1f2937;
        }
      `}</style>
      <title>Home</title>
      <div className="min-h-screen w-full bg-gray-900 text-white relative max-h-fit">
        <div className="fixed top-0 left-0 w-full z-40 bg-gray-900 shadow-lg">
          <Navbaar />
        </div>

        {/* --- Overlay Modal --- */}
        {showTopDiv && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-start justify-center z-50">
            <div className="mt-12 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl w-[95%] md:w-4/5 max-h-[90vh] flex flex-col">
              <div className="flex items-start justify-between sticky top-0 bg-gray-800 z-10 p-4 border-b border-gray-700">
                <h2 className="text-xl font-semibold text-white">
                  ✨ {stepTitles[currentStep - 1]}{" "}
                  {/* Updated Title */}
                </h2>
                <button
                  onClick={handleCloseTopDiv}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white"
                >
                  Close
                </button>
              </div>

              <div className="overflow-y-auto p-5 space-y-8 flex-grow">
                {/* --- Renders Step 1 Form --- */}
                {currentStep === 1 && (
                  <div className="space-y-8">
                    <div className="p-4 bg-gray-700 rounded-lg shadow-xl">
                      <h3 className="text-xl font-bold text-white mb-4 border-b pb-2 border-gray-600">
                        👨‍🏫 Add Teacher Details
                      </h3>
                      <AddTeacher
                        teachers={teachers}
                        onAddTeacher={handleAddTeacher}
                        onEditTeacher={handleEditTeacher}
                        onDeleteTeacher={handleDeleteTeacher}
                      />
                    </div>
                    <div className="flex justify-end pt-4 border-t border-gray-600">
                      <button
                        type="button"
                        onClick={handleGoToStep2}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold flex items-center gap-2"
                      >
                        Next: Add Subjects{" "}
                        <i className="ri-arrow-right-line"></i>
                      </button>
                    </div>
                  </div>
                )}

                {/* --- Renders Step 2 Form --- */}
                {currentStep === 2 && (
                  <div className="space-y-8">
                    <div className="p-4 bg-gray-700 rounded-lg shadow-xl">
                      <h3 className="text-xl font-bold text-white mb-4 border-b pb-2 border-gray-600">
                        📚 Add Subject Details
                      </h3>
                      <AddSubject
                        subjects={subjects}
                        onAddSubject={handleAddSubject}
                        onEditSubject={handleEditSubject}
                        onDeleteSubject={handleDeleteSubject}
                      />
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-gray-600">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(1)}
                        className="px-6 py-2 bg-gray-600 hover:bg-gray-500 rounded-lg text-white font-semibold flex items-center gap-2"
                      >
                        <i className="ri-arrow-left-line"></i> Back to Teachers
                      </button>
                      <button
                        type="button"
                        onClick={handleGoToStep3}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold flex items-center gap-2"
                      >
                        Next: Assign Teachers{" "}
                        <i className="ri-arrow-right-line"></i>
                      </button>
                    </div>
                  </div>
                )}

                {/* --- Renders Step 3 Form --- */}
                {currentStep === 3 && (
                  <form onSubmit={handleFinalSubmit} className="space-y-8">
                    <div className="p-4 bg-gray-700 rounded-lg shadow-xl">
                      <AssignTeacher
                        teachers={teachers}
                        subjects={subjects}
                        assignments={assignments}
                        onAssignmentsChange={setAssignments}
                      />
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-gray-600">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(2)}
                        className="px-6 py-2 bg-gray-600 hover:bg-gray-500 rounded-lg text-white font-semibold flex items-center gap-2"
                      >
                        <i className="ri-arrow-left-line"></i> Back to Subjects
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-white font-semibold"
                      >
                        Save All
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

        {/* --- Main Page Content --- */}
        <div className="pt-24  flex gap-3 flex flex-wrap items-center justify-center">
          <GenerateTable onGenerateClick={handleGenerateClick} />
          <ViewTable />

          <ViewData />

          <UpdateData />
        </div>
        <div className="main_page bg-[#0f172a] w-[100%] pt-1 mx-auto sm:p-5 rounded-xl shadow-2xl border border-gray-700 flex flex-col gap-1 mt-[1vh] items-center min-h-[60vh]">
          <TableModal />
        </div>
      </div>
    </>
  );
};

export default InchargePage;