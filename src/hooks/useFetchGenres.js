import { useState, useEffect } from 'react';

const BASE_URL = 'https://moviesapi.codingfront.dev/api/v1'; // base URL for API


export const useFetchGenres = () => {
    const [genres, setGenres] = useState([]);      // list of genres
    const [loading, setLoading] = useState(false); // loading state
    const [error, setError] = useState(null);      // error state


    useEffect(() => {
        const fetchGenres = async () => {
            setLoading(true);   // start loading
            setError(null);     // reset error

            // Endpoint for fetching genres
            const url = `${BASE_URL}/genres`;

            try {
                const response = await fetch(url);
                if (!response.ok) {
                    throw new Error(`Failed to fetch genres. Status: ${response.status}`);
                }
                const result = await response.json();
                
                setGenres([ ...result ]); // set fetched genres
            } catch (err) {
                setError(`Error loading genre list: ${err.message}`);
                setGenres([]);
            } finally {
                setLoading(false);
            }
        };

        fetchGenres();
    }, []); // run once on mount

    return { genres, loading, error };
};
