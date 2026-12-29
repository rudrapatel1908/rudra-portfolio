export function mountContact(
  host: HTMLElement,
  change: (patch: { preset?: number; paused?: boolean }) => void,
): () => void;
