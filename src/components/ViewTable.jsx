import React from 'react'

const ViewTable = () => {
  return (
    <>
      {/* Add 'group' to the parent anchor tag. This allows child elements
        to react to the hover state of this parent element.
      */}
      <a href="/list" className='group'>
        <div className='text-md w-[175px] h-[60px] bg-[var(--green-button)] text-white flex items-center justify-center gap-3 rounded-lg cursor-pointer hover:bg-[#419040] transition-all duration-300 hover:gap-6 hover:text-lg hover:shadow-lg'>
          View Tables
          {/* These classes make the icon rotate on hover:
            - transition-transform: Applies a transition effect to transform properties (like rotate).
            - duration-300: Sets the transition duration to 300ms.
            - group-hover:rotate-[360deg]: Rotates the icon 360 degrees when the parent 'group' is hovered.
          */}
          <i className="ri-arrow-left-line transition-transform duration-300 group-hover:rotate-[180deg]"></i>
        </div>
      </a>
    </>
  )
}

export default ViewTable