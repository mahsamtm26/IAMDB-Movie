import { useState, useEffect } from 'react';

const BASE_URL = 'https://moviesapi.codingfront.dev/api/v1'; // base URL for API

export const useFetchMovieDetail = (movieId) => { 
    const [movie, setMovie] = useState(null); // movie details
    const [loading, setLoading] = useState(true);    // loading state
    const [error, setError] = useState(null);// error state

    // fetch movie details when movieId changes
    useEffect(() => {
        if (!movieId) { // if no movieId provided
            setMovie(null);
            setLoading(false);
            return;
        }

        const fetchDetail = async () => {
            setLoading(true);
            setError(null);
            
            // Endpoint for fetching movie detail
            const url = `${BASE_URL}/movies/${movieId}`;
            
            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Failed to fetch movie detail. Status: ${response.status}`);
                }
                
                const result = await response.json();
                setMovie(result); // set fetched movie detail
                
            } catch (err) {
                setError(`Error fetching detail: ${err.message}`);
                setMovie(null);
            } finally {
                setLoading(false);
            }
        };

        fetchDetail();
        
    }, [movieId]);// re-run when movieId changes

    return { movie, loading, error }; 
};