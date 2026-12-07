// The screenshot scenes behind ?shot=start|steam|cat|lit. Each one plays the
// real rules forward from a fresh world, so the frame is what a short game
// really looks like, and the same shot always gives the same frame.
import { freshWorld, selectItem, useOn } from './world.js';

/**
 * Set the world to the named scene and return the screen to show.
 * Unknown names are the start scene.
 */
export function stageShot(name) {
  const world = freshWorld();
  if (name === 'steam') {
    useOn(world, 'steamer');
    return world;
  }
  if (name === 'cat') {
    useOn(world, 'steamer');
    selectItem(world, 'dumpling');
    useOn(world, 'cat');
    return world;
  }
  if (name === 'lit') {
    useOn(world, 'steamer');
    selectItem(world, 'dumpling');
    useOn(world, 'cat');
    selectItem(world, 'oil');
    useOn(world, 'lantern');
    selectItem(world, 'matchbox');
    useOn(world, 'lantern');
    return world;
  }
  return world;
}
