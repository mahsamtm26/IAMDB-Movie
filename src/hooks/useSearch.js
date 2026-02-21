import { useState, useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useMovieContext } from "../context/MovieContext";


const useSearch = () => {

  const { dispatch } = useMovieContext();


  const navigate = useNavigate();

  const location = useLocation();


  const [value, setValue] = useState("");       
  const [isListening, setIsListening] = useState(false); 

//context sync when URL changes
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get("q") || "";
    setValue(q);
  }, [location.search]);


  //Submit

  const submitSearch = useCallback( //callback to memoize
    (e) => {

      if (e) e.preventDefault();

      const term = value.trim();
      //clear search if input is empty
      if (!term) {
        dispatch({ type: "SET_SEARCH_TERM", payload: "" });
        navigate("/");
        return;
      }

      // set search term in context
      dispatch({ type: "SET_SEARCH_TERM", payload: term });

      // update URL
      navigate(`/?q=${encodeURIComponent(term)}`);
    },
    [value, dispatch, navigate]
  );


  //Clear Search

  const clearSearch = useCallback(() => {
    setValue("");                       
    dispatch({ type: "SET_SEARCH_TERM", payload: "" }); 
    navigate("/");                      
  }, [dispatch, navigate]);


  const startVoiceSearch = useCallback(() => {

  
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";


  
    recognition.onstart = () => setIsListening(true);


    recognition.onresult = (event) => {

      const transcript = event.results[0][0].transcript;


      setValue(transcript);


      dispatch({ type: "SET_SEARCH_TERM", payload: transcript });

      navigate(`/?q=${encodeURIComponent(transcript)}`);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognition.start();

  }, [dispatch, navigate]);


  return {
    value,           
    setValue,        
    submitSearch,     
    clearSearch,      
    startVoiceSearch, 
    isListening,     
  };
};

export default useSearch;
