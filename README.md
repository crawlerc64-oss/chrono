# ⌚ Chrono — Interactive Watch Face Gallery

A sleek, premium web app showcasing beautifully rendered watch faces that tell real time. Built as a learning project using **Google Antigravity IDE** + **Claude Code**.

## 🎯 What This Is

An interactive gallery of working watch faces — each one a different style, all running in real-time. Click to swap faces, toggle dark/light mode, and admire the craftsmanship.

## 🏗️ Architecture

Pure HTML/CSS/JS — no frameworks, no build tools. Each watch face is a self-contained module using **Canvas** or **SVG** rendering.

```
chrono/
├── index.html              # Main app shell
├── src/
│   ├── app.js              # App controller (face switching, theme, clock tick)
│   ├── faces/              # One file per watch face
│   │   ├── minimalist.js   # Clean, Bauhaus-inspired (think Nomos/Junghans)
│   │   ├── diver.js        # Bold dive watch (think Omega Seamaster)
│   │   ├── skeleton.js     # See-through mechanical look
│   │   ├── digital-retro.js# Casio-style retro digital
│   │   └── chronograph.js  # Racing chrono with subdials
│   ├── components/
│   │   ├── face-picker.js  # Thumbnail carousel to select faces
│   │   └── complications.js# Date, day/night, second timezone
│   ├── styles/
│   │   ├── main.css        # Global styles, dark/light themes
│   │   ├── faces.css       # Watch face container styling
│   │   └── animations.css  # Transitions, hover effects
│   └── assets/             # Any static assets (textures, etc.)
├── CLAUDE.md               # Instructions for Claude Code (see below)
└── package.json            # Metadata only (no deps needed)
```

## ⌚ Watch Faces

### 1. Minimalist
- Clean dial, thin indices, Bauhaus feel
- Inspired by: Nomos Tangente, Junghans Max Bill
- Smooth sweeping second hand

### 2. Diver
- Bold markers, rotating bezel, lume-style glow
- Inspired by: Omega Seamaster, Rolex Submariner
- Thick hands, triangle 12 o'clock marker

### 3. Skeleton
- See-through dial showing "gears" and "movement"
- Animated rotating wheels and escapement
- Dark background to emphasize the mechanism

### 4. Digital Retro
- Casio F-91W / G-Shock aesthetic
- LCD-style segmented display
- Day, date, seconds, AM/PM
- Optional stopwatch mode

### 5. Chronograph
- Racing-inspired with 3 subdials
- Inspired by: TAG Heuer Monaco, Omega Speedmaster
- Tachymeter scale on bezel
- Start/stop/reset buttons that work

## ✨ Features

- **Real-time** — all faces show the current time with smooth animation
- **Face picker** — thumbnail carousel at the bottom to swap faces
- **Dark/light mode** — toggle with smooth transition
- **Responsive** — looks great on mobile and desktop
- **Keyboard nav** — arrow keys to cycle faces, `d` for dark mode
- **Premium feel** — subtle shadows, anti-aliased rendering, smooth transitions

## 🎨 Design Language

- **Dark mode default** — rich black (#0a0a0a) background, watch faces pop
- **Light mode** — warm off-white (#f5f0eb), leather-strap feel
- **Typography** — Google Sans or Inter, minimal UI text
- **Watch size** — 400px diameter on desktop, scales down on mobile
- **Transitions** — 300ms ease-out for face swaps, 150ms for interactions

## 🚀 Getting Started

1. Open this project in Google Antigravity IDE
2. Launch Claude Code in the terminal
3. Start building! Use `CLAUDE.md` for guided prompts
4. Open `index.html` with Live Preview to see your work

No install needed. No build step. Just code and refresh.

## 📝 License

MIT — do whatever you want with it.
