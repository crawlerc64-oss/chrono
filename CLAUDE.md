# CLAUDE.md — Instructions for Claude Code

You are helping build **Chrono**, an interactive watch face gallery. This is a learning project — the human is new to Claude Code, so be clear, explain your choices, and move in digestible steps.

## Project Rules

- **Pure HTML/CSS/JS** — no frameworks, no npm dependencies, no build tools
- **ES modules** — use `type="module"` in script tags, `import/export` in JS files
- **Canvas API** for watch face rendering (better performance for animations)
- **CSS custom properties** for theming (dark/light mode)
- **No external dependencies** except Google Fonts (optional)

## Code Style

- Modern JS (ES2022+) — `const`/`let`, arrow functions, template literals, optional chaining
- Descriptive variable names — `secondHandAngle` not `sha`
- Comments on the *why*, not the *what*
- Each watch face is a class with a standard interface:

```js
export class MinimalistFace {
  constructor(canvas) { ... }
  draw(time) { ... }     // Called every frame with current Date
  destroy() { ... }      // Cleanup when switching faces
}
```

## Build Order (Suggested)

Work through these phases. Each one produces a working result.

### Phase 1: Foundation
1. Create `index.html` with a centered canvas element and basic structure
2. Create `src/styles/main.css` with dark theme, centered layout
3. Create `src/app.js` with the animation loop (`requestAnimationFrame`)
4. Create `src/faces/minimalist.js` — the first watch face

### Phase 2: Make It Beautiful
5. Add hour markers (indices) and numbers to minimalist face
6. Add smooth second hand sweep (not tick-tick, continuous rotation)
7. Add subtle shadow/depth effects to hands
8. Style the page — title, subtle branding

### Phase 3: More Faces
9. Create `src/faces/diver.js` — bold dive watch
10. Create `src/faces/digital-retro.js` — LCD Casio style
11. Create `src/faces/skeleton.js` — see-through mechanical
12. Create `src/faces/chronograph.js` — racing chrono with working subdials

### Phase 4: Interactivity
13. Create `src/components/face-picker.js` — carousel to switch faces
14. Add keyboard navigation (← → arrows, `d` for dark mode)
15. Add dark/light mode toggle with CSS transitions
16. Add `src/components/complications.js` — date display, second timezone

### Phase 5: Polish
17. Add face-swap transition animation (fade/scale)
18. Responsive design — scales on mobile
19. Add hover effects on the face picker
20. Performance: ensure 60fps on all faces

## Watch Face Reference

Each face renders on a Canvas element. Standard interface:

```js
// Every face exports a class with this shape:
export class FaceName {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    // Setup
  }

  draw(now) {
    // `now` is a Date object
    // Clear canvas, draw face, hands, complications
    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const millis = now.getMilliseconds();
    // ... render
  }

  destroy() {
    // Cleanup (stop sounds, remove listeners, etc.)
  }
}
```

## Canvas Tips

- Use `ctx.save()` / `ctx.restore()` around transforms
- Center the coordinate system: `ctx.translate(centerX, centerY)`
- Rotation: 12 o'clock = -π/2 offset (canvas 0 radians = 3 o'clock)
- For smooth hands: include milliseconds in angle calculation
- Anti-aliasing is automatic on canvas — just draw clean paths
- Use `ctx.shadowBlur` and `ctx.shadowColor` for depth

## Theme Variables (CSS)

```css
:root {
  --bg-primary: #0a0a0a;
  --bg-secondary: #1a1a1a;
  --text-primary: #f5f0eb;
  --text-secondary: #888;
  --accent: #c9a96e;          /* Gold accent */
  --watch-bg: #1a1a1a;
  --watch-border: #333;
  --transition-speed: 300ms;
}

[data-theme="light"] {
  --bg-primary: #f5f0eb;
  --bg-secondary: #e8e0d5;
  --text-primary: #1a1a1a;
  --text-secondary: #666;
  --accent: #8b6914;
  --watch-bg: #fff;
  --watch-border: #ddd;
}
```

## What Good Looks Like

- Watch feels **alive** — smooth sweeping second hand, not jerky
- Dark mode looks **premium** — like a watch brand website
- Face swaps are **smooth** — no flash of unstyled content
- Mobile works **naturally** — touch to select, watch scales down
- Code is **clean** — someone could add a new face by following the pattern
