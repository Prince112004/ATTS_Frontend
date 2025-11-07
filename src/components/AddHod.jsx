import React, { useState } from 'react';
import { toast } from 'react-toastify';

// --- Mock Data ---
const allBranches = [
    { id: 'cs', name: 'Computer Science' },
    { id: 'ec', name: 'Electronics & Communication' },
    { id: 'me', name: 'Mechanical Engineering' },
    { id: 'ce', name: 'Civil Engineering' },
    { id: 'it', name: 'Information Technology' },
];

const allTeachers = {
    cs: [ { id: 'cs1', name: 'Dr. Alan Turing' }, { id: 'cs2', name: 'Dr. Grace Hopper' } ],
    ec: [ { id: 'ec1', name: 'Prof. Ada Lovelace' }, { id: 'ec2', name: 'Prof. Charles Babbage' } ],
    me: [ { id: 'me1', name: 'Dr. James Watt' }, { id: 'me2', name: 'Dr. Nikola Tesla' } ],
    ce: [ { id: 'ce1', name: 'Prof. John Smeaton' } ],
    it: [ { id: 'it1', name: 'Dr. Vint Cerf' }, { id: 'it2', name: 'Prof. Radia Perlman' } ]
};
// --- End Mock Data ---


const AddHod = () => {
    const [assignments, setAssignments] = useState([
        { id: Date.now(), branchId: '', teacherId: '' }
    ]);

    const handleAssignmentChange = (index, field, value) => {
        const newAssignments = [...assignments];
        const currentAssignment = newAssignments[index];
        currentAssignment[field] = value;
        if (field === 'branchId') {
            currentAssignment.teacherId = '';
        }
        setAssignments(newAssignments);
    };

    const addRow = () => {
        if (assignments.length >= allBranches.length) {
            toast.info("All available branches have been assigned an HOD.");
            return;
        }
        setAssignments([
            ...assignments,
            { id: Date.now(), branchId: '', teacherId: '' } 
        ]);
    };

    const removeRow = (id) => {
        if (assignments.length <= 1) return; 
        setAssignments(assignments.filter(assignment => assignment.id !== id));
    };

    const handleSave = () => {
        const validAssignments = assignments.filter(a => a.branchId && a.teacherId);
        if (validAssignments.length === 0) {
            toast.info("Please select a branch and HOD for at least one row.");
            return;
        }
        console.log("--- Form Data Submitted ---", validAssignments);
        toast.success(`Data for ${validAssignments.length} HODs saved! Check the console.`);
    };

    const assignedBranchIds = new Set(
        assignments.map(a => a.branchId).filter(Boolean)
    );

    return (
        <div className="bg-gray-900 text-white min-h-screen p-4 sm:p-8 flex items-center justify-center">
            <div className="w-full max-w-4xl rounded-lg border border-gray-700 bg-gray-800 shadow-lg p-6">
                
                {/* Header */}
                <div className="mb-6">
                    <h1 className="font-bold text-2xl text-cyan-400">Assign Head of Department (HOD)</h1>
                    <p className="text-gray-400 mt-1">Each branch can only be assigned one HOD.</p>
                </div>

                {/* Form Area */}
                <div className="space-y-4">
                    {assignments.map((assignment, index) => {
                        // Now we can safely use the 'assignedBranchIds' variable inside the map
                        const availableBranches = allBranches.filter(
                            branch => branch.id === assignment.branchId || !assignedBranchIds.has(branch.id)
                        );
                        
                        const teachersForBranch = allTeachers[assignment.branchId] || [];
                        const isBranchSelected = !!assignment.branchId;

                        return (
                            <div 
                                key={assignment.id} 
                                className="flex flex-col sm:flex-row items-center gap-4 bg-gray-900/50 p-4 rounded-lg border border-gray-700"
                            >
                                {/* Branch Selection */}
                                <div className="w-full sm:w-1/2">
                                    <label htmlFor={`branch-${assignment.id}`} className="text-sm font-semibold text-gray-400 mb-1 block">
                                        Select Branch
                                    </label>
                                    <select
                                        id={`branch-${assignment.id}`}
                                        value={assignment.branchId}
                                        onChange={(e) => handleAssignmentChange(index, 'branchId', e.target.value)}
                                        className="w-full bg-gray-700 px-4 py-2 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                                    >
                                        <option value="" disabled>-- Choose a Branch --</option>
                                        {availableBranches.map(branch => (
                                            <option key={branch.id} value={branch.id}>{branch.name}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* HOD (Teacher) Selection */}
                                <div className="w-full sm:w-1/2">
                                    <label htmlFor={`teacher-${assignment.id}`} className="text-sm font-semibold text-gray-400 mb-1 block">
                                        Select HOD
                                    </label>
                                    <select
                                        id={`teacher-${assignment.id}`}
                                        value={assignment.teacherId}
                                        onChange={(e) => handleAssignmentChange(index, 'teacherId', e.target.value)}
                                        disabled={!isBranchSelected}
                                        className="w-full bg-gray-700 px-4 py-2 text-white border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:bg-gray-800 disabled:cursor-not-allowed disabled:text-gray-500"
                                    >
                                        <option value="" disabled>-- Select a Teacher --</option>
                                        {teachersForBranch.map(teacher => (
                                            <option key={teacher.id} value={teacher.id}>{teacher.name}</option>
                                        ))}
                                    </select>
                                </div>
                                
                                {/* Remove Row Button */}
                                <button
                                    onClick={() => removeRow(assignment.id)}
                                    className={`p-2 mt-4 sm:mt-0 self-end sm:self-center rounded-full text-gray-400 hover:bg-red-500 hover:text-white transition-colors duration-200 ${assignments.length <= 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    disabled={assignments.length <= 1}
                                    title="Remove Row"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </div>
                        );
                    })}
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex items-center justify-end space-x-4">
                    <button
                        onClick={addRow}
                        className="font-semibold px-6 py-2 bg-teal-600 rounded-lg hover:bg-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-400 transition-colors duration-200"
                    >
                        Add New Row
                    </button>
                    <button
                        onClick={handleSave}
                        className="font-bold text-lg px-8 py-2 bg-cyan-600 rounded-lg hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition-colors duration-200"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddHod;