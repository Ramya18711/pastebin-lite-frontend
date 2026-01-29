import React, { useState } from "react";
import axios from "axios";
import { BrowserRouter, Routes, Route, useParams } from "react-router-dom";

function CreatePaste() {
  const [text, setText] = useState("");
  const [link, setLink] = useState("");

  const handleSubmit = async () => {
    try {
      const res = await axios.post(
        "https://pastebin-lite-backend-7ny5.onrender.com/api/pastes",
        { content: text },
        { headers: { "Content-Type": "application/json" } } 
      );
      setLink(res.data.url);
    } catch (err) {
      alert("Error creating paste");
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Pastebin-Lite</h2>
      <textarea
        rows="6"
        cols="60"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your text here..."
      />
      <br />
      <button onClick={handleSubmit}>Create Paste</button>
      {link && (
        <p>
          Shareable Link: <a href={link}>{link}</a>
        </p>
      )}
    </div>
  );
}

function ViewPaste() {
  const { id } = useParams();
  const [paste, setPaste] = useState("");
  const [error, setError] = useState("");

  React.useEffect(() => {
    axios
      .get(`https://pastebin-lite-backend-7ny5.onrender.com/api/pastes/${id}`)
      .then((res) => setPaste(res.data.content))
      .catch(() => setError("Paste not found"));
  }, [id]);

  return (
    <div style={{ padding: 20 }}>
      {error ? <p style={{ color: "red" }}>{error}</p> : <pre>{paste}</pre>}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CreatePaste />} />
        <Route path="/p/:id" element={<ViewPaste />} />
      </Routes>
    </BrowserRouter>
  );
}
