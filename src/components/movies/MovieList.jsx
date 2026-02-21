


// import MovieCard from './MovieCard';

// // پارامتر listDesign اضافه شد
// const MovieList = ({ movies, listDesign = false }) => { 
//   if (!movies || movies.length === 0) {
//     return null; 
//   }

//   // اگر حالت List فعال باشد، از طرح‌بندی فلکس یا گرید ۱ ستونه استفاده کن
//  if (listDesign) {
//     return (
//         <div className="flex flex-col space-y-4">
//             {movies.map((movie) => (
//                 <MovieCard key={movie.id} movie={movie} isListItem={true} /> 
//             ))}
//         </div>
//     );
//   }

//   // حالت پیش‌فرض (نمایش Grid)
//   return (
//     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
//       {movies.map((movie) => (
//         <MovieCard key={movie.id} movie={movie} isListItem={false} />
//       ))}
//     </div>
//   );
// };

export default MovieList;