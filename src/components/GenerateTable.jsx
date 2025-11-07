import React from 'react';
import { toast } from 'react-toastify';
const GenerateTable = ({ onGenerateClick }) => {
  return (
    <a href="#generateTable" className="group" onClick={onGenerateClick}>
      <div className="text-md w-[175px] h-[60px] bg-cyan-600 text-white flex items-center justify-center gap-3 rounded-lg cursor-pointer hover:bg-cyan-700 transition-all duration-300 hover:gap-6 hover:text-lg">
        Generate Table
        <i className="ri-add-fill transition-transform duration-300 group-hover:rotate-[180deg]"></i>
      </div>
    </a>
  );
};

export default GenerateTable;
