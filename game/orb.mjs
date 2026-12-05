export const ORB_STAGES = [
  ['ready', 250], ['throw', 310], ['travel', 560], ['capture', 480],
  ['shake', 1650], ['release', 420], ['recover', 390]
];

export function orbStage(elapsed) {
  for (const [name, duration] of ORB_STAGES) {
    if (elapsed < duration) return name;
    elapsed -= duration;
  }
  return 'idle';
}
