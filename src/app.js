/**
 * Chrono — App Controller
 * 
 * This is the main entry point. It manages:
 * - The animation loop (requestAnimationFrame)
 * - Face switching
 * - Theme toggling
 * - Keyboard navigation
 * 
 * START HERE: This file is ready to go. Build your first face
 * in src/faces/minimalist.js, then uncomment the import below.
 */

// TODO: Uncomment as you build each face
// import { MinimalistFace } from './faces/minimalist.js';
// import { DiverFace } from './faces/diver.js';
// import { DigitalRetroFace } from './faces/digital-retro.js';
// import { SkeletonFace } from './faces/skeleton.js';
// import { ChronographFace } from './faces/chronograph.js';

class ChronoApp {
  constructor() {
    this.canvas = document.getElementById('watch-canvas');
    this.faceLabel = document.getElementById('face-name');
    this.picker = document.getElementById('face-picker');
    this.themeToggle = document.getElementById('theme-toggle');
    
    // Register available faces here as you build them
    // Each entry: { name, label, FaceClass }
    this.faces = [
      // { name: 'minimalist', label: 'Minimalist', FaceClass: MinimalistFace },
      // { name: 'diver', label: 'Diver', FaceClass: DiverFace },
      // { name: 'digital-retro', label: 'Digital', FaceClass: DigitalRetroFace },
      // { name: 'skeleton', label: 'Skeleton', FaceClass: SkeletonFace },
      // { name: 'chronograph', label: 'Chrono', FaceClass: ChronographFace },
    ];

    this.currentFace = null;
    this.currentIndex = 0;
    this.animationId = null;

    this.init();
  }

  init() {
    // Set up canvas for high-DPI displays
    this.setupHiDPI();

    // Build face picker thumbnails
    this.buildPicker();

    // Theme toggle
    this.themeToggle.addEventListener('click', () => this.toggleTheme());

    // Keyboard navigation
    document.addEventListener('keydown', (e) => this.handleKey(e));

    // Start with the first face (or show placeholder)
    if (this.faces.length > 0) {
      this.switchFace(0);
    } else {
      this.showPlaceholder();
    }

    // Start the animation loop
    this.tick();
  }

  setupHiDPI() {
    const dpr = window.devicePixelRatio || 1;
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    const ctx = this.canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    // Store logical size for faces to use
    this.canvas.logicalWidth = rect.width;
    this.canvas.logicalHeight = rect.height;
  }

  buildPicker() {
    this.picker.innerHTML = '';
    this.faces.forEach((face, i) => {
      const thumb = document.createElement('button');
      thumb.className = `face-thumb ${i === this.currentIndex ? 'active' : ''}`;
      thumb.textContent = face.label;
      thumb.addEventListener('click', () => this.switchFace(i));
      this.picker.appendChild(thumb);
    });
  }

  switchFace(index) {
    // Destroy previous face
    if (this.currentFace) {
      this.currentFace.destroy();
    }

    this.currentIndex = index;
    const faceConfig = this.faces[index];
    this.currentFace = new faceConfig.FaceClass(this.canvas);
    this.faceLabel.textContent = faceConfig.label;

    // Update picker active state
    this.picker.querySelectorAll('.face-thumb').forEach((el, i) => {
      el.classList.toggle('active', i === index);
    });
  }

  showPlaceholder() {
    const ctx = this.canvas.getContext('2d');
    const w = this.canvas.logicalWidth;
    const h = this.canvas.logicalHeight;
    const cx = w / 2;
    const cy = h / 2;

    ctx.clearRect(0, 0, w, h);
    
    // Draw a simple clock outline as placeholder
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, w * 0.4, 0, Math.PI * 2);
    ctx.stroke();

    // "Build me!" text
    ctx.fillStyle = '#555';
    ctx.font = '14px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Open Claude Code →', cx, cy - 10);
    ctx.fillText('Build your first face!', cx, cy + 10);
    
    this.faceLabel.textContent = 'No faces yet';
  }

  tick() {
    if (this.currentFace) {
      this.currentFace.draw(new Date());
    }
    this.animationId = requestAnimationFrame(() => this.tick());
  }

  toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    html.setAttribute('data-theme', current === 'dark' ? 'light' : 'dark');
    this.themeToggle.textContent = current === 'dark' ? '◐' : '◑';
  }

  handleKey(e) {
    if (this.faces.length === 0) return;
    
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      this.switchFace((this.currentIndex + 1) % this.faces.length);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      this.switchFace((this.currentIndex - 1 + this.faces.length) % this.faces.length);
    } else if (e.key === 'd' || e.key === 'D') {
      this.toggleTheme();
    }
  }
}

// Boot it up
const app = new ChronoApp();
