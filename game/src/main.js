// Boot and redraw: build the painted scene once, then re-draw the dialogue,
// the inventory strip and the win card after every move. `?shot=` jumps to
// a screenshot scene (see shots.js); without it the game starts fresh.
import { EXTRA_ITEMS, STARTING_ITEMS } from './config.js';
import { freshWorld } from './world.js';
import { hotspotButtons, sceneSvg } from './render.js';
import { bindInput } from './input.js';
import { stageShot } from './shots.js';

const ALL_ITEMS = new Map(
  [...STARTING_ITEMS, EXTRA_ITEMS.dumpling, EXTRA_ITEMS.matchbox].map((item) => [item.id, item]),
);

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const world = shot === null ? freshWorld() : stageShot(shot);

const art = document.getElementById('art');
const hotspots = document.getElementById('hotspots');
const line = document.getElementById('line');
const slots = document.getElementById('slots');
const win = document.getElementById('win');
const status = document.getElementById('status');

art.innerHTML = sceneSvg(world);
hotspots.innerHTML = hotspotButtons();

function drawInventory() {
  slots.innerHTML = world.inventory
    .map((id, index) => {
      const item = ALL_ITEMS.get(id);
      const selected = world.selected === id ? ' selected' : '';
      return `<button class="slot${selected}" data-item="${id}" type="button">
        <span class="icon">${item.icon}</span><span>${item.name}</span>
        <span class="key">${index + 1}</span></button>`;
    })
    .join('');
}

/** Re-draw everything the world changed: scene, dialogue, inventory, win. */
function redraw() {
  art.innerHTML = sceneSvg(world);
  line.textContent = world.line;
  status.textContent = world.line;
  drawInventory();
  win.classList.toggle('show', world.won);
  // Hotspot and slot buttons are rebuilt with the scene, so rebind them.
  bindInput(world, redraw);
}

redraw();
