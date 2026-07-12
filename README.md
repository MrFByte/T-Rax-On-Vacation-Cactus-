# 🌵 T-Rax on Vacation: Cactus 🦖🏖️
[![Play Live](https://img.shields.io/badge/Play_Live-Vercel-black?style=for-the-badge&logo=vercel)](https://t-rax-on-vacation-cactus.vercel.app/)

> *What happens when the internet is back on and the Chrome Dinosaur finally takes a vacation?* 

Welcome to **T-Rax on Vacation: Cactus** — an endless runner that asks the age-old question: "What if the cactus had feelings, and also legs?"

In this shocking role-reversal of the classic Chrome offline game, you play as a panicked, sentient Cactus desperately fleeing across a beach. The obstacles? The very T-Rexes that usually jump over you, now peacefully catching some rays on their hard-earned PTO. 

Don't wake them up. You won't like them when they're awake.

![T-Rax Gameplay Demo](./DEMO/game-play.png)

## 🎮 How to Play

- **Jump:** Hit `Spacebar` or click the screen.
- **Survive:** Leap over the snoozing T-Rexes (they come equipped with umbrellas, martinis, and Zzz's).
- **The "Game Over" :** Survive as long as you can to get a high score. If you fail, the stark, aggressive red of the GAME OVER screen will let you know you ruined someone's nap.


## 🛠️ Built With

- **React:** For managing state (Score, Game Over, Start Screen).
- **Vite:** Because nobody has time for slow builds when running from a T-Rex.
- **HTML5 `<canvas>` & `requestAnimationFrame`:** A buttery-smooth custom game engine wrapped entirely inside a React hook (`useGameEngine.js`).

## 🚀 Getting Started

Want to run from dinosaurs on your local machine? Say less.

```bash
# Navigate to the project directory
cd t-rax-is-on-vacation

# Install the dependencies
npm install

# Start the dev server
npm run dev
```

Open up `http://localhost:5173` and start jumping!

## 📂 Project Structure

This project has been carefully refactored for maximum developer happiness. No more 500-line monolithic components!

- `src/constants.js`: Gravity, velocities, and color hexes.
- `src/sprites.js`: The ridiculously long SVG paths that make up our heroes and villains.
- `src/drawUtils.js`: The canvas paintbrush functions.
- `src/useGameEngine.js`: The heart of the beast. Handles the 60fps game loop, collision detection, and physics.
- `src/TRaxRunner.jsx`: The lightweight UI shell holding it all together.

## 🤝 Contributing

Have an idea for a new sleeping dino pose? Want to implement the dreaded exploding Beach Ball that was in the original design doc? Or even make it 3D? Pull requests are highly encouraged! 

Just remember the golden rule: **Black and white only.**

---

**No actual Cacti or T-Rexes were harmed in the making of this game.**
