import { Search, Mic, X } from "lucide-react";
import useSearch from "../../hooks/useSearch";


const SearchBar = () => {

  const { 
    value,            // input value
    setValue,         // set input value
    submitSearch,     // submit search function
    clearSearch,      // clear search function
    startVoiceSearch, // start voice search function
    isListening       // is voice search active
  } = useSearch();

  return (
    <form
      onSubmit={submitSearch} //event submit search
      className="w-full mx-auto flex items-center rounded-2xl bg-[#222C4F] px-4 py-3"
    >
      <Search className="mr-3 text-white size-6 opacity-50" />

      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={isListening ? "Listening..." : "Search movies, series, and more..."}
        className="flex-grow bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm"
      />

      {/* clear button */}
      {value && !isListening && ( //show clear button only when there is input value and not listening
        <button type="button" onClick={clearSearch} className="mx-2 text-gray-400 hover:text-white">
          <X size={18} />
        </button>
      )}

      
      <div className="h-5 w-0.5 bg-dark mx-2" />

      {/* Voice Search Button */}
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault(); 
          startVoiceSearch();
        }}
      
        style={{ color: isListening ? '#724CF9' : 'white' }}
        className={`transition-all duration-300 outline-none p-1 ${
          isListening ? "animate-pulse scale-125" : "hover:text-Accent"
        }`}
      >
        <Mic 
          size={22} 
          style={{ stroke: isListening ? '#724CF9' : 'currentColor' }}// change color when listening
        />
      </button>
    </form>
  );
};

export default SearchBar;
