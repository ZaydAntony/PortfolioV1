import { useEffect, useRef } from "react";
import { initMoonwalk } from "../moonwalk.js";

// Keys are only captured while a game is running, so Space and the arrow keys
// scroll the page normally the rest of the time. Start with the Play button,
// or by clicking / tapping the game.
export default function Moonwalk() {
  const canvas = useRef(null);
  const msg = useRef(null);
  const game = useRef(null);

  useEffect(() => {
    game.current = initMoonwalk(canvas.current, msg.current);
    return () => game.current.destroy();
  }, []);

  return (
    <div className="gstrip">
      <div className="gmsg" ref={msg}>
        {"a tiny moonwalk game\nhit play to start"}
      </div>
      <button
        type="button"
        className="gplay"
        onClick={() => game.current?.start()}
      >
        ▶ Play
      </button>
      <canvas
        id="g"
        ref={canvas}
        aria-label="A guy moonwalking: a small game you can play with the Play button"
      ></canvas>
    </div>
  );
}
