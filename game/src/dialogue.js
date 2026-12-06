// BUG REPORT — dialogue: every line Bort and Juno say, and Bort's memory.
// Bort remembers what the player did: his lines change after the coffee,
// after the patch, and every time the player pokes him for no reason.

/**
 * Bort's greeting. First meeting is a complaint; later visits remember the coffee.
 * @returns {{speaker: string, line: string}}
 */
export function bortLine(state) {
  const f = state.flags;
  if (!f.metBort) {
    f.metBort = true;
    return {
      speaker: 'BORT — NPC, LEVEL 1',
      line: 'Another clicker. Great. I filed a bug report about you people. Nobody reads the dialogue, they just click me twelve times and leave.',
    };
  }
  if (f.coffeeGiven && !f.patchNoteGiven) {
    return {
      speaker: 'BORT — NPC, LEVEL 1',
      line: 'Okay. You are the first player in 400 tries who brought coffee. Take this Patch Note. It says "fixed the floor". Nobody knows what it means. You will.',
    };
  }
  if (f.coffeeGiven && f.holePatched) {
    return {
      speaker: 'BORT — NPC, LEVEL 1',
      line: 'You patched the hole AND brought coffee? I am closing your ticket as WONTFIX. Because you fixed it. Go on, the exit works now. Tell the devs the exit was a stretch goal.',
    };
  }
  if (f.coffeeGiven) {
    return {
      speaker: 'BORT — NPC, LEVEL 1',
      line: 'Still here? The floor has a hole in it, in case you missed the giant HOLE. Duct tape is a valid engineering strategy. I checked.',
    };
  }
  f.bortPokes += 1;
  if (f.bortPokes === 1) {
    return {
      speaker: 'BORT — NPC, LEVEL 1',
      line: 'Clicking me again does nothing. I am an NPC, not a vending machine. Speaking of which: the vending machine is also broken. Everything here is broken. That is the game.',
    };
  }
  if (f.bortPokes === 2) {
    return {
      speaker: 'BORT — NPC, LEVEL 1',
      line: 'That is poke number three, and I am counting. I have a spreadsheet. It has one row. It says "player poked me".',
    };
  }
  return {
    speaker: 'BORT — NPC, LEVEL 1',
    line: 'Poke number ' + (f.bortPokes + 2) + '. The spreadsheet grows. The coffee, Juno. Bring the coffee and I will actually help you.',
  };
}

/** Juno's line when she hands Bort the coffee. */
export function coffeeGivenLine() {
  return {
    speaker: 'JUNO — QA INTERN',
    line: 'One hot coffee, as requested by ticket #404. "NPC refuses to quest without caffeine." I read the whole ticket, Bort. Every word.',
  };
}

/** Bort's reaction to drinking the coffee. */
export function coffeeDrunkLine() {
  return {
    speaker: 'BORT — NPC, LEVEL 1',
    line: '...This is real coffee. Not the decaf the last 400 players brought. Take this Patch Note. It says "fixed the floor". Nobody knows what it means. You will.',
  };
}

/** The vending machine's eternal answer. */
export function vendingLine(state) {
  state.flags.vendingTried = true;
  return {
    speaker: 'VENDING MACHINE',
    line: 'SOLD OUT. SOLD OUT. SOLD OUT. The machine has been sold out since 2019. The snacks achieved sentience and left. Management calls this "a feature".',
  };
}

/** The poster on the wall. */
export function posterLine(state) {
  state.flags.posterRead = true;
  return {
    speaker: 'WANTED POSTER',
    line: '"WANTED: THE PLAYER. For crimes against dialogue: skipping, spamming, and clicking the NPC twelve times." There is a photo of a cursor. It looks guilty.',
  };
}

/** The plot hole, before and after the patch. */
export function holeLine(state) {
  if (state.flags.holePatched) {
    return {
      speaker: 'JUNO — QA INTERN',
      line: 'Plot Hole: patched. The floor forgives you. Somewhere, a level designer feels a disturbance, as if a bug report just closed itself.',
    };
  }
  return {
    speaker: 'JUNO — QA INTERN',
    line: 'A literal Plot Hole. The story falls through it. There is a caution sign that says "MIND THE LORE". This is why the exit does not work yet.',
  };
}

/** The exit door, locked until the two story beats are done. */
export function doorLine(state) {
  state.flags.doorTried = true;
  if (state.flags.coffeeGiven && state.flags.holePatched) {
    return {
      speaker: 'EXIT DOOR',
      line: 'The door swings open. Fresh air. A parking lot. Freedom smells like rain and unfiled bug reports.',
    };
  }
  if (!state.flags.coffeeGiven) {
    return {
      speaker: 'EXIT DOOR',
      line: 'Locked. A sticky note says: "EXIT IS A STRETCH GOAL. Bribe the NPC first." Bort is pretending not to hear that.',
    };
  }
  return {
    speaker: 'EXIT DOOR',
    line: 'Still locked. The Plot Hole is eating the hallway. Patch the floor first, then we talk about leaving.',
  };
}

/** Juno's line when she tapes the hole shut. */
export function tapeAppliedLine() {
  return {
    speaker: 'JUNO — QA INTERN',
    line: 'Duct tape. The Plot Hole is now a Plot Speedbump. Engineering is just vibes and adhesive.',
  };
}

/** Wrong-item feedback: using something on something it cannot fix. */
export function wrongUseLine(itemName, targetName) {
  return {
    speaker: 'JUNO — QA INTERN',
    line: 'Using the ' + itemName + ' on ' + targetName + ' achieves nothing. This is not that kind of adventure game. The puzzle is the story, not the inventory.',
  };
}
