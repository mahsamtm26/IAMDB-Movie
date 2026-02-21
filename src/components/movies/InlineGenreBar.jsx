import { useState } from 'react';
import { useMovieContext } from '../../context/MovieContext';
import { useFetchGenres } from '../../hooks/useFetchGenres';  
import { useNavigate } from 'react-router-dom';             
import { motion, AnimatePresence } from 'framer-motion';     
import { ChevronDown, ChevronUp } from 'lucide-react';       


const InlineGenreBar = () => {

    // access to MovieContext
    const { state, dispatch } = useMovieContext();
    const { selectedGenreId } = state;

    // fetch genres using custom hook
    const { genres, loading } = useFetchGenres();

    const navigate = useNavigate();

    // state to control show more/less genres 
    const [showAll, setShowAll] = useState(false); 
    const DISPLAY_LIMIT = 4;

    // determine genres to display based on showAll state
    const genresToDisplay = showAll ? genres : genres.slice(0, DISPLAY_LIMIT);

   
    // handle genre click

    const handleGenreClick = (genreName) => {

            // update selected genre in context
        dispatch({ type: 'SET_GENRE', payload: genreName });

        //تغییر url
        if (genreName !== 'All') {
            navigate(`/?genre=${encodeURIComponent(genreName)}`); 
        } else {
            navigate('/');
        }
    };

    //  Skeleton Loading 
    if (loading) {
        return (
            <div className="flex justify-center gap-2 mt-5">
                {[1, 2, 3, 4].map(i => ( 
                    <div 
                        key={i} 
                        className="w-16 h-8 bg-white/5 rounded-lg animate-pulse" 
                    />
                ))}
            </div>
        );
    }
    
    // render genre buttons
    return (
        <div className="w-full mt-6">
            <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto px-4">

                <AnimatePresence mode="popLayout">
                    {genresToDisplay.map((genre) => {
                        const isActive = selectedGenreId === genre.name;

                        return (
                            <motion.button
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                key={genre.name}
                                onClick={() => handleGenreClick(genre.name)} // handle genre selection
                                className={`
                                    px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300
                                    ${isActive 
                                        ? 'bg-Accent text-white shadow-[0_0_20px_rgba(114,76,249,0.3)]' 
                                        : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white border border-white/5'}
                                `}
                            >
                                {genre.name}
                            </motion.button>
                        );
                    })}
                </AnimatePresence>

                {/* show more/less button */}
                {genres.length > DISPLAY_LIMIT && (
                    <motion.button
                        layout
                        onClick={() => setShowAll(!showAll)}
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-[#222C4F] text-Accent border border-Accent/20 hover:bg-Accent hover:text-white transition-all flex items-center gap-1"
                    >
                        {showAll ? ( 
                            <><ChevronUp size={14} /> Less</>
                        ) : (
                            <><ChevronDown size={14} /> More</>
                        )}
                    </motion.button>
                )}
            </div>
        </div>
    );
};

export default InlineGenreBar;
