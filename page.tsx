
"use client";

import { useState } from "react";

export default function Home() {
  const [video, setVideo] = useState<File | null>(null);
  const [language, setLanguage] = useState("Urdu");
  const [message, setMessage] = useState("");

  async function handleSubmit() {
    if (!video) {
      setMessage("Please select a video first.");
      return;
    }

    setMessage(
      "Video selected. AI backend is not connected yet."
    );
  }

  return (
    <main style={{
      minHeight: "100vh",
      background: "#101827",
      color: "white",
      padding: "30px",
      fontFamily: "Arial",
      textAlign: "center"
    }}>
      <h1>AI Video GPT Studio</h1>

      <p>Translate and dub videos with AI</p>

      <div style={{
        maxWidth: "500px",
        margin: "40px auto",
        padding: "25px",
        background: "#1e293b",
        borderRadius: "15px"
      }}>
        <h2>Upload Your Video</h2>

        <input
          type="file"
          accept="video/*"
          onChange={(e) =>
            setVideo(e.target.files?.[0] || null)
          }
        />

        <p>
          {video ? video.name : "No video selected"}
        </p>

        <h3>Select Target Language</h3>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{ padding: "12px", width: "100%" }}
        >
          <option>Urdu</option>
          <option>English</option>
          <option>Arabic</option>
          <option>Hindi</option>
          <option>French</option>
          <option>Spanish</option>
          <option>German</option>
          <option>Chinese</option>
          <option>Turkish</option>
        </select>

        <button
          onClick={handleSubmit}
          style={{
            marginTop: "25px",
            padding: "14px",
            width: "100%",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px"
          }}
        >
          Translate Video
        </button>

        <p>{message}</p>
      </div>
    </main>
  );
}
