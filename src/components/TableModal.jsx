import React, { useState, useRef } from 'react';
import Grid from './ui/Grid'; 
import { Download } from 'lucide-react';

// 1. Import the new library
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable'; // IMPORTANT: this imports the plugin

// The full list of 1-hour slots from 9 AM to 6 PM
const allSlots = [
    "09:00-10:00", "10:00-11:00", "11:00-12:00", "12:00-13:00",
    "13:00-14:00", "14:00-15:00", "15:00-16:00", "16:00-17:00", "17:00-18:00"
];
// Helper function to get contrasting text color (black or white) for any background color
const getContrastColor = (hexcolor) => {
    if (!hexcolor) return '#000000'; // Default to black for safety
    const color = (hexcolor.charAt(0) === '#') ? hexcolor.substring(1, 7) : hexcolor;
    const r = parseInt(color.substring(0, 2), 16);
    const g = parseInt(color.substring(2, 4), 16);
    const b = parseInt(color.substring(4, 6), 16);
    return (((r * 299) + (g * 587) + (b * 114)) / 1000) >= 140 ? '#000000' : '#FFFFFF';
};
// ✅ Helper: Convert HEX -> RGB array for jsPDF
const hexToRgb = (hex) => {
  const color = hex.replace('#', '');
  const bigint = parseInt(color, 16);
  return [
    (bigint >> 16) & 255,
    (bigint >> 8) & 255,
    bigint & 255
  ];
};

