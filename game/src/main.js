// BUG REPORT — bootstrap and game loop: input, walking, actions, dialogue.
// Click a hotspot and Juno walks there first, then the action answers at once.
// The dialogue box and the inventory strip are DOM; the scene is one canvas.

import { SCENE_W, SCENE_H, drawScene } from './scene.js';
import { drawBort, drawJuno } from './characters.js';
import { HOTSPOTS, hotspotAt, verbFor, drawHotspotMarkers } from './hotspots.js';
import {
  bortLine, coffeeGivenLine, coffeeDrunkLine, vendingLine, posterLine,
  holeLine, doorLine, tapeAppliedLine, wrongUseLine,
} from './dialogue.js';
import { createGameState, canOpenDoor, elapsedSeconds } from './puzzle.js';
import { initInventory, renderInventory, toggleSelect, handOverCoffee, spendDuctTape, receivePatchNote } from './inventory.js';
import { ensureAudio, playClick, playChime, playWin } from './audio.js';

const WALK_SPEED = 520; // px per second: brisk, never a wait.
const DIALOGUE_QUEUE_KEY = 'bugReportDialogue';

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const labelEl = document.getElementById('hotspot-label');
const dialogueEl = document.getElementById('dialogue');
const speakerEl = document.getElementById('speaker');
const lineEl = document.getElementById('line');
const titleCard = document.getElementById('title-card');
const winCard = document.getElementById('win-card');
const winStats = document.getElementById('win-stats');
const stage = document.getElementById('stage');

const state = createGameState();
let hovered = null;
let pendingAction = null;
let dialogueTimer = 0;

/** Fit the 1280x800 stage into the window, keeping its aspect. */
function fitStage() {
  const scale = Math.min(window.innerWidth / SCENE_W, window.innerHeight / SCENE_H);
  stage.style.transform = 'scale(' + scale + ')';
}

function showDialogue(entry) {
  speakerEl.textContent = entry.speaker;
  lineEl.textContent = entry.line;
  dialogueEl.classList.remove('hidden');
  dialogueTimer = performance.now();
}

/** Hide the dialogue box. */
function hideDialogue() {
  dialogueEl.classList.add('hidden');
}

/** Queue a second line to follow the first when the player clicks on. */
function sayThen(first, second) {
  showDialogue(first);
  dialogueEl.dataset[DIALOGUE_QUEUE_KEY] = JSON.stringify(second);
}

dialogueEl.addEventListener('click', () => {
  const next = dialogueEl.dataset[DIALOGUE_QUEUE_KEY];
  if (next) {
    delete dialogueEl.dataset[DIALOGUE_QUEUE_KEY];
    showDialogue(JSON.parse(next));
    playClick();
  } else {
    hideDialogue();
  }
});

/** What happens when Juno arrives at a hotspot. */
function arrive(hotspot) {
  state.juno.walking = false;
  const item = state.selectedItem;
  if (item) {
    useItemOn(hotspot, item);
    return;
  }
  switch (hotspot.id) {
    case 'bort': {
      showDialogue(bortLine(state));
      break;
    }
    case 'hole':
      showDialogue(holeLine(state));
      break;
    case 'vending':
      showDialogue(vendingLine(state));
      break;
    case 'door': {
      const entry = doorLine(state);
      showDialogue(entry);
      if (canOpenDoor(state) && !state.won) winGame();
      break;
    }
    case 'poster':
      showDialogue(posterLine(state));
      break;
    default:
      break;
  }
  playClick();
}

/** Using an inventory item on a hotspot: the two real puzzles, else a joke. */
function useItemOn(hotspot, itemId) {
  const itemName = { coffee: 'Coffee', ductTape: 'Duct Tape', emptyCup: 'Empty Cup', patchNote: 'Patch Note' }[itemId] ?? itemId;
  if (itemId === 'coffee' && hotspot.id === 'bort' && !state.flags.coffeeGiven) {
    state.flags.coffeeGiven = true;
    state.flags.patchNoteGiven = true;
    handOverCoffee(state);
    receivePatchNote(state);
    renderInventory(state, onInventorySelect);
    sayThen(coffeeGivenLine(), coffeeDrunkLine());
    playChime();
    return;
  }
  if (itemId === 'ductTape' && hotspot.id === 'hole' && !state.flags.holePatched) {
    state.flags.holePatched = true;
    spendDuctTape(state);
    renderInventory(state, onInventorySelect);
    showDialogue(tapeAppliedLine());
    playChime();
    return;
  }
  showDialogue(wrongUseLine(itemName, hotspot.label));
  playClick();
}

