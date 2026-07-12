import { useRef, useState } from "react";
import { useGameEngine } from "./useGameEngine";
import { W, H } from "./constants";

export default function TRaxRunner() {
  const canvasRef = useRef(null);

  const [phase, setPhase] = useState("start"); // 'start' | 'playing' | 'gameover'
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  useGameEngine(canvasRef, setPhase, setScore, setHighScore);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        fontFamily: "monospace",
        padding: 16,
        background: "#ffffff",
      }}
    >
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        style={{
          width: "100%",
          maxWidth: 800,
          height: "auto",
          aspectRatio: `${W} / ${H}`,
          border: "3px solid #0a0a0a",
          background: "#ffffff",
          imageRendering: "pixelated",
          cursor: "pointer",
        }}
      />
      <p style={{ margin: 0, fontSize: 12, color: "#333", textAlign: "center" }}>
        {phase === "gameover"
          ? `Final score ${score} · Best ${highScore} — Space or click to try again`
          : "Space or click to jump the T-Rexes snoozing on their beach loungers."}
      </p>
    </div>
  );
}
