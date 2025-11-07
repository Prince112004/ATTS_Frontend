import React, { useState, useMemo } from "react";
import { toast } from "react-toastify";

const YEAR_OPTIONS = [
  "B.Tech 1",
  "B.Tech 2",
  "B.Tech 3",
  "B.Tech 4",
  "M.Tech 1",
  "M.Tech 2",
  "Ph.D",
];
const BRANCH_OPTIONS=["ECE", "EEE","CSE","MCE","CIVIL"]
// const BRANCH_OPTIONS = [
//   "Aeronautical Engineering",
//   "Aerospace Engineering",
//   "Agricultural Engineering",
//   "Artificial Intelligence (AI) and Machine Learning (ML)",
//   "Automobile Engineering",
//   "Biochemical Engineering",
//   "Biomedical Engineering",
//   "Biotechnology Engineering",
//   "Ceramic Engineering",
//   "Chemical Engineering",
//   "Civil Engineering (CE)",
//   "Computer Science Engineering (CSE)",
//   "Cyber Security Engineering",
//   "Data Science",
//   "Electrical and Electronics Engineering (EEE)",
//   "Electrical Engineering (EE)",
//   "Electronics and Communication Engineering (ECE)",
//   "Environmental Engineering",
//   "Food Technology",
//   "Information Technology (IT)",
//   "Instrumentation Engineering",
//   "Marine Engineering",
//   "Mechanical Engineering (ME)",
//   "Mechatronics Engineering",
//   "Metallurgical Engineering",
//   "Mining Engineering",
//   "Petroleum Engineering",
//   "Production Engineering",
//   "Robotics Engineering"
// ];

const TYPE_OPTIONS = ["Theory", "Practical"];

const initialSubjectState = {
  subject: "",
  id: "",
  credit: 4,
  type: "Theory",
  branch: "",
  year: "",
};

// ------------------ HELPER COMPONENTS ------------------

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

const NumberInput = ({ label, name, value, onChange, min, max, id }) => (
  <div className="flex flex-col">
    <label
      htmlFor={id || name}
      className="mb-1 text-sm font-medium text-gray-300"
    >
      {label}
    </label>
    <input
      type="number"
      id={id || name}
      name={name}
      value={value}
      onChange={onChange}
      min={min}
      max={max}
      className="p-2 rounded-lg border bg-gray-600 border-gray-500 text-white focus:ring-blue-500 focus:border-blue-500 transition-colors"
    />
  </div>
);

const SelectInput = ({
  label,
  name,
  value,
  onChange,
  options,
  placeholder,
  id,
}) => (
  <div className="flex flex-col">
    <label
      htmlFor={id || name}
      className="mb-1 text-sm font-medium text-gray-300"
    >
      {label}
    </label>
    <select
      id={id || name}
      name={name}
      value={value}
      onChange={onChange}
      className="p-2 rounded-lg border bg-gray-600 border-gray-500 text-white focus:ring-blue-500 focus:border-blue-500 transition-colors"
    >
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);

const TableHeader = ({ children }) => (
  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
    {children}
  </th>
);

