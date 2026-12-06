// BUG REPORT — the painted scene: one office that is also a joke.
// Everything is drawn with canvas paths and gradients: wall, window and skyline,
// rug, desk, vending machine, exit door, poster, and the Plot Hole itself.

export const SCENE_W = 1280;
export const SCENE_H = 800;

/** Paint the whole room for this frame (timeMs drives the idle motion). */
export function drawScene(ctx, state, timeMs) {
  drawWall(ctx, timeMs);
  drawWindow(ctx, timeMs);
  drawPoster(ctx);
  drawDoor(ctx, state, timeMs);
  drawVendingMachine(ctx, timeMs);
  drawFloor(ctx);
  drawRug(ctx);
  drawDesk(ctx);
  drawPlant(ctx, timeMs);
  drawPlotHole(ctx, state, timeMs);
  drawCautionSign(ctx);
}

function drawWall(ctx, timeMs) {
  const wall = ctx.createLinearGradient(0, 0, 0, 560);
  wall.addColorStop(0, '#3d2b5c');
  wall.addColorStop(0.7, '#4b3568');
  wall.addColorStop(1, '#5a4172');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, SCENE_W, 560);
  // Warm lamp glow on the left wall.
  const glow = ctx.createRadialGradient(150, 120, 10, 150, 120, 260);
  glow.addColorStop(0, 'rgba(255, 210, 62, 0.28)');
  glow.addColorStop(1, 'rgba(255, 210, 62, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 420, 400);
  // Ceiling lamp, gently swaying.
  const sway = Math.sin(timeMs / 1400) * 4;
  ctx.strokeStyle = '#241b33';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(640 + sway, 0);
  ctx.lineTo(640 + sway, 58);
  ctx.stroke();
  ctx.fillStyle = '#ffd23e';
  ctx.beginPath();
  ctx.moveTo(600 + sway, 58);
  ctx.lineTo(680 + sway, 58);
  ctx.lineTo(664 + sway, 92);
  ctx.lineTo(616 + sway, 92);
  ctx.closePath();
  ctx.fill();
  const lampGlow = ctx.createRadialGradient(640 + sway, 100, 8, 640 + sway, 100, 220);
  lampGlow.addColorStop(0, 'rgba(255, 210, 62, 0.30)');
  lampGlow.addColorStop(1, 'rgba(255, 210, 62, 0)');
  ctx.fillStyle = lampGlow;
  ctx.fillRect(400 + sway, 0, 480, 340);
  // Baseboard.
  ctx.fillStyle = '#2c2140';
  ctx.fillRect(0, 544, SCENE_W, 16);
}

function drawWindow(ctx, timeMs) {
  // Big window, dusk skyline outside.
  ctx.fillStyle = '#1c1430';
  ctx.fillRect(496, 56, 288, 220);
  const sky = ctx.createLinearGradient(0, 64, 0, 268);
  sky.addColorStop(0, '#ff9a5c');
  sky.addColorStop(0.55, '#c65a86');
  sky.addColorStop(1, '#4b3568');
  ctx.fillStyle = sky;
  ctx.fillRect(504, 64, 272, 204);
  // Sun, sinking.
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  ctx.arc(700, 210, 30, 0, Math.PI * 2);
  ctx.fill();
  // Skyline blocks with lit windows.
  const blocks = [
    [510, 190, 46, 78, '#2c2140'], [560, 160, 52, 108, '#241b33'],
    [616, 205, 44, 63, '#2c2140'], [664, 150, 56, 118, '#241b33'],
    [724, 195, 46, 73, '#2c2140'],
  ];
  for (const [x, y, w, h, color] of blocks) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  ctx.fillStyle = '#ffd23e';
  const lit = [[524, 210], [576, 180], [640, 220], [688, 170], [740, 214], [530, 240], [700, 200]];
  for (const [x, y] of lit) ctx.fillRect(x, y, 8, 10);
  // Window frame and a crack in the glass (the studio is held together by vibes).
  ctx.strokeStyle = '#14101d';
  ctx.lineWidth = 8;
  ctx.strokeRect(496, 56, 288, 220);
  ctx.beginPath();
  ctx.moveTo(640, 64);
  ctx.lineTo(640, 268);
  ctx.moveTo(504, 166);
  ctx.lineTo(776, 166);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 246, 216, 0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(540, 90);
  ctx.lineTo(566, 120);
  ctx.lineTo(552, 140);
  ctx.stroke();
}

