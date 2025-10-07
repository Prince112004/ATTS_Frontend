import React from 'react';
import { toast } from 'react-toastify';
import DarkMode from '../components/DarkMode';

const TestingPage = () => {
  const handleClick = () => toast.success('Welcome to the Test Page!');

  return (
    <div className=" h-screen w-screen" style={{
    backgroundColor: "var(--primary-bg)",
    color: "var(--primary-text)",
    height: "100vh",
    width: "100vw",
  }}>
      <DarkMode />
      <div className="p-6">
        <h1 className="text-2xl font-serif">Test Page (Roboto Slab)</h1>
        <h1 className="text-2xl font-sans">Test Page (Alan Sans)</h1>
        <h1 className="text-2xl font-display">Test Page (Signika Negative)</h1>
        <h1 className="text-2xl font-dosis">Test Page (Dosis)</h1>
        <h1 className="text-2xl font-mono">Test Page (SUSE Mono)</h1>
        <button
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md"
          onClick={handleClick}
        >
          Show Toast
        </button>
      </div>
    </div>
  );
};

export default TestingPage;
