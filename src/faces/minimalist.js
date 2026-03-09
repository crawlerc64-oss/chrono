/**
 * Minimalist Watch Face
 * 
 * TODO: Build this! This is your first face.
 * 
 * Inspiration: Nomos Tangente, Junghans Max Bill
 * - Clean white/cream dial
 * - Thin stick indices (no numbers except maybe 12)
 * - Slim hour and minute hands
 * - Smooth sweeping second hand (use milliseconds!)
 * - Subtle shadow on hands for depth
 * 
 * Use Claude Code to build this:
 * → "Build the minimalist watch face. Follow the interface in CLAUDE.md"
 */

export class MinimalistFace {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
  }

  draw(now) {
    const ctx = this.ctx;
    const w = this.canvas.logicalWidth;
    const h = this.canvas.logicalHeight;
    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) * 0.4;

    ctx.clearRect(0, 0, w, h);
    ctx.save();
    ctx.translate(cx, cy);

    // TODO: Draw the watch face here!
    // 1. Draw hour indices (12 thin lines around the edge)
    // 2. Draw hour hand
    // 3. Draw minute hand
    // 4. Draw second hand (smooth sweep using milliseconds)
    // 5. Draw center pin

    // Placeholder circle
    ctx.strokeStyle = '#444';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#666';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Minimalist — build me!', 0, 0);

    ctx.restore();
  }

  destroy() {
    // Nothing to clean up yet
  }
}
