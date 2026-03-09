import { useState } from "react";

export default function ApiKeyModal({ setApiKey }) {
  const [key, setKey] = useState("");

  const handleSave = () => {
    localStorage.setItem("groq_key", key);
    setApiKey(key);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-96">
        <h2 className="text-xl font-bold mb-3">Enter Groq API Key</h2>

        <input
          type="password"
          className="border p-2 w-full rounded"
          placeholder="gsk-..."
          value={key}
          onChange={(e) => setKey(e.target.value)}
        />

        <button
          onClick={handleSave}
          className="mt-4 bg-purple-600 text-white px-4 py-2 rounded w-full"
        >
          Save Key
        </button>
      </div>
    </div>
  );
}