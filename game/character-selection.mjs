import { createBodyAnimator, jujuWave } from './body-animation.mjs';
import { fitWorld, worldHeight } from './viewport.mjs';

function restingSprite(id) {
  return id === 'juju'
    ? { source: 'assets/jogadores/juju-caminhada.webp', cells: 9, cellWidth: 60 }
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
  let active = false;
  let gesture;
  let timer;
  let frameRequest;
  let reveal;

  function drawSprite(state, frame, clip = sprites[index]) {
    avatar.dataset.bodyState = state;
    avatar.dataset.bodyFrame = frame;
    avatar.style.setProperty('--sprite-sheet', `url("${clip.source}")`);
    avatar.style.setProperty('--sprite-width', clip.cellWidth);
    avatar.style.setProperty('--sprite-sheet-size', `${clip.cells * 100}%`);
    avatar.style.setProperty('--sprite-position', `${frame * 100 / (clip.cells - 1)}%`);
  }
  const animator = createBodyAnimator(drawSprite, () => reducedMotion.matches);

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

  function stopMotion() {
    clearTimeout(timer);
    cancelAnimationFrame(frameRequest);
    reveal?.cancel();
    animator.reset();
  }

  function scheduleWave(delay) {
    if (!active || document.hidden || reducedMotion.matches || characters[index][0] !== 'juju') return;
    timer = setTimeout(() => {
      animator.play('wave', jujuWave, performance.now(), () => scheduleWave(5200));
      frameRequest = requestAnimationFrame(animate);
    }, delay);
  }

  function animate(now) {
    animator.update(now);
    if (animator.busy()) frameRequest = requestAnimationFrame(animate);
  }

  function render() {
    const [id, label, bio, date] = characters[index];
    screen.dataset.character = id;
    name.textContent = label;
    description.textContent = bio;
    birthday.textContent = date;
    status.textContent = `${label}, personagem ${index + 1} de ${characters.length}.`;
    preload(sprites[index]);
    preload(sprites[(index + 1) % sprites.length]);
    preload(sprites[(index - 1 + sprites.length) % sprites.length]);
    if (id === 'juju') preload(jujuWave);
    drawSprite('idle', 0);
    if (!reducedMotion.matches) reveal = avatar.animate?.([{ opacity: .55 }, { opacity: 1 }], 140);
    scheduleWave(1550);
  }

  function move(direction) {
    stopMotion();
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

  function syncMotion() {
    if (!active) return;
    stopMotion();
    scheduleWave(1550);
  }

  document.addEventListener('visibilitychange', syncMotion);
  reducedMotion.addEventListener('change', syncMotion);
  new ResizeObserver(resize).observe(screen);

  return {
    get current() { return characters[index]; },
    enter() {
      active = true;
      resize();
      animator.reset();
      render();
      title.focus({ preventScroll: true });
    },
    leave() {
      active = false;
      gesture = undefined;
      stopMotion();
    }
  };
}
