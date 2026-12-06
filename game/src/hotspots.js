// BUG REPORT — hotspots: the five things worth clicking, and what the cursor says.
// Each hotspot is a circle on the floor plan with a verb. Hovering one shows its
// verb next to the cursor; the markers pulse so the scene reads as usable.

export const HOTSPOTS = [
  {
    id: 'bort', label: 'Bort', verb: 'Talk to Bort',
    x: 890, y: 430, r: 105, floorX: 800, floorY: 640,
    useVerb: (item) => 'Use ' + item + ' on Bort',
  },
  {
    id: 'hole', label: 'Plot Hole', verb: 'Inspect the Plot Hole',
    x: 560, y: 640, r: 95, floorX: 560, floorY: 700,
    useVerb: (item) => 'Use ' + item + ' on the Plot Hole',
  },
  {
    id: 'vending', label: 'Vending Machine', verb: 'Buy a snack',
    x: 1186, y: 340, r: 95, floorX: 1090, floorY: 640,
    useVerb: (item) => 'Use ' + item + ' on the machine',
  },
  {
    id: 'door', label: 'Exit Door', verb: 'Try the Exit Door',
    x: 122, y: 360, r: 95, floorX: 220, floorY: 640,
    useVerb: (item) => 'Use ' + item + ' on the door',
  },
  {
    id: 'poster', label: 'Wanted Poster', verb: 'Read the poster',
    x: 430, y: 210, r: 80, floorX: 430, floorY: 640,
    useVerb: (item) => 'Use ' + item + ' on the poster',
  },
];

/** The hotspot under a scene point, or null. Nearest wins when circles overlap. */
export function hotspotAt(x, y) {
  let best = null;
  let bestD = Infinity;
  for (const h of HOTSPOTS) {
    const d = Math.hypot(x - h.x, y - h.y);
    if (d <= h.r && d < bestD) {
      best = h;
      bestD = d;
    }
  }
  return best;
}

/** What the cursor should say over a hotspot (or the floor). */
export function verbFor(state, hotspot) {
  if (!hotspot) return null;
  if (state.selectedItem) {
    const def = state.inventory.includes(state.selectedItem) ? state.selectedItem : null;
    const name = def ? itemDisplayName(def) : state.selectedItem;
    return hotspot.useVerb(name);
  }
  if (hotspot.id === 'hole' && state.flags.holePatched) return 'Admire the patch';
  if (hotspot.id === 'door' && state.flags.coffeeGiven && state.flags.holePatched) return 'Walk out the Exit';
  return hotspot.verb;
}

function itemDisplayName(itemId) {
  return { coffee: 'Coffee', ductTape: 'Duct Tape', emptyCup: 'Empty Cup', patchNote: 'Patch Note' }[itemId] ?? itemId;
}

/** Draw the pulsing markers and name tags that make hotspots look usable. */
export function drawHotspotMarkers(ctx, timeMs, hoveredId) {
  for (const h of HOTSPOTS) {
    const pulse = 0.5 + 0.5 * Math.sin(timeMs / 450 + h.x);
    const isHover = h.id === hoveredId;
    ctx.save();
    ctx.strokeStyle = isHover ? '#ffd23e' : 'rgba(255, 210, 62, ' + (0.45 + pulse * 0.4).toFixed(2) + ')';
    ctx.lineWidth = isHover ? 4 : 3;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.r * (isHover ? 0.98 : 0.92 + pulse * 0.04), 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Small tag under each hotspot so the scene explains itself.
    ctx.fillStyle = 'rgba(20, 14, 32, 0.85)';
    const label = h.label.toUpperCase();
    ctx.font = '800 12px "Trebuchet MS", sans-serif';
    const w = ctx.measureText(label).width + 18;
    const tagY = h.y + h.r - 6;
    ctx.beginPath();
    ctx.roundRect(h.x - w / 2, tagY, w, 22, 8);
    ctx.fill();
    ctx.fillStyle = '#ffd23e';
    ctx.textAlign = 'center';
    ctx.fillText(label, h.x, tagY + 15);
    ctx.restore();
  }
}
