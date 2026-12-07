// The puzzle state and its rules: what the player has, what Momo and the
// cat remember, and what each click does. No rendering lives here.
import { EXTRA_ITEMS, LINES, STARTING_ITEMS } from './config.js';

/** A fresh game: two starting items, nothing solved, cat still hungry. */
export function freshWorld() {
  return {
    inventory: STARTING_ITEMS.map((item) => item.id),
    selected: null,
    hasDumpling: false,
    catFed: false,
    hasMatchbox: false,
    lanternOiled: false,
    lanternLit: false,
    won: false,
    line: LINES.intro,
    log: ['intro'],
  };
}

function addItem(world, id) {
  if (!world.inventory.includes(id)) world.inventory.push(id);
}

function removeItem(world, id) {
  world.inventory = world.inventory.filter((item) => item !== id);
}

function say(world, key) {
  world.line = LINES[key];
  world.log.push(key);
}

/**
 * Use the selected inventory item (or none) on a hotspot.
 * Returns nothing; the world and its dialogue line are updated in place.
 * The cat remembers being fed, the lantern remembers being oiled.
 */
export function useOn(world, hotspotId) {
  if (world.won) return;
  const selected = world.selected;
  switch (hotspotId) {
    case 'steamer': {
      if (!world.hasDumpling) {
        world.hasDumpling = true;
        addItem(world, EXTRA_ITEMS.dumpling.id);
        say(world, 'steamer');
      } else {
        say(world, 'steamerAgain');
      }
      return;
    }
    case 'cat': {
      if (world.catFed) {
        say(world, 'catHappy');
        return;
      }
      if (selected === 'dumpling' || world.hasDumpling) {
        world.catFed = true;
        world.hasMatchbox = true;
        removeItem(world, 'dumpling');
        world.hasDumpling = false;
        if (world.selected === 'dumpling') world.selected = null;
        addItem(world, EXTRA_ITEMS.matchbox.id);
        say(world, 'catFed');
      } else {
        say(world, 'catHungry');
      }
      return;
    }
    case 'lantern': {
      if (world.lanternLit) {
        say(world, 'lanternLit');
        return;
      }
      if (selected === 'matchbox' && world.lanternOiled) {
        world.lanternLit = true;
        world.won = true;
        say(world, 'win');
        return;
      }
      if (selected === 'oil' && !world.lanternOiled) {
        world.lanternOiled = true;
        removeItem(world, 'oil');
        if (world.selected === 'oil') world.selected = null;
        say(world, 'lanternOiled');
        return;
      }
      if (selected === 'matchbox' && !world.lanternOiled) {
        say(world, 'lanternNeedsOil');
        return;
      }
      if (selected !== null) {
        say(world, 'wrongItem');
        return;
      }
      say(world, world.lanternOiled ? 'lanternOiled' : 'lanternNeedsOil');
      return;
    }
    case 'bell': {
      say(world, world.lanternLit ? 'bellAfter' : 'bell');
      return;
    }
    default:
      return;
  }
}

/** Pick an inventory item up (or put it back down). */
export function selectItem(world, itemId) {
  world.selected = world.selected === itemId ? null : itemId;
}
