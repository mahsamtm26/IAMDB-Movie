import React, { createContext, useReducer, useContext, useEffect, useMemo } from 'react';


//local storage key for liked movies
const LOCAL_STORAGE_KEY = 'likedMovies';

// initial state function to load from local storage
const getInitialState = () => {
    try {
        // load liked movies from local storage
        const storedLikes = localStorage.getItem(LOCAL_STORAGE_KEY);

        // parse stored likes or default to empty array
        const initialLikes = storedLikes ? JSON.parse(storedLikes).map(Number) : [];

        return {
            movies: [],              // movie list
            selectedGenreId: 'All',  // selected genre
            searchTerm: '',          // search term
            loading: false,          // loading state
            error: null,             // error message
            currentPage: 1,          // current page
            likedMovieIds: initialLikes, // array of liked movie IDs
            hasMore: false,          // more pages available
        };
    } catch (e) {
        console.error("Error loading state from Local Storage:", e);
        // fallback initial state
        return {
            movies: [],
            selectedGenreId: 'All',
            searchTerm: '',
            loading: false,
            error: null,
            currentPage: 1,
            likedMovieIds: [],
            hasMore: false,
        };
    }
};

// 2. Reducer function

const movieReducer = (state, action) => {
    switch (action.type) { //action types

        //change search term
        case 'SET_SEARCH_TERM':
            if (state.searchTerm === action.payload) return state;
            return { 
                ...state, // keep existing state
                movies: [], 
                currentPage: 1, // reset to first page
                hasMore: false, 
                error: null, 
                searchTerm: action.payload // update search term
            };

        // change selected genre
        case 'SET_GENRE':
            if (state.selectedGenreId === action.payload) return state;
            return { 
                ...state, 
                movies: [], 
                currentPage: 1, 
                hasMore: false, 
                error: null, 
                selectedGenreId: action.payload 
            };

        // change loading state
        case 'SET_LOADING':
            return { ...state, loading: action.payload };

        // set error message
        case 'SET_ERROR':
            return { ...state, error: action.payload, loading: false };

        // set movies list
        case 'SET_MOVIES': {
            const { data: newMovies, metadata } = action.payload;

            // page info
            const hasMoreData = metadata ? metadata.current_page < metadata.page_count : false;

            // no movies found
            if (!newMovies || newMovies.length === 0) {
                return {
                    ...state,
                    loading: false,
                    hasMore: false,
                    movies: state.currentPage === 1 ? [] : state.movies,
                };
            }

            return {
                ...state,
                movies: newMovies, 
                loading: false,
                error: null,
                hasMore: hasMoreData,
            };
        }

        // page change
        case 'SET_PAGE':
            if (state.currentPage === action.payload) return state;
            return {
                ...state,
                movies: [],         // clear current movies
                currentPage: action.payload,
                loading: true,
                hasMore: false,
            };

        // toggle like/unlike movie
        case 'TOGGLE_LIKE': {
            const movieId = Number(action.payload); 
            const isLiked = state.likedMovieIds.includes(movieId);

            const newLikedMovieIds = isLiked
                ? state.likedMovieIds.filter(id => id !== movieId)
                : [...state.likedMovieIds, movieId];             

            return { ...state, likedMovieIds: newLikedMovieIds };
        }

        // reset state to initial
        case 'RESET_STATE':
            return getInitialState();

        default:
            return state;
    }
};


// 3. Context Creation

const MovieContext = createContext(null);


// 4. Provider Component

export const MovieProvider = ({ children }) => {

    const [state, dispatch] = useReducer(movieReducer, null, getInitialState);

    //local storage sync for liked movies
    useEffect(() => {
        try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state.likedMovieIds));
        } catch (e) {
            console.error("Failed to save likes", e);
        }
    }, [state.likedMovieIds]);

    // memoize context value to prevent unnecessary re-renders
    const value = useMemo(() => ({ state, dispatch }), [state]);

    return (
        <MovieContext.Provider value={value}>
            {children}
        </MovieContext.Provider>
    );
};

export const useMovieContext = () => {
    const context = useContext(MovieContext);
    if (!context) throw new Error('useMovieContext must be used within a MovieProvider');
    return context;
};
