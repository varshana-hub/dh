(() => {
  'use strict';

  const LOGICAL_WIDTH = 960;
  const LOGICAL_HEIGHT = 540;

  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');

  // Keyboard input state
  const keys = new Set();

  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    const margin = 24;
    const maxW = Math.max(320, window.innerWidth - margin);
    const maxH = Math.max(180, window.innerHeight - margin);
    const scale = Math.min(maxW / LOGICAL_WIDTH, maxH / LOGICAL_HEIGHT);

    const displayW = Math.floor(LOGICAL_WIDTH * scale);
    const displayH = Math.floor(LOGICAL_HEIGHT * scale);

    canvas.style.width = `${displayW}px`;
    canvas.style.height = `${displayH}px`;
    canvas.width = Math.floor(LOGICAL_WIDTH * dpr);
    canvas.height = Math.floor(LOGICAL_HEIGHT * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function handleKeyDown(event) {
    keys.add(event.code);
  }

  function handleKeyUp(event) {
    keys.delete(event.code);
  }

  function drawGrid(spacing = 48) {
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath();

    for (let x = spacing; x < LOGICAL_WIDTH; x += spacing) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, LOGICAL_HEIGHT);
    }

    for (let y = spacing; y < LOGICAL_HEIGHT; y += spacing) {
      ctx.moveTo(0, y);
      ctx.lineTo(LOGICAL_WIDTH, y);
    }

    ctx.stroke();
  }

  function update(dt) {
    // Game state updates will be added here
    void dt;
  }

  function render() {
    // Background
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

    drawGrid();

    // Arena border
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 16, LOGICAL_WIDTH - 32, LOGICAL_HEIGHT - 32);

    // Title placeholder
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 42px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('DASH HUNTER', LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 - 16);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 16px system-ui, -apple-system, sans-serif';
    ctx.fillText('2D Canvas Environment Ready', LOGICAL_WIDTH / 2, LOGICAL_HEIGHT / 2 + 28);
  }

  let lastTime = 0;

  function gameLoop(timestamp) {
    const dt = lastTime ? Math.min((timestamp - lastTime) / 1000, 0.05) : 0;
    lastTime = timestamp;

    update(dt);
    render();

    requestAnimationFrame(gameLoop);
  }

  function init() {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    requestAnimationFrame(gameLoop);
  }

  init();
})();
