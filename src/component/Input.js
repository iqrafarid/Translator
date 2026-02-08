import React, { useState } from "react";

export default function Input({ apiKey }) {
  const languages = [
  { code: "hi", name: "Hindi" },
  { code: "fr", name: "French" },
  { code: "es", name: "Spanish" },
  { code: "de", name: "German" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "zh", name: "Chinese (Simplified)" },
  { code: "ar", name: "Arabic" },
  { code: "bn", name: "Bengali" },
  { code: "ta", name: "Tamil" },
  { code: "te", name: "Telugu" },
  { code: "mr", name: "Marathi" },
  { code: "ur", name: "Urdu" },
  { code: "tr", name: "Turkish" },
  { code: "nl", name: "Dutch" },
  { code: "pl", name: "Polish" }
];

  const [text, setText] = useState("");
  const [selected, setSelected] = useState("hi");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const translate = async () => {
    if (!text) return;

    setError("");
    setOutput("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://google-translator9.p.rapidapi.com/v2",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-rapidapi-key": apiKey,
            "x-rapidapi-host": "google-translator9.p.rapidapi.com"
          },
          body: JSON.stringify({
            q: text,
            source: "en",
            target: selected,
            format: "text"
          })
        }
      );

      const result = await response.json();

      if (result?.data?.translations) {
        setOutput(result.data.translations[0].translatedText);
      } else {
        setError("Translation failed. API limit or key issue.");
      }
    } catch (err) {
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

        <h1 className="text-2xl font-bold text-center mb-6">
           Text Translator
        </h1>

        
        <textarea
          className="w-full border rounded-lg p-3 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
          rows="4"
          placeholder="Enter English text..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        
        <select
          className="w-full border rounded-lg p-3 mb-4 bg-white"
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>

       
        <button
          onClick={translate}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          {loading ? "Translating..." : "Translate"}
        </button>

       
        {output && (
          <div className="mt-5 p-4 bg-green-50 border border-green-200 rounded-lg">
            <h2 className="font-semibold mb-1">Output</h2>
            <p>{output}</p>
          </div>
        )}

        
        {error && (
          <p className="mt-4 text-red-600 text-center">{error}</p>
        )}

      </div>
    </div>
  );
}
