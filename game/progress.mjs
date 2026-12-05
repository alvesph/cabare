export const SAVE_KEY = 'cabare-progress';
const VERSION = 1;

const identifiers = values => new Set(values);
const validKey = value => typeof value === 'string' && /^[a-z0-9-]{1,80}$/.test(value);
const entries = values => Array.isArray(values)
  ? [...new Set(values.filter(validKey))].slice(0, 256)
  : [];

export function createProgressStore(characters, stops, resolveStorage) {
  const playerIds = identifiers(characters.map(([id]) => id));
  const sceneIds = identifiers(stops.map(({ id }) => id));
  const first = stops[0].id;
  let state = null;

  try {
    const saved = JSON.parse(resolveStorage().getItem(SAVE_KEY));
    if (saved?.version === VERSION && playerIds.has(saved.player)) {
      state = {
        version: VERSION,
        player: saved.player,
        scene: sceneIds.has(saved.scene) ? saved.scene : first,
        visited: entries(saved.visited).filter(id => sceneIds.has(id)),
        choices: Object.fromEntries(Object.entries(saved.choices ?? {})
          .filter(([key, value]) => validKey(key) && validKey(value)).slice(0, 256)),
        events: entries(saved.events),
        eggs: entries(saved.eggs)
      };
    }
  } catch {
    // O jogo continua em memória se o armazenamento estiver bloqueado ou corrompido.
  }

  function save() {
    try {
      if (state) resolveStorage().setItem(SAVE_KEY, JSON.stringify(state));
      else resolveStorage().removeItem(SAVE_KEY);
    } catch {
      // A partida em andamento continua mesmo com a cota cheia ou acesso bloqueado.
    }
  }

  function add(field, id) {
    if (!state || !validKey(id) || state[field].includes(id)) return;
    state[field].push(id);
    save();
  }

  return {
    read: () => state,
    begin(player) {
      if (!playerIds.has(player)) return;
      state = { version: VERSION, player, scene: first, visited: [], choices: {}, events: [], eggs: [] };
      save();
    },
    move(scene) {
      if (!state || !sceneIds.has(scene) || state.scene === scene) return;
      state.scene = scene;
      save();
    },
    visit(scene) {
      if (sceneIds.has(scene)) add('visited', scene);
    },
    choose(key, option) {
      if (!state || !validKey(key) || !validKey(option)) return;
      state.choices[key] = option;
      save();
    },
    complete: id => add('events', id),
    discover: id => add('eggs', id),
    clear() {
      state = null;
      save();
    }
  };
}
