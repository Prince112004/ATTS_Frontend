import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, BookCopy, School, Presentation, FlaskConical, Search } from "lucide-react";

import Navbaar from "../components/Navbaar";

// Stylish scrollbar global CSS (add this in your global CSS file if not already)


const dataFetched = {
    "Summary": { "Total_Teachers": 45, "Total_Subjects": 52, "Total_Classes": 13, "Total_Lectures": 168, "Total_Practicals": 42 },
    "Teachers": ["MPB-MCE", "GSK-APS", "SRP-APS", "RR-APS", "SRR-EEE", "CV-MCE", "UKT-HSS", "SGM-HSS", "SKG-HSS", "LS-APS", "RKJ-APS", "VNK-CSE", "SRD-CSE", "MJP-CSE", "AD-CSE", "DRE-CSE", "CNM-CSE", "KC-CSE", "BNK-CSE", "AC-ECE", "LKB-ECE", "LG-ECE", "PGR-ECE", "NKYB-ECE", "SP-ECE", "ADR-EEE", "GG-EEE", "SP-EEE", "SD-EEE", "SM-EEE", "MTT-EEE", "AWS-EEE", "AG-MCE", "VKT-MCE", "DDB-MCE", "VT-CSE", "AMS-EEE", "GS-HSS", "MS-CSE", "KUK-APS", "SK-HSS"],
    "Subjects": { "ME101": "#be185d", "MA100": "#059669", "PH100": "#d97706", "PH101": "#4f46e5", "EE100": "#db2777", "HU150": "#0f766e", "PE150": "#7c3aed", "ME100": "#ea580c", "CS100": "#22c55e", "CS101": "#06b6d4", "CS200": "#86198f", "CS201": "#0891b2", "CS202": "#9d174d", "CS203": "#fb7185", "CS204": "#6d28d9", "CS205": "#1d4ed8", "CS300": "#f59e0b", "CS301": "#a21caf", "CS302": "#b91c1c", "CS303": "#6b21a8", "CS304": "#0369a1", "CS400": "#e11d48", "CS401": "#0e7490", "CS449": "#2563eb", "CS505": "#7e22ce", "EC200": "#16a34a", "EC201": "#14b8a6", "EC204": "#a16207", "EC300": "#65a30d", "EC301": "#713f12", "EC302": "#115e59", "EC305": "#854d0e", "EE200": "#1d4ed8", "EE201": "#f97316", "EE204": "#15803d", "EE302": "#84cc16", "EE303": "#0ea5e9", "EE306": "#eab308", "EE552": "#0891b2", "EE553": "#22d3ee", "EE515": "#334155", "HS400": "#4ade80", "HU100": "#fb923c", "HU350": "#22d3ee", "MA200": "#b45309", "ME205": "#9ca3af", "ME200": "#525252" },
    "Groups": ["1st Year - Section A", "1st Year - Section B", "1st Year - Section C", "1st Year - Section D", "CSE - 3rd Semester", "CSE - 5th Semester", "CSE - 7th Semester", "ECE - 3rd Semester", "ECE - 5th Semester", "EEE - 3rd Semester", "EEE - 5th Semester", "EEE - 7th Semester", "MCE - 3rd Semester"],
    "Day_Distribution": { "Monday": { "Lectures": 40, "Practicals": 10 }, "Tuesday": { "Lectures": 35, "Practicals": 9 }, "Wednesday": { "Lectures": 38, "Practicals": 7 }, "Thursday": { "Lectures": 30, "Practicals": 8 }, "Friday": { "Lectures": 25, "Practicals": 8 } },
    "Teacher_Load_Sample": { "GSK-APS": { "Lectures": 6, "Practicals": 0 }, "SRP-APS": { "Lectures": 5, "Practicals": 1 }, "VNK-CSE": { "Lectures": 6, "Practicals": 0 }, "AD-CSE": { "Lectures": 4, "Practicals": 1 }, "AC-ECE": { "Lectures": 4, "Practicals": 1 }, "GG-EEE": { "Lectures": 6, "Practicals": 0 }, "AG-MCE": { "Lectures": 5, "Practicals": 0 } }
};

