export function shouldAnimate(prefersReducedMotion: boolean, hasIO: boolean) {
  return !prefersReducedMotion && hasIO;
}

export function countUpValue(progress: number, target: number) {
  const clamped = Math.min(1, Math.max(0, progress));
  return Math.floor(target * (1 - (1 - clamped) ** 3));
}
