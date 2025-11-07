import React, { useState } from 'react';

// A helper function to determine if text should be black or white based on the background color.
const getContrastYIQ = (hexcolor) => {
    if (!hexcolor) return 'text-white';
    hexcolor = hexcolor.replace("#", "");
    const r = parseInt(hexcolor.substr(0, 2), 16);
    const g = parseInt(hexcolor.substr(2, 2), 16);
    const b = parseInt(hexcolor.substr(4, 2), 16);
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
    return (yiq >= 128) ? 'text-black' : 'text-white';
};


/**
 * The Grid component now "pops up" over the layout when clicked.
 */
const Grid = ({ data }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const textColor = getContrastYIQ(data.Color);

    const handleClose = (e) => {
        e.stopPropagation(); // Prevent the click from bubbling up
        setIsExpanded(false);
    };

    return (
        // 1. A relative container that holds the original space in the grid.
        <div className="relative h-full w-full">

            {/* 2. The interactive element with responsive classes. */}
            <div
                onClick={() => setIsExpanded(!isExpanded)}
                className={`
                    rounded-lg shadow-xl transition-all duration-300 ease-in-out
                    ${isExpanded
                        // Expanded State Classes
                        ? 'absolute top-1/2 left-1/2 z-20 transform -translate-x-1/2 -translate-y-1/2 ' +
                          // Mobile: Takes up 90% of the width. Height is automatic.
                          'w-[90vw] p-4 ' +
                          // Desktop (md breakpoint and up): Switches to a fixed width and minimum height.
                          'md:w-[320px] md:min-h-[240px]'

                        // Collapsed State Classes
                        : 'absolute inset-0 p-2 flex flex-col justify-center items-center cursor-pointer ' +
                          'hover:shadow-2xl hover:brightness-110 hover:scale-105' // A slightly more subtle hover scale
                    }`
                }
                style={{ backgroundColor: data.Color }}
            >
                {isExpanded ? (
                    // EXPANDED VIEW
                    <div className={`w-full h-full ${textColor} text-left`}>
                        <button
                            onClick={handleClose}
                            className="absolute top-0 right-0 text-inherit hover:opacity-70 text-2xl leading-none cursor-pointer m-3"
                            aria-label="Close"
                        >
                            &times;
                        </button>
                        <h2 className="text-xl font-bold mb-2 pr-4">{data.Subject_Code} - Details</h2>
                        <div className="space-y-1 text-sm opacity-90">
                            <p><strong>Subject:</strong> Advanced {data.Subject_Code} Studies</p>
                            <p><strong>Teacher:</strong> Prof. {data.Teacher_Code}</p>
                            <p><strong>Type:</strong> {data.Type}</p>
                            <p><strong>Room:</strong> R-404</p>
                            <p><strong>Credits:</strong> 3</p>
                        </div>
                    </div>
                ) : (
                    // COLLAPSED VIEW
                    <>
                        <div className={`font-bold text-base ${textColor}`}>{data.Subject_Code}</div>
                        <div className={`text-sm ${textColor} opacity-80`}>{data.Teacher_Code}</div>
                        <div className={`text-xs mt-2 italic ${textColor} opacity-60`}>{data.Type}</div>
                    </>
                )}
            </div>

            {/* 3. A backdrop that appears only when expanded. */}
            {isExpanded && (
                <div
                    onClick={handleClose}
                    className="fixed inset-0 z-10 bg-black/50 backdrop-blur-sm"
                ></div>
            )}
        </div>
    );
};

export default Grid;