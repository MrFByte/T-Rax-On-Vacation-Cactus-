import { useEffect } from "react";
import { W, H, GROUND_Y, GRAVITY, JUMP_VELOCITY, BLACK, WHITE, RED } from "./constants";
import { PLAYER_W, PLAYER_H, TREX_W, TREX_H } from "./sprites";
import { drawCactus, drawTrexObstacle, TREX_TYPES } from "./drawUtils";

export function useGameEngine(canvasRef, setPhase, setScore, setHighScore) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const playerGroundY = GROUND_Y - PLAYER_H;
    const player = {
      x: 60,
      y: playerGroundY,
      vy: 0,
      onGround: true,
      runFrame: 0,
      frameTimer: 0,
    };

    let obstacles = [];
    let speed = 6;
    let score = 0;
    let highScoreVal = 0;
    let distanceToNextSpawn = 300;
    let frameCount = 0;
    let groundOffset = 0;
    let phaseLocal = "start"; // authoritative game phase for the loop

    function obstacleDims() {
      return { w: TREX_W, h: TREX_H };
    }

    function resetGame() {
      player.y = playerGroundY;
      player.vy = 0;
      player.onGround = true;
      player.runFrame = 0;
      player.frameTimer = 0;
      obstacles = [];
      speed = 6;
      score = 0;
      distanceToNextSpawn = 300;
      frameCount = 0;
      setScore(0);
    }

    function spawnObstacle() {
      obstacles.push({
        x: W + 20,
        typeIndex: Math.floor(Math.random() * TREX_TYPES.length),
      });
    }

    function endGame() {
      if (phaseLocal === "gameover") return;
      phaseLocal = "gameover";
      setPhase("gameover");
      const finalScore = Math.floor(score);
      highScoreVal = Math.max(highScoreVal, finalScore);
      setScore(finalScore);
      setHighScore(highScoreVal);
    }

    function checkCollisions() {
      const pLeft = player.x;
      const pRight = player.x + PLAYER_W;
      const pTop = player.y;
      const pBottom = player.y + PLAYER_H;

      for (const o of obstacles) {
        const { w, h } = obstacleDims(o);
        const oLeft = o.x;
        const oRight = o.x + w;
        const oTop = GROUND_Y - h;
        const oBottom = GROUND_Y;

        const overlapX = pRight > oLeft && pLeft < oRight;
        const overlapY = pBottom > oTop && pTop < oBottom;
        if (overlapX && overlapY) {
          endGame();
          return;
        }
      }
    }

    function update() {
      frameCount += 1;
      score += speed * 0.05;
      speed = Math.min(14, 6 + score * 0.0015);
      groundOffset -= speed;
      if (frameCount % 6 === 0) setScore(Math.floor(score));

      // Player physics
      if (!player.onGround) {
        player.vy += GRAVITY;
        player.y += player.vy;
        if (player.y >= playerGroundY) {
          player.y = playerGroundY;
          player.vy = 0;
          player.onGround = true;
        }
      } else {
        player.frameTimer += 1;
        if (player.frameTimer > 6) {
          player.runFrame = player.runFrame === 0 ? 1 : 0;
          player.frameTimer = 0;
        }
      }

      // Spawning
      distanceToNextSpawn -= speed;
      if (distanceToNextSpawn <= 0) {
        spawnObstacle();
        distanceToNextSpawn = Math.max(
          150,
          260 + Math.random() * 220 - speed * 4
        );
      }

      // Move & cull obstacles
      obstacles.forEach((o) => (o.x -= speed));
      obstacles = obstacles.filter((o) => o.x + obstacleDims(o).w > -20);

      checkCollisions();
    }

    function draw() {
      ctx.fillStyle = WHITE;
      ctx.fillRect(0, 0, W, H);

      // ground
      ctx.fillStyle = BLACK;
      ctx.fillRect(0, GROUND_Y, W, 2);
      let gx = groundOffset % 40;
      if (gx > 0) gx -= 40;
      for (; gx < W; gx += 40) {
        ctx.fillRect(gx, GROUND_Y + 6, 16, 3);
      }

      // obstacles
      obstacles.forEach((o) => {
        drawTrexObstacle(ctx, o.x, GROUND_Y - TREX_H, o.typeIndex);
      });

      // player
      const pose = player.onGround ? player.runFrame : 2;
      drawCactus(ctx, player.x, player.y, pose);

      // score HUD
      if (phaseLocal !== "start") {
        ctx.fillStyle = BLACK;
        ctx.font = "bold 15px monospace";
        ctx.textAlign = "right";
        ctx.fillText(
          "SCORE " + String(Math.floor(score)).padStart(5, "0"),
          W - 14,
          22
        );
        ctx.font = "13px monospace";
        ctx.fillText(
          "HI " + String(Math.floor(highScoreVal)).padStart(5, "0"),
          W - 14,
          40
        );
        ctx.textAlign = "left";
      }

      // start overlay
      if (phaseLocal === "start") {
        ctx.fillStyle = BLACK;
        ctx.textAlign = "center";
        ctx.font = "bold 22px monospace";
        ctx.fillText("T-RAX ON VACATION: Cactus", W / 2, H / 2 - 24);
        ctx.font = "15px monospace";
        ctx.fillText("Press SPACE or Click to Jump", W / 2, H / 2 + 6);
        ctx.textAlign = "left";
      }

      // game over overlay (the other permitted red)
      if (phaseLocal === "gameover") {
        ctx.fillStyle = RED;
        ctx.textAlign = "center";
        ctx.font = "bold 40px monospace";
        ctx.fillText("GAME OVER", W / 2, H / 2 - 8);
        ctx.fillStyle = BLACK;
        ctx.font = "15px monospace";
        ctx.fillText("Press SPACE to Restart", W / 2, H / 2 + 26);
        ctx.textAlign = "left";
      }
    }

    function handleAction() {
      if (phaseLocal === "start") {
        resetGame();
        phaseLocal = "playing";
        setPhase("playing");
      } else if (phaseLocal === "playing") {
        if (player.onGround) {
          player.vy = JUMP_VELOCITY;
          player.onGround = false;
        }
      } else if (phaseLocal === "gameover") {
        resetGame();
        phaseLocal = "playing";
        setPhase("playing");
      }
    }

    function onKeyDown(e) {
      if (e.code === "Space" || e.key === " ") {
        e.preventDefault();
        handleAction();
      }
    }
    function onClick() {
      handleAction();
    }

    window.addEventListener("keydown", onKeyDown);
    canvas.addEventListener("click", onClick);

    let animationId;
    function loop() {
      if (phaseLocal === "playing") {
        update();
      }
      draw();
      animationId = requestAnimationFrame(loop);
    }
    animationId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("keydown", onKeyDown);
      canvas.removeEventListener("click", onClick);
    };
  }, [canvasRef, setPhase, setScore, setHighScore]);
}
