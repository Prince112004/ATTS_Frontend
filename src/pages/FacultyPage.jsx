import React from 'react'
import Navbaar from "../components/Navbaar"
import TableModal from '../components/TableModal'

const FacultyPage = () => {
  return (
    <>
      <style>{`
        /* Stylish custom scrollbar for dark theme */
        ::-webkit-scrollbar {
          width: 10px;
          height: 10px;
        }
        ::-webkit-scrollbar-track {
          background: #1f2937; /* gray-800 */
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #2563eb, #1e40af); /* blue-600 to blue-800 */
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #3b82f6, #1d4ed8); /* brighter on hover */
        }

        /* Firefox scrollbar */
        * {
          scrollbar-width: thin;
          scrollbar-color: #2563eb #1f2937;
        }
      `}</style>
      <Navbaar />
      <div className="flex flex-col flex-1 bg-gray-900 min-h-screen">
        <div className="mt-[15vh] flex-1">
          <TableModal />
        </div>
      </div>

    
    </>
  )
}

export default FacultyPage