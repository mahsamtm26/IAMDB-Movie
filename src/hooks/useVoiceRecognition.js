import { useState, useCallback } from 'react';

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

const useVoiceRecognition = (onResult) => {
  const [isListening, setIsListening] = useState(false);

  const startListening = useCallback(() => {
    if (!SpeechRecognition) {
      alert("Browser doesn't support Voice Search");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false; 

    recognition.onstart = () => setIsListening(true);
    
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      if (onResult) onResult(transcript);
      setIsListening(false);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognition.start();
  }, [onResult]);

  return { isListening, startListening };
};

export default useVoiceRecognition;