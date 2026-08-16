# SnakeGame-2026

A React + Vite + Tailwind CSS rebuild of the original vanilla-JS/HTML/CSS Snake game, preserving the original grid size, speed, scoring, and collision rules while migrating all DOM manipulation to React state/hooks.

## Features

- Classic 18×18 grid snake gameplay, ported 1:1 from the original movement/collision algorithm
- Score + persistent high score (`localStorage`)
- Sound effects for movement, eating, and game over, plus looping background music
- On-screen Game Over overlay (replaces the original blocking `alert()`)
- Responsive layout with on-screen directional controls for touch devices
- Keyboard controls: Arrow keys and WASD

## Tech stack

- React 18
- Vite 6
- Tailwind CSS 4
- Vanilla browser `Audio` API (no extra audio libraries)

## Project structure

```
SnakeGame-2026/
├── public/
│   └── assets/
│       ├── images/   # bg.jpg
│       └── sounds/   # food.mp3, gameover.mp3, move.mp3, music.mp3
├── src/
│   ├── components/   # GameBoard, ScoreBoard, GameOver, MobileControls
│   ├── hooks/        # useSnakeGame – all game state, loop, audio, input
│   ├── utils/         # gameConstants, gameUtils (pure logic)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

## Assets

Replace the placeholder files with your real assets, **keeping the exact filenames**:

```
public/assets/images/bg.jpg
public/assets/sounds/food.mp3
public/assets/sounds/gameover.mp3
public/assets/sounds/move.mp3
public/assets/sounds/music.mp3
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production build

```bash
npm run build
npm run preview   # serve the production build locally
```

## Deploying to Vercel

1. Push this folder to a Git repository.
2. Import the repo in Vercel.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy — no extra Vercel configuration is required.

## Controls

| Action      | Keys              |
|-------------|-------------------|
| Move up     | `↑` or `W`        |
| Move down   | `↓` or `S`        |
| Move left   | `←` or `A`        |
| Move right  | `→` or `D`        |
| Restart     | Any arrow key / on-screen "Play Again" button, after Game Over |

On touch devices, an on-screen directional pad appears below the board.