const SubjectRow = ({
  subject,
  editingSubject,
  setEditingSubject,
  handleSaveEdit,
  handleCancelEdit,
  handleEditClick,
  handleDelete,
  yearOptions,
}) => {
  const isEditing = editingSubject && editingSubject.id === subject.id;

  const handleEditChange = (e) => {
    setEditingSubject({ ...editingSubject, [e.target.name]: e.target.value });
  };

  if (isEditing) {
    return (
      <tr key={subject.id}>
        <td className="p-2 whitespace-nowrap">
          <input
            name="subject"
            value={editingSubject.subject}
            onChange={handleEditChange}
            className="w-full bg-gray-600 p-1 rounded"
          />
        </td>
        <td className="p-2 whitespace-nowrap text-gray-400">
          {editingSubject.id}
        </td>
        <td className="p-2 whitespace-nowrap">
          <select
            name="branch"
            value={editingSubject.branch}
            onChange={handleEditChange}
            className="w-full bg-gray-600 p-1 rounded"
          >
            {BRANCH_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </td>
        <td className="p-2 whitespace-nowrap">
          <input
            type="number"
            name="credit"
            value={editingSubject.credit}
            onChange={handleEditChange}
            min={1}
            max={8}
            className="w-full bg-gray-600 p-1 rounded"
          />
        </td>
        <td className="p-2 whitespace-nowrap">
          <select
            name="type"
            value={editingSubject.type}
            onChange={handleEditChange}
            className="w-full bg-gray-600 p-1 rounded"
          >
            {TYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </td>
        <td className="p-2 whitespace-nowrap">
          <select
            name="year"
            value={editingSubject.year}
            onChange={handleEditChange}
            className="w-full bg-gray-600 p-1 rounded"
          >
            {yearOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </td>
        <td className="p-2 whitespace-nowrap text-sm font-medium space-x-2">
          <button
            type="button"
            onClick={handleSaveEdit}
            className="text-green-400 hover:text-green-600 transition-colors cursor-pointer"
          >
            Save
          </button>
          <button
            type="button"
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
    <tr key={subject.id} className="hover:bg-gray-700/50 transition-colors">
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">
        {subject.subject}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
        {subject.id}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
        {subject.branch}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
        {subject.credit}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
        {subject.type}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
        {subject.year}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-3">
        <button
          type="button"
          onClick={() => handleEditClick(subject)}
          className="text-blue-400 hover:text-blue-600 transition-colors cursor-pointer"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => handleDelete(subject.id)}
          className="text-red-500 hover:text-red-700 transition-colors cursor-pointer"
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

// ------------------ MAIN COMPONENT ------------------

const AddSubject = ({
  subjects = [],
  onAddSubject,
  onEditSubject,
  onDeleteSubject,
}) => {
  const [singleSubject, setSingleSubject] = useState(initialSubjectState);
  const [isBulkMode, setIsBulkMode] = useState(false);
  const [bulkData, setBulkData] = useState("");
  const [editingSubject, setEditingSubject] = useState(null);
  const [filterText, setFilterText] = useState("");

  const isValidCredit = (credit) => {
    const num = parseInt(credit, 10);
    return !isNaN(num) && num >= 1 && num <= 8;
  };

  const filteredSubjects = useMemo(() => {
    if (!filterText.trim()) return subjects;
    const text = filterText.toLowerCase();
    return subjects.filter(
      (s) =>
        s.subject.toLowerCase().includes(text) ||
        s.id.toLowerCase().includes(text) ||
        (s.branch && s.branch.toLowerCase().includes(text)) ||
        (s.type && s.type.toLowerCase().includes(text)) ||
        (s.year && s.year.toLowerCase().includes(text))
    );
  }, [filterText, subjects]);

  const handleSingleChange = (e) => {
    const { name, value } = e.target;
    setSingleSubject({ ...singleSubject, [name]: value });
  };

  const handleAddMore = (e) => {
    e.preventDefault();
    const { subject, id, credit, type, branch, year } = singleSubject;
    if (!subject || !id || !branch || !type || !credit || !year) {
      toast.warn("Please fill in all required fields.");
      return;
    }
    if (!isValidCredit(credit)) {
      toast.error("Credit must be an integer between 1 and 8.");
      return;
    }
    const isDuplicate = subjects.some(
      (s) => s.id.toUpperCase().trim() === id.toUpperCase().trim()
    );
    if (isDuplicate) {
      toast.error(`Duplicate Subject ID: ${id} detected.`);
      return;
    }
    onAddSubject({
      ...singleSubject,
      id: id.toUpperCase().trim(),
      credit: parseInt(credit, 10),
    });
    toast.success(`Subject ${subject} added successfully.`);
    setSingleSubject(initialSubjectState);
  };

  const handleBulkSave = (e) => {
    e.preventDefault();
    if (!bulkData.trim()) {
      toast.warn("Paste subject data into the box first.");
      return;
    }
    const lines = bulkData.trim().split("\n");
    const newSubjects = [];
    const invalidLines = [];
    lines.forEach((line, idx) => {
      const parts = line.split(",").map((p) => p.trim());
      if (parts.length !== 6) {
        invalidLines.push(idx + 1);
        return;
      }
      const [subject, id, creditStr, type, branch, year] = parts;
      const credit = parseInt(creditStr, 10);
      const normalizedId = id.toUpperCase();
      if (
        !subject ||
        !normalizedId ||
        !branch ||
        !type ||
        !year ||
        !isValidCredit(credit)
      ) {
        invalidLines.push(idx + 1);
      } else if (
        !YEAR_OPTIONS.includes(year) ||
        !BRANCH_OPTIONS.includes(branch) ||
        !TYPE_OPTIONS.includes(type)
      ) {
        invalidLines.push(idx + 1);
      } else if (
        subjects.some((s) => s.id.toUpperCase().trim() === normalizedId)
      ) {
        toast.info(`Skipped duplicate Subject ID: ${normalizedId}`);
      } else {
        newSubjects.push({
          subject,
          id: normalizedId,
          credit,
          type,
          branch,
          year,
        });
      }
    });

    if (newSubjects.length > 0) {
      onAddSubject(newSubjects);
      toast.success(`Added ${newSubjects.length} subject(s) successfully.`);
    }
    if (invalidLines.length > 0) {
      toast.warn(`Skipped invalid line(s): ${invalidLines.join(", ")}`);
    }
    setBulkData("");
    setIsBulkMode(false);
  };

  const handleEditClick = (subject) => setEditingSubject({ ...subject });
  const handleSaveEdit = (e) => {
    e?.preventDefault();
    const { subject, id, credit, type, branch, year } = editingSubject;
    if (!subject || !id || !branch || !type || !credit || !year) {
      toast.warn("All fields are required.");
      return;
    }
    if (!isValidCredit(credit)) {
      toast.error("Credit must be 1-8.");
      return;
    }
    onEditSubject({
      ...editingSubject,
      id: id.toUpperCase().trim(),
      credit: parseInt(credit, 10),
    });
    toast.success(`Subject ${id} updated successfully.`);
    setEditingSubject(null);
  };
  const handleCancelEdit = () => {
    setEditingSubject(null);
    toast.info("Edit cancelled");
  };
  const handleDelete = (id) => {
    if (window.confirm(`Delete subject ${id}?`)) {
      onDeleteSubject(id);
      toast.success("Deleted successfully");
    }
  };

  const renderSingleEntry = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Input
          id="subject-subject"
          label="Subject Name"
          name="subject"
          value={singleSubject.subject}
          onChange={handleSingleChange}
          placeholder="Digital Logic Design"
        />
        <Input
          id="subject-id"
          label="Subject ID"
          name="id"
          value={singleSubject.id}
          onChange={handleSingleChange}
          placeholder="EC500"
        />
        <SelectInput
          id="subject-branch"
          label="Branch"
          name="branch"
          value={singleSubject.branch}
          onChange={handleSingleChange}
          options={BRANCH_OPTIONS}
          placeholder="Select Branch"
        />
        <NumberInput
          id="subject-credit"
          label="Credit (1-8)"
          name="credit"
          value={singleSubject.credit}
          onChange={handleSingleChange}
          min={1}
          max={8}
        />
        <SelectInput
          id="subject-type"
          label="Type"
          name="type"
          value={singleSubject.type}
          onChange={handleSingleChange}
          options={TYPE_OPTIONS}
          placeholder="Select Type"
        />
        <SelectInput
          id="subject-year"
          label="Year"
          name="year"
          value={singleSubject.year}
          onChange={handleSingleChange}
          options={YEAR_OPTIONS}
          placeholder="Select Year"
        />
      </div>
      <div className="flex justify-end gap-3 pt-3 border-t border-gray-600">
        <button
          type="button"
          onClick={() => setIsBulkMode(true)}
          className="px-4 py-2 bg-yellow-700 hover:bg-yellow-800 rounded-lg text-white cursor-pointer"
        >
          Add Multiple
        </button>
        <button
          type="button"
          onClick={handleAddMore}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white cursor-pointer"
        >
          Add More
        </button>
      </div>
    </div>
  );

  const renderBulkEntry = () => (
    <div className="space-y-4">
      <p className="text-sm text-gray-300">
        Format: Subject,SubjectID,Credit,Type,Branch,Year
      </p>
      <textarea
        id="subject-bulk-textarea"
        name="subjectBulk"
        value={bulkData}
        onChange={(e) => setBulkData(e.target.value)}
        rows="8"
        className="w-full p-3 bg-gray-600 border border-gray-500 rounded-lg text-white"
        placeholder="Discrete Maths,CS201,4,Theory,CSE,B.Tech 2"
      />
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={() => {
            setIsBulkMode(false);
            setBulkData("");
            toast.info("Bulk cancelled");
          }}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleBulkSave}
          className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-white cursor-pointer"
        >
          Save Bulk
        </button>
      </div>
    </div>
  );

  const renderSubjectList = () => (
    <div className="mt-6 border-t border-gray-600 pt-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-3">
        <h4 className="text-xl font-semibold text-white">
          Current Subjects ({filteredSubjects.length})
        </h4>
        <input
          id="subject-filter"
          name="subjectFilter"
          type="text"
          placeholder="Search by Subject, ID, Branch, Year..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          className="w-full md:w-80 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white"
        />
      </div>
      {filteredSubjects.length === 0 ? (
        <p className="text-gray-400 italic">No subjects found.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-gray-700">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-gray-700">
              <tr>
                <TableHeader>Subject</TableHeader>
                <TableHeader>ID</TableHeader>
                <TableHeader>Branch</TableHeader>
                <TableHeader>Credit</TableHeader>
                <TableHeader>Type</TableHeader>
                <TableHeader>Year</TableHeader>
                <TableHeader>Actions</TableHeader>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {filteredSubjects.map((subject) => (
                <SubjectRow
                  key={subject.id}
                  subject={subject}
                  editingSubject={editingSubject}
                  setEditingSubject={setEditingSubject}
                  handleSaveEdit={handleSaveEdit}
                  handleCancelEdit={handleCancelEdit}
                  handleEditClick={handleEditClick}
                  handleDelete={handleDelete}
                  yearOptions={YEAR_OPTIONS}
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
      {renderSubjectList()}
    </div>
  );
};

export default AddSubject;
