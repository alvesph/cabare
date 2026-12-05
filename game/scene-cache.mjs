export function createSceneCache() {
  const scenes = new Map();
  return {
    has: page => scenes.has(page),
    get: page => scenes.get(page),
    set: (page, scene) => scenes.set(page, scene),
    retain(page) {
      for (const key of scenes.keys()) {
        if (Math.abs(key - page) > 1) scenes.delete(key);
      }
    }
  };
}