// The sample data is now structured by day
const initialTimetableData = {
  "Monday": [
    {
      "Group": "1st Year - Section A",
      "09:00-10:00": { "Subject_Code": "ME101", "Teacher_Code": "MPB-MCE", "Type": "Lecture", "Color": "#be185d" },
      "10:00-11:00": { "Subject_Code": "MA100", "Teacher_Code": "GSK-APS", "Type": "Lecture", "Color": "#059669" },
      "11:00-12:00": { "Subject_Code": "PH100", "Teacher_Code": "SRP-APS", "Type": "Lecture", "Color": "#d97706" },
      "12:00-13:00": { "Subject_Code": "MA100", "Teacher_Code": "GSK-APS", "Type": "Lecture", "Color": "#059669" },
      "14:00-17:00": { "Subject_Code": "PH101", "Teacher_Code": "SRP-APS", "Type": "Practical", "Color": "#4f46e5" }
    },
    {
      "Group": "1st Year - Section B",
      "09:00-10:00": { "Subject_Code": "ME101", "Teacher_Code": "CV-MCE", "Type": "Lecture", "Color": "#be185d" },
      "10:00-11:00": { "Subject_Code": "MA100", "Teacher_Code": "RR-APS", "Type": "Lecture", "Color": "#059669" },
      "11:00-12:00": { "Subject_Code": "EE100", "Teacher_Code": "SRR-EEE", "Type": "Lecture", "Color": "#0ea5a4" },
      "12:00-13:00": { "Subject_Code": "MA100", "Teacher_Code": "RR-APS", "Type": "Lecture", "Color": "#059669" },
      "14:00-17:00": { "Subject_Code": "PH101", "Teacher_Code": "KUK-APS", "Type": "Practical", "Color": "#4f46e5" }
    },
    {
      "Group": "1st Year - Section C",
      "09:00-10:00": { "Subject_Code": "HU150", "Teacher_Code": "UKT-HSS", "Type": "Lecture", "Color": "#ff99cc" },
      "10:00-11:00": { "Subject_Code": "PE150", "Teacher_Code": "SKG-HSS", "Type": "Lecture", "Color": "#f97316" },
      "11:00-12:00": { "Subject_Code": "HU150", "Teacher_Code": "UKT-HSS", "Type": "Lecture", "Color": "#ff99cc" },
      "12:00-13:00": { "Subject_Code": "MA100", "Teacher_Code": "LS-APS", "Type": "Lecture", "Color": "#059669" },
      "14:00-17:00": { "Subject_Code": "HU150", "Teacher_Code": "UKT-HSS", "Type": "Practical", "Color": "#ff99cc" }
    },
    {
      "Group": "1st Year - Section D",
      "09:00-10:00": { "Subject_Code": "HU150", "Teacher_Code": "SGM-HSS", "Type": "Lecture", "Color": "#ff99cc" },
      "10:00-11:00": { "Subject_Code": "MA100", "Teacher_Code": "RKJ-APS", "Type": "Lecture", "Color": "#059669" },
      "11:00-12:00": { "Subject_Code": "HU150", "Teacher_Code": "SGM-HSS", "Type": "Lecture", "Color": "#ff99cc" },
      "12:00-13:00": { "Subject_Code": "PE150", "Teacher_Code": "SKG-HSS", "Type": "Lecture", "Color": "#f97316" },
      "14:00-17:00": { "Subject_Code": "HU150", "Teacher_Code": "SGM-HSS", "Type": "Practical", "Color": "#ff99cc" }
    },
    {
      "Group": "CSE - 3rd Semester",
      "09:00-10:00": { "Subject_Code": "CS200", "Teacher_Code": "VNK-CSE", "Type": "Lecture", "Color": "#86198f" },
      "10:00-11:00": { "Subject_Code": "CS202", "Teacher_Code": "SRD-CSE", "Type": "Lecture", "Color": "#9d174d" },
      "11:00-12:00": { "Subject_Code": "CS200", "Teacher_Code": "VNK-CSE", "Type": "Lecture", "Color": "#86198f" },
      "12:00-13:00": { "Subject_Code": "CS202", "Teacher_Code": "SRD-CSE", "Type": "Lecture", "Color": "#9d174d" },
      "14:00-17:00": { "Subject_Code": "CS204", "Teacher_Code": "MJP-CSE", "Type": "Practical", "Color": "#6d28d9" }
    },
  ],
  "Tuesday": [
    {
      "Group": "1st Year - Section A",
      "09:00-10:00": { "Subject_Code": "MA100", "Teacher_Code": "GSK-APS", "Type": "Lecture", "Color": "#059669" },
      "10:00-11:00": { "Subject_Code": "PH100", "Teacher_Code": "SRP-APS", "Type": "Lecture", "Color": "#d97706" },
      "11:00-12:00": { "Subject_Code": "EE100", "Teacher_Code": "SRR-EEE", "Type": "Lecture", "Color": "#0ea5a4" },
      "12:00-13:00": { "Subject_Code": "PH100", "Teacher_Code": "SRP-APS", "Type": "Lecture", "Color": "#d97706" },
      "14:00-17:00": { "Subject_Code": "ME101", "Teacher_Code": "MPB-MCE", "Type": "Practical", "Color": "#be185d" }
    },
    {
      "Group": "CSE - 3rd Semester",
      "09:00-10:00": { "Subject_Code": "CS200", "Teacher_Code": "VNK-CSE", "Type": "Lecture", "Color": "#86198f" },
      "10:00-11:00": { "Subject_Code": "CS202", "Teacher_Code": "SRD-CSE", "Type": "Lecture", "Color": "#9d174d" },
      "11:00-12:00": { "Subject_Code": "CS201", "Teacher_Code": "LG-ECE", "Type": "Lecture", "Color": "#a78bfa" },
      "12:00-13:00": { "Subject_Code": "CS203", "Teacher_Code": "MS-CSE", "Type": "Lecture", "Color": "#86198f" },
      "14:00-17:00": { "Subject_Code": "CS205", "Teacher_Code": "AC-ECE", "Type": "Practical", "Color": "#06b6d4" }
    },
    {
      "Group": "ECE - 5th Semester",
      "09:00-10:00": { "Subject_Code": "EC300", "Teacher_Code": "NKYB-ECE", "Type": "Lecture", "Color": "#0284c7" },
      "10:00-11:00": { "Subject_Code": "EC301", "Teacher_Code": "SP-ECE", "Type": "Lecture", "Color": "#94a3b8" },
      "11:00-12:00": { "Subject_Code": "EC302", "Teacher_Code": "PGR-ECE", "Type": "Lecture", "Color": "#10b981" },
      "12:00-13:00": { "Subject_Code": "EC301", "Teacher_Code": "SP-ECE", "Type": "Lecture", "Color": "#94a3b8" },
      "14:00-17:00": { "Subject_Code": "EC305", "Teacher_Code": "PGR-ECE", "Type": "Practical", "Color": "#10b981" }
    }
  ],
  "Wednesday": [
    {
      "Group": "1st Year - Section A",
      "09:00-10:00": { "Subject_Code": "EE100", "Teacher_Code": "SRR-EEE", "Type": "Lecture", "Color": "#0ea5a4" },
      "10:00-11:00": { "Subject_Code": "ME100", "Teacher_Code": "AG-MCE", "Type": "Lecture", "Color": "#0ea5a4" },
      "11:00-12:00": { "Subject_Code": "CS100", "Teacher_Code": "VT-CSE", "Type": "Lecture", "Color": "#cc99ff" },
      "12:00-13:00": { "Subject_Code": "ME100", "Teacher_Code": "AG-MCE", "Type": "Lecture", "Color": "#0ea5a4" },
      "14:00-17:00": { "Subject_Code": "EE101", "Teacher_Code": "AMS-EEE", "Type": "Practical", "Color": "#e9d5ff" }
    },
    {
      "Group": "CSE - 5th Semester",
      "09:00-10:00": { "Subject_Code": "CS300", "Teacher_Code": "SRD-CSE", "Type": "Lecture", "Color": "#9d174d" },
      "10:00-11:00": { "Subject_Code": "CS303", "Teacher_Code": "CNM-CSE", "Type": "Lecture", "Color": "#0284c7" },
      "11:00-12:00": { "Subject_Code": "CS300", "Teacher_Code": "SRD-CSE", "Type": "Lecture", "Color": "#9d174d" },
      "12:00-13:00": { "Subject_Code": "CS303", "Teacher_Code": "CNM-CSE", "Type": "Lecture", "Color": "#0284c7" },
      "14:00-15:00": { "Subject_Code": "CS505", "Teacher_Code": "BNK-CSE", "Type": "Lecture", "Color": "#1e40af" },
      "15:00-16:00": { "Subject_Code": "CS505", "Teacher_Code": "BNK-CSE", "Type": "Lecture", "Color": "#1e40af" }
    },
    {
      "Group": "EEE - 5th Semester",
      "09:00-10:00": { "Subject_Code": "EE302", "Teacher_Code": "SM-EEE", "Type": "Lecture", "Color": "#8b5cf6" },
      "10:00-11:00": { "Subject_Code": "EE303", "Teacher_Code": "GG-EEE", "Type": "Lecture", "Color": "#ea580c" },
      "11:00-12:00": { "Subject_Code": "EE302", "Teacher_Code": "SM-EEE", "Type": "Lecture", "Color": "#8b5cf6" },
      "12:00-13:00": { "Subject_Code": "EE303", "Teacher_Code": "GG-EEE", "Type": "Lecture", "Color": "#ea580c" },
      "14:00-17:00": { "Subject_Code": "EE306", "Teacher_Code": "SD-EEE", "Type": "Practical", "Color": "#fde68a" }
    },
    {
      "Group": "EEE - 3rd Semester",
      "09:00-10:00": { "Subject_Code": "EE200", "Teacher_Code": "ADR-EEE", "Type": "Lecture", "Color": "#8b5cf6" },
      "10:00-11:00": { "Subject_Code": "EE201", "Teacher_Code": "GG-EEE", "Type": "Lecture", "Color": "#ea580c" },
      "11:00-12:00": { "Subject_Code": "EE200", "Teacher_Code": "ADR-EEE", "Type": "Lecture", "Color": "#8b5cf6" },
      "12:00-13:00": { "Subject_Code": "EE201", "Teacher_Code": "GG-EEE", "Type": "Lecture", "Color": "#ea580c" },
      "14:00-17:00": { "Subject_Code": "EE204", "Teacher_Code": "SP-EEE", "Type": "Practical", "Color": "#fde68a" }
    },
    {
      "Group": "MCE - 3rd Semester",
      "09:00-10:00": { "Subject_Code": "ME205", "Teacher_Code": "DDB-MCE", "Type": "Lecture", "Color": "#94a3b8" },
      "10:00-11:00": { "Subject_Code": "MA200", "Teacher_Code": "VKT-MCE", "Type": "Lecture", "Color": "#f59e0b" },
      "11:00-12:00": { "Subject_Code": "ME200", "Teacher_Code": "AG-MCE", "Type": "Lecture", "Color": "#0ea5a4" },
      "12:00-13:00": { "Subject_Code": "MA200", "Teacher_Code": "VKT-MCE", "Type": "Lecture", "Color": "#f59e0b" },
      "14:00-17:00": { "Subject_Code": "ME205", "Teacher_Code": "DDB-MCE", "Type": "Practical", "Color": "#94a3b8" }
    }
  ],
  "Thursday": [
    {
      "Group": "1st Year - Section A",
      "09:00-10:00": { "Subject_Code": "ME100", "Teacher_Code": "AG-MCE", "Type": "Lecture", "Color": "#0ea5a4" },
      "10:00-11:00": { "Subject_Code": "CS100", "Teacher_Code": "VT-CSE", "Type": "Lecture", "Color": "#cc99ff" },
      "11:00-12:00": { "Subject_Code": "CS100", "Teacher_Code": "VT-CSE", "Type": "Lecture", "Color": "#cc99ff" },
      "14:00-17:00": { "Subject_Code": "HU100", "Teacher_Code": "UKT-HSS", "Type": "Practical", "Color": "#ff99cc" }
    },
    {
      "Group": "EEE - 5th Semester",
      "09:00-10:00": { "Subject_Code": "EE303", "Teacher_Code": "GG-EEE", "Type": "Lecture", "Color": "#ea580c" },
      "10:00-11:00": { "Subject_Code": "EE552", "Teacher_Code": "MTT-EEE", "Type": "Lecture", "Color": "#0f766e" },
      "11:00-12:00": { "Subject_Code": "EE553", "Teacher_Code": "AWS-EEE", "Type": "Lecture", "Color": "#9d174d" },
      "12:00-13:00": { "Subject_Code": "EE552", "Teacher_Code": "MTT-EEE", "Type": "Lecture", "Color": "#0f766e" },
      "14:00-17:00": { "Subject_Code": "EE552", "Teacher_Code": "MTT-EEE", "Type": "Lecture", "Color": "#0f766e" }
    },
    {
      "Group": "CSE - 5th Semester",
      "09:00-10:00": { "Subject_Code": "CS301", "Teacher_Code": "AD-CSE", "Type": "Lecture", "Color": "#ef4444" },
      "10:00-11:00": { "Subject_Code": "CS302", "Teacher_Code": "DRE-CSE", "Type": "Lecture", "Color": "#0f766e" },
      "11:00-12:00": { "Subject_Code": "CS301", "Teacher_Code": "AD-CSE", "Type": "Lecture", "Color": "#ef4444" },
      "12:00-13:00": { "Subject_Code": "CS302", "Teacher_Code": "DRE-CSE", "Type": "Lecture", "Color": "#0f766e" },
      "14:00-17:00": { "Subject_Code": "CS304", "Teacher_Code": "SRD-CSE", "Type": "Practical", "Color": "#6d28d9" }
    },
  ],
  "Friday": [
    {
      "Group": "1st Year - Section A",
      "09:00-10:00": { "Subject_Code": "CS101", "Teacher_Code": "AD-CSE", "Type": "Practical", "Color": "#ef4444" }
    },
    {
      "Group": "1st Year - Section B",
      "09:00-10:00": { "Subject_Code": "CS100", "Teacher_Code": "VT-CSE", "Type": "Lecture", "Color": "#cc99ff" },
      "10:00-11:00": { "Subject_Code": "CS100", "Teacher_Code": "VT-CSE", "Type": "Lecture", "Color": "#cc99ff" },
      "14:00-18:00": { "Subject_Code": "CS101", "Teacher_Code": "MJP-CSE", "Type": "Practical", "Color": "#ef4444" }
    },
    {
      "Group": "EEE - 7th Semester",
      "09:00-10:00": { "Subject_Code": "HS400", "Teacher_Code": "SK-HSS", "Type": "Lecture", "Color": "#ff99cc" },
      "10:00-11:00": { "Subject_Code": "EE515", "Teacher_Code": "MTT-EEE", "Type": "Lecture", "Color": "#0f766e" },
      "11:00-12:00": { "Subject_Code": "HS400", "Teacher_Code": "SK-HSS", "Type": "Lecture", "Color": "#ff99cc" }
    },
    {
      "Group": "CSE - 7th Semester",
      "09:00-10:00": { "Subject_Code": "CS400", "Teacher_Code": "CNM-CSE", "Type": "Lecture", "Color": "#0284c7" },
      "10:00-11:00": { "Subject_Code": "CS401", "Teacher_Code": "KC-CSE", "Type": "Lecture", "Color": "#7c3aed" },
      "11:00-12:00": { "Subject_Code": "CS400", "Teacher_Code": "CNM-CSE", "Type": "Lecture", "Color": "#0284c7" },
      "12:00-13:00": { "Subject_Code": "CS401", "Teacher_Code": "KC-CSE", "Type": "Lecture", "Color": "#7c3aed" },
      "14:00-17:00": { "Subject_Code": "CS449", "Teacher_Code": "BNK-CSE", "Type": "Practical", "Color": "#1e40af" }
    },
    {
      "Group": "ECE - 3rd Semester",
      "09:00-10:00": { "Subject_Code": "EC200", "Teacher_Code": "AC-ECE", "Type": "Lecture", "Color": "#06b6d4" },
      "10:00-11:00": { "Subject_Code": "EC201", "Teacher_Code": "LKB-ECE", "Type": "Lecture", "Color": "#7dd3fc" },
      "11:00-12:00": { "Subject_Code": "EC200", "Teacher_Code": "AC-ECE", "Type": "Lecture", "Color": "#06b6d4" },
      "12:00-13:00": { "Subject_Code": "EC201", "Teacher_Code": "LKB-ECE", "Type": "Lecture", "Color": "#7dd3fc" },
      "14:00-18:00": { "Subject_Code": "EC204", "Teacher_Code": "LG-ECE", "Type": "Practical", "Color": "#7c3aed" }
    },
  ]
};


