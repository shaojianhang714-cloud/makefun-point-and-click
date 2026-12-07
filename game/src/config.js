// Every tuning number, colour and piece of text in one place.
// The scene is a fixed 1280x720 logical area; the page lays it out at
// exactly that size, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** Painted-night-market palette. */
export const PALETTE = {
  skyTop: '#141c38',
  skyBottom: '#4a2f5e',
  awningRed: '#c8442c',
  awningCream: '#f3e2c2',
  wood: '#7a5230',
  woodDark: '#5d3d22',
  counter: '#8a5f36',
  lanternPale: '#d8c9a8',
  lanternLit: '#ffb347',
  glow: '#ff9d2e',
  teal: '#2e7f7a',
  skin: '#f2c89b',
  catOrange: '#e08a3c',
  text: '#f7efe0',
  muted: '#cbb89a',
};

export const FONT = 'Georgia, "Times New Roman", serif';

/** Hotspots, in scene coordinates (1280x720). `label` is what the ring shows. */
export const HOTSPOTS = [
  { id: 'steamer', label: 'Steamer', x: 150, y: 330, w: 190, h: 150 },
  { id: 'lantern', label: 'Paper Lantern', x: 1010, y: 120, w: 150, h: 190 },
  { id: 'cat', label: 'Stray Cat', x: 1050, y: 470, w: 170, h: 120 },
  { id: 'bell', label: 'Brass Bell', x: 640, y: 430, w: 90, h: 70 },
];

/** Inventory items the player starts with: the brief asks for two. */
export const STARTING_ITEMS = [
  { id: 'chopsticks', name: 'Chopsticks', icon: '🥢' },
  { id: 'oil', name: 'Lantern Oil', icon: '🛢️' },
];

export const EXTRA_ITEMS = {
  dumpling: { id: 'dumpling', name: 'Steamed Dumpling', icon: '🥟' },
  matchbox: { id: 'matchbox', name: 'Matchbox', icon: '🔥' },
};

/** Dialogue lines, keyed by what just happened. */
export const LINES = {
  intro:
    'Momo: “One more hour till the night market opens — and my lantern still won’t light!”',
  steamer:
    'Momo: “One dumpling, fresh off the steam! Careful, it’s hot.”',
  steamerAgain: 'Momo: “The steamer is still hissing. The cat is watching it…”',
  catHungry:
    'Cat: *stares at your empty hands* — Momo: “He only moves for food.”',
  catFed:
    'Cat: *purrs, and knocks a crate over — something small and red tumbles out!*',
  catHappy: 'Cat: *asleep on the warm crate, tail curled around a matchbox.*',
  lanternNeedsOil:
    'Momo: “The lantern is dry. It needs oil first — I have some in my pocket.”',
  lanternOiled:
    'Momo: “The paper drinks the oil… but there’s still no flame.”',
  lanternLit:
    'Momo: “It’s lit! Look at it glow — the whole street can see us now!”',
  bell: 'Momo: *rings the bell* “Dumplings! Hot dumplings! …Nobody yet. The lantern, Momo. The lantern.”',
  bellAfter: 'Momo: “Ringing won’t help till the lantern is lit.”',
  wrongItem:
    'Momo: “That won’t work there. Think — what does this thing actually need?”',
  win: 'The stall glows — the night market is open! Momo’s dumplings sell out by midnight.',
};

export const WIN_TITLE = 'The stall glows — the night market is open!';
