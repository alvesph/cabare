import { fitWorld, worldHeight } from './viewport.mjs';

function restingSprite(id) {
  return id === 'juju'
    ? { source: 'assets/jogadores/juju-frente.webp', cells: 1, cellWidth: 60 }
    : { source: `assets/jogadores/${id}-andar.webp`, cells: 9, cellWidth: 52 };
}

export function createCharacterSelection(screen, characters) {
  const avatar = screen.querySelector('.selection-avatar');
  const title = screen.querySelector('#selection-title');
  const name = screen.querySelector('#profile-name');
  const description = screen.querySelector('#profile-description');
  const birthday = screen.querySelector('#profile-birthday');
  const status = screen.querySelector('#selection-status');
  const confirm = screen.querySelector('#confirm');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const sprites = characters.map(([id]) => restingSprite(id));
  const preloaded = new Map();
  let index = 0;
  let gesture;
  let reveal;

  function resize() {
    const { scale } = fitWorld(screen.clientWidth, screen.clientHeight);
    screen.style.setProperty('--selection-world-height', `${worldHeight * scale}px`);
  }

  function preload({ source }) {
    if (preloaded.has(source)) return;
    const image = new Image();
    image.src = source;
    preloaded.set(source, image);
  }

  function render() {
    const [id, label, bio, date] = characters[index];
    const sprite = sprites[index];
    screen.dataset.character = id;
    name.textContent = label;
    description.textContent = bio;
    birthday.textContent = date;
    status.textContent = `${label}, personagem ${index + 1} de ${characters.length}.`;
    preload(sprite);
    preload(sprites[(index + 1) % sprites.length]);
    preload(sprites[(index - 1 + sprites.length) % sprites.length]);
    avatar.style.setProperty('--sprite-sheet', `url("${sprite.source}")`);
    avatar.style.setProperty('--sprite-width', sprite.cellWidth);
    avatar.style.setProperty('--sprite-sheet-size', `${sprite.cells * 100}%`);
    if (!reducedMotion.matches) reveal = avatar.animate?.([{ opacity: .55 }, { opacity: 1 }], 140);
  }

  function move(direction) {
    reveal?.cancel();
    index = (index + direction + characters.length) % characters.length;
    render();
  }

  screen.querySelector('#selection-prev').addEventListener('click', () => move(-1));
  screen.querySelector('#selection-next').addEventListener('click', () => move(1));
  screen.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    } else if (event.key === 'Enter' && event.target === title) {
      event.preventDefault();
      confirm.click();
    }
  });

  screen.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch') return;
    gesture = undefined;
    if (!event.isPrimary || event.target.closest('button')) return;
    gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
    screen.setPointerCapture(event.pointerId);
  });
  screen.addEventListener('pointerup', event => {
    if (event.pointerId !== gesture?.id) return;
    const dx = event.clientX - gesture.x;
    const dy = event.clientY - gesture.y;
    gesture = undefined;
    if (Math.abs(dx) >= 34 && Math.abs(dx) > Math.abs(dy) * 1.35) move(dx < 0 ? 1 : -1);
  });
  for (const type of ['pointercancel', 'lostpointercapture']) {
    screen.addEventListener(type, event => {
      if (event.pointerId === gesture?.id) gesture = undefined;
    });
  }

  reducedMotion.addEventListener('change', () => reveal?.cancel());
  new ResizeObserver(resize).observe(screen);

  return {
    get current() { return characters[index]; },
    enter() {
      resize();
      render();
      title.focus({ preventScroll: true });
    },
    leave() {
      gesture = undefined;
      reveal?.cancel();
    }
  };
}
