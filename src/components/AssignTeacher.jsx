import React, { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { toast } from "react-toastify";
import { createPortal } from "react-dom";

// This component is self-contained and does not need changes.
const SearchableInput = React.memo(({
    label,
    valueId,
    setValueId,
    filterText,
    setFilterText,
    options
}) => {
    const inputRef = useRef(null);
    const dropdownRef = useRef(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const filteredOptions = useMemo(() => {
        if (!filterText.trim()) return options.slice(0, 10);//limit the input 
        
        return options.filter(opt =>
            opt.name.toLowerCase().includes(filterText.toLowerCase()) || 
            opt.id.toLowerCase().includes(filterText.toLowerCase())
        ).slice(0, 100);
    }, [filterText, options]);

    useEffect(() => {
        const handleOutsideClick = (event) => {
            const isClickOnInput = inputRef.current && inputRef.current.contains(event.target);
            const isClickOnDropdown = dropdownRef.current && dropdownRef.current.contains(event.target);
            
            if (!isClickOnInput && !isClickOnDropdown) {
                const selectedOption = options.find(opt => opt.id === valueId);
                if (!selectedOption || selectedOption.name !== filterText) {
                    setIsDropdownOpen(false);
                }
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);
        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
        };
    }, [valueId, filterText, options]);

    const displayValue = useMemo(() => 
        valueId ? options.find(opt => opt.id === valueId)?.name || valueId : ''
    , [valueId, options]);

    const inputValue = isDropdownOpen ? filterText : displayValue;

    const handleSelectOption = useCallback((opt) => {
      setValueId(opt.id);
      setFilterText(opt.name);
      setIsDropdownOpen(false);
    }, [setValueId, setFilterText]);

    const handleFocus = useCallback(() => {
        setIsDropdownOpen(true);
        const selectedOption = options.find(opt => opt.id === valueId);
        if (selectedOption) {
            setFilterText(selectedOption.name);
        } else if (filterText.length === 0) {
            setFilterText('');
        }
    }, [options, valueId, setFilterText, filterText]);

    const handleInputChange = useCallback((e) => {
        setFilterText(e.target.value);
        setValueId('');
        setIsDropdownOpen(true);
    }, [setFilterText, setValueId]);

    const DropdownPortal = () => {
        if (!isDropdownOpen || filteredOptions.length === 0 || !inputRef.current) return null;

        const rect = inputRef.current.getBoundingClientRect();
        
        return createPortal(
            <div
                ref={dropdownRef}
                style={{
                    position: 'absolute',
                    top: rect.bottom + window.scrollY,
                    left: rect.left + window.scrollX,
                    width: rect.width,
                }}
                className="z-50 bg-gray-600 border border-gray-500 rounded-lg shadow-xl max-h-48 overflow-y-auto"
            >
                {filteredOptions.map((opt) => (
                    <div
                        key={opt.id}
                        className={`px-3 py-2 cursor-pointer hover:bg-purple-600 transition-colors ${valueId === opt.id ? 'bg-purple-700' : ''}`}
                        onClick={() => handleSelectOption(opt)}
                    >
                        <span className="font-semibold text-sm">{opt.id}</span> - {opt.name}
                    </div>
                ))}
            </div>,
            document.body
        );
    };

    return (
      <div className="flex flex-col relative w-full" ref={inputRef}>
          <label className="mb-1 text-sm font-medium text-gray-300">{label}</label>
          <input
              type="text"
              placeholder="Type to search ID or Name..."
              value={inputValue}
              onFocus={handleFocus}
              onChange={handleInputChange}
              className="p-2 rounded-lg border bg-gray-700 border-gray-600 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
          <DropdownPortal />
          {valueId && (
              <span className="absolute right-0 top-0 mt-8 mr-2 px-2 py-0.5 text-xs bg-green-600 text-white rounded-full">
                  ID: {valueId}
              </span>
          )}
      </div>
    );
});

// FIXED: Component now receives 'assignments' and 'onAssignmentsChange' as props
const AssignTeacher = ({ teachers, subjects, assignments, onAssignmentsChange }) => {
  // REMOVED: Local state for assignments is no longer needed
  // const [assignments, setAssignments] = useState([]);
  
  // States for the assignment form UI
  const [teacherId, setTeacherId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [teacherFilter, setTeacherFilter] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [filterText, setFilterText] = useState("");
  const [editingAssignment, setEditingAssignment] = useState(null);

  // --- Memos for Options and Data Lookups ---
  const teacherOptions = useMemo(
    () => teachers.map((t) => ({ id: t.id, name: t.teacher })),
    [teachers]
  );
  const subjectOptions = useMemo(
    () => subjects.map((s) => ({ id: s.id, name: s.subject })),
    [subjects]
  );
  const getTeacherName = useCallback(
    (id) => teachers.find((t) => t.id === id)?.teacher || "N/A",
    [teachers]
  );
  const getSubjectName = useCallback(
    (id) => subjects.find((s) => s.id === id)?.subject || "N/A",
    [subjects]
  );

  const filteredAssignments = useMemo(() => {
    if (!filterText.trim()) return assignments;
    const text = filterText.toLowerCase();
    
    return assignments.filter((a) => {
      const teacherName = getTeacherName(a.teacherId).toLowerCase();
      const subjectName = getSubjectName(a.subjectId).toLowerCase();
      
      return (
        a.teacherId.toLowerCase().includes(text) ||
        a.subjectId.toLowerCase().includes(text) ||
        teacherName.includes(text) ||
        subjectName.includes(text)
      );
    });
  }, [filterText, assignments, getTeacherName, getSubjectName]);

  // --- Assignment Handlers ---
  const handleAssign = () => {
    if (!teacherId || !subjectId) {
      toast.warn("Please select both a Teacher and a Subject ID.");
      return;
    }
    
    // FIXED: Use the 'onAssignmentsChange' prop to update the parent's state
    onAssignmentsChange((prevAssignments) => {
        const existingAssignment = prevAssignments.find((a) => a.teacherId === teacherId);
        const isSubjectTaken = prevAssignments.some((a) => a.subjectId === subjectId && a.teacherId !== teacherId);

        if (isSubjectTaken) {
            toast.error(`Subject ID ${subjectId} is already assigned to another teacher.`);
            return prevAssignments;
        }

        const newAssignment = { teacherId, subjectId };
        
        if (existingAssignment) {
            toast.success(`Assignment updated: ${teacherId} now teaching ${subjectId}.`);
            return prevAssignments.map((a) => (a.teacherId === teacherId ? newAssignment : a));
        } else {
            toast.success(`New assignment created: ${teacherId} → ${subjectId}`);
            return [...prevAssignments, newAssignment];
        }
    });

    // Reset local form states
    setTeacherId("");
    setSubjectId("");
    setTeacherFilter("");
    setSubjectFilter("");
  };

  const handleEditClick = (assignment) => {
    setEditingAssignment({ ...assignment });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault(); 
    
    const { teacherId: oldTeacherId, subjectId: newSubjectId } = editingAssignment;

    // FIXED: Use the 'onAssignmentsChange' prop to update the parent's state
    onAssignmentsChange((prev) => {
        const subjectTakenByOther = prev.some(
            (a) => a.subjectId === newSubjectId && a.teacherId !== oldTeacherId
        );
        if (subjectTakenByOther) {
            toast.error(`Subject ID ${newSubjectId} is already assigned to another teacher.`);
            return prev;
        }

        toast.success(`Assignment updated for ${oldTeacherId}.`);
        return prev.map((a) => (a.teacherId === oldTeacherId ? editingAssignment : a));
    });

    setEditingAssignment(null);
  };

  const handleDelete = (teacherId) => {
    if (window.confirm(`Delete assignment for Teacher ${teacherId}?`)) {
      // FIXED: Use the 'onAssignmentsChange' prop to update the parent's state
      onAssignmentsChange((prev) => prev.filter((a) => a.teacherId !== teacherId));
      toast.success("Assignment deleted.");
    }
  };
  
  return (
    <div className="text-white space-y-6">
      <h3 className="text-xl md:text-2xl font-bold mb-4 border-b pb-2 border-gray-700">
        🔗 Assign Teachers to Subjects
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 bg-gray-800 rounded-lg shadow-lg relative">
        <SearchableInput
          label="Select Teacher (ID/Name)"
          valueId={teacherId}
          setValueId={setTeacherId}
          filterText={teacherFilter}
          setFilterText={setTeacherFilter}
          options={teacherOptions}
        />
        <SearchableInput
          label="Select Subject (ID/Name)"
          valueId={subjectId}
          setValueId={setSubjectId}
          filterText={subjectFilter}
          setFilterText={setSubjectFilter}
          options={subjectOptions}
        />
        <div className="flex items-end">
          <button
            type="button" 
            onClick={handleAssign}
            className="w-full px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white font-semibold transition-colors shadow-md"
          >
            Assign / Update
          </button>
        </div>
      </div>

      <div className="mt-6 border-t border-gray-700 pt-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4 gap-3">
          <h4 className="text-lg md:text-xl font-semibold">
            Current Assignments ({filteredAssignments.length})
          </h4>
          <input
            type="text"
            placeholder="Filter by Teacher/Subject ID or Name..."
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            className="w-full md:w-80 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {filteredAssignments.length === 0 ? (
          <p className="text-gray-400 italic text-sm md:text-base">
            No assignments made yet.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-700">
            <table className="min-w-full divide-y divide-gray-700 text-sm md:text-base">
              <thead className="bg-gray-700">
                <tr>
                  {[
                    "Teacher ID",
                    "Teacher Name",
                    "Subject ID",
                    "Subject Name",
                    "Actions",
                  ].map((head) => (
                    <th
                      key={head}
                      className="px-4 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider"
                    >
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {filteredAssignments.map((assignment) => {
                  const isEditing =
                    editingAssignment &&
                    editingAssignment.teacherId === assignment.teacherId;

                  return (
                    <tr
                      key={assignment.teacherId}
                      className="hover:bg-gray-700/50 transition-colors"
                    >
                      <td className="px-4 py-3 text-gray-300 whitespace-nowrap">
                        {assignment.teacherId}
                      </td>
                      <td className="px-4 py-3 text-white whitespace-nowrap">
                        {getTeacherName(assignment.teacherId)}
                      </td>

                      {isEditing ? (
                        <>
                          <td colSpan="2" className="p-2">
                            <select
                              value={editingAssignment.subjectId}
                              onChange={(e) =>
                                setEditingAssignment({
                                  ...editingAssignment,
                                  subjectId: e.target.value,
                                })
                              }
                              className="w-full bg-gray-600 p-2 rounded text-white"
                            >
                              {subjectOptions.map((opt) => (
                                <option key={opt.id} value={opt.id}>
                                  {`${opt.id} - ${opt.name}`}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap space-x-2">
                            <button
                              type="button"
                              onClick={handleSaveEdit}
                              className="text-green-400 hover:text-green-600"
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingAssignment(null)}
                              className="text-red-400 hover:text-red-600"
                            >
                              Cancel
                            </button>
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="px-4 py-3 text-gray-300 whitespace-nowrap">
                            {assignment.subjectId}
                          </td>
                          <td className="px-4 py-3 text-white whitespace-nowrap">
                            {getSubjectName(assignment.subjectId)}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap space-x-3">
                            <button
                              type="button"
                              onClick={() => handleEditClick(assignment)}
                              className="text-blue-400 hover:text-blue-600"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(assignment.teacherId)}
                              className="text-red-500 hover:text-red-700"
                            >
                              Delete
                            </button>
                          </td>
                        </>
                      )}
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

export default AssignTeacher;