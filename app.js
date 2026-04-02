import React, { useState } from "react";
import axios from "axios";

const API = "https://myvoicemg.onrender.com";

function App() {
  const [audioURL, setAudioURL] = useState("");
  const [result, setResult] = useState(null);

  let mediaRecorder;
  let chunks = [];

  const start = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mediaRecorder = new MediaRecorder(stream);

    mediaRecorder.start();
    chunks = [];

    mediaRecorder.ondataavailable = e => chunks.push(e.data);

    mediaRecorder.onstop = async () => {
      const blob = new Blob(chunks);
      const url = URL.createObjectURL(blob);
      setAudioURL(url);

      const form = new FormData();
      form.append("file", blob);

      const res = await axios.post(`${API}/analyze`, form);
      setResult(res.data);
    };
  };

  const stop = () => mediaRecorder.stop();

  return (
    <div style={{ textAlign: "center", padding: 20 }}>
      <h1>VoiceMG</h1>

      <button onClick={start}>🎤 Start</button>
      <button onClick={stop}>⏹ Stop</button>

      {audioURL && <audio src={audioURL} controls />}

      {result && (
        <div>
          <h3>Results</h3>
          <p>MG Probability: {(result.mg_probability * 100).toFixed(1)}%</p>
          <p>Fatigue: {result.fatigue_index.toFixed(2)}</p>
        </div>
      )}
    </div>
  );
}

export default App;
