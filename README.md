# Simon Game

A small, browser-based take on the classic Simon memory game. Watch the colored pads light up, then repeat the pattern. Each successful round adds one more color to remember.

**Play it online:** [Simon Game](https://alpha231001002001.github.io/simon-game/)

## How to play

1. Open `index.html` in a modern web browser.
2. Press any key or select **Start game**.
3. Watch the color sequence, then click or tap the pads in the same order.
4. The game ends when a pad is pressed out of order. Select **Play again** to restart.

## Project files

- `index.html` contains the game page and four accessible color buttons.
- `i.css` styles the board, pad flashes, and responsive layout.
- `i.js` generates and displays patterns, handles input, and tracks levels.

The project uses plain HTML, CSS, and JavaScript. It has no build step or external dependencies.

## Run locally

Open `index.html` directly in your browser. Alternatively, serve this folder with any static web server.

## Publish with GitHub Pages

The site entry point is `index.html`, so it can be hosted as a static site from the repository root. In the repository's **Settings → Pages**, choose **Deploy from a branch**, then select the `main` branch and `/ (root)` folder. The live game is available at [Simon Game](https://alpha231001002001.github.io/simon-game/).
