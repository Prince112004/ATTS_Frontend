import React, { useState, useEffect, useRef } from 'react';

const Navbaar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'notifications', 'profile', or null

  const dropdownRef = useRef(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setOpenDropdown(null); // Close dropdowns when opening mobile menu
  };

  const handleDropdown = (dropdownName) => {
    setOpenDropdown(openDropdown === dropdownName ? null : dropdownName);
  };

  // Effect to handle clicks outside of the dropdowns to close them
  useEffect(() => {
    const handleClickOutside = (event) => {
      // This ref is only for the desktop dropdowns
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className='fixed top-0 left-0 w-full h-20 bg-gray-800 z-20'>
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

            {/* Right-side Icons */}
            <div className='flex items-center space-x-3'>
              <div className='hidden md:flex items-center space-x-3' ref={dropdownRef}>
                {/* Home Icon */}
                <a href="/home" className=' text-white py-2 px-4 rounded-[10px] hover:bg-cyan-700 transition-colors duration-300 text-xl' aria-label='Home'>
                    <i className="ri-home-9-fill"></i>
                </a>

                {/* Notification Icon and Dropdown */}
                <div className="relative">
                  <button onClick={() => handleDropdown('notifications')} className='py-2 px-4 rounded-[10px] hover:bg-cyan-700 text-white  transition-colors duration-300 text-xl cursor-pointer' aria-label='Notifications'>
                    <i className="ri-notification-2-fill"></i>
                  </button>
                  {openDropdown === 'notifications' && (
                    <div className="absolute right-0 mt-2 w-80 bg-gray-700 border border-gray-600 rounded-lg shadow-xl z-20 transition-all duration-300 ease-in-out transform opacity-100 scale-100">
                      <div className="p-4 font-bold border-b border-gray-600">Notifications</div>
                      <ul className="divide-y divide-gray-600 max-h-80 overflow-y-auto">
                        <li className="p-4 hover:bg-gray-600 cursor-pointer">
                          <p className="font-semibold">New message from Jane</p>
                          <p className="text-sm text-gray-400">Hey, how's it going?</p>
                        </li>
                        <li className="p-4 hover:bg-gray-600 cursor-pointer">
                          <p className="font-semibold">System Update</p>
                          <p className="text-sm text-gray-400">Version 2.0 is now live!</p>
                        </li>
                         <li className="p-4 hover:bg-gray-600 cursor-pointer">
                          <p className="font-semibold">Friend Request</p>
                          <p className="text-sm text-gray-400">Alex wants to connect.</p>
                        </li>
                      </ul>
                      <div className="p-2 text-center border-t border-gray-600">
                        <a href="#all-notifications" className="text-cyan-400 hover:underline text-sm">View all</a>
                      </div>
                    </div>
                  )}
                </div>

                {/* Profile Icon and Dropdown */}
                <div className="relative">
                  <button onClick={() => handleDropdown('profile')} className='py-2 px-4 rounded-[10px] hover:bg-cyan-700 text-white  transition-colors duration-300 text-xl cursor-pointer' aria-label='Profile'>
                    <i className="ri-user-fill"></i>
                  </button>
                  {openDropdown === 'profile' && (
                     <div className="absolute right-0 mt-2 w-48 bg-gray-700 border border-gray-600 rounded-lg shadow-xl z-20">
                       <div className="p-2">
                          <a href="#profile" className="block px-4 py-2 text-gray-300 rounded hover:bg-gray-600">My Profile</a>
                          <a href="#settings" className="block px-4 py-2 text-gray-300 rounded hover:bg-gray-600">Settings</a>
                          <div className="my-1 border-t border-gray-600"></div>
                          <a href="#logout" className="block px-4 py-2 text-red-400 rounded hover:bg-red-500 hover:text-white">Logout</a>
                       </div>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Mobile Menu Button (Hamburger Icon) */}
              <div className='md:hidden'>
                <button onClick={toggleMenu} className='p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none'>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
        <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isMenuOpen ? 'max-h-[500px]' : 'max-h-0'}`}>
          <div className='px-2 pt-2 pb-3 space-y-1 sm:px-3'>
            <a href="#documentation" className='flex items-center gap-3 block py-2 px-3 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700'>
              <i className="ri-file-list-line"></i><span>Documentation</span>
            </a>
            <a href="#about" className='flex items-center gap-3 block py-2 px-3 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700'>
              <i className="ri-user-community-fill"></i><span>About Us</span>
            </a>
            <a href="#contact" className='flex items-center gap-3 block py-2 px-3 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700'>
              <i className="ri-contacts-book-fill"></i><span>Contact Us</span>
            </a>
            
            <div className="border-t border-gray-700 my-2"></div>
            
            {/* Mobile Icons */}
             <a href="/home" className='flex items-center gap-3 block py-2 px-3 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700'>
              <i className="ri-home-9-fill"></i><span>Home</span>
            </a>

            {/* Mobile Notifications Accordion */}
            <div>
              <button onClick={() => handleDropdown('notifications')} className='w-full flex items-center justify-between gap-3 py-2 px-3 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700'>
                <div className="flex items-center gap-3">
                  <i className="ri-notification-2-fill"></i><span>Notifications</span>
                </div>
                <i className={`ri-arrow-down-s-line transition-transform duration-300 ${openDropdown === 'notifications' ? 'rotate-180' : ''}`}></i>
              </button>
              <div className={`transition-all duration-500 ease-in-out overflow-hidden ${openDropdown === 'notifications' ? 'max-h-96' : 'max-h-0'}`}>
                <div className="pl-8 pt-2 flex flex-col items-start space-y-2 pb-2">
                  <a href="#notif-1" className="block text-sm text-gray-400 hover:text-cyan-400">New message from Jane</a>
                  <a href="#notif-2" className="block text-sm text-gray-400 hover:text-cyan-400">System Update</a>
                  <a href="#notif-3" className="block text-sm text-gray-400 hover:text-cyan-400">Friend Request</a>
                  <a href="#all-notifications" className="text-cyan-400 hover:underline text-sm pt-2">View all</a>
                </div>
              </div>
            </div>

            {/* Mobile Profile Accordion */}
            <div>
              <button onClick={() => handleDropdown('profile')} className='w-full flex items-center justify-between gap-3 py-2 px-3 rounded-md text-base font-medium text-gray-300 hover:bg-gray-700'>
                <div className="flex items-center gap-3">
                  <i className="ri-user-fill"></i><span>Profile</span>
                </div>
                 <i className={`ri-arrow-down-s-line transition-transform duration-300 ${openDropdown === 'profile' ? 'rotate-180' : ''}`}></i>
              </button>
              <div className={`transition-all duration-500 ease-in-out overflow-hidden ${openDropdown === 'profile' ? 'max-h-96' : 'max-h-0'}`}>
                <div className="pl-8 pt-2 flex flex-col items-start space-y-2 pb-2">
                  <a href="#profile" className="block text-sm text-gray-400 hover:text-cyan-400">My Profile</a>
                  <a href="#settings" className="block text-sm text-gray-400 hover:text-cyan-400">Settings</a>
                  <a href="#logout" className="block text-sm text-red-400 hover:text-red-300 pt-2">Logout</a>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbaar;

