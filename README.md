# ROLL TRPG

ROLL TRPG is a lightweight tabletop dice web app with two pages:

- `DnD Dice` for standard dice, custom-sided dice, and `ADV` / `DIS`
- `FATE Core` dice with `+`, `0`, and `-` faces plus a modifier

## Features

- Thai and English toggle button
- Separate pages for `DnD Dice` and `FATE Core`
- DnD support for `d4`, `d6`, `d8`, `d10`, `d12`, `d20`, `d100`, and custom-sided dice
- `ADV` and `DIS` modes that roll 2 dice and keep the higher or lower result
- Optional split results for multi-die normal rolls
- FATE ladder shown in English for both languages
- No roll animation, so results appear instantly

## Files

- `index.html` - DnD dice page
- `fate.html` - FATE Core page
- `styles.css` - shared styles
- `app.js` - shared dice logic and language handling

## How To Use

1. Open `index.html` in a browser.
2. Use the navigation buttons to switch between the two pages.
3. Click the language toggle in the top-right corner to switch language.
4. Roll the dice you need.

## Suggested Demo Flow

1. Show `DnD Dice` with a normal roll such as `3d20`.
2. Turn on split results when the dice count is more than `1`.
3. Change the die type to `Custom` and enter any number of sides.
4. Show `ADV` and `DIS` on `d20`.
5. Open `FATE Core`, add a modifier, and roll the standard 4 dice.

## Deploy To GitHub Pages

This project is ready for GitHub Pages because it is a static website.

1. Create a new public repository on GitHub.
2. Upload these files to the repository root:
   - `index.html`
   - `fate.html`
   - `styles.css`
   - `app.js`
   - `.nojekyll`
3. Open the repository on GitHub.
4. Go to `Settings` -> `Pages`.
5. In `Build and deployment`, choose:
   - `Source`: `Deploy from a branch`
   - `Branch`: `main`
   - `Folder`: `/ (root)`
6. Save the settings and wait a moment.
7. Your public URL will look like:
   - `https://your-username.github.io/your-repository-name/`
