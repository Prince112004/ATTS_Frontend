import React, { useState } from 'react';

const ResponsiveNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className='h-screen w-screen flex flex-col items-center p-1 bg-gray-900'>
      {/* Set your background color in the parent div above */}
      <nav className='w-full bg-gray-800 text-white shadow-lg'>
        <div className='max-w-7xl mx-auto px-4'>
          <div className='flex justify-between items-center h-20'>
            
            {/* Logo Section */}
            <a href="/" className='text-3xl font-mono font-bold text-cyan-400 hover:text-cyan-300 transition-colors duration-300'>
              ATTMS
            </a>

            {/* Desktop Menu Links */}
            <div className='hidden md:flex items-baseline space-x-6'>
              <a href="#documentation" className='text-gray-300 hover:text-cyan-400 transition-colors duration-300'>Documentation</a>
              <a href="#about" className='text-gray-300 hover:text-cyan-400 transition-colors duration-300'>About Us</a>
              <a href="#contact" className='text-gray-300 hover:text-cyan-400 transition-colors duration-300'>Contact Us</a>
            </div>

            {/* Desktop & Mobile: Login/Signup */}
            <div className='flex items-center space-x-3'>
              {/* The 'hidden md:flex' on the div below hides Login/Signup on mobile if you want that */}
              <div className='flex items-center space-x-3'>
                <a href="/login" className='py-2 px-4 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors duration-300'>Login</a>
                <a href="/login" className='py-2 px-4 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors duration-300'>Signup</a>
              </div>
              
              {/* Mobile Menu Button (Hamburger Icon) */}
              <div className='md:hidden'>
                <button onClick={toggleMenu} className='p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none'>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {/* Render close icon if menu is open, else render hamburger icon */}
                    {isMenuOpen ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-4 6h4" />
                    )}
                  </svg>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {/* The menu slides down smoothly thanks to the transition classes */}
        <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isMenuOpen ? 'max-h-48' : 'max-h-0'}`}>
          <div className='px-2 pt-2 pb-3 space-y-1 sm:px-3'>
            <a href="#documentation" className='block py-2 px-3 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700'>Documentation</a>
            <a href="#about" className='block py-2 px-3 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700'>About Us</a>
            <a href="#contact" className='block py-2 px-3 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700'>Contact Us</a>
            <a href="#contact" className='block py-2 px-3 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700'>Contact Us</a>
            <a href="#contact" className='block py-2 px-3 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700'>Contact Us</a>
          </div>
        </div>
      </nav>
      
      {/* You can add the rest of your page content below the navbar */}

      <div className='flex-grow w-full flex items-center justify-center text-white'>
            <h1 className='text-4xl'>Academic Time Table Management System</h1>
      </div>

    </div>
  );
}

export default ResponsiveNavbar;