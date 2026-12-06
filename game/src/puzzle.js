// BUG REPORT — puzzle state: flags, inventory and the win condition.
// Every puzzle step is a story beat, never "combine everything with everything".

export const ITEM_DEFS = {
  coffee: { id: 'coffee', name: 'Hot Coffee', icon: '\u2615', blurb: 'Still warm. Bribes NPCs.' },
  ductTape: { id: 'ductTape', name: 'Duct Tape', icon: '\uD83E\uDE79', blurb: 'Fixes plot holes. Allegedly.' },
  emptyCup: { id: 'emptyCup', name: 'Empty Cup', icon: '\uD83E\uDD5B', blurb: 'Evidence you tried.' },
  patchNote: { id: 'patchNote', name: 'Patch Note', icon: '\uD83D\uDCDD', blurb: 'v0.0.1: "fixed the floor".' },
};

/** A fresh game: Juno clocks in with coffee and duct tape, nothing solved yet. */
export function createGameState() {
  return {
    started: false,
    won: false,
    clicks: 0,
    startedAt: 0,
    wonAt: 0,
    flags: {
      metBort: false,
      coffeeGiven: false,
      patchNoteGiven: false,
      holePatched: false,
      doorTried: false,
      posterRead: false,
      vendingTried: false,
      bortPokes: 0,
    },
    inventory: ['coffee', 'ductTape'],
    selectedItem: null,
    juno: { x: 120, y: 660, targetX: 120, targetY: 660, walking: false, face: 1 },
  };
}

/** Remove one item from the inventory (no-op when absent). */
export function takeItem(state, itemId) {
  const at = state.inventory.indexOf(itemId);
  if (at >= 0) state.inventory.splice(at, 1);
  if (state.selectedItem === itemId) state.selectedItem = null;
}

/** Add one item to the inventory (no duplicates). */
export function giveItem(state, itemId) {
  if (!state.inventory.includes(itemId)) state.inventory.push(itemId);
}

/** The exit only opens once Bort has been caffeinated and the hole is patched. */
export function canOpenDoor(state) {
  return state.flags.coffeeGiven && state.flags.holePatched;
}

/** True once the win beat has played. */
export function hasWon(state) {
  return state.won;
}

/** Seconds since the run started (0 before the title is dismissed). */
export function elapsedSeconds(state, nowMs) {
  if (!state.startedAt) return 0;
  return Math.max(0, Math.round((nowMs - state.startedAt) / 1000));
}
