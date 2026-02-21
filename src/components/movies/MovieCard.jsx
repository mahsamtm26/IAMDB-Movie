import React, { useCallback, useMemo } from 'react';
import { Heart, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMovieContext } from '../../context/MovieContext';


const MovieCard = ({ movie }) => {
    const navigate = useNavigate();
    const { state, dispatch } = useMovieContext();

    // like

    const isLiked = useMemo(() => 
        state.likedMovieIds.includes(movie.id), 
        [state.likedMovieIds, movie.id]
    );

    // like function

    const handleToggleLike = useCallback((e) => {
        e.stopPropagation();
        dispatch({ type: 'TOGGLE_LIKE', payload: movie.id });
    }, [movie.id, dispatch]);

    // go to movie detail

    const handleClick = useCallback(() => {
        const slug = movie.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        const slugId = `${slug}-${movie.id}`;
        navigate(`/movie/${slugId}`);
    }, [movie.id, movie.title, navigate]);

    return (
        <div 
            className="flex justify-center items-start py-5 transition duration-300 cursor-pointer"
            onClick={handleClick}
        >

            <img 
                src={movie.poster} 
                alt={movie.title} 
                loading="lazy" 
                className="size-[122px] sm:size-[137px] object-cover object-center rounded-[18px] shadow-md flex-shrink-0"
            />

            {/* title */}
            <div className="flex-grow pl-5">
                <h3 className="text-2xl md:text-[28px] font-bold text-white leading-snug">
                    {movie.title}
                </h3>
                
                {/* genres */}
                <p className="text-xs text-white font-light opacity-40 mb-2">
                    {movie.genres?.join(', ') || 'N/A'}
                </p>
                
                {/* info */}
                <div className="flex items-center flex-wrap text-sm font-normal text-white opacity-80 space-x-2">
                    <span>{movie.year || '----'}</span>
                    <span className="text-Primary">•</span>
                    <span>{movie.country || 'N/A'}</span>
                    <span className="text-Primary">•</span>
                    
                    {/* IMDB */}
                    <div className="flex items-center text-Yellow text-base font-normal">
                        <Star size={14} className="ml-0.5 fill-Yellow" />
                        <span>{movie.imdb_rating || 'N/A'}</span>
                    </div>
                </div>
            </div>
            
           {/* like btm */}
            <div>
                <button onClick={handleToggleLike} aria-label="Toggle like">
                    <Heart 
                        size={24} 
                        className={`transition mt-2 ${isLiked ? 'text-Accent fill-Accent' : 'text-gray-400 hover:text-Accent'}`} 
                    />
                </button>
            </div>
        </div>
    );
};


export default React.memo(MovieCard);
