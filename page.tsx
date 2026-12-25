
"use client";

import { useState } from "react";

export default function Home() {
  const [audio, setAudio] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function transcribeAudio() {
    if (!audio) {
      setStatus("Please select an audio file first.");
      return;
    }

    setLoading(true);
    setText("");
    setStatus("Loading AI model. First download may take time...");

    const audioUrl = URL.createObjectURL(audio);

    try {
      const { pipeline } = await import("@huggingface/transformers");

      const transcriber = await pipeline(
        "automatic-speech-recognition",
        "Xenova/whisper-tiny",
        { dtype: "q8" }
      );

      setStatus("Transcribing audio...");

      const result = await transcriber(audioUrl);

      setText(result.text || "No speech detected.");
      setStatus("Transcription completed!");
    } catch (error) {
      console.error(error);
      setStatus("Error. Please try a smaller audio file.");
    } finally {
      URL.revokeObjectURL(audioUrl);
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-2xl mx-auto py-10">
        <h1 className="text-3xl font-bold text-center">
          AI Video GPT Studio
        </h1>

        <p className="text-center text-slate-300 mt-3">
          AI Speech to Text
        </p>

        <section className="bg-slate-900 p-6 rounded-2xl mt-8">
          <h2 className="text-xl font-bold mb-4">
            Select Audio
          </h2>

          <input
            type="file"
            accept="audio/*"
            onChange={(e) => {
              setAudio(e.target.files?.[0] || null);
              setText("");
              setStatus("");
            }}
            className="w-full p-3 bg-slate-800 rounded-lg"
          />

          <button
            onClick={transcribeAudio}
            disabled={loading}
            className="w-full bg-blue-600 p-4 rounded-lg mt-6 font-bold disabled:opacity-50"
          >
            {loading ? "Please wait..." : "Convert Speech to Text"}
          </button>

          <p className="mt-4 text-yellow-300">{status}</p>

          {text && (
            <div className="mt-6 bg-slate-800 p-4 rounded-lg">
              <h3 className="font-bold mb-3">
                Transcribed Text
              </h3>
              <p className="whitespace-pre-wrap">{text}</p>
            </div>
          )}
        </section>

        <p className="text-xs text-slate-400 mt-6 text-center">
          The AI model runs in your browser. The first download
          may be large and processing may be slow on mobile.
          This first test accepts audio files, not video files.
        </p>
      </div>
    </main>
  );
}
