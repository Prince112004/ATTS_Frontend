import React, { useState, useMemo } from "react";
import { toast } from "react-toastify";
import { Edit, Trash2, Download, Search, Save, XCircle } from "lucide-react";
import Navbaar from "../components/Navbaar";

// A small helper component for consistent icon buttons
const IconButton = ({ icon: Icon, onClick, className, title }) => (
  <button onClick={onClick} className={`transition ${className}`} title={title}>
    <Icon size={18} />
  </button>
);

const ShowListOfTable = () => {
  const [tables, setTables] = useState([
    {
      tableName: "student_records",
      creationDate: "2022-03-15",
      degree: "B.Tech",
      url: "https://example.com/tables/student_records",
    },
    {
      tableName: "faculty_data",
      creationDate: "2021-11-08",
      degree: "M.Tech",
      url: "https://example.com/tables/faculty_data",
    },
    {
      tableName: "course_catalog",
      creationDate: "2023-01-22",
      degree: "B.E",
      url: "https://example.com/tables/course_catalog",
    },
    {
      tableName: "exam_results",
      creationDate: "2022-09-30",
      degree: "B.Sc",
      url: "https://example.com/tables/exam_results",
    },
    {
      tableName: "attendance_sheet",
      creationDate: "2024-02-10",
      degree: "M.Sc",
      url: "https://example.com/tables/attendance_sheet",
    },
    {
      tableName: "department_info",
      creationDate: "2021-07-19",
      degree: "B.Tech",
      url: "https://example.com/tables/department_info",
    },
    {
      tableName: "lab_schedule",
      creationDate: "2023-05-05",
      degree: "B.E",
      url: "https://example.com/tables/lab_schedule",
    },
    {
      tableName: "library_records",
      creationDate: "2020-12-12",
      degree: "PhD",
      url: "https://example.com/tables/library_records",
    },
    {
      tableName: "placement_data",
      creationDate: "2024-06-17",
      degree: "B.Tech",
      url: "https://example.com/tables/placement_data",
    },
    {
      tableName: "alumni_network",
      creationDate: "2019-10-25",
      degree: "M.Tech",
      url: "https://example.com/tables/alumni_network",
    },
    {
      tableName: "project_submissions",
      creationDate: "2023-08-11",
      degree: "BCA",
      url: "https://example.com/tables/project_submissions",
    },
    {
      tableName: "fee_structure",
      creationDate: "2022-01-09",
      degree: "MBA",
      url: "https://example.com/tables/fee_structure",
    },
    {
      tableName: "scholarship_details",
      creationDate: "2024-04-28",
      degree: "M.Tech",
      url: "https://example.com/tables/scholarship_details",
    },
    {
      tableName: "hostel_allotments",
      creationDate: "2021-03-13",
      degree: "B.Sc",
      url: "https://example.com/tables/hostel_allotments",
    },
    {
      tableName: "sports_participation",
      creationDate: "2023-07-01",
      degree: "B.E",
      url: "https://example.com/tables/sports_participation",
    },
    {
      tableName: "cultural_events",
      creationDate: "2022-11-18",
      degree: "M.Sc",
      url: "https://example.com/tables/cultural_events",
    },
    {
      tableName: "internship_records",
      creationDate: "2024-09-04",
      degree: "B.Tech",
      url: "https://example.com/tables/internship_records",
    },
    {
      tableName: "research_papers",
      creationDate: "2020-08-27",
      degree: "PhD",
      url: "https://example.com/tables/research_papers",
    },
    {
      tableName: "exam_schedule",
      creationDate: "2023-10-12",
      degree: "B.Tech",
      url: "https://example.com/tables/exam_schedule",
    },
    {
      tableName: "grading_policy",
      creationDate: "2022-05-14",
      degree: "MBA",
      url: "https://example.com/tables/grading_policy",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [editingTable, setEditingTable] = useState(null); // Holds the state of the table being edited

  // --- Filter and Sort Logic ---
  const filteredAndSortedTables = useMemo(() => {
    const filtered = tables.filter((table) => {
      if (!searchTerm) return true;
      const lowercasedTerm = searchTerm.toLowerCase();
      return (
        table.tableName.toLowerCase().includes(lowercasedTerm) ||
        table.creationDate.toLowerCase().includes(lowercasedTerm) ||
        table.degree.toLowerCase().includes(lowercasedTerm)
      );
    });

    return filtered.sort(
      (a, b) => new Date(b.creationDate) - new Date(a.creationDate)
    );
  }, [tables, searchTerm]);

  // --- CRUD Handlers with Notifications ---
  const handleDelete = (tableName) => {
    if (
      window.confirm(
        `Are you sure you want to delete the table "${tableName}"?`
      )
    ) {
      setTables((prev) => prev.filter((t) => t.tableName !== tableName));
      toast.success(`Table "${tableName}" deleted successfully.`);
    }
  };

  const handleDownload = (tableName, url) => {
    toast.info(`Preparing download for "${tableName}"...`);
    window.open(url, "_blank");
  };

  // --- Inline Editing Handlers ---
  const handleEditClick = (table) => {
    // Store the original name to find the record upon saving
    setEditingTable({ ...table, originalTableName: table.tableName });
  };

  const handleCancelEdit = () => {
    setEditingTable(null);
    toast.info("Edit cancelled.");
  };

  const handleSaveEdit = () => {
    // Validation: Ensure no fields are empty
    if (
      !editingTable.tableName ||
      !editingTable.creationDate ||
      !editingTable.degree
    ) {
      toast.error("All fields must be filled out.");
      return;
    }

    // Validation: Check for duplicate names
    const isDuplicate = tables.some(
      (table) =>
        table.tableName.toLowerCase() ===
          editingTable.tableName.toLowerCase() &&
        table.tableName !== editingTable.originalTableName
    );

    if (isDuplicate) {
      toast.error(
        `A table with the name "${editingTable.tableName}" already exists.`
      );
      return;
    }

    setTables((prevTables) =>
      prevTables.map((table) => {
        // Find the original table by its initial name
        if (table.tableName === editingTable.originalTableName) {
          const { originalTableName, ...updatedTable } = editingTable;
          return updatedTable;
        }
        return table;
      })
    );

    toast.success(
      `Table "${editingTable.originalTableName}" updated successfully.`
    );
    setEditingTable(null); // Exit editing mode
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditingTable((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-h-fit min-h-screen w-[100%] bg-[#0f172a] p-4 flex items-center justify-center">
      <title>Your Tables</title>
      <Navbaar />
      <div className="bg-[#0f172a] w-[100%] pt-3 sm:p-6 rounded-xl shadow-2xl border border-gray-700 flex flex-col gap-5 mt-[10vh]">
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
          <h1 className="text-2xl sm:text-3xl font-semibold text-gray-100 tracking-tight">
            Generated Tables
          </h1>

          <div className="relative w-full sm:w-auto p-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search tables by name, date, or degree..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-gray-900 text-gray-100 rounded-lg pl-10 pr-4 py-2 outline-none border border-gray-700 focus:border-blue-500 transition w-full sm:w-[320px]"
            />
          </div>
        </div>

        {filteredAndSortedTables.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-gray-400 text-lg">
              {searchTerm
                ? "No tables match your search."
                : "You haven’t generated any tables yet."}
            </h2>
          </div>
        ) : (
          <div className="w-full overflow-x-auto mt-3">
            <table className="w-full border-collapse rounded-lg overflow-hidden min-w-[600px]">
              <thead className="bg-gray-900 text-gray-300 uppercase text-xs sm:text-sm">
                <tr>
                  <th className="py-3 px-5 text-left">Table Name</th>
                  <th className="py-3 px-5 text-left">Creation Date</th>
                  <th className="py-3 px-5 text-left">Degree</th>
                  <th className="py-3 px-5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedTables.map((table) => {
                  const isEditing =
                    editingTable &&
                    editingTable.originalTableName === table.tableName;
                  return isEditing ? (
                    // --- EDITING ROW ---
                    <tr
                      key={`${table.tableName}-edit`}
                      className="bg-gray-700/50"
                    >
                      <td className="p-2">
                        <input
                          type="text"
                          name="tableName"
                          value={editingTable.tableName}
                          onChange={handleEditChange}
                          className="w-full bg-gray-800 p-2 rounded text-white border border-gray-600 focus:border-blue-500 outline-none"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="date"
                          name="creationDate"
                          value={editingTable.creationDate}
                          onChange={handleEditChange}
                          className="w-full bg-gray-800 p-2 rounded text-white border border-gray-600 focus:border-blue-500 outline-none"
                        />
                      </td>
                      <td className="p-2">
                        <input
                          type="text"
                          name="degree"
                          value={editingTable.degree}
                          onChange={handleEditChange}
                          className="w-full bg-gray-800 p-2 rounded text-white border border-gray-600 focus:border-blue-500 outline-none"
                        />
                      </td>
                      <td className="p-2 flex items-center justify-center gap-6">
                        <IconButton
                          icon={Save}
                          onClick={handleSaveEdit}
                          className="text-green-400 hover:text-green-300"
                          title="Save"
                        />
                        <IconButton
                          icon={XCircle}
                          onClick={handleCancelEdit}
                          className="text-red-400 hover:text-red-300"
                          title="Cancel"
                        />
                      </td>
                    </tr>
                  ) : (
                    // --- DISPLAY ROW ---
                    <tr
                      key={table.tableName}
                      className="border-b border-gray-800 hover:bg-gray-700/40"
                    >
                      <td className="py-3 px-5 text-gray-100 font-medium">
                        <a
                          href={table.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-blue-400"
                        >
                          {table.tableName}
                        </a>
                      </td>
                      <td className="py-3 px-5 text-gray-400">
                        {table.creationDate}
                      </td>
                      <td className="py-3 px-5 text-gray-400">
                        {table.degree}
                      </td>
                      <td className="py-3 px-5 flex items-center justify-center gap-6 cursor-pointer">
                        <IconButton
                          icon={Edit}
                          onClick={() => handleEditClick(table)}
                          className="text-blue-400 hover:text-blue-300 cursor-pointer"
                          title="Edit"
                        />
                        <IconButton
                          icon={Download}
                          onClick={() =>
                            handleDownload(table.tableName, table.url)
                          }
                          className="text-green-400 hover:text-green-300 cursor-pointer"
                          title="Download"
                        />
                        <IconButton
                          icon={Trash2}
                          onClick={() => handleDelete(table.tableName)}
                          className="text-red-400 hover:text-red-300 cursor-pointer"
                          title="Delete"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShowListOfTable;
