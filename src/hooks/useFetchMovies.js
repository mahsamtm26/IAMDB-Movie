import { useState, useEffect } from 'react';

const BASE_URL = 'https://moviesapi.codingfront.dev/api/v1'; //base URL for API
const LIMIT = 10; // number of items per page


export const useFetchMovies = (genreName, searchTerm, currentPage, hasMore) => { 
    const [fullResponse, setFullResponse] = useState({ data: [], metadata: null }); 
    const [loading, setLoading] = useState(false); 
    const [error, setError] = useState(null);      

    // useEffect to fetch movies when genreName, searchTerm, or currentPage changes

    useEffect(() => {

        // 1. fetch nothing if in default state
        const isDefaultState = !searchTerm.trim() && genreName === 'All';
        if (isDefaultState) {
             setLoading(false);
             setFullResponse({ data: [], metadata: null });
             setError(null);
             return;
        }

        // 2. AbortController for canceling fetch requests
        const controller = new AbortController();
        const signal = controller.signal;

        // 3. Async function to fetch movies
        const fetchMovies = async () => {
            setLoading(true);
            setError(null);
            
            let url = '';
            const paginationParams = `?page=${currentPage}&limit=${LIMIT}`; // pagination query params
            
            // search term takes precedence
            if (searchTerm.trim()) {
                const queryParams = `${paginationParams}&q=${encodeURIComponent(searchTerm)}`;
                url = `${BASE_URL}/movies${queryParams}`;
            } 
            // then filter by genre if not 'All'
            else if (genreName && genreName !== 'All') {
                url = `${BASE_URL}/genres/${encodeURIComponent(genreName)}/movies${paginationParams}`;
            } 

            // url check
            if (!url) return;

            try {
                const response = await fetch(url, { signal });
                
                if (!response.ok) {
                    throw new Error(`Server error: ${response.status}`);
                }
                
                const result = await response.json();
                setFullResponse(result); //data and metadata
                
            } catch (err) {
               
                if (err.name === 'AbortError') return;

                setError(`Network error: ${err.message}`);
                setFullResponse({ data: [], metadata: null });
            } finally {
                setLoading(false);
            }
        };

      
        fetchMovies();

        // Cleanup function: abort fetch on unmount or param change
        return () => controller.abort();
        
    }, [genreName, searchTerm, currentPage]); 
    return { 
        data: fullResponse.data || [], 
        metadata: fullResponse.metadata,
        loading, 
        error 
    }; 
};