function drawPoster(ctx) {
  // WANTED poster, slightly crooked.
  ctx.save();
  ctx.translate(430, 210);
  ctx.rotate(-0.04);
  ctx.fillStyle = '#fff3c4';
  ctx.fillRect(-62, -78, 124, 156);
  ctx.strokeStyle = '#241b33';
  ctx.lineWidth = 4;
  ctx.strokeRect(-62, -78, 124, 156);
  ctx.fillStyle = '#241b33';
  ctx.font = '900 26px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('WANTED', 0, -44);
  ctx.font = '700 13px "Trebuchet MS", sans-serif';
  ctx.fillText('THE PLAYER', 0, -24);
  // The guilty cursor, drawn as a mugshot.
  ctx.fillStyle = '#241b33';
  ctx.beginPath();
  ctx.moveTo(-14, 8);
  ctx.lineTo(14, 22);
  ctx.lineTo(4, 26);
  ctx.lineTo(10, 44);
  ctx.lineTo(2, 46);
  ctx.lineTo(-4, 28);
  ctx.lineTo(-14, 36);
  ctx.closePath();
  ctx.fill();
  ctx.font = '700 11px "Trebuchet MS", sans-serif';
  ctx.fillText('CRIMES AGAINST', 0, 58);
  ctx.fillText('DIALOGUE', 0, 72);
  ctx.restore();
}

function drawDoor(ctx, state, timeMs) {
  // Exit door, far left, with a flickering EXIT sign.
  const open = state.flags.coffeeGiven && state.flags.holePatched;
  const flicker = open ? 1 : (Math.sin(timeMs / 90) > -0.86 ? 1 : 0.25);
  ctx.fillStyle = '#14101d';
  ctx.fillRect(58, 168, 128, 392);
  ctx.fillStyle = open ? '#8fd6ff' : '#6b4a2f';
  ctx.fillRect(66, 176, 112, 376);
  if (open) {
    // Daylight and a parking lot beyond the open door.
    const sky = ctx.createLinearGradient(0, 176, 0, 552);
    sky.addColorStop(0, '#bfe8ff');
    sky.addColorStop(1, '#ffe9a8');
    ctx.fillStyle = sky;
    ctx.fillRect(66, 176, 112, 376);
    ctx.fillStyle = '#3d2b5c';
    ctx.fillRect(66, 470, 112, 82);
  } else {
    ctx.strokeStyle = '#4a2f1d';
    ctx.lineWidth = 3;
    ctx.strokeRect(78, 190, 88, 150);
    ctx.strokeRect(78, 356, 88, 150);
    ctx.fillStyle = '#ffd23e';
    ctx.beginPath();
    ctx.arc(158, 380, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  // EXIT sign above the door.
  ctx.globalAlpha = flicker;
  ctx.fillStyle = '#c22e2e';
  ctx.fillRect(66, 132, 112, 30);
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 22px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('EXIT', 122, 155);
  ctx.globalAlpha = 1;
  // Sticky note on the door.
  ctx.fillStyle = '#fff3c4';
  ctx.fillRect(140, 420, 44, 44);
  ctx.fillStyle = '#241b33';
  ctx.font = '700 11px "Trebuchet MS", sans-serif';
  ctx.fillText('NO', 162, 438);
  ctx.fillText('EXIT', 162, 452);
}

function drawVendingMachine(ctx, timeMs) {
  // Vending machine, far right, sold out since 2019.
  const hum = Math.sin(timeMs / 500) * 1.5;
  ctx.fillStyle = '#1c1430';
  ctx.fillRect(1120 + hum, 150, 132, 410);
  const body = ctx.createLinearGradient(1120, 150, 1252, 150);
  body.addColorStop(0, '#7ee0c2');
  body.addColorStop(1, '#4aa88a');
  ctx.fillStyle = body;
  ctx.fillRect(1128 + hum, 158, 116, 394);
  ctx.fillStyle = '#14101d';
  ctx.fillRect(1140 + hum, 176, 92, 200);
  // Empty shelves behind the glass.
  ctx.strokeStyle = '#5b4a78';
  ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(1140 + hum, 226 + i * 50);
    ctx.lineTo(1232 + hum, 226 + i * 50);
    ctx.stroke();
  }
  ctx.fillStyle = '#ffd23e';
  ctx.font = '900 15px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SOLD OUT', 1186 + hum, 330);
  ctx.fillStyle = '#241b33';
  ctx.fillRect(1140 + hum, 396, 92, 60);
  ctx.fillStyle = '#ffd23e';
  ctx.font = '700 12px "Trebuchet MS", sans-serif';
  ctx.fillText('SNACKS', 1186 + hum, 418);
  ctx.fillText('LEFT IN 2019', 1186 + hum, 436);
  ctx.fillStyle = '#c22e2e';
  ctx.beginPath();
  ctx.arc(1232 + hum, 500, 9, 0, Math.PI * 2);
  ctx.fill();
}

function drawFloor(ctx) {
  const floor = ctx.createLinearGradient(0, 560, 0, SCENE_H);
  floor.addColorStop(0, '#6b4a2f');
  floor.addColorStop(1, '#4a2f1d');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 560, SCENE_W, 240);
  ctx.strokeStyle = 'rgba(20, 14, 32, 0.35)';
  ctx.lineWidth = 2;
  for (let y = 600; y < SCENE_H; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(SCENE_W, y);
    ctx.stroke();
  }
}