const Data = () => {
    const [data, setData] = useState(null);
    const [teacherSearch, setTeacherSearch] = useState("");
    const [subjectSearch, setSubjectSearch] = useState("");
    const [groupSearch, setGroupSearch] = useState("");

    useEffect(() => {
        setData(dataFetched);
        document.title = "Data Dashboard";
    }, []);

    const filteredTeachers = useMemo(() =>
        data?.Teachers.filter(t => t.toLowerCase().includes(teacherSearch.toLowerCase())) || [],
        [data?.Teachers, teacherSearch]
    );

    const filteredSubjects = useMemo(() =>
        Object.entries(data?.Subjects || {}).filter(([code]) => code.toLowerCase().includes(subjectSearch.toLowerCase())),
        [data?.Subjects, subjectSearch]
    );

    const filteredGroups = useMemo(() =>
        data?.Groups.filter(g => g.toLowerCase().includes(groupSearch.toLowerCase())) || [],
        [data?.Groups, groupSearch]
    );

    if (!data) return <div className="bg-[#0f172a] min-h-screen flex items-center justify-center text-white">Loading Dashboard...</div>;

    return (
        <div className="min-h-screen w-full bg-[#0f172a] text-gray-300">
            <Navbaar />
            <main className="p-4 pt-8 sm:p-6 lg:p-8 mt-[8vh]">
                <div className="space-y-8">
                    <SummaryDisplay summaryData={data.Summary} />
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <SearchableList title="Teachers" items={filteredTeachers} searchTerm={teacherSearch} setSearchTerm={setTeacherSearch} />
                        <SearchableList title="Classes" items={filteredGroups} searchTerm={groupSearch} setSearchTerm={setGroupSearch} />
                        <DayDistributionChart chartData={data.Day_Distribution} />
                    </div>

                    <ColorCodedGrid subjects={filteredSubjects} searchTerm={subjectSearch} setSearchTerm={setSubjectSearch} />
                </div>
            </main>
        </div>
    );
};

// --- Sub-components ---

