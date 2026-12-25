/**
 * The page mounts underneath the loader, well before anyone sees it.
 * Whatever should play as the page is first revealed waits here.
 */
let entered = false;
const waiting = new Set<() => void>();

export function whenEntered(play: () => void) {
  if (entered) {
    play();
    return () => {};
  }
  waiting.add(play);
  return () => {
    waiting.delete(play);
  };
}

export function enter() {
  entered = true;
  waiting.forEach((play) => play());
  waiting.clear();
}
