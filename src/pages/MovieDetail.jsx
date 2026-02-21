
import React, { useMemo, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Heart, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useFetchMovieDetail } from "../hooks/useFetchMovieDetails";
import { useMovieContext } from "../context/MovieContext";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ScoreChart from "../components/movies/ScoreChart";


const DetailRow = React.memo(({ label, value }) => (
  <div className="flex justify-between gap-6 py-3 px-4 border-b border-white/5">
    <span className="text-sm font-semibold min-w-[100px]">{label}</span>
    <span className="text-sm text-white/60 flex-1 text-right">{value || "N/A"}</span>
  </div>
));




const MetaBadge = ({ children }) => (
  <span className="px-4 py-1.5 bg-shadow rounded-lg text-xs flex items-center gap-2">
    {children}
  </span>
);


// animation variants

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const fadeDown = {
  hidden: { opacity: 0, y: -24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};


const MovieDetail = () => {
  const { slugId } = useParams(); //id from URL
  const navigate = useNavigate();
  const { state, dispatch } = useMovieContext();

  // ================= Momoize: استخراج ID فیلم =================
  const movieId = useMemo(() => slugId?.split("-").pop(), [slugId]);
  
  // ================= Fetch اطلاعات فیلم =================
  const { movie, loading, error } = useFetchMovieDetail(movieId);

  // ================= Momoize: پارس کردن JSON ریتینگ‌ها =================
  const { rtScore, metaScore } = useMemo(() => {
    if (!movie?.ratings) return { rtScore: "", metaScore: "" };
    try {
      const ratings = JSON.parse(movie.ratings || "[]");
      return {
        rtScore: ratings.find((r) => r.Source === "Rotten Tomatoes")?.Value || "",
        metaScore: ratings.find((r) => r.Source === "Metacritic")?.Value || "",
      };
    } catch {
      return { rtScore: "", metaScore: "" };
    }
  }, [movie?.ratings]);

  // ================= Momoize: بررسی وضعیت لایک =================
  const isLiked = useMemo(() => 
    state.likedMovieIds.includes(Number(movie?.id)), 
    [state.likedMovieIds, movie?.id]
  );

  // ================= Callback: تابع تغییر لایک =================
  const toggleLike = useCallback(() => {
    if (movie?.id) {
      dispatch({ type: "TOGGLE_LIKE", payload: Number(movie.id) });
    }
  }, [movie?.id, dispatch]);

  // ================= Handling Loading & Error =================
  if (loading) return <div className="min-h-screen bg-bg-dark pt-24"><LoadingSpinner /></div>;
  if (error) return <div className="min-h-screen bg-bg-dark pt-24 text-center text-red-500">{error}</div>;
  if (!movie) return <div className="min-h-screen bg-bg-dark pt-24 text-center text-gray-400">Movie not found</div>;

  const imdbScore = parseFloat(movie.imdb_rating) || 0;
  const backdrop = movie.images?.[0] || movie.poster;

  // ================= Render =================
  return (
    <div className="min-h-screen bg-bg-dark text-white relative">
      
      {/* ================= HEADER ================= */}
      <header
        className="relative h-[68vh] sm:h-[400px] bg-cover bg-center"
        style={{ backgroundImage: `url(${backdrop})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-bg-dark" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark/60 via-transparent to-bg-dark/60" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-6 flex justify-between">
          {/*  Back */}
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-Primary rounded-lg hover:text-Accent transition-all active:scale-95"
          >
            <ArrowLeft size={20}/>
          </button>

          {/* Like Button  */}
          <button onClick={toggleLike} className="hidden sm:block transition-transform active:scale-90">
            <Heart
              size={26}
              className={isLiked ? "text-Accent fill-Accent" : "text-white hover:text-Accent"}
            />
          </button>
        </div>
      </header>

      {/* ================= CONTENT ================= */}
      <main className="relative -mt-44 sm:-mt-50 max-w-6xl mx-auto px-4 sm:px-6"> 
        <div className="flex flex-col sm:flex-row gap-8 sm:gap-10">
          
          {/* ================= INFO ================= */}
          <motion.div
            variants={fadeDown}
            initial="hidden"
            animate="visible"
            className="flex-1 text-left order-1 sm:order-2"
          >
            <h1 className="text-5xl font-bold mb-2 tracking-tight">{movie.title}</h1>
            <p className="text-xs text-white/50 mb-4">{movie.genres?.join(" • ")}</p>
            <p className="text-sm text-white/70 leading-relaxed mb-4">{movie.plot}</p>

            {/* Badges */}
            <div className="flex flex-wrap sm:justify-start gap-3 mb-4">
              <MetaBadge>{movie.rated}</MetaBadge>
              <MetaBadge>{movie.year}</MetaBadge>
              <MetaBadge><Clock size={14} />{movie.runtime}</MetaBadge>
            </div>

            {/* Scores mobile */}
            <div className="flex sm:hidden justify-between items-center gap-8 mb-6">
              <div className="flex items-center gap-2">
                <ScoreChart voteAverage={imdbScore} />
                <div className="text-left">
                  <div className="font-bold text-sm">{movie.imdb_votes}</div>
                  <div className="text-xs text-gray-400 font-bold uppercase tracking-tighter">IMDb</div>
                </div>
              </div>
              <div className="text-xs text-white/60">
                {rtScore && <div>{rtScore} on Rotten Tomatoes</div>}
                {metaScore && <div>{metaScore} on Metacritic</div>}
              </div>
            </div>

            {/* Details desktop */}
            <section className="hidden sm:block">
              <h2 className="text-xl sm:text-2xl font-bold mb-4">Details</h2>
              <div className="rounded-xl overflow-hidden">
                <DetailRow label="Director" value={movie.director} />
                <DetailRow label="Writer" value={movie.writer} />
                <DetailRow label="Actors" value={movie.actors} />
                <DetailRow label="Country" value={movie.country} />
                <DetailRow label="Language" value={movie.language} />
                <DetailRow label="Awards" value={movie.awards} />
              </div>
            </section>
          </motion.div>

          {/* ================= POSTER ================= */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex-shrink-0 mx-auto sm:mx-0 order-2 sm:order-1"
          >
            <img
              src={movie.poster}
              alt={movie.title}
              loading="lazy"
              className="w-[406px] sm:w-[220px] rounded-2xl shadow-2xl object-cover object-top aspect-[2/3] sm:aspect-auto"
            />

            {/* Scores desktop */}
            <div className="hidden sm:flex flex-col items-center gap-4 mt-6">
              <div className="flex items-center gap-3">
                <ScoreChart voteAverage={imdbScore} />
                <div>
                  <div className="font-bold text-sm">{movie.imdb_votes}</div>
                  <div className="text-xs text-gray-400 font-bold tracking-tighter">ratings on IMDB</div>
                </div>
              </div>
              {(rtScore || metaScore) && (
                <div className="text-[13px] opacity-50 text-center w-full">
                  {rtScore && <span>{rtScore} on Rotten Tomatoes</span>}
                  {rtScore && metaScore && <br />}
                  {metaScore && <span>{metaScore} on Metacritic</span>}
                </div>
              )}
            </div>
          </motion.div>

          {/* ================= DETAILS mobile ================= */}
          <div className="sm:hidden order-3 w-full pb-20">
            <section>
              <h2 className="text-[28px] font-bold mb-4">Details</h2>
              <div className="rounded-xl overflow-hidden bg-bg-dark/40">
                <DetailRow label="Director" value={movie.director} />
                <DetailRow label="Writer" value={movie.writer} />
                <DetailRow label="Actors" value={movie.actors} />
                <DetailRow label="Country" value={movie.country} />
                <DetailRow label="Language" value={movie.language} />
                <DetailRow label="Awards" value={movie.awards} />
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* ================= Mobile Like Button ================= */}
      <div className="fixed bottom-0 left-0 right-0 sm:hidden z-50 p-5 bg-gradient-to-t from-bg-dark to-transparent">
        <button
          onClick={toggleLike}
          className={`w-full py-4 text-sm rounded-xl font-bold transition-all active:scale-95 ${
            isLiked ? "bg-Primary text-white shadow-inner opacity-90" : "bg-Accent text-white shadow-lg"
          }`}
        >
          {isLiked ? "Remove from Favorites" : "Add to Favorite"}
        </button>
      </div>
    </div>
  );
};

export default React.memo(MovieDetail);
