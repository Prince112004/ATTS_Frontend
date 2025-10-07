import React, { useState, useEffect } from "react";

const DarkMode = () => {
  const getInitialTheme = () => {
    if (typeof window !== "undefined" && localStorage.getItem("theme")) {
      return localStorage.getItem("theme") === "dark";
    }
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return true;
    }
    return false;
  };

  const [isDark, setIsDark] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const handleToggle = () => setIsDark(!isDark);

  return (
    <div className="flex flex-col items-center relative group">
      <button
        onClick={handleToggle}
        className={`relative w-12 h-6 flex items-center rounded-full p-1 transition-colors duration-500 focus:outline-none cursor-pointer ${
          isDark ? "bg-gray-700" : "bg-yellow-300"
        }`}
        aria-label="Toggle dark mode"
      >
        {/*
          👇 THE FIX IS HERE:
          Add 'flex items-center justify-center' to the knob div
        */}
        <div
          className={`absolute w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300
            flex items-center justify-center // Added these three classes
            ${isDark ? "translate-x-6" : "translate-x-0"}`}
        >
          <span className="text-xs font-bold select-none">
            {isDark ? "🌙" : "☀️"}
          </span>
        </div>
      </button>
    </div>
  );
};

export default DarkMode;
