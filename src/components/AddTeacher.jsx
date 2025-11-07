import React, { useState, useMemo } from "react";
import { toast } from "react-toastify";

const initialTeacherState = {
  teacher: "",
  id: "",
  specialization: "",
  subject_id: "",
};

const AddTeacher = ({
  teachers,
  onAddTeacher,
  onEditTeacher,
  onDeleteTeacher,
}) => {
  const [singleTeacher, setSingleTeacher] = useState(initialTeacherState);
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [bulkData, setBulkData] = useState("");
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [filterText, setFilterText] = useState("");

  // --- Filtering Logic ---
  const filteredTeachers = useMemo(() => {
    if (!filterText.trim()) return teachers;
    const text = filterText.toLowerCase();
    return teachers.filter(
      (t) =>
        t.teacher.toLowerCase().includes(text) ||
        t.id.toLowerCase().includes(text) ||
        (t.specialization && t.specialization.toLowerCase().includes(text)) ||
        (t.subject_id && t.subject_id.toLowerCase().includes(text))
    );
  }, [filterText, teachers]);

  // --- Single Entry ---
  const handleSingleChange = (e) => {
    setSingleTeacher({ ...singleTeacher, [e.target.name]: e.target.value });
  };

  const handleAddMore = (e) => {
    e.preventDefault();
    const { teacher, id, specialization, subject_id } = singleTeacher;

    if (!teacher || !id || !specialization || !subject_id) {
      toast.warn("Please fill in all required fields before adding.");
      return;
    }

    const isDuplicate = teachers.some(
      (t) => t.id.toUpperCase().trim() === id.toUpperCase().trim()
    );
    if (isDuplicate) {
      toast.error("Duplicate Teacher ID detected.");
      return;
    }

    onAddTeacher({ ...singleTeacher, id: id.toUpperCase().trim() });
    toast.success("Teacher added successfully.");
    setSingleTeacher(initialTeacherState);
  };

  // --- Bulk Entry ---
  const handleBulkSave = (e) => {
    e.preventDefault();

    if (!bulkData.trim()) {
      toast.warn("Paste teacher data into the box first.");
      return;
    }

    const lines = bulkData.trim().split("\n");
    const newTeachers = [];
    const invalidLines = [];

    lines.forEach((line, index) => {
      const parts = line.split(",").map((p) => p.trim());
      if (parts.length === 4) {
        const [teacher, id, specialization, subject_id] = parts;
        if (!teacher || !id || !specialization || !subject_id) {
          invalidLines.push(index + 1);
        } else {
          const duplicate = teachers.some(
            (t) => t.id.toUpperCase().trim() === id.toUpperCase().trim()
          );
          if (duplicate) {
            toast.info(`Skipped duplicate TeacherID: ${id}`);
          } else {
            newTeachers.push({
              teacher,
              id: id.toUpperCase(),
              specialization,
              subject_id,
            });
          }
        }
      } else {
        invalidLines.push(index + 1);
      }
    });

    if (newTeachers.length > 0) {
      onAddTeacher(newTeachers);
      toast.success(`Added ${newTeachers.length} teachers successfully.`);
    }

    if (invalidLines.length > 0) {
      toast.warn(
        `Skipped ${invalidLines.length} invalid line(s): ${invalidLines.join(
          ", "
        )}`
      );
    }

    setBulkData("");
    setIsBulkMode(false);
  };

  // --- Edit ---
  const handleEditClick = (teacher) => {
    setEditingTeacher({ ...teacher });
  };

  const handleSaveEdit = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (
      !editingTeacher.teacher ||
      !editingTeacher.id ||
      !editingTeacher.specialization ||
      !editingTeacher.subject_id
    ) {
      toast.warn("All fields are required to save changes.");
      return;
    }

    onEditTeacher({
      ...editingTeacher,
      id: editingTeacher.id.toUpperCase().trim(),
    });
    toast.success("Teacher details updated successfully.");
    setEditingTeacher(null);
  };

  const handleCancelEdit = () => {
    setEditingTeacher(null);
    toast.info("Edit cancelled.");
  };

  const handleDelete = (id) => {
    onDeleteTeacher(id);
    toast.success("Teacher deleted successfully.");
  };

  // --- Render UI ---
  const renderSingleEntry = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          id="teacher-teacher"
          label="Teacher Name"
          name="teacher"
          value={singleTeacher.teacher}
          onChange={handleSingleChange}
          placeholder="Dr. ABC"
        />
        <Input
          id="teacher-id"
          label="Teacher ID"
          name="id"
          value={singleTeacher.id}
          onChange={handleSingleChange}
          placeholder="SP-ECE"
        />
        <Input
          id="teacher-specialization"
          label="Specialization"
          name="specialization"
          value={singleTeacher.specialization}
          onChange={handleSingleChange}
          placeholder="ECE"
        />
        <Input
          id="teacher-subject_id"
          label="Subject ID"
          name="subject_id"
          value={singleTeacher.subject_id}
          onChange={handleSingleChange}
          placeholder="EC500"
        />
      </div>
      <div className="flex justify-end gap-3 pt-3 border-t border-gray-600">
        <button
          onClick={() => setIsBulkMode(true)}
          className="px-4 py-2 bg-yellow-700 hover:bg-yellow-800 rounded-lg text-white transition-colors cursor-pointer"
        >
          Add Multiple
        </button>
        <button
          onClick={handleAddMore}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white transition-colors cursor-pointer"
        >
          Add More
        </button>
      </div>
    </div>
  );

  const renderBulkEntry = () => (
    <div className="space-y-4">
      <p className="text-sm text-gray-300">
        Enter teacher details separated by commas, with each teacher on a new
        line.
        <br />
        <strong>Format:</strong> TeacherName,TeacherID,Specialization,SubjectID
      </p>
      <textarea
        id="teacher-bulk-textarea"
        name="teacherBulk"
        value={bulkData}
        onChange={(e) => setBulkData(e.target.value)}
        rows="8"
        className="w-full p-3 bg-gray-600 border border-gray-500 rounded-lg text-white focus:ring-blue-500 focus:border-blue-500"
        placeholder="Ex: Prof. A Sharma,AS-CSE,ECE,CS101&#10;Dr. B Kumar,BK-EEE,EEE,EE200"
      />
      <div className="flex justify-end gap-3">
        <button
          onClick={() => {
            setIsBulkMode(false);
            setBulkData("");
            toast.info("Bulk entry cancelled.");
          }}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          onClick={handleBulkSave}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-white transition-colors cursor-pointer"
        >
          Save Bulk
        </button>
      </div>
    </div>
  );

  const renderTeacherList = () => (
    <div className="mt-6 border-t border-gray-600 pt-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-3">
        <h4 className="text-xl font-semibold text-white">
          Current Teachers ({filteredTeachers.length})
        </h4>

        <input
          id="teacher-filter"
          name="teacherFilter"
          type="text"
          placeholder="Filter by name, ID, specialization, or subject..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          className="w-full md:w-80 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-sm text-white focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
        />
      </div>

      {filteredTeachers.length === 0 ? (
        <p className="text-gray-400 italic">No matching teachers found.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-700">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-700">
              <tr>
                <TableHeader>Teacher</TableHeader>
                <TableHeader>ID</TableHeader>
                <TableHeader>Specialization</TableHeader>
                <TableHeader>Subject ID</TableHeader>
                <TableHeader>Actions</TableHeader>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {filteredTeachers.map((teacher) => (
                <TeacherRow
                  key={teacher.id}
                  teacher={teacher}
                  editingTeacher={editingTeacher}
                  setEditingTeacher={setEditingTeacher}
                  handleSaveEdit={handleSaveEdit}
                  handleCancelEdit={handleCancelEdit}
                  handleEditClick={handleEditClick}
                  handleDelete={handleDelete}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  return (
    <div className="text-white">
      {isBulkMode ? renderBulkEntry() : renderSingleEntry()}
      {renderTeacherList()}
    </div>
  );
};

// --- Helper Components ---
const Input = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  readOnly = false,
  id,
}) => (
  <div className="flex flex-col">
    <label
      htmlFor={id || name}
      className="mb-1 text-sm font-medium text-gray-300"
    >
      {label}
    </label>
    <input
      type="text"
      id={id || name}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      readOnly={readOnly}
      className={`p-2 rounded-lg border focus:ring-blue-500 focus:border-blue-500 transition-colors 
        ${
          readOnly
            ? "bg-gray-700 border-gray-600 text-gray-400"
            : "bg-gray-600 border-gray-500 text-white"
        }`}
    />
  </div>
);

const TableHeader = ({ children }) => (
  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
    {children}
  </th>
);

const TeacherRow = ({
  teacher,
  editingTeacher,
  setEditingTeacher,
  handleSaveEdit,
  handleCancelEdit,
  handleEditClick,
  handleDelete,
}) => {
  const isEditing = editingTeacher && editingTeacher.id === teacher.id;

  const handleEditChange = (e) => {
    setEditingTeacher({ ...editingTeacher, [e.target.name]: e.target.value });
  };

  if (isEditing) {
    return (
      <tr>
        <td className="p-2 whitespace-nowrap">
          <input
            name="teacher"
            value={editingTeacher.teacher}
            onChange={handleEditChange}
            className="w-full bg-gray-600 p-1 rounded"
          />
        </td>
        <td className="p-2 whitespace-nowrap text-gray-400">
          {editingTeacher.id}
        </td>
        <td className="p-2 whitespace-nowrap">
          <input
            name="specialization"
            value={editingTeacher.specialization}
            onChange={handleEditChange}
            className="w-full bg-gray-600 p-1 rounded"
          />
        </td>
        <td className="p-2 whitespace-nowrap">
          <input
            name="subject_id"
            value={editingTeacher.subject_id}
            onChange={handleEditChange}
            className="w-full bg-gray-600 p-1 rounded"
          />
        </td>
        <td className="p-2 whitespace-nowrap text-sm font-medium space-x-2">
          <button
            onClick={handleSaveEdit}
            className="text-green-400 hover:text-green-600 transition-colors cursor-pointer"
          >
            Save
          </button>
          <button
            onClick={handleCancelEdit}
            className="text-red-400 hover:text-red-600 transition-colors cursor-pointer"
          >
            Cancel
          </button>
        </td>
      </tr>
    );
  }

  return (
    <tr className="hover:bg-gray-700/50 transition-colors">
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
        {teacher.teacher}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
        {teacher.id}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
        {teacher.specialization}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
        {teacher.subject_id}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-3">
        <button
          onClick={() => handleEditClick(teacher)}
          className="text-blue-400 hover:text-blue-600 transition-colors cursor-pointer"
        >
          Edit
        </button>
        <button
          onClick={() => handleDelete(teacher.id)}
          className="text-red-500 hover:text-red-700 transition-colors cursor-pointer"
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

export default AddTeacher;
