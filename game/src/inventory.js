// BUG REPORT — inventory: Juno's QA kit, its strip, and item selection.
// The strip always shows what Juno carries; clicking a slot selects the item,
// clicking it again puts it away. Selection changes what the cursor offers.

import { ITEM_DEFS, takeItem, giveItem } from './puzzle.js';

/** The slots container in the HUD. */
let slotsEl = null;

/** Wire the strip to the state. Called once at boot. */
export function initInventory(container) {
  slotsEl = container;
}

/** Re-render the strip from the state's inventory (3 slots, empties shown). */
export function renderInventory(state, onSelect) {
  if (!slotsEl) return;
  slotsEl.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const itemId = state.inventory[i];
    const slot = document.createElement('div');
    if (!itemId) {
      slot.className = 'slot empty';
      slot.textContent = '—';
      slotsEl.appendChild(slot);
      continue;
    }
    const def = ITEM_DEFS[itemId];
    slot.className = 'slot' + (state.selectedItem === itemId ? ' selected' : '');
    const icon = document.createElement('span');
    icon.className = 'slot-icon';
    icon.textContent = def.icon;
    const name = document.createElement('span');
    name.className = 'slot-name';
    name.textContent = def.name;
    slot.title = def.blurb;
    slot.appendChild(icon);
    slot.appendChild(name);
    slot.addEventListener('click', (event) => {
      event.stopPropagation();
      onSelect(itemId);
    });
    slotsEl.appendChild(slot);
  }
}

/** Toggle selection of an item: select it, or put it away when already held. */
export function toggleSelect(state, itemId) {
  state.selectedItem = state.selectedItem === itemId ? null : itemId;
}

/** Hand the coffee to Bort: the cup stays, empty, as evidence. */
export function handOverCoffee(state) {
  takeItem(state, 'coffee');
  giveItem(state, 'emptyCup');
}

/** Spend the duct tape on the plot hole. */
export function spendDuctTape(state) {
  takeItem(state, 'ductTape');
}

/** Bort pays Juno in the only currency NPCs have: documentation. */
export function receivePatchNote(state) {
  giveItem(state, 'patchNote');
}
