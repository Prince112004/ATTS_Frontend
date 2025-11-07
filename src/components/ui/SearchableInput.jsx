import React, { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

const SearchableInput = React.memo(({
    label,
    options,      // Full list of available options, e.g., [{ id: 'T1', name: 'Dr. Smith' }]
    valueId,      // The currently SELECTED ID (e.g., 'T1')
    setValueId,   // Setter function for the selected ID from the parent
    filterText,   // The text the user is TYPING
    setFilterText // Setter for the typing text from the parent
}) => {
    const inputRef = useRef(null);
    const dropdownRef = useRef(null);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    // Filter options based on user input, showing a limited list
    const filteredOptions = useMemo(() => {
        if (!filterText.trim()) return options.slice(0, 10); // Show first 10 by default

        const text = filterText.toLowerCase();
        return options.filter(opt =>
            opt.name.toLowerCase().includes(text) ||
            opt.id.toLowerCase().includes(text)
        ).slice(0, 100); // Limit results to 100
    }, [filterText, options]);

    // Effect to close dropdown when clicking outside
    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                inputRef.current && !inputRef.current.contains(event.target) &&
                dropdownRef.current && !dropdownRef.current.contains(event.target)
            ) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleOutsideClick);
        return () => document.removeEventListener('mousedown', handleOutsideClick);
    }, []);

    // Determine what text to display in the input field
    const displayValue = useMemo(() => {
        if (!valueId) return '';
        return options.find(opt => opt.id === valueId)?.name || valueId;
    }, [valueId, options]);

    const inputValue = isDropdownOpen ? filterText : displayValue;

    const handleSelectOption = useCallback((option) => {
        setValueId(option.id);      // Set the selected ID in the parent state
        setFilterText(option.name); // Set the display text
        setIsDropdownOpen(false);   // Close the dropdown
    }, [setValueId, setFilterText]);

    const handleFocus = useCallback(() => {
        setIsDropdownOpen(true);
        // When focusing, if an item is already selected, show its name for editing
        const selectedOption = options.find(opt => opt.id === valueId);
        setFilterText(selectedOption ? selectedOption.name : '');
    }, [options, valueId, setFilterText]);

    const handleInputChange = useCallback((e) => {
        setFilterText(e.target.value);
        setValueId(''); // Clear the selected ID when user starts typing
        setIsDropdownOpen(true);
    }, [setFilterText, setValueId]);

    // The Dropdown component, rendered via a Portal
    const DropdownPortal = () => {
        if (!isDropdownOpen || !inputRef.current) return null;

        const rect = inputRef.current.getBoundingClientRect();
        const dropdownStyle = {
            position: 'absolute',
            top: rect.bottom + window.scrollY + 4, // Position below the input with a small gap
            left: rect.left + window.scrollX,
            width: rect.width,
        };

        return createPortal(
            <div
                ref={dropdownRef}
                style={dropdownStyle}
                className="z-50 bg-gray-600 border border-gray-500 rounded-lg shadow-xl max-h-60 overflow-y-auto"
            >
                {filteredOptions.length > 0 ? (
                    filteredOptions.map((opt) => (
                        <div
                            key={opt.id}
                            className={`px-3 py-2 cursor-pointer hover:bg-blue-600 transition-colors ${valueId === opt.id ? 'bg-blue-700' : ''}`}
                            onClick={() => handleSelectOption(opt)}
                        >
                            <span className="font-semibold text-sm">{opt.name}</span>
                            <span className="text-xs text-gray-400 ml-2">({opt.id})</span>
                        </div>
                    ))
                ) : (
                    <div className="px-3 py-2 text-gray-400">No results found</div>
                )}
            </div>,
            document.body // Attach to the document body to avoid clipping issues
        );
    };

    return (
        <div className="flex flex-col relative w-full" ref={inputRef}>
            <label className="mb-1 text-sm font-medium text-gray-300">{label}</label>
            <div className="relative">
                <input
                    type="text"
                    placeholder="Type to search..."
                    value={inputValue}
                    onFocus={handleFocus}
                    onChange={handleInputChange}
                    className="p-2 w-full rounded-lg border bg-gray-700 border-gray-600 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                />
                {/* Badge to show confirmed selection */}
                {valueId && !isDropdownOpen && (
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-0.5 text-xs bg-green-600 text-white rounded-full pointer-events-none">
                        ID: {valueId}
                    </span>
                )}
            </div>
            <DropdownPortal />
        </div>
    );
});

export default SearchableInput;