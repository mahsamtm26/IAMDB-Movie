import React, { useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';


const PaginationButtons = ({
    currentPage,
    totalPages,
    onNext,
    onPrev
}) => {
    const handleInteraction = useCallback((action) => {

        if (window.navigator.vibrate) {
            window.navigator.vibrate(10);
        }

        action();

    }, []);

   
    if (!totalPages || totalPages <= 1) return null;

   
    return (
        <div className="flex justify-center items-center gap-4">

            {/* prev btn */}
            <button
        
                onClick={() => handleInteraction(onPrev)}

                // disable if on page 1
                disabled={currentPage === 1}

                className={`group flex items-center gap-2 py-2.5 px-5 rounded-2xl transition-all duration-300 backdrop-blur-md border ${
                    currentPage === 1
                        ? 'bg-white/5 border-white/10 text-gray-600 cursor-not-allowed'
                        : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/30 hover:text-white hover:-translate-x-1'
                }`}
            >
                <ChevronLeft
                    size={14}
                    className="transition-transform group-hover:-translate-x-1"
                />

                <span className="font-medium uppercase text-[11px] tracking-wider">
                    Prev
                </span>
            </button>

            {/*show current page / total pages */}
            <div className="relative group flex items-center bg-gray-950/40 backdrop-blur-2xl border border-white/10 px-6 py-2.5 rounded-2xl shadow-2xl overflow-hidden">

                
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full duration-1000 transition-transform" />

                <span className="text-gray-500 text-[9px] tracking-[0.3em] mr-4 font-bold">
                    Page
                </span>

                {/* current page */}
                <span className="text-white font-black text-sm tabular-nums drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
                    {currentPage}
                </span>

                
                <div className="h-5 w-[1px] bg-white/10 mx-5 border-l border-white/5"></div>

                {/* total pages */}
                <span className="text-gray-500 font-medium tabular-nums text-sm">
                    {totalPages}
                </span>
            </div>

            {/* next button */}
            <button
                
                onClick={() => handleInteraction(onNext)}

                // disable if on last page
                disabled={currentPage >= totalPages}

                
                className={`group flex items-center gap-2 py-2.5 px-5 rounded-2xl transition-all duration-300 backdrop-blur-md border ${
                    currentPage >= totalPages
                        ? 'bg-white/5 border-white/10 text-gray-600 cursor-not-allowed'
                        
                        : 'bg-Accent/10 border-Accent/20 text-Accent hover:bg-Accent/20 hover:border-Accent/40 hover:translate-x-1 shadow-[0_0_30px_rgba(220,38,38,0.1)]'
                }`}
            >
                <span className="font-bold uppercase text-[11px] tracking-wider">
                    Next
                </span>

                
                <ChevronRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                />
            </button>

        </div>
    );
};

export default React.memo(PaginationButtons);
