export default function VoiceInput({ setInput }) {

  const startVoice = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      setInput(event.results[0][0].transcript);
    };

    recognition.start();
  };

  return (
    <button
      onClick={startVoice}
      className="bg-pink-500 text-white px-3 py-1 rounded"
    >
      🎤 Speak
    </button>
  );
}