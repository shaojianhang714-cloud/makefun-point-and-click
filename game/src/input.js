// Mouse and keyboard input: clicking a hotspot uses the held item on it,
// clicking an inventory slot holds it, number keys select slots, and
// Tab/Enter work because hotspots and slots are real buttons.
import { selectItem, useOn } from './world.js';

let keysBound = false;

/**
 * Wire the page's buttons to the world and call `redraw` after every move.
 * `redraw` is the render step from main.js.
 */
export function bindInput(world, redraw) {
  document.querySelectorAll('[data-hotspot]').forEach((button) => {
    button.addEventListener('click', () => {
      useOn(world, button.dataset.hotspot);
      redraw();
    });
  });
  document.querySelectorAll('[data-item]').forEach((button) => {
    button.addEventListener('click', () => {
      selectItem(world, button.dataset.item);
      redraw();
    });
  });
  const again = document.getElementById('again');
  if (again.dataset.bound === undefined) {
    again.dataset.bound = 'yes';
    again.addEventListener('click', () => {
      window.location.search = '';
      window.location.reload();
    });
  }
  if (!keysBound) {
    keysBound = true;
    document.addEventListener('keydown', (event) => {
      const index = Number.parseInt(event.key, 10) - 1;
      if (Number.isNaN(index) || index < 0) return;
      const item = world.inventory[index];
      if (item === undefined) return;
      selectItem(world, item);
      redraw();
    });
  }
}
