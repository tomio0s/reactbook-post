import { useState } from "react";
import "./App.css";

export default function App() {
  const [likes, setLikes] = useState(0);
  const [funny, setFunny] = useState(0);
  const [wow, setWow] = useState(0);
  const [pulse, setPulse] = useState("");

  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [comments, setComments] = useState([]);

  const MAX = 40;

  function handleReact(kind) {
    if (kind === "like") setLikes((v) => v + 1);
    if (kind === "funny") setFunny((v) => v + 1);
    if (kind === "wow") setWow((v) => v + 1);
    setPulse(kind);
    setTimeout(() => setPulse(""), 220);
  }

  function handleComment() {
    const text = input.trim();
    if (!text) return setError("El comentario no puede estar vacío.");
    if (text.length > MAX) return setError(`Máximo ${MAX} caracteres.`);
    setComments((prev) => [text, ...prev]);
    setInput("");
    setError("");
  }

  return (
    <div className="card">
      <div className="header">
        <div className="avatar">TB</div>
        <div>
          <div className="name">Tomi • Reactbook</div>
          <div className="time">hoy, 21:10</div>
        </div>
      </div>

      <img
        className="img"
        src="https://assets.goal.com/images/v3/blteb6a626f1944cff2/25aac47d0e0ea608c351da5c62281d3f17a4ffed.jpg?auto=webp&format=pjpg&width=3840&quality=60"
        alt="post"
      />

      <div className="text">
        ¡Mi primer post en Reactbook! Probando reacciones y comentarios con <code>useState</code>.
      </div>

      <div className="reactions">
        <button className={`react ${pulse === "like" ? "pulse" : ""}`} onClick={() => handleReact("like")}>
          ❤️ <span className="count">{likes}</span>
        </button>
        <button className={`react ${pulse === "funny" ? "pulse" : ""}`} onClick={() => handleReact("funny")}>
          😂 <span className="count">{funny}</span>
        </button>
        <button className={`react ${pulse === "wow" ? "pulse" : ""}`} onClick={() => handleReact("wow")}>
          😲 <span className="count">{wow}</span>
        </button>
      </div>

      <div className="form">
        <input
          type="text"
          placeholder="Escribí un comentario (máx. 40)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button className="send" onClick={handleComment}>Comentar</button>
      </div>

      <div className="error">{error}</div>

      <div className="comments">
        {comments.map((c, i) => (
          <div key={i} className="comment">{c}</div>
        ))}
      </div>

      <div className="footer">Hecho con React + useState • Clase 21 GT</div>
    </div>
  );
}
