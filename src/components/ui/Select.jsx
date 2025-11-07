import React from 'react';

export const Select = ({ label, id, options, ...props }) => (
    <div className="flex flex-col w-full">
        {label && <label htmlFor={id || props.name} className="mb-1 text-sm font-medium text-gray-300">{label}</label>}
        <select
            id={id || props.name}
            className="p-2 rounded-lg border bg-gray-700 border-gray-600 text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            {...props}
        >
            {props.placeholder && <option value="">{props.placeholder}</option>}
            {options.map(opt => (
                typeof opt === 'object'
                    ? <option key={opt.value} value={opt.value}>{opt.label}</option>
                    : <option key={opt} value={opt}>{opt}</option>
            ))}
        </select>
    </div>
);