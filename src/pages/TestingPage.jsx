import React from 'react';
import { toast } from 'react-toastify';
import DarkMode from '../components/DarkMode';
import Navbaar from '../components/Navbaar';
import GenerateTable from '../components/GenerateTable';
import ViewTable from '../components/ViewTable';
import AddHod from '../components/AddHod';

const TestingPage = () => {
  const handleClick = () => toast.success('Welcome to the Test Page!');

  return (
    <>
    <div className='max-h-fit h-screen w-screen bg-gray-900 text-white p-1 '>
      <Navbaar />
      <div className='h-full w-full p-2 flex gap-4 flex items-center justify-center'>
         <AddHod />
      </div>

    </div>
    
    </>
  );
};

export default TestingPage;