function drawRug(ctx) {
  ctx.fillStyle = '#8e2f4d';
  ctx.beginPath();
  ctx.ellipse(640, 690, 300, 62, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffd23e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(640, 690, 268, 46, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#ffd23e';
  ctx.font = '900 20px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PIXELWORKS', 640, 698);
}

function drawDesk(ctx) {
  // Bort's desk: where bug reports go to be ignored.
  ctx.fillStyle = '#2c2140';
  ctx.fillRect(760, 470, 260, 18);
  ctx.fillStyle = '#241b33';
  ctx.fillRect(776, 488, 16, 90);
  ctx.fillRect(988, 488, 16, 90);
  // A monitor showing the bug tracker.
  ctx.fillStyle = '#14101d';
  ctx.fillRect(800, 400, 110, 74);
  ctx.fillStyle = '#7ee0c2';
  ctx.fillRect(806, 406, 98, 62);
  ctx.fillStyle = '#14101d';
  ctx.font = '700 11px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('TICKETS: 9,412', 812, 424);
  ctx.fillText('OPEN: 9,411', 812, 440);
  ctx.fillText('FIXED: 1 (lie)', 812, 456);
  // A mug, a stack of papers, a stress ball.
  ctx.fillStyle = '#ffd23e';
  ctx.fillRect(940, 440, 26, 30);
  ctx.fillStyle = '#fff3c4';
  ctx.fillRect(810, 476, 60, 6);
  ctx.fillRect(814, 470, 52, 6);
  ctx.fillStyle = '#c22e2e';
  ctx.beginPath();
  ctx.arc(985, 452, 12, 0, Math.PI * 2);
  ctx.fill();
}

function drawPlant(ctx, timeMs) {
  // The office plant. It has seen things.
  const sway = Math.sin(timeMs / 900) * 3;
  ctx.fillStyle = '#c65a86';
  ctx.beginPath();
  ctx.moveTo(300, 560);
  ctx.lineTo(344, 560);
  ctx.lineTo(336, 500);
  ctx.lineTo(308, 500);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3f7d4e';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  for (const [dx, len] of [[-14, 66], [0, 84], [14, 66]]) {
    ctx.beginPath();
    ctx.moveTo(322 + sway, 502);
    ctx.quadraticCurveTo(322 + dx + sway, 470, 322 + dx * 1.6 + sway, 500 - len);
    ctx.stroke();
  }
}

function drawPlotHole(ctx, state, timeMs) {
  // The Plot Hole: a jagged tear in the floor. Duct tape turns it into a speedbump.
  const cx = 560;
  const cy = 640;
  if (state.flags.holePatched) {
    ctx.fillStyle = '#2c2140';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 74, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    // Silver tape strips across the patch.
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.12);
    ctx.fillStyle = '#c8ccd4';
    ctx.fillRect(-64, -10, 128, 20);
    ctx.fillStyle = '#9aa0ab';
    for (let x = -60; x < 64; x += 16) ctx.fillRect(x, -10, 4, 20);
    ctx.restore();
    ctx.fillStyle = '#7ee0c2';
    ctx.font = '900 13px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PATCHED', cx, cy + 40);
    return;
  }
  // The hole itself, breathing slightly.
  const breathe = Math.sin(timeMs / 700) * 3;
  ctx.fillStyle = '#0a0614';
  ctx.beginPath();
  ctx.moveTo(cx - 78, cy - 6 + breathe);
  ctx.lineTo(cx - 40, cy - 26);
  ctx.lineTo(cx - 6, cy - 10 + breathe);
  ctx.lineTo(cx + 30, cy - 28);
  ctx.lineTo(cx + 66, cy - 8 + breathe);
  ctx.lineTo(cx + 80, cy + 8);
  ctx.lineTo(cx + 44, cy + 24);
  ctx.lineTo(cx + 8, cy + 10);
  ctx.lineTo(cx - 30, cy + 26);
  ctx.lineTo(cx - 66, cy + 10);
  ctx.closePath();
  ctx.fill();
  // Story falling in: tiny words spiralling down.
  ctx.fillStyle = 'rgba(255, 210, 62, 0.85)';
  ctx.font = '700 12px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('lore...', cx - 10, cy - 2 + breathe);
  ctx.fillText('plot...', cx + 18, cy + 12);
}

function drawCautionSign(ctx) {
  ctx.save();
  ctx.translate(648, 618);
  ctx.rotate(0.06);
  ctx.fillStyle = '#ffd23e';
  ctx.beginPath();
  ctx.moveTo(0, -26);
  ctx.lineTo(26, 18);
  ctx.lineTo(-26, 18);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#241b33';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#241b33';
  ctx.font = '900 15px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('!', 0, 12);
  ctx.font = '700 10px "Trebuchet MS", sans-serif';
  ctx.fillText('MIND THE LORE', 0, 34);
  ctx.restore();
}