const SummaryDisplay = ({ summaryData }) => {
  const styleMap = { 
    Total_Teachers: { icon: <Users size={24} />, color: "text-cyan-400", bgColor: "bg-cyan-900/50" }, 
    Total_Subjects: { icon: <BookCopy size={24} />, color: "text-emerald-400", bgColor: "bg-emerald-900/50" }, 
    Total_Classes: { icon: <School size={24} />, color: "text-amber-400", bgColor: "bg-amber-900/50" }, 
    Total_Lectures: { icon: <Presentation size={24} />, color: "text-rose-400", bgColor: "bg-rose-900/50" }, 
    Total_Practicals: { icon: <FlaskConical size={24} />, color: "text-violet-400", bgColor: "bg-violet-900/50" } 
  };

  const [animatedValues, setAnimatedValues] = useState({});

  useEffect(() => {
    const intervals = [];

    Object.entries(summaryData).forEach(([key, value]) => {
      let current = 0;
      const step = Math.ceil(value / 100); // Divide animation into ~100 steps
      const interval = setInterval(() => {
        current += step;
        if (current >= value) {
          current = value;
          clearInterval(interval);
        }
        setAnimatedValues(prev => ({ ...prev, [key]: current }));
      }, 30); // update every 30ms (~1.5s total animation)
      intervals.push(interval);
    });

    return () => intervals.forEach(i => clearInterval(i));
  }, [summaryData]);

  return (
    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
        {Object.entries(summaryData).map(([key, value]) => {
          const { icon, color, bgColor } = styleMap[key] || {};
          return (
            <div key={key} className="bg-gray-800/50 p-4 rounded-lg border border-gray-700/50 flex items-center gap-4 transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/10">
              {icon && <div className={`p-3 rounded-full ${bgColor} ${color}`}>{icon}</div>}
              <div>
                <p className="text-2xl font-bold text-white">
                  {animatedValues[key] !== undefined ? animatedValues[key] : 0}
                </p>
                <p className="text-sm text-gray-400">{key.replace(/_/g, " ")}</p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

const SearchableList = ({ title, items, searchTerm, setSearchTerm }) => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 flex flex-col h-[400px]">
        <h3 className="text-lg font-semibold text-white mb-3">{title}</h3>
        <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input type="text" placeholder={`Search ${title}...`} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full bg-gray-900/70 border border-gray-600 rounded-md pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
        </div>
        <div className="overflow-y-auto overflow-x-auto flex-grow pr-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-700">
            <div className="flex flex-wrap gap-2">
                <AnimatePresence>
                    {items.map((item, i) => (
                        <motion.div key={item} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={{ duration: 0.2, delay: i * 0.02 }} className="bg-gray-700 text-gray-300 text-xs font-medium px-2.5 py-1 rounded-full cursor-pointer hover:bg-cyan-600 hover:text-white">
                            {item}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    </motion.div>
);

const getContrastColor = (hexcolor) => {
    if (!hexcolor) return 'text-white';
    hexcolor = hexcolor.replace("#", "");
    const r = parseInt(hexcolor.substr(0, 2), 16);
    const g = parseInt(hexcolor.substr(2, 2), 16);
    const b = parseInt(hexcolor.substr(4, 2), 16);
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
    return (yiq >= 128) ? 'text-black' : 'text-white';
};

const ColorCodedGrid = ({ subjects, searchTerm, setSearchTerm }) => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }} className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4">
        <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-white">Subjects by Color Code</h3>
            <div className="relative w-full max-w-xs">
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                 <input type="text" placeholder="Search Subjects..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full bg-gray-900/70 border border-gray-600 rounded-md pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none" />
            </div>
        </div>
        <div className="h-[400px] overflow-y-auto overflow-x-auto pr-2 scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-700">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                <AnimatePresence>
                    {subjects.map(([code, color], i) => (
                        <motion.div key={code} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, delay: i * 0.03 }}>
                            <div className="group relative rounded-lg h-24 flex items-center justify-center p-2 transition-transform duration-300 hover:scale-105" style={{ backgroundColor: color }}>
                                <span className={`font-bold ${getContrastColor(color)}`}>{code}</span>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    </motion.div>
);

const DayDistributionChart = ({ chartData }) => {
    const maxValue = Math.max(...Object.values(chartData).map(d => d.Lectures + d.Practicals));
    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-4 h-[400px] flex flex-col">
            <h3 className="text-lg font-semibold text-white mb-4">Day Distribution</h3>
            <div className="flex-grow flex justify-around items-end gap-2 text-center overflow-y-auto overflow-x-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-700">
                {Object.entries(chartData).map(([day, values]) => {
                    return (
                        <div key={day} className="w-full flex flex-col items-center">
                            <div className="w-full h-64 flex flex-col-reverse rounded-t-md bg-gray-700/50 group">
                                <motion.div
                                    className="w-full bg-rose-500 group-hover:bg-rose-400"
                                    initial={{ height: "0%" }}
                                    animate={{ height: `${(values.Practicals / (values.Lectures + values.Practicals)) * 100}%` }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    title={`Practicals: ${values.Practicals}`}
                                />
                                <motion.div
                                    className="w-full bg-cyan-500 group-hover:bg-cyan-400"
                                    initial={{ height: "0%" }}
                                    animate={{ height: `${(values.Lectures / (values.Lectures + values.Practicals)) * 100}%` }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    title={`Lectures: ${values.Lectures}`}
                                />
                            </div>
                            <span className="text-xs text-gray-400 mt-2">{day}</span>
                        </div>
                    );
                })}
            </div>
             <div className="flex justify-center items-center gap-4 mt-4 text-xs">
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-cyan-500"></div><span>Lectures</span></div>
                <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-sm bg-rose-500"></div><span>Practicals</span></div>
            </div>
        </motion.div>
    );
};

export default Data;