const TableModal = () => {
    const [weeklyData] = useState(initialTimetableData);
    const timetableRef = useRef(null);
    const [isExporting, setIsExporting] = useState(false);

     const handleExportPDF = () => {
      setIsExporting(true);
      try {
        const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
        const tableBody = [];
        const tableHead = [['Group', ...allSlots]];

        Object.entries(weeklyData).forEach(([day, dayData]) => {
          if (!dayData || dayData.length === 0) return;

          // Add gap and day title
          tableBody.push([{ content: '', colSpan: allSlots.length + 1, styles: { minCellHeight: 5, fillColor: '#FFFFFF', lineColor: '#FFFFFF' } }]);
          tableBody.push([{ content: day, colSpan: allSlots.length + 1, styles: { halign: 'center', fontStyle: 'bold', fillColor: '#E5E7EB' } }]);

          dayData.forEach(row => {
            const rowData = [{ content: row.Group, styles: { valign: 'middle', fillColor: '#F9FAFB' } }];
            let slotsToSkip = 0;
            allSlots.forEach(slot => {
              if (slotsToSkip > 0) {
                slotsToSkip--; return;
              }
              const multiHourKey = Object.keys(row).find(key => key.includes('-') && key.startsWith(slot.split('-')[0]));
              if (multiHourKey) {
                const entry = row[multiHourKey];
                const [start, end] = multiHourKey.split('-').map(t => parseInt(t.split(':')[0]));
                rowData.push({
                  content: `${entry.Subject_Code}\n${entry.Teacher_Code}\n(${entry.Type})`,
                  colSpan: end - start,
                  styles: { halign: 'center', valign: 'middle', custom: entry }
                });
                slotsToSkip = (end - start) - 1;
              } else if (row[slot]) {
                const entry = row[slot];
                rowData.push({
                  content: `${entry.Subject_Code}\n${entry.Teacher_Code}\n(${entry.Type})`,
                  styles: { halign: 'center', valign: 'middle', custom: entry }
                });
              } else {
                rowData.push('');
              }
            });
            tableBody.push(rowData);
          });
        });

        doc.setFontSize(20);
        doc.text("Weekly Class Timetable", 14, 15);

        autoTable(doc, {
          head: tableHead,
          body: tableBody,
          startY: 22,
          theme: 'grid',

          // ✅ FIXED COLOR HANDLING
          willDrawCell: (data) => {
            const cellData = data.cell.raw?.styles?.custom;
            if (cellData && cellData.Color) {
              const rgb = hexToRgb(cellData.Color);
              data.cell.styles.fillColor = rgb;
              data.cell.styles.textColor = getContrastColor(cellData.Color);
            }
          },

          styles: {
            fontSize: 7,
            cellPadding: 1.5,
            lineWidth: 0.2,
            lineColor: '#D1D5DB',
            textColor: '#111827',
          },
          headStyles: {
            fillColor: '#E5E7EB',
            textColor: '#1F2937',
            fontStyle: 'bold',
            halign: 'center'
          },
        });

        doc.save('weekly-timetable.pdf');
      } catch (error) {
        console.error("Error generating PDF:", error);
      } finally {
        setIsExporting(false);
      }
  };


    return (
        <div className="w-[100%] scale-90 mt-[-15vh]" ref={timetableRef}>
            <div className='flex justify-between items-start'>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-100 mb-8">Weekly Class Timetable</h1>
                <div className="relative group">
                    <div
                        onClick={handleExportPDF}
                        className={`h-10 w-28 flex items-center justify-center p-1 rounded-lg cursor-pointer transition-all duration-300 bg-gray-800 hover:bg-gray-700 hover:text-green-400 ${isExporting ? 'cursor-not-allowed' : 'hover:scale-110'}`}
                    >
                        {isExporting ? (
                            <span className="text-sm text-gray-300 animate-pulse">Exporting...</span>
                        ) : (
                            <Download />
                        )}
                    </div>
                    <span className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 px-2 py-1 text-xs bg-gray-700 text-white rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                        Export Full PDF
                    </span>
                </div>
            </div>

            {Object.entries(weeklyData).map(([day, dayData]) => (
                <div key={day} className="mb-8">
                    <h2 className="text-2xl font-bold text-gray-200 my-4 text-start p-3 rounded-lg bg-gray-800 w-fit">{day}</h2>
                    <div className="overflow-x-auto bg-gray-800 rounded-xl shadow-2xl p-4 w-full">
                        <div
                            className="grid gap-2 min-w-[1000px]"
                            style={{ gridTemplateColumns: `minmax(160px, 1.5fr) repeat(${allSlots.length}, 1fr)` }}
                        >
                            <div className="font-bold text-gray-300 flex items-center justify-center p-2 sticky left-0 bg-gray-800 z-10">Group</div>
                            {allSlots.map((slot) => (
                                <div key={slot} className="font-semibold text-sm text-gray-400 flex items-center justify-center p-2">
                                    {slot}
                                </div>
                            ))}

                            {dayData.map((row) => {
                                let slotsToSkip = 0;
                                return (
                                    <React.Fragment key={row.Group}>
                                        <div className="font-semibold bg-gray-700/50 text-gray-200 flex items-center justify-center p-3 rounded-lg text-center sticky left-0 z-10">
                                            {row.Group}
                                        </div>
                                        {allSlots.map((slot) => {
                                            if (slotsToSkip > 0) {
                                                slotsToSkip--;
                                                return null;
                                            }
                                            const multiHourKey = Object.keys(row).find(key => key.includes('-') && key.startsWith(slot.split('-')[0]));
                                            let entry;
                                            let span = 1;
                                            if (multiHourKey) {
                                                entry = row[multiHourKey];
                                                const [start, end] = multiHourKey.split('-').map(t => parseInt(t.split(':')[0]));
                                                span = end - start;
                                                slotsToSkip = span - 1;
                                            } else {
                                                entry = row[slot];
                                            }
                                            return (
                                                <div
                                                    key={slot}
                                                    className="border border-dashed border-gray-700/50 rounded-lg p-1"
                                                    style={{ gridColumn: `span ${span}` }}
                                                >
                                                    {entry ? (<Grid data={entry} />) : (<div className="h-full min-h-[100px] w-full"></div>)}
                                                </div>
                                            );
                                        })}
                                    </React.Fragment>
                                );
                            })}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default TableModal;