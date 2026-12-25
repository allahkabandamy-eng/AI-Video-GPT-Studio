
"use client";

import { useState } from "react";

export default function Home() {
  const [video, setVideo] = useState<File | null>(null);
  const [language, setLanguage] = useState("Urdu");
  const [message, setMessage] = useState("");

  return (
    <main style={{
      minHeight: "100vh",
      background: "#101827",
      color: "white",
      padding: "30px 16px",
      fontFamily: "Arial",
      textAlign: "center"
    }}>
      <h1>AI Video Dubbing Studio</h1>
      <p>Translate and dub your videos with AI</p>

      <div style={{
        maxWidth: "500px",
        margin: "30px auto",
        padding: "25px",
        background: "#1e293b",
        borderRadius: "16px"
      }}>
        <h2>Upload Your Video</h2>

        <input
          type="file"
          accept="video/*"
          onChange={(e) => {
            setVideo(e.target.files?.[0] || null);
            setMessage("");
          }}
        />

        {video && (
          <div style={{ marginTop: "20px" }}>
            <p>Selected: {video.name}</p>
            <video
              controls
              style={{ width: "100%", borderRadius: "10px" }}
              src={URL.createObjectURL(video)}
            />
          </div>
        )}

        <h3>Select Target Language</h3>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{
            padding: "12px",
            width: "100%",
            borderRadius: "8px"
          }}
        >
          <option>Urdu</option>
          <option>English</option>
          <option>Hindi</option>
          <option>Arabic</option>
          <option>French</option>
          <option>Spanish</option>
          <option>Chinese</option>
          <option>German</option>
        </select>

        <button
          onClick={() => {
            if (!video) {
              setMessage("Please upload a video first.");
              return;
            }

            setMessage(
              "Video selected! AI translation backend is not connected yet."
            );
          }}
          style={{
            marginTop: "25px",
            padding: "15px",
            width: "100%",
            background: "#7c3aed",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "16px",
            fontWeight: "bold"
          }}
        >
          Translate Video
        </button>

        {message && <p>{message}</p>}
      </div>
    </main>
  );
}
