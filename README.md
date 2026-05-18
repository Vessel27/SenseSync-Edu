# SenseSync EDU
Interactive Special Senses Anatomy & Physiology Explorer

## Overview
SenseSync EDU is a browser-based educational app that explains the anatomy, physiology, disorders, and sensory pathways of the four special senses: eye, ear, nose, and tongue. The interface uses an interactive SVG diagram, animated signal paths, quiz questions, and embedded videos for each selected sense.

## Files
- `index.html` — main page markup and app structure.
- `styles.css` — all visual styling, layout, animations, and responsive behavior.
- `script.js` — app logic, data definitions, interactivity, and dynamic content generation.

## How it works
1. The page displays a central sensory head diagram with clickable organs.
2. Clicking an organ updates the right-side info panel with:
   - Anatomy structures
   - Physiological process steps
   - Related disorders
   - Embedded sense-specific video
   - Quiz questions
3. The panel includes tabs to switch between Anatomy, Physiology, Disorders, Zoom, and Quiz content.
4. The app uses a shared `ORGAN_DATA` object in `script.js` so each sense loads content dynamically.

## Interaction Flow
- `clickOrgan(organ, event)` updates the current organ selection, highlights the corresponding SVG parts, and repopulates all tab content.
- `switchTab(tab)` toggles the visible panel section.
- `populateAnatomy()`, `populatePhysio()`, `populateDisorders()`, `populateZoom()`, and `populateQuiz()` build each tab's HTML from the selected organ data.
- `selectSense(sense)` is used by the top navigation tabs for quick organ selection.
- `setView(mode)` toggles optional overlay modes such as the neural signal path view.

## Data Model
- `ORGAN_DATA` contains the content for each organ.
- Each organ entry includes:
  - `name`, `subtitle`, `icon`, `color`
  - `metrics` for live header stats
  - `anatomy` array for structural descriptions
  - `physio` array for function step descriptions and timing
  - `disorders` array for disorder cards
  - `quiz` array for organ-specific questions
- `GENERAL_QUIZ` contains shared quiz questions appended to each organ's quiz.

## Notes
- External resources are loaded from the local workspace only: `styles.css` and `script.js`.
- The zoom panel now shows a single organ-specific embedded video once an organ is selected.
- The project is designed as a static HTML app and can be opened directly in a browser or served from a local web server.

## Running locally
Open `index.html` in a browser, or use a simple local web server if needed for local file security.

Example using Python 3 (optional):
```bash
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

## Development
- Update `styles.css` for layout, theme, and animation changes.
- Update `script.js` for new organ data, quiz items, or interaction behavior.