/** The win beat: stats, fanfare, and the win card. */
function winGame() {
  state.won = true;
  state.wonAt = performance.now();
  const seconds = elapsedSeconds(state, state.wonAt);
  winStats.textContent = 'Solved in ' + state.clicks + ' clicks and ' + seconds + ' seconds. ' +
    'Tickets closed: 1. Tickets opened by the player: 0. Bort is proud of you. Do not tell anyone.';
  winCard.classList.remove('hidden');
  playWin();
}

document.getElementById('play-again').addEventListener('click', () => {
  const fresh = createGameState();
  Object.assign(state, fresh);
  state.juno = fresh.juno;
  winCard.classList.add('hidden');
  titleCard.classList.remove('hidden');
  hideDialogue();
  renderInventory(state, onInventorySelect);
});

/** Inventory slot click: select the item (or put it away). */
function onInventorySelect(itemId) {
  ensureAudio();
  toggleSelect(state, itemId);
  renderInventory(state, onInventorySelect);
  playClick();
}

function toSceneCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (SCENE_W / rect.width),
    y: (event.clientY - rect.top) * (SCENE_H / rect.height),
  };
}

canvas.addEventListener('mousemove', (event) => {
  const p = toSceneCoords(event);
  hovered = hotspotAt(p.x, p.y);
  const verb = verbFor(state, hovered);
  if (verb && state.started && !state.won) {
    labelEl.textContent = verb;
    labelEl.classList.remove('hidden');
    const rect = canvas.getBoundingClientRect();
    labelEl.style.left = (event.clientX - rect.left) + 'px';
    labelEl.style.top = (event.clientY - rect.top) + 'px';
  } else {
    labelEl.classList.add('hidden');
  }
});

canvas.addEventListener('mouseleave', () => {
  hovered = null;
  labelEl.classList.add('hidden');
});

/** Clock in: dismiss the title card and open with Juno's first line. */
function startGame() {
  if (state.started) return;
  ensureAudio();
  state.started = true;
  state.startedAt = performance.now();
  titleCard.classList.add('hidden');
  showDialogue({
    speaker: 'JUNO — QA INTERN',
    line: 'First day. The office is quiet. Too quiet. Somewhere a printer is printing a bug report with my name on it. Better go talk to Bort.',
  });
}

titleCard.addEventListener('click', startGame);

canvas.addEventListener('click', (event) => {
  ensureAudio();
  if (!state.started) {
    startGame();
    return;
  }
  if (state.won) return;
  const p = toSceneCoords(event);
  const hotspot = hotspotAt(p.x, p.y);
  state.clicks += 1;
  if (!hotspot) {
    state.selectedItem = null;
    renderInventory(state, onInventorySelect);
    hideDialogue();
    return;
  }
  // Walk to the hotspot first; the action fires on arrival.
  state.juno.targetX = hotspot.floorX;
  state.juno.targetY = hotspot.floorY;
  state.juno.face = hotspot.floorX >= state.juno.x ? 1 : -1;
  state.juno.walking = true;
  pendingAction = hotspot;
  playClick();
});

/** One frame: walk Juno, then paint the scene, characters and markers. */
function frame(nowMs) {
  const j = state.juno;
  if (j.walking) {
    const dx = j.targetX - j.x;
    const dy = j.targetY - j.y;
    const dist = Math.hypot(dx, dy);
    const step = WALK_SPEED / 60;
    if (dist <= step) {
      j.x = j.targetX;
      j.y = j.targetY;
      j.walking = false;
      const action = pendingAction;
      pendingAction = null;
      if (action) arrive(action);
    } else {
      j.x += (dx / dist) * step;
      j.y += (dy / dist) * step;
    }
  }
  ctx.clearRect(0, 0, SCENE_W, SCENE_H);
  drawScene(ctx, state, nowMs);
  drawHotspotMarkers(ctx, nowMs, hovered ? hovered.id : null);
  drawBort(ctx, state, nowMs);
  drawJuno(ctx, state, nowMs);
  requestAnimationFrame(frame);
}

window.addEventListener('resize', fitStage);
fitStage();
initInventory(document.getElementById('slots'));
renderInventory(state, onInventorySelect);
requestAnimationFrame(frame);

/** Debug handle for the maker's own playtest driver (state + hotspots). */
window.__bugReport = {
  state,
  hotspots: HOTSPOTS,
  showDialogue,
  hideDialogue,
};
