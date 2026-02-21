// import { Search, Mic, X } from "lucide-react";
// import useSearch from "../../hooks/useSearch";



// const SearchBar = () => {

//   const {
//     value,             // input value
//     setValue,          // set input value
//     submitSearch,      // submit search
//     clearSearch,       // clear search
//     startVoiceSearch,  // start voice search
//   } = useSearch();

//   return (
//     <form
//       onSubmit={submitSearch} 
//       className="w-full mx-auto flex items-center rounded-2xl bg-shadow px-4 py-3"
//     >
//       <Search className="mr-3 text-white size-6" />

//       <input
//         type="text"
//         value={value}
//         onChange={(e) => setValue(e.target.value)} // update value on change
//         placeholder="Search movies, series, and more..."
//         aria-label="Search movies and series"
//         className="flex-grow bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm"
//       />

//       {/* clear search button */}

//       {value && ( // show only if there is a value
//         <button
//           type="button"    
//           onClick={clearSearch} 
//           aria-label="Clear search"
//           className="mx-2 text-gray-400 hover:text-white"
//         >
//           <X size={18} />
//         </button>
//       )}

      
//       <div className="h-5 w-0.5 bg-dark mx-2" />

//       {/*دکمه جستجوی صوتی*/}

//       <button
//         type="button"
//         onClick={startVoiceSearch}
//         aria-label="Voice search"
//         className="text-white hover:text-gray-300"
//       >
//         <Mic size={22} />
//       </button>

//     </form>
//   );
// };

// export default SearchBar;
