import React from 'react'

const viewData = () => {
  return (
    <>
      {/* Add 'group' to the parent anchor tag. This allows child elements
        to react to the hover state of this parent element.
      */}
      <a href="/data" className='group'>
        <div className='text-md w-[175px] h-[60px] bg-yellow-600 hover:bg-yellow-500 text-white flex items-center justify-center gap-3 rounded-lg cursor-pointer hover:bg-cyan-700 transition-all duration-300 hover:gap-6 hover:text-lg'>
          View Data 
        
        
          <i className="ri-database-2-fill transition-transform duration-300 group-hover:rotate-[180deg]"></i>
        </div>
      </a>
    </>
  )
}

export default viewData