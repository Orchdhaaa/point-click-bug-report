// BUG REPORT — characters: Bort the NPC and Juno the intern, drawn by silhouette.
// Bort is a big round purple blob with a tie; Juno is small, red-capped, always moving.
// Both bob, blink and breathe so the scene never sits still.

/** Bort stands by his desk, arms crossed, unimpressed. */
export function drawBort(ctx, state, timeMs) {
  const x = 890;
  const baseY = 560;
  const bob = Math.sin(timeMs / 800) * 3;
  const blink = (timeMs % 3400) < 140;
  const happy = state.flags.coffeeGiven;

  ctx.save();
  ctx.translate(x, baseY + bob);
  // Shadow.
  ctx.fillStyle = 'rgba(10, 6, 20, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 4 - bob, 62, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  // Body: a big round purple silhouette.
  ctx.fillStyle = '#6a4a9e';
  ctx.beginPath();
  ctx.ellipse(0, -78, 58, 72, 0, 0, Math.PI * 2);
  ctx.fill();
  // Belly patch.
  ctx.fillStyle = '#7d5fb8';
  ctx.beginPath();
  ctx.ellipse(0, -58, 38, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head, same blob family, clearly one character.
  ctx.fillStyle = '#6a4a9e';
  ctx.beginPath();
  ctx.arc(0, -168, 46, 0, Math.PI * 2);
  ctx.fill();
  // Unibrow of disapproval (or delight, after coffee).
  ctx.strokeStyle = '#241b33';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (happy) {
    ctx.moveTo(-26, -182);
    ctx.quadraticCurveTo(0, -192, 26, -182);
  } else {
    ctx.moveTo(-26, -186);
    ctx.lineTo(26, -178);
  }
  ctx.stroke();
  // Eyes.
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-18, -168, 10, 0, Math.PI * 2);
  ctx.arc(18, -168, 10, 0, Math.PI * 2);
  ctx.fill();
  if (!blink) {
    ctx.fillStyle = '#241b33';
    ctx.beginPath();
    ctx.arc(-18, -168, 4, 0, Math.PI * 2);
    ctx.arc(18, -168, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = '#241b33';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-26, -168);
    ctx.lineTo(-10, -168);
    ctx.moveTo(10, -168);
    ctx.lineTo(26, -168);
    ctx.stroke();
  }
  // Mouth: flat line of complaint, or a smile after coffee.
  ctx.strokeStyle = '#241b33';
  ctx.lineWidth = 4;
  ctx.beginPath();
  if (happy) {
    ctx.arc(0, -146, 14, 0.15 * Math.PI, 0.85 * Math.PI);
  } else {
    ctx.moveTo(-14, -140);
    ctx.lineTo(14, -140);
  }
  ctx.stroke();
  // Tie: the only professional thing about him.
  ctx.fillStyle = '#c22e2e';
  ctx.beginPath();
  ctx.moveTo(0, -128);
  ctx.lineTo(-8, -112);
  ctx.lineTo(0, -88);
  ctx.lineTo(8, -112);
  ctx.closePath();
  ctx.fill();
  // Arms crossed.
  ctx.strokeStyle = '#5a3d85';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-48, -96);
  ctx.quadraticCurveTo(-10, -72, 34, -92);
  ctx.moveTo(48, -96);
  ctx.quadraticCurveTo(10, -72, -34, -92);
  ctx.stroke();
  // Coffee cup in hand once caffeinated; a tiny "LVL 1" badge always.
  if (happy) {
    ctx.fillStyle = '#ffd23e';
    ctx.fillRect(30, -118, 18, 22);
    ctx.strokeStyle = '#241b33';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(40, -118, 5, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#ffd23e';
  ctx.fillRect(-40, -34, 80, 18);
  ctx.fillStyle = '#241b33';
  ctx.font = '900 11px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('NPC · LVL 1', 0, -21);
  ctx.restore();

  // Name tag floating above Bort.
  ctx.fillStyle = 'rgba(20, 14, 32, 0.85)';
  ctx.beginPath();
  ctx.roundRect(x - 44, baseY - 248 + bob, 88, 24, 8);
  ctx.fill();
  ctx.fillStyle = '#ffd23e';
  ctx.font = '800 13px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BORT', x, baseY - 231 + bob);
}

/** Juno walks the floor: red cap, teal jacket, one determined intern. */
export function drawJuno(ctx, state, timeMs) {
  const j = state.juno;
  const bob = j.walking ? Math.abs(Math.sin(timeMs / 90)) * 5 : Math.sin(timeMs / 800) * 2;
  const x = j.x;
  const y = j.y;

  ctx.save();
  ctx.translate(x, y - bob);
  // Shadow.
  ctx.fillStyle = 'rgba(10, 6, 20, 0.45)';
  ctx.beginPath();
  ctx.ellipse(0, 2 + bob, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs: two steps when walking.
  const step = j.walking ? Math.sin(timeMs / 90) * 8 : 0;
  ctx.strokeStyle = '#2c2140';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-5, -34);
  ctx.lineTo(-5 + step, 0);
  ctx.moveTo(5, -34);
  ctx.lineTo(5 - step, 0);
  ctx.stroke();
  // Teal jacket.
  ctx.fillStyle = '#2f8f7a';
  ctx.beginPath();
  ctx.roundRect(-16, -72, 32, 42, 8);
  ctx.fill();
  // Arms swinging with the walk.
  ctx.strokeStyle = '#2f8f7a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(-14, -64);
  ctx.lineTo(-20 - step, -44);
  ctx.moveTo(14, -64);
  ctx.lineTo(20 + step, -44);
  ctx.stroke();
  // Head and red cap: the silhouette that reads at a glance.
  ctx.fillStyle = '#f2c79b';
  ctx.beginPath();
  ctx.arc(0, -86, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c22e2e';
  ctx.beginPath();
  ctx.arc(0, -90, 15, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(-15, -92, 30, 5);
  ctx.beginPath();
  ctx.moveTo(4 * j.face, -92);
  ctx.lineTo(20 * j.face, -88);
  ctx.lineTo(4 * j.face, -84);
  ctx.closePath();
  ctx.fill();
  // Eyes looking where she walks.
  ctx.fillStyle = '#241b33';
  ctx.beginPath();
  ctx.arc(4 * j.face, -86, 2, 0, Math.PI * 2);
  ctx.arc(10 * j.face, -86, 2, 0, Math.PI * 2);
  ctx.fill();
  // QA badge on the jacket.
  ctx.fillStyle = '#ffd23e';
  ctx.font = '900 9px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('QA', 0, -50);
  ctx.restore();
}
