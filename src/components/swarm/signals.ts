/** Things on the page that the swarm reacts to. Read every frame, so it lives outside React state. */
export const swarm = {
  /** Research paper pulled forward, or null */
  paper: 0 as number | null,
  /** 1 right after a burst, falling back to 0 */
  burst: 0,
};
