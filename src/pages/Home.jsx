import React, { useEffect, useRef, useCallback, useMemo } from "react";
import { ChevronLeft } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMovieContext } from "../context/MovieContext";
import { useFetchMovies } from "../hooks/useFetchMovies";
import MovieCard from "../components/movies/MovieCard";
import MovieCardSkeleton from "../components/movies/MovieCardSkeleton";
// import SearchBar from "../components/common/SearchBar";
import SearchBar from "../components/movies/SearchBar"; 
import InlineGenreBar from "../components/movies/InlineGenreBar";
import PaginationButtons from "../components/common/PaginationButtons";
import LoadingSpinner from "../components/common/LoadingSpinner";


const Home = () => {


  const { state, dispatch } = useMovieContext();

  // state destructuring
  const {
    selectedGenreId,
    searchTerm,
    loading,
    error,
    movies,
    currentPage,
    hasMore,
  } = state;


  const navigate = useNavigate();

  // url search params
  const [searchParams] = useSearchParams();

  //smooth scroll reference
  const moviesListRef = useRef(null);


  useEffect(() => {
    // read search term from URL
    const query = searchParams.get("q") || "";

    // read selected genre from URL
    const genre = searchParams.get("genre") || "All";

    // if search term changed, update it in context
    if (searchTerm !== query) {
      dispatch({ type: "SET_SEARCH_TERM", payload: query });
    }

    // if selected genre changed, update it in context
    if (selectedGenreId !== genre) {
      dispatch({ type: "SET_GENRE", payload: genre });
    }
  }, [searchParams, dispatch, searchTerm, selectedGenreId]);


  // 2. useFetchMovies hook to get movies data


  const {
    data: fetchedMovies,
    metadata: fetchedMetadata,
    loading: hookLoading,
    error: hookError,
  } = useFetchMovies(
    selectedGenreId,
    searchTerm,
    currentPage,
    hasMore
  );

  // =====================================================
  // 3. connect hook data to context
  // =====================================================
  useEffect(() => {

  
    if (hookError) {
      dispatch({ type: "SET_ERROR", payload: hookError });

    } else if (!hookLoading && (fetchedMovies || fetchedMetadata)) {
      dispatch({
        type: "SET_MOVIES",
        payload: {
          data: fetchedMovies,
          metadata: fetchedMetadata
        },
      });
    }
    if (loading !== hookLoading) {
      dispatch({ type: "SET_LOADING", payload: hookLoading });
    }

  }, [
    fetchedMovies,
    fetchedMetadata,
    hookLoading,
    hookError,
    dispatch,
    loading
  ]);


  // 4. Smooth Scroll to Top on Page Change

  useEffect(() => {
    
    if (currentPage > 1 && moviesListRef.current) {
      const targetPosition = moviesListRef.current.offsetTop - 100;
      const startPosition = window.pageYOffset;
      const distance = targetPosition - startPosition;
      const duration = 800;
      let start = null;

      const step = (timestamp) => {
        if (!start) start = timestamp;

        const progress = timestamp - start;
        const percentage = Math.min(progress / duration, 1);

        const ease =
          percentage < 0.5
            ? 2 * percentage * percentage
            : -1 + (4 - 2 * percentage) * percentage;

        window.scrollTo(
          0,
          startPosition + distance * ease
        );

        if (progress < duration) {
          window.requestAnimationFrame(step);
        }
      };
      const timer = setTimeout(() => {
        window.requestAnimationFrame(step);
      }, 50);

      return () => clearTimeout(timer);
    }
  }, [currentPage]);


  // 5. pagination handlers
  const goToNextPage = useCallback(() => {
    if (
      fetchedMetadata &&
      currentPage < fetchedMetadata.page_count
    ) {
      dispatch({
        type: "SET_PAGE",
        payload: currentPage + 1
      });
    }
  }, [fetchedMetadata, currentPage, dispatch]);

  const goToPreviousPage = useCallback(() => {
    if (currentPage > 1) {
      dispatch({
        type: "SET_PAGE",
        payload: currentPage - 1
      });
    }
  }, [currentPage, dispatch]);


  // 6. check if in default state

  const isDefaultState = useMemo(
    () =>
      !searchTerm.trim() &&
      selectedGenreId === "All" &&
      movies.length === 0 &&
      !loading,
    [searchTerm, selectedGenreId, movies.length, loading]
  );


  if (error && !loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <p className="text-red-500 text-lg font-semibold mb-4">
          {error}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2 bg-Primary rounded-xl text-sm font-bold hover:bg-opacity-80 transition"
        >
          Try Again
        </button>
      </div>
    );
  }


  return (
    <div className="min-h-screen text-white pt-10 pb-20">

      {/*if default state */}
      {isDefaultState ? (

        /* ---------- Welcome View ---------- */
        <div className="mx-auto w-full flex flex-col max-w-[920px] items-center justify-center h-[80vh]">
          <h1 className="text-8xl md:text-[140px] font-black mb-4 md:mb-8 tracking-tighter">
            IAMDb
          </h1>

          <div className="px-4 w-full">
            <SearchBar />
          </div>

          <div className="mt-4 w-full max-w-2xl">
            <InlineGenreBar />
          </div>
        </div>

      ) : (

        /* ---------- Results View ---------- */
        <div className="max-w-[920px] mx-auto px-4">

          {/* results */}
          <div ref={moviesListRef} className="pt-2">
            <div className="flex items-center justify-between mb-6">

              {/* back button */}
              <button
                onClick={() => navigate("/")}
                className="text-white hover:text-Accent transition active:scale-90"
              >
                <ChevronLeft
                  size={20}
                  className="bg-Primary rounded-lg size-8 p-1.5"
                />
              </button>

              {/* title and description */}
              <div className="flex-grow text-center">
                <h2 className="text-lg font-bold uppercase">
                  Results
                </h2>
                <p className="text-xs opacity-40">
                  {searchTerm.trim() ? (
                    <>Search for "<b>{searchTerm}</b>"</>
                  ) : (
                    <>Genre: "<b>{selectedGenreId}</b>"</>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* search bar */}
          <div className="mb-8">
            <SearchBar />
          </div>

          {/* movie list */}
          <div className="flex flex-col divide-y divide-white/10 min-h-[500px]">

            {/* skeleton loading */}
            {loading && movies.length === 0 ? (
              Array.from({ length: 10 }).map((_, i) => (
                <MovieCardSkeleton key={i} />
              ))
            ) : (
              movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))
            )}
          </div>

          
          <div className="mt-10 mb-20 flex flex-col items-center gap-6">

            {/* loading spinner */}
            {loading && movies.length > 0 && <LoadingSpinner />}

            {/* no results */}
            {!loading && movies.length === 0 && !error && (
              <div className="text-center py-20">
                <p className="text-gray-500 text-lg">
                  No results found.
                </p>
                <p className="text-gray-600 text-sm mt-1">
                  Try adjusting your search or filters.
                </p>
              </div>
            )}

            {/* pagination buttons */}
            {movies.length > 0 &&
              fetchedMetadata?.page_count > 1 && (
                <PaginationButtons
                  currentPage={currentPage}
                  totalPages={fetchedMetadata.page_count}
                  onNext={goToNextPage}
                  onPrev={goToPreviousPage}
                />
              )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
