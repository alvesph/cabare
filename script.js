import { attachViewport, stopBeforeObstacle, toWorld, walkwayX, worldBounds } from './game/viewport.mjs';
import { createConfirmation } from './game/confirmation.mjs';
import { createCharacterSelection } from './game/character-selection.mjs?v=50';
import { createBodyAnimator, jujuWave } from './game/body-animation.mjs';
import { characters, mapStops, facadeDoors, windowDogs } from './game/world.mjs';
import { createProgressStore } from './game/progress.mjs';
import { createNarrative } from './game/narrative.mjs';
import { createSceneCache } from './game/scene-cache.mjs';
import { composeScenery, preloadScenery, usesRebuiltScenery } from './game/scenery.mjs?v=42';
import { createJujuFamily } from './game/juju-family.mjs?v=52';
import { jujuResult } from './game/juju-challenges.mjs';
import { createCharacterActions } from './character-actions.js';

const $ = id => document.getElementById(id);
const screens = ['intro', 'selection', 'success', 'map'];
let confirmed = null;
const progress = createProgressStore(characters, mapStops, () => window.localStorage);
const portrait = id => `assets/retratos/${id}${['juju', 'ju', 'joaquim'].includes(id) ? '-editado' : ''}.webp`;
const characterSelection = createCharacterSelection($('selection'), characters);
function show(screen) { screens.forEach(id => $(id).hidden = id !== screen); }
let orientationLocked = false;
async function offerLandscape() {
  if (!matchMedia('(pointer: coarse)').matches || !document.fullscreenEnabled || !document.documentElement.requestFullscreen) return;
  try {
    await document.documentElement.requestFullscreen();
    if (document.fullscreenElement && screen.orientation?.lock) {
      await screen.orientation.lock('landscape');
      orientationLocked = true;
      if (!document.fullscreenElement) releaseOrientation();
    }
  } catch {
    // Mobile browsers may deny fullscreen or orientation independently.
  }
}
function releaseOrientation() {
  if (!orientationLocked) return;
  orientationLocked = false;
  screen.orientation?.unlock?.();
}
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement) releaseOrientation();
});
function enterSelection() {
  offerLandscape();
  show('selection');
  characterSelection.enter();
}
$('confirm').addEventListener('click', () => {
  if (confirmed) return;
  confirmed = characterSelection.current;
  characterSelection.leave();
  const [id, name] = confirmed;
  progress.begin(id);
  $('success-image').src = `${portrait(id)}`;
  $('success-image').alt = `Retrato de ${name}`;
  $('success-name').textContent = name;
  $('success-message').textContent = `${name} está pronto para entrar no cabaré!`;
  show('success'); $('open-map').focus();
});


const sectionCount = mapStops.length;
const sections = createSceneCache();
const visited = new Set(progress.read()?.visited ?? []);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const mapScene = $('map-scene');
const mapViewport = $('map-viewport');
const mapOptions = $('map-options');
const mapArrival = $('map-arrival');
// Release builds can hide these temporary controls independently of traversal and saves.
const showTestNavigation = true;
const jujuChallengesEnabled = false;
$('map-test-navigation').hidden = !showTestNavigation;
const fitViewport = attachViewport(mapViewport, mapScene);
const bounds = element => worldBounds(mapScene, element);
const solidSelector = '.world-art, .street-bench, .juju-fridge, .juju-easels, .juju-potter, .juju-family-dog';
let groundObstacles = [];
let laneY = 0;
let jujuFamily;
const streetPlayer = $('street-player');
const guide = $('street-guide');
const guideSong = $('guide-song');
const guideSongs = ['Pan pan pan pão de queijo!', 'Pega o Guanabará e vem!'];
let lastGuideSong = -1;
let songTimer;
let mapPage = Math.max(0, mapStops.findIndex(stop => stop.id === progress.read()?.scene));
let playerX = 8;
let playerTarget = 8;
let walkFrame = 0;
let gaitDistance = 0;
let manualDirection = 0;
let manualStart = 0;
let crossing = false;
let activeStop = null;
let facadeDestination = false;
const jujuQA = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)
  && new URLSearchParams(location.search).get('qa') === 'juju';

let waveReady = false;
const avatarAnimation = createBodyAnimator((state, frame, clip) => {
  streetPlayer.dataset.bodyState = state;
  streetPlayer.toggleAttribute('data-body-action', Boolean(clip));
  if (clip) {
    streetPlayer.style.setProperty('--body-sheet', `url("${clip.source}")`);
    streetPlayer.style.setProperty('--body-inset', `${(52 - clip.cellWidth) * 50 / 52}%`);
    streetPlayer.style.setProperty('--body-width', `${clip.cells * 100}%`);
    streetPlayer.style.setProperty('--body-frame', `${frame * 100 / Math.max(1, clip.cells - 1)}%`);
  } else {
    streetPlayer.style.setProperty('--gait', `${frame * 12.5}%`);
  }
}, () => reducedMotion.matches);

function positionPlayer(x) {
  playerX = x;
  streetPlayer.style.left = `${x}%`;
  characterActions.moved();
  mapScene.style.setProperty('--player-x', `${x}%`);
}

function stopWalking() {
  cancelAnimationFrame(walkFrame);
  playerTarget = playerX;
  facadeDestination = false;
  gaitDistance = 0;
  avatarAnimation.locomotion(false);
}

const familyPlayer = {
  x: () => playerX,
  width: () => streetPlayer.offsetWidth,
  available: () => !facadeDestination && !avatarAnimation.busy(),
  idle: () => !manualDirection && !facadeDestination && !avatarAnimation.busy() && Math.abs(playerTarget - playerX) < .05,
  hold() {
    manualDirection = 0;
    stopWalking();
    streetPlayer.dataset.jujuFamilyRole = 'walking';
  },
  move(x, behind, direction, frame) {
    streetPlayer.dataset.jujuFamilyRole = behind > .5 ? 'behind' : 'walking';
    streetPlayer.style.setProperty('--juju-behind', behind);
    if (direction) streetPlayer.classList.toggle('facing-left', direction < 0);
    positionPlayer(x);
    avatarAnimation.locomotion(Boolean(frame), frame);
  },
  hide() { streetPlayer.dataset.jujuFamilyRole = 'hugging'; },
  show() { streetPlayer.dataset.jujuFamilyRole = 'behind'; },
  release() {
    delete streetPlayer.dataset.jujuFamilyRole;
    streetPlayer.style.removeProperty('--juju-behind');
    stopWalking();
  }
};

function walkTo(x, onArrival) {
  cancelAnimationFrame(walkFrame);
  const width = mapScene.clientWidth / 100;
  x = stopBeforeObstacle(playerX * width, x * width, laneY, streetPlayer.offsetWidth * .16, groundObstacles) / width;
  playerTarget = x;
  const start = playerX;
  const distance = x - start;
  if (Math.abs(distance) > .01) streetPlayer.classList.toggle('facing-left', distance < 0);
  if (reducedMotion.matches || Math.abs(distance) < .05) {
    positionPlayer(x);
    stopWalking();
    onArrival?.();
    return;
  }

  const pixelsPerPercent = mapScene.clientWidth / 100;
  const spriteWidth = streetPlayer.offsetWidth;
  const speed = spriteWidth * 1.95;
  const stride = spriteWidth * .77;
  const duration = Math.abs(distance * pixelsPerPercent) / speed * 1000;
  const startTime = performance.now();
  let latestDistance = 0;
  function step(now) {
    const progress = Math.min(1, (now - startTime) / duration);
    const moved = Math.abs(distance * progress * pixelsPerPercent);
    gaitDistance += moved - latestDistance;
    latestDistance = moved;
    positionPlayer(start + distance * progress);
    const frame = 1 + Math.floor(gaitDistance / stride * 8) % 8;
    avatarAnimation.locomotion(true, frame);
    if (progress < 1) {
      walkFrame = requestAnimationFrame(step);
    } else {
      stopWalking();
      onArrival?.();
    }
  }
  avatarAnimation.locomotion(true);
  walkFrame = requestAnimationFrame(step);
}

function updateProgress() {
  const blocked = jujuChallengesBlockExit();
  $('map-next').disabled = crossing || mapPage === sectionCount - 1 || blocked;
  $('map-prev').disabled = crossing || beachBusy() || mapPage === 0;
  $('map-progress').textContent = blocked ? 'Conclua os desafios da Janja e do pai para avançar.'
    : visited.size === mapStops.length
    ? 'Percurso concluído!'
    : visited.has(mapStops[mapPage].id) ? 'Fachada visitada.' : 'Fachada por visitar.';
}

function jujuChallengesBlockExit() {
  return jujuChallengesEnabled && mapStops[mapPage].id === 'juju' && !jujuResult(progress.read()?.choices).pin;
}

function recordJujuPin() {
  const { pin } = jujuResult(progress.read()?.choices);
  if (pin) {
    progress.complete(`juju-pin-${pin}`);
    progress.visit('juju');
    visited.add('juju');
    const button = mapScene.querySelector('[data-world="juju"]');
    if (button) markVisited(button);
  }
  updateProgress();
}

function visitWorld(world, button) {
  if (mapOptions.open || crossing || characterActions.busy() || avatarAnimation.busy() || beachBusy()) return;
  jujuFamily?.interrupt();
  facadeDestination = true;
  manualDirection = 0;
  closeWorld();
  const scene = bounds();
  const facade = bounds(button);
  const meetingDogs = world.id === 'ju' && confirmed?.[0] === 'ju';
  const x = meetingDogs && !juWasWelcomed
    ? juDogPosition(scene) + streetPlayer.offsetWidth * 42 / scene.width
    : (facade.left + facade.width / 2 - scene.left) * 100 / scene.width;
  const visit = () => {
    characterActions.arrived(world.id);
    if (world.id !== 'juju' || !jujuChallengesEnabled) {
      visited.add(world.id);
      progress.visit(world.id);
      markVisited(button);
    }
    $('world-name').textContent = world.world;
    $('play-snore').hidden = world.id !== 'ju' || meetingDogs;
    revealGuide(button, meetingDogs ? 'Os quatro bulldogues vieram receber você!' : world.description, true);
    if (world.id === 'ju') showNarrative();
    updateProgress();
  };
  if (world.id === 'ph' && (beachPhase === beachPhases.playing || beachPhase === beachPhases.running)) {
    pendingBeachVisit = visit;
    walkTo(x);
  } else if (meetingDogs) {
    walkTo(x, () => welcomeJu(visit));
  } else {
    walkTo(x, () => {
      if (world.id === 'juju' && confirmed[0] === 'juju' && waveReady &&
          avatarAnimation.play('wave', jujuWave, performance.now(), visit)) return;
      visit();
    });
  }
}

function placeDoor(world, art, facade, loading) {
  const [x, y, width, height, state, tint] = facadeDoors[world.id];
  const doorway = document.createElement('span');
  doorway.className = 'facade-door';
  doorway.dataset.original = state;
  doorway.setAttribute('aria-hidden', 'true');
  for (const [property, value] of Object.entries({ x, y, width, height, tint })) {
    doorway.style.setProperty(`--door-${property}`, value);
  }
  let doorSource = facade.src;
  if (state === 'closed') {
    const interior = new Image();
    interior.src = `assets/fachadas/interiores/${world.id}.webp`;
    doorway.style.setProperty('--interior', `url("${interior.src}")`);
    loading.push(interior.decode().catch(() => doorway.remove()));
  } else {
    const fittedDoor = new Image();
    fittedDoor.src = `assets/fachadas/portas/${world.id}.webp`;
    doorSource = fittedDoor.src;
    loading.push(fittedDoor.decode().catch(() => doorway.remove()));
  }
  for (const side of ['left', 'right']) {
    const leaf = document.createElement('span');
    leaf.className = `door-leaf door-leaf-${side}`;
    leaf.style.backgroundImage = `url("${doorSource}")`;
    doorway.append(leaf);
  }
  art.append(doorway);
}

function placeWindowDogs(world, art, loading) {
  const dogs = windowDogs[world.id] ?? [];
  for (const [sprite, description, x, y, stillPose] of dogs) {
    const window = document.createElement('span');
    window.className = 'window-dog';
    window.dataset.dog = sprite;
    window.toggleAttribute('data-single-pose', Boolean(stillPose));
    window.style.setProperty('--window-x', `${x}%`);
    window.style.setProperty('--window-y', `${y}%`);
    const image = new Image();
    image.src = stillPose ?? `assets/rua/${sprite}-orelhas.webp`;
    const dog = document.createElement('span');
    dog.className = 'window-dog-sprite';
    dog.style.backgroundImage = `url("${image.src}")`;
    window.setAttribute('aria-hidden', 'true');
    window.append(dog);
    art.append(window);
    loading.push(image.decode().then(() => {
      dog.style.setProperty('--dog-ratio', image.naturalWidth / (stillPose ? 1 : 5) / image.naturalHeight);
    }));
    const button = art.parentElement;
    button.setAttribute('aria-description', [button.getAttribute('aria-description'), description].filter(Boolean).join('. '));
  }
}

function placeJuBulldogs(art, loading) {
  const dogs = [
    ['mais-velho', 'Branco com manchas pretas, sentado', 'mais-velho'],
    ['manchada', 'Branca menor com manchas pretas, deitada com uma folha na boca', 'manchada-folha'],
    ['preto', 'Preto maior, em pé com a língua comprida de fora', 'preto-lingua'],
    ['preta', 'Preta menor, deitada com um olho mais arregalado', 'preta-olho']
  ];
  const group = document.createElement('span');
  group.className = 'ju-bulldogs';
  group.setAttribute('aria-hidden', 'true');
  const button = art.parentElement;
  button.setAttribute('aria-description', `Quatro bulldogues aguardam na calçada. ${dogs.map(dog => dog[1]).join('. ')}.`);

  for (const [id, , sprite] of dogs) {
    const dog = document.createElement('span');
    dog.className = `ju-bulldog bulldog-${id}`;
    const image = new Image();
    image.src = `assets/rua/bulldog-${sprite}.webp`;
    image.alt = '';
    dog.append(image);
    group.append(dog);
    loading.push(image.decode());
  }
  art.append(group);
}

function prepareSection(page) {
  if (sections.has(page)) return sections.get(page);
  const world = mapStops[page];
  const facades = [preloadScenery(world.id)];
  if (world.id === 'juju') {
    jujuFamily ??= createJujuFamily({
      avatar: confirmed?.[0], player: familyPlayer, progress, allowSkip: jujuQA && jujuChallengesEnabled,
      challengesEnabled: jujuChallengesEnabled,
      onChange: recordJujuPin,
      onTalk() {
        manualDirection = 0;
        stopWalking();
        avatarAnimation.reset();
        closeWorld();
      },
      onWheel(x, start) {
        if (crossing || avatarAnimation.busy() || characterActions.busy()) return false;
        manualDirection = 0;
        closeWorld();
        walkTo(x, start);
        return true;
      },
      onSkip: () => changeSection(1, false, true)
    });
    facades.push(jujuFamily.ready);
  }
  if (world.id === 'juju' && confirmed?.[0] === 'juju' && !waveReady) {
    const image = new Image();
    image.src = jujuWave.source;
    facades.push(image.decode().then(() => { waveReady = true; }));
  }
  if (world.id === 'ju') loadEpisode();
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'world-object';
  button.dataset.world = world.id;
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-controls', 'map-details');
  button.setAttribute('aria-label', 'Visitar a fachada');

  const facade = new Image();
  facade.className = 'world-facade';
  facade.alt = '';
  facade.src = `assets/fachadas/${world.facade ?? world.id}.webp`;
  const art = document.createElement('span');
  art.className = 'world-art';
  facades.push(facade.decode().then(() => {
    art.style.setProperty('--ratio', facade.naturalWidth / facade.naturalHeight);
  }).catch(() => {
    art.classList.add('facade-fallback');
    const label = document.createElement('span');
    label.textContent = world.world;
    facade.replaceWith(label);
  }));

  const marker = document.createElement('span');
  marker.className = 'visit-marker';
  marker.setAttribute('role', 'img');
  art.append(facade, marker);
  if (world.id === 'joaquim' || world.id === 'thales') {
    const bench = document.createElement('span');
    bench.className = 'street-bench';
    bench.setAttribute('aria-hidden', 'true');
    art.append(bench);
  }
  button.append(art);
  placeDoor(world, art, facade, facades);
  placeWindowDogs(world, art, facades);
  const ownShop = world.id === 'ju' && confirmed?.[0] === 'ju';
  if (ownShop) placeJuBulldogs(art, facades);
  const streetSprites = {
    ju: ownShop ? [] : [['ju-dormindo', 'Ju dorme em duas cadeiras']],
    gabriel: [['patixa', 'Patixa Teló acena na entrada']],
    alan: [['capivara', 'Capivara de coral'], ['caranguejo', 'Caranguejo de caju'], ['mariposa', 'Mariposa lunar']]
  };
  for (const [sprite, description] of streetSprites[world.id] ?? []) {
    const character = document.createElement('span');
    character.className = `facade-sprite ${sprite}`;
    const image = new Image();
    image.src = `assets/rua/${sprite}.webp`;
    image.alt = '';
    character.setAttribute('aria-hidden', 'true');
    character.append(image);
    art.append(character);
    facades.push(image.decode());
    button.setAttribute('aria-description', [button.getAttribute('aria-description'), description].filter(Boolean).join('. '));
  }
  if (world.id === 'manu') {
    const cat = document.createElement('span');
    cat.className = 'manu-cat';
    cat.setAttribute('aria-hidden', 'true');
    art.append(cat);
  }
  button.addEventListener('click', event => {
    if (jujuChallengesEnabled && event.target.closest('[data-dog="janja"]')) jujuFamily.talkToJanja();
    else visitWorld(world, button);
  });
  if (page === sectionCount - 1) {
    const sprites = ['aldebaran-praia', 'aldebaran-abraco', 'aldebaran-guia'];
    if (confirmed?.[0] === 'ju') sprites.push('ju-abraco');
    for (const sprite of sprites) {
      const image = new Image();
      image.src = `assets/jogadores/${sprite}.webp`;
      facades.push(image.decode());
    }
  }
  if (world.id === 'alan') characterActions.preloadPassers(facades);
  const section = { button, ready: Promise.allSettled(facades) };
  sections.set(page, section);
  return section;
}

function revealGuide(trigger, line, atWorld = false) {
  cancelManualMovement();
  activeStop = trigger;
  trigger.setAttribute('aria-expanded', 'true');
  $('world-info').hidden = !atWorld;
  $('guide-line').textContent = line;
  $('guide-dialog-portrait').hidden = trigger !== guide;
  $('map-details').hidden = false;
  mapScene.classList.toggle('guide-speaking', trigger === guide);
  $('close-world').focus({ preventScroll: true });
}

function alignGuideSong() {
  const scene = bounds();
  const bubble = bounds(guideSong);
  const halfWidth = bubble.width / 2;
  const anchor = bounds(guide).left + guide.offsetWidth / 2;
  const center = Math.max(scene.left + halfWidth + 8, Math.min(scene.right - halfWidth - 8, anchor));
  guide.style.setProperty('--song-offset', `${center - anchor}px`);
}

function hideGuideSong() {
  clearTimeout(songTimer);
  guideSong.hidden = true;
  $('guide-song-status').textContent = '';
}

function showGuideSong() {
  const index = lastGuideSong < 0 ? Math.floor(Math.random() * guideSongs.length) : 1 - lastGuideSong;
  const line = guideSongs[index];
  lastGuideSong = index;
  guideSong.textContent = `♫ ${line} ♪`;
  guideSong.hidden = false;
  $('guide-song-status').textContent = `Cantando: ${line}`;
  alignGuideSong();
  songTimer = setTimeout(hideGuideSong, 2950);
}

function talkToGuide(trigger, line) {
  if (crossing) return;
  manualDirection = 0;
  stopWalking();
  closeWorld();
  revealGuide(trigger, line);
}

function closeWorld(restoreFocus = false) {
  closeNarrative();
  hideGuideSong();
  $('map-details').hidden = true;
  mapScene.classList.remove('guide-speaking');
  if (snore) snore.pause();
  activeStop?.setAttribute('aria-expanded', 'false');
  if (restoreFocus) activeStop?.focus({ preventScroll: true });
  activeStop = null;
}

let sceneFrame = 0;
let previousSceneFrame = 0;
let beachSongAt = Infinity;
const atmosphericPhases = [
  ['day', 'Dia'],
  ['dusk', 'Entardecer'],
  ['night', 'Noite']
];
let barkAudio;
let barkingDog;
let dogSoundEnabled = false;
let nextBarkAt;
let barkEndsAt;
let nextBarkDog = 0;

function stopBark() {
  barkingDog?.classList.remove('barking');
  barkingDog = null;
  barkAudio?.pause();
}

function playWindowBark(now = performance.now()) {
  const windows = mapScene.querySelectorAll('.window-dog:not([data-dog="janja"])');
  if (!windows.length) return;
  stopBark();
  barkingDog = windows[nextBarkDog++ % windows.length];
  barkingDog.classList.add('barking');
  barkEndsAt = now + 1150;
  nextBarkAt = now + 8500 + Math.random() * 7500;
  if (dogSoundEnabled) playBarkSound();
}

function playBarkSound() {
  barkAudio ??= new Audio('assets/rua/latido.mp3');
  barkAudio.volume = .55;
  barkAudio.currentTime = 0;
  barkAudio.play().catch(() => {});
}

let juBulldogs;
let juWasWelcomed = progress.read()?.events.includes('ju-bulldogs') ?? false;
let bulldogAudio;
let nextBulldogCall = Infinity;
let nextBulldogCheck = 0;
let bulldogCallUntil = 0;
let bulldogWhineAt = Infinity;

function stopBulldogCall() {
  juBulldogs?.classList.remove('calling');
  if (juBulldogs) barkAudio?.pause();
  bulldogAudio?.pause();
  bulldogCallUntil = 0;
  bulldogWhineAt = Infinity;
}

function startBulldogCall(now) {
  if (!juBulldogs || juWasWelcomed) return;
  juBulldogs.classList.add('calling');
  bulldogCallUntil = now + 2700;
  nextBulldogCall = now + 6500 + Math.random() * 2800;
  if (dogSoundEnabled) {
    playBarkSound();
    bulldogWhineAt = now + 600;
  }
}

function juDogPosition(scene) {
  const dog = bounds(juBulldogs.querySelector('.bulldog-mais-velho'));
  return (dog.left + dog.width / 2 - scene.left) * 100 / scene.width;
}

function arrangeBulldogs(group) {
  const player = bounds(streetPlayer);
  const center = player.left + player.width / 2;
  const positions = [[-.67, -.19], [-.92, .06], [.73, -.15], [.96, .08]];
  const dogs = [...group.querySelectorAll('.ju-bulldog')];
  dogs.forEach((dog, index) => {
    const [side, depth] = positions[index];
    const rect = bounds(dog);
    dog.style.setProperty('--greeting-dx', `${center + side * player.width - rect.left - rect.width / 2}px`);
    dog.style.setProperty('--greeting-dy', `${player.bottom + depth * player.height - rect.bottom}px`);
    dog.style.setProperty('--dog-facing', String(side < 0 ? 1 : -1));
  });
}

function welcomeJu(afterGreeting) {
  if (!juBulldogs || juWasWelcomed) {
    afterGreeting?.();
    return;
  }
  juWasWelcomed = true;
  progress.complete('ju-bulldogs');
  stopBulldogCall();
  nextBulldogCall = Infinity;
  const group = juBulldogs;
  characterActions.greetDogs(() => {
    group.classList.remove('gathering');
    afterGreeting?.();
  });
  arrangeBulldogs(group);
  group.classList.add('gathering');
}

function updateBulldogs(now) {
  if (!juBulldogs || juWasWelcomed || crossing) return;
  if (now >= nextBulldogCheck && !facadeDestination && $('map-details').hidden) {
    nextBulldogCheck = now + 120;
    const scene = bounds();
    const reach = streetPlayer.offsetWidth * 52 / scene.width;
    if (Math.abs(playerX - juDogPosition(scene)) <= reach) {
      welcomeJu();
      return;
    }
  }
  if (bulldogCallUntil && now >= bulldogCallUntil) stopBulldogCall();
  if (dogSoundEnabled && now >= bulldogWhineAt) {
    bulldogWhineAt = Infinity;
    bulldogAudio ??= new Audio('assets/rua/bulldog-chorinho.mp3');
    bulldogAudio.volume = .48;
    bulldogAudio.currentTime = 0;
    bulldogAudio.play().catch(() => {});
  }
  if (now >= nextBulldogCall) startBulldogCall(now);
}

let atmosphereIndex = 0;
let nextAtmosphereChange = 0;
const atmosphereDuration = 24000;

function nextAtmosphere() {
  atmosphereIndex = (atmosphereIndex + 1) % atmosphericPhases.length;
  const [phase, label] = atmosphericPhases[atmosphereIndex];
  mapScene.dataset.atmosphere = phase;
  $('time-of-day').textContent = label;
  nextAtmosphereChange = performance.now() + atmosphereDuration;
}

function placeGuide(position, opacity = 1) {
  guide.style.left = `${position.x}%`;
  guide.style.bottom = `${position.y}%`;
  guide.style.opacity = opacity;
  guidePosition = position;
}

const beachPhases = {
  playing: 'playing', running: 'running', hugging: 'hugging',
  withPH: 'withPH', returning: 'returning', rested: 'rested'
};
const beachActivities = ['sidewalk', 'sand', 'castle', 'water', 'swim', 'shore', 'back'];
let beachPhase = beachPhases.playing;
let beachHugElapsed = 0;
let pendingBeachVisit = null;
let beachPlay;
let guidePosition;

function beachBusy() {
  return beachPhase === beachPhases.hugging || beachPhase === beachPhases.withPH;
}

function setBeachPose(phase, pose) {
  beachPhase = phase;
  guide.dataset.pose = pose;
  guide.hidden = false;
  guide.disabled = phase !== beachPhases.playing && phase !== beachPhases.rested;
}

function beachSpots(scene) {
  const shoreY = (scene.bottom - bounds($('map-walkway')).top) * 100 / scene.height;
  return {
    castle: { x: 27, y: shoreY + 3 },
    sea: { x: 31, y: shoreY + 6.5 }
  };
}

function resetBeachGuide() {
  guide.classList.remove('facing-left');
  setBeachPose(beachPhases.playing, 'playing');
  pendingBeachVisit = null;
  beachSongAt = performance.now() + 4500 + Math.random() * 4500;
  placeGuide(beachSpots(bounds()).castle);
}

function playerBeachPosition(scene) {
  const player = bounds(streetPlayer);
  return { x: playerX, y: (scene.bottom - player.bottom) / scene.height * 100 };
}

function advanceBeachPosition(from, to, delta) {
  const distance = Math.hypot(to.x - from.x, to.y - from.y);
  const fraction = reducedMotion.matches ? 1 : Math.min(1, delta * .053 / Math.max(.01, distance));
  return fraction === 1 ? to : {
    x: from.x + (to.x - from.x) * fraction,
    y: from.y + (to.y - from.y) * fraction
  };
}

function moveBeachGuide(to, delta) {
  if (Math.abs(to.x - guidePosition.x) > .28) guide.classList.toggle('facing-left', to.x < guidePosition.x);
  const position = advanceBeachPosition(guidePosition, to, delta);
  placeGuide(position);
  return position === to;
}

function moveBeachPlayer(to, delta) {
  if (Math.abs(to.x - beachPlay.position.x) > .28) streetPlayer.classList.toggle('facing-left', to.x < beachPlay.position.x);
  const position = advanceBeachPosition(beachPlay.position, to, delta);
  beachPlay.position = position;
  positionPlayer(position.x);
  streetPlayer.style.bottom = position.y + '%';
  return position === to;
}

function beginBeachEncounter() {
  hideGuideSong();
  if (confirmed[0] !== 'ph') {
    setBeachPose(beachPhases.running, 'running');
    return;
  }
  manualDirection = 0;
  stopWalking();
  const origin = playerBeachPosition(bounds());
  beachPlay = { origin, position: origin, step: 0, elapsed: 0 };
  setBeachPose(beachPhases.withPH, 'playing');
  mapScene.dataset.beachActivity = 'sidewalk';
  updateProgress();
}

function endBeachEncounter(nextPhase, pose) {
  setBeachPose(nextPhase, pose);
  progress.complete('aldebaran-encounter');
  $('guide-song-status').textContent = '';
  updateProgress();
  const visit = pendingBeachVisit;
  pendingBeachVisit = null;
  visit?.();
}

function updateBeachPlay(delta, { castle, sea }) {
  const stage = beachActivities[beachPlay.step];
  const separation = (streetPlayer.offsetWidth + 12) * 100 / mapScene.clientWidth;
  const sand = { x: castle.x - separation, y: castle.y };
  const sidewalk = { x: sand.x, y: beachPlay.origin.y };
  const swim = { x: sea.x - separation, y: sea.y };
  let done;

  if (stage === 'castle' || stage === 'swim') {
    beachPlay.elapsed += delta;
    done = beachPlay.elapsed >= (stage === 'castle' ? 2200 : 2700);
  } else if (stage === 'sidewalk' || stage === 'sand' || stage === 'back') {
    const goal = stage === 'sidewalk' ? sidewalk : stage === 'sand' ? sand : beachPlay.origin;
    done = moveBeachPlayer(goal, delta);
  } else {
    const inWater = stage === 'water';
    const playerArrived = moveBeachPlayer(inWater ? swim : sidewalk, delta);
    const guideArrived = moveBeachGuide(inWater ? sea : castle, delta);
    done = playerArrived && guideArrived;
  }
  if (!done) return;

  const next = beachActivities[++beachPlay.step];
  if (!next) {
    streetPlayer.style.removeProperty('bottom');
    delete mapScene.dataset.beachActivity;
    beachPlay = null;
    beachSongAt = performance.now() + 4500;
    endBeachEncounter(beachPhases.rested, 'playing');
    return;
  }

  beachPlay.elapsed = 0;
  mapScene.dataset.beachActivity = next;
  if (next === 'castle') {
    streetPlayer.classList.remove('facing-left');
    $('guide-song-status').textContent = 'PH e Aldebaran estão brincando na areia.';
  } else if (next === 'swim') {
    guide.dataset.pose = 'swimming';
    $('guide-song-status').textContent = 'PH e Aldebaran estão tomando banho de mar.';
  } else if (next === 'water' || next === 'shore') {
    guide.dataset.pose = 'running';
  } else if (next === 'back') {
    guide.dataset.pose = 'playing';
  }
}

function followBeachGuide(delta) {
  const scene = bounds();
  const spots = beachSpots(scene);
  if (beachPlay) {
    updateBeachPlay(delta, spots);
    return;
  }
  const shop = bounds(mapScene.querySelector('[data-world="ph"] .world-art'));
  const shopX = (shop.left + shop.width / 2 - scene.left) * 100 / scene.width;
  const player = playerBeachPosition(scene);

  if (beachPhase === beachPhases.playing) {
    const approachingGuide = !pendingBeachVisit && ['ju', 'ph'].includes(confirmed[0]) && Math.abs(player.x - guidePosition.x) <= 7;
    const atShop = Math.abs(player.x - shopX) <= 13;
    if (approachingGuide || (atShop && (confirmed[0] !== 'ph' || !facadeDestination))) beginBeachEncounter();
  }

  if (beachPhase === beachPhases.running) {
    const hugSpot = { x: player.x - 1.35, y: player.y };
    if (moveBeachGuide(hugSpot, delta)) {
      manualDirection = 0;
      stopWalking();
      guide.classList.remove('facing-left');
      setBeachPose(beachPhases.hugging, 'hugging');
      characterActions.moved();
      mapScene.classList.add('beach-hug');
      if (confirmed[0] === 'ju') {
        mapScene.classList.add('beach-hug-ju');
        streetPlayer.classList.add('facing-left');
      }
      beachHugElapsed = 0;
      $('guide-song-status').textContent = confirmed[0] === 'ju'
        ? 'Ju e Aldebaran se abraçaram!'
        : 'Aldebaran te deu um abraço!';
      updateProgress();
    }
    return;
  }

  if (beachPhase === beachPhases.hugging) {
    beachHugElapsed += delta;
    if (beachHugElapsed >= 2000) {
      mapScene.classList.remove('beach-hug', 'beach-hug-ju');
      endBeachEncounter(beachPhases.returning, 'running');
    }
    return;
  }

  if (beachPhase === beachPhases.returning && moveBeachGuide(spots.castle, delta)) {
    guide.classList.remove('facing-left');
    setBeachPose(beachPhases.rested, 'playing');
  }
}

function updateScene(now) {
  sceneFrame = requestAnimationFrame(updateScene);
  const delta = Math.min(100, now - previousSceneFrame);
  previousSceneFrame = now;
  if (barkingDog && now >= barkEndsAt) stopBark();
  if (now >= nextBarkAt) playWindowBark(now);
  updateBulldogs(now);
  avatarAnimation.update(now);
  if (!crossing) characterActions.update(now, delta);
  if (mapScene.dataset.stop === 'juju') {
    if (!crossing && $('map-details').hidden) jujuFamily.update(delta, reducedMotion.matches);
    else jujuFamily.suspend();
  }
  if (!reducedMotion.matches && now >= nextAtmosphereChange) nextAtmosphere();
  if (crossing || guide.hidden) return;
  const panelClosed = $('map-details').hidden;
  if (panelClosed || beachPhase === beachPhases.returning) followBeachGuide(delta);
  if (panelClosed && (beachPhase === beachPhases.playing || beachPhase === beachPhases.rested) && now >= beachSongAt) {
    showGuideSong();
    beachSongAt = now + 14000 + Math.random() * 10000;
  }
}

function resetScene() {
  cancelAnimationFrame(sceneFrame);
  mapScene.classList.remove('beach-hug', 'beach-hug-ju');
  delete mapScene.dataset.beachActivity;
  streetPlayer.style.removeProperty('bottom');
  beachPlay = null;
  if (mapPage === sectionCount - 1) {
    resetBeachGuide();
  } else {
    guide.hidden = true;
    guide.disabled = true;
    beachPhase = beachPhases.playing;
    pendingBeachVisit = null;
  }
  syncSceneLoop();
}

let arrivalTimer;
function renderMap(rememberLocation = true) {
  avatarAnimation.reset();
  closeWorld();
  jujuFamily?.leave();
  juBulldogs?.classList.remove('gathering');
  const { id } = mapStops[mapPage];
  const { button } = prepareSection(mapPage);
  if (visited.has(id)) markVisited(button);
  $('map-objects').replaceChildren(button);
  composeScenery(mapScene, id);
  if (rememberLocation) progress.move(id);
  mapScene.dataset.stop = id;
  mapScene.dataset.facadeSide = mapPage % 2 === 0 ? 'right' : 'left';
  if (id === 'juju') {
    jujuFamily.enter(mapScene);
    if (jujuChallengesEnabled) recordJujuPin();
  }
  clearTimeout(arrivalTimer);
  mapArrival.hidden = id !== 'juju';
  if (id === 'juju') {
    mapArrival.textContent = mapStops[mapPage].world;
    arrivalTimer = setTimeout(() => { mapArrival.hidden = true; }, 2100);
  }
  characterActions.reset(id === 'alan', confirmed[0]);
  stopBark();
  stopBulldogCall();
  juBulldogs = mapScene.querySelector('.ju-bulldogs');
  nextBulldogCall = juBulldogs && !juWasWelcomed ? performance.now() + 650 : Infinity;
  const hasWindowDogs = Boolean(windowDogs[id]);
  $('dog-sound').hidden = !hasWindowDogs && !juBulldogs;
  updateAudioIndicator();
  nextBarkAt = hasWindowDogs ? performance.now() + 6000 + Math.random() * 3000 : Infinity;
  laneY = bounds(streetPlayer).bottom;
  groundObstacles = [...mapScene.querySelectorAll(solidSelector)].filter(element => element.getClientRects().length).map(element => {
    const rect = bounds(element);
    // Only the ground contact is solid. The rest of a sprite can overlap visually.
    return { left: rect.left + rect.width * .22, right: rect.right - rect.width * .22,
      top: rect.bottom - 7, bottom: rect.bottom + 5 };
  });
  updateProgress();
  resetScene();
  sections.retain(mapPage);
  if (mapPage + 1 < sectionCount) prepareSection(mapPage + 1);
}

async function changeSection(direction, walkToExit = true, debugSkip = false) {
  const atJuju = mapStops[mapPage].id === 'juju';
  if (debugSkip ? !jujuQA || !atJuju || !jujuChallengesEnabled : direction > 0 && jujuChallengesBlockExit()) return;
  if (atJuju && jujuFamily.opened) return;
  const destination = mapPage + direction;
  if (crossing || beachBusy() || destination < 0 || destination >= sectionCount) return;
  mapOptions.open = false;
  jujuFamily?.interrupt();
  avatarAnimation.reset();
  closeWorld();
  manualDirection = 0;
  crossing = true;
  updateProgress();
  const nextSection = prepareSection(destination);
  if (walkToExit) {
    await new Promise(resolve => walkTo(direction > 0 ? 98 : 2, resolve));
  } else {
    stopWalking();
  }
  $('map-progress').textContent = 'Abrindo o trecho…';
  await nextSection.ready;
  mapPage = destination;
  crossing = false;
  positionPlayer(walkToExit ? (direction > 0 ? 3 : 97) : (direction > 0 ? 7 : 93));
  renderMap(!debugSkip);
  $('map-walkway').focus({ preventScroll: true });
  if (walkToExit) walkTo(direction > 0 ? 7 : 93);
}

function stepPlayer(direction) {
  if (crossing || characterActions.busy() || avatarAnimation.busy() || beachBusy() || !$('map-details').hidden) return;
  jujuFamily?.interrupt();
  pendingBeachVisit = null;
  facadeDestination = false;
  const step = streetPlayer.offsetWidth * .46 / mapScene.clientWidth * 100;
  const target = playerTarget + direction * step;
  if (target > 96 && !$('map-next').disabled) {
    changeSection(1);
  } else if (target < 4 && mapPage > 0) {
    changeSection(-1);
  } else {
    walkTo(Math.max(4, Math.min(96, target)));
  }
}

async function openMap() {
  if (!confirmed || crossing) return;
  crossing = true;
  const [id, name] = confirmed;
  const avatar = new Image();
  const walkSheet = id === 'juju' ? 'juju-caminhada' : id + '-andar';
  avatar.src = `assets/jogadores/${walkSheet}.webp`;
  $('open-map').setAttribute('aria-busy', 'true');
  const avatarReady = avatar.decode().then(() => true, () => false);
  const initialImages = [prepareSection(mapPage).ready, avatarReady];
  if (!usesRebuiltScenery(mapStops[mapPage].id)) {
    const coastDay = new Image();
    coastDay.src = 'assets/cenarios-e-atlas/orla-beira-mar-dia.webp';
    initialImages.push(coastDay.decode());
  }
  characterActions.preload(id, initialImages);
  await Promise.allSettled(initialImages);
  $('open-map').removeAttribute('aria-busy');
  $('map-player-name').textContent = name;
  $('map-player-image').src = portrait(id);
  const avatarLoaded = await avatarReady;
  streetPlayer.classList.toggle('avatar-fallback', !avatarLoaded);
  streetPlayer.style.setProperty('--avatar-sheet', `url("${avatarLoaded ? avatar.src : portrait(id)}")`);
  streetPlayer.classList.toggle('avatar-faces-left', id === 'juju');
  positionPlayer(8);
  crossing = false;
  nextAtmosphereChange = performance.now() + atmosphereDuration;
  mapScene.toggleAttribute('data-rebuilt-scenery', usesRebuiltScenery(mapStops[mapPage].id));
  show('map');
  fitViewport();
  renderMap();
  $('map-walkway').focus({ preventScroll: true });
}
$('open-map').addEventListener('click', openMap);
const resetConfirmation = createConfirmation($('new-game-confirmation'), {
  onConfirm() {
    progress.clear();
    if ($('intro').hidden) {
      location.reload();
      return;
    }
    visited.clear();
    mapPage = 0;
    juWasWelcomed = false;
    $('continue-game')?.remove();
    enterSelection();
  },
  onVisibility: syncSceneLoop
});
$('play').addEventListener('click', event => {
  if (progress.read()) resetConfirmation.open(event.currentTarget);
  else enterSelection();
});
$('new-game').addEventListener('click', event => resetConfirmation.open(event.currentTarget));
$('map-prev').addEventListener('click', () => changeSection(-1, false));
$('map-next').addEventListener('click', () => changeSection(1, false));
$('close-world').addEventListener('click', () => closeWorld(true));
guide.addEventListener('click', () => {
  if (mapOptions.open || crossing || beachBusy()) return;
  if (beachPhase === beachPhases.playing && ['ju', 'ph'].includes(confirmed[0])) {
    closeWorld();
    beginBeachEncounter();
  } else {
    talkToGuide(guide, 'Olha bem as janelas e os telhados. Tem surpresa escondida por aí!');
  }
});
$('time-of-day').addEventListener('click', nextAtmosphere);
function updateAudioIndicator() {
  $('map-audio').textContent = dogSoundEnabled && !$('dog-sound').hidden ? 'Latidos ligados' : 'Som desligado';
}
function cancelManualMovement() {
  if (!manualDirection) return;
  manualDirection = 0;
  if (!crossing) stopWalking();
}
mapOptions.addEventListener('toggle', () => {
  if (mapOptions.open) {
    cancelManualMovement();
    if (!crossing && !beachBusy() && playerTarget !== playerX) stopWalking();
  }
  syncSceneLoop();
});
$('map').addEventListener('focusout', event => {
  if (!$('map').contains(event.relatedTarget)) cancelManualMovement();
});
$('dog-sound').addEventListener('click', event => {
  dogSoundEnabled = !dogSoundEnabled;
  event.currentTarget.setAttribute('aria-pressed', String(dogSoundEnabled));
  event.currentTarget.textContent = dogSoundEnabled ? 'Latidos: com som' : 'Latidos: sem som';
  updateAudioIndicator();
  if (dogSoundEnabled) {
    if (juBulldogs) startBulldogCall(performance.now());
    else playWindowBark();
  } else {
    barkAudio?.pause();
    bulldogAudio?.pause();
    bulldogWhineAt = Infinity;
  }
});
window.addEventListener('resize', () => {
  if (!guideSong.hidden) alignGuideSong();
});
let walkwayPress;
const walkway = $('map-walkway');
walkway.addEventListener('pointerdown', event => {
  if (event.isPrimary && event.button === 0) {
    walkwayPress = { id: event.pointerId, x: event.clientX, y: event.clientY };
  } else {
    walkwayPress = undefined;
  }
});
walkway.addEventListener('pointercancel', () => { walkwayPress = undefined; });
walkway.addEventListener('pointermove', event => {
  if (walkwayPress?.id === event.pointerId &&
      Math.hypot(walkwayPress.x - event.clientX, walkwayPress.y - event.clientY) > 12) {
    walkwayPress = undefined;
  }
});
walkway.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse') walkwayPress = undefined;
});
walkway.addEventListener('pointerup', event => {
  if (walkwayPress?.id !== event.pointerId) walkwayPress = undefined;
});
walkway.addEventListener('click', event => {
  if (crossing || characterActions.busy() || avatarAnimation.busy() || beachBusy() ||
      mapOptions.open || !$('map-details').hidden || jujuFamily?.opened) return;
  if (!event.detail) {
    prepareSection(mapPage).button.click();
    return;
  }
  const press = walkwayPress;
  walkwayPress = undefined;
  if (!press || Math.hypot(press.x - event.clientX, press.y - event.clientY) > 12) return;
  const target = walkwayX(toWorld(mapScene, event.clientX, event.clientY), bounds(walkway));
  if (target === null) return;

  jujuFamily?.interrupt();
  pendingBeachVisit = null;
  facadeDestination = false;
  manualDirection = 0;
  if (target < 4 || target > 96) {
    const direction = target < 4 ? -1 : 1;
    walkTo(direction < 0 ? 4 : 96, () => stepPlayer(direction));
  } else {
    walkTo(target);
  }
});
$('map').addEventListener('keydown', event => {
  if (mapOptions.open) {
    if (event.key === 'Escape') {
      mapOptions.open = false;
      mapOptions.querySelector('summary').focus();
    }
    return;
  }
  if (event.key === 'Escape' && (!$('map-details').hidden || !guideSong.hidden)) {
    closeWorld(true);
    return;
  }
  if (!$('map-details').hidden || jujuFamily?.opened) return;
  if (['ArrowUp', 'ArrowDown'].includes(event.key)) {
    if (mapViewport.contains(event.target)) event.preventDefault();
    return;
  }
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const direction = event.key === 'ArrowLeft' ? -1 : 1;
  if (crossing || characterActions.busy() || avatarAnimation.busy() || beachBusy() || manualDirection === direction || event.repeat) return;
  jujuFamily?.interrupt();
  pendingBeachVisit = null;
  facadeDestination = false;
  if (reducedMotion.matches) {
    stepPlayer(direction);
    return;
  }
  manualDirection = direction;
  manualStart = playerX;
  walkTo(direction < 0 ? 4 : 96, () => {
    if (manualDirection === direction) stepPlayer(direction);
  });
});
window.addEventListener('keyup', event => {
  const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (direction === undefined || direction !== manualDirection) return;
  manualDirection = 0;
  if (crossing) return;
  const tapping = Math.abs(playerX - manualStart) < .3;
  stopWalking();
  if (tapping) stepPlayer(direction);
});
window.addEventListener('blur', cancelManualMovement);

let snore;
$('play-snore').addEventListener('click', () => {
  progress.discover('ju-snore');
  snore ??= new Audio('assets/rua/ronco.wav');
  snore.currentTime = 0;
  snore.play().catch(() => {});
});

function syncSceneLoop() {
  cancelAnimationFrame(sceneFrame);
  const paused = mapOptions.open || resetConfirmation.opened;
  mapScene.classList.toggle('paused', paused);
  if ($('map').hidden || document.hidden || paused || mapScene.classList.contains('scene-offscreen')) {
    jujuFamily?.suspend();
    return;
  }
  previousSceneFrame = performance.now();
  sceneFrame = requestAnimationFrame(updateScene);
}

// Pausa os detalhes decorativos quando o mapa não está visível.
if ('IntersectionObserver' in window) {
  new IntersectionObserver(entries => {
    mapScene.classList.toggle('scene-offscreen', !entries[0].isIntersecting);
    syncSceneLoop();
  }, { threshold: 0 }).observe(mapScene);
}
document.addEventListener('visibilitychange', () => {
  document.documentElement.classList.toggle('page-hidden', document.hidden);
  if (document.hidden) { cancelManualMovement(); stopBulldogCall(); stopBark(); }
  syncSceneLoop();
});

const characterActions = createCharacterActions({
  $, mapScene, streetPlayer, progress,
  playerX: () => playerX,
  canInteract: () => !mapOptions.open && !crossing && !facadeDestination && !beachBusy() && $('map-details').hidden,
  stopPlayer: () => { manualDirection = 0; stopWalking(); },
  beachBusy
});
const newGame = $('play');
newGame.disabled = false;
if (progress.read()) {
  const template = $('continue-game-template');
  const continueGame = template.content.firstElementChild.cloneNode(true);
  template.after(continueGame);
  newGame.setAttribute('aria-haspopup', 'dialog');
  continueGame.addEventListener('click', () => {
    confirmed = characters.find(([id]) => id === progress.read()?.player);
    if (!confirmed) return;
    newGame.disabled = true;
    continueGame.disabled = true;
    offerLandscape();
    openMap();
  });
  continueGame.focus({ preventScroll: true });
} else {
  newGame.focus({ preventScroll: true });
}

let episodeRequest;
let narrativeSession;
let narrativeVersion = 0;

function loadEpisode() {
  episodeRequest ??= fetch(new URL('./game/ju.json', import.meta.url))
    .then(response => {
      if (!response.ok) throw new Error('Episódio indisponível');
      return response.json();
    })
    .catch(() => { episodeRequest = null; });
  return episodeRequest;
}

function closeNarrative() {
  narrativeVersion++;
  narrativeSession = null;
  $('narrative').hidden = true;
}

async function showNarrative() {
  const version = ++narrativeVersion;
  const episode = await loadEpisode();
  if (!episode || version !== narrativeVersion) return;
  narrativeSession = createNarrative(episode, {
    player: confirmed[0],
    scene: mapStops[mapPage].id,
    hasEvent: id => progress.read().events.includes(id),
    choice: id => progress.read().choices[id],
    choose: (key, value) => {
      progress.choose(key, value);
      progress.complete('ju-episode');
    }
  }, { hearts: characterActions.reactWithHearts });
  renderNarrative(false);
}

function renderNarrative(focus) {
  const node = narrativeSession?.current();
  const panel = $('narrative');
  if (!node) {
    panel.hidden = true;
    if (focus) $('close-world').focus({ preventScroll: true });
    return;
  }
  panel.hidden = false;
  $('narrative-speaker').textContent = characters.find(([id]) => id === node.speaker)?.[1] ?? 'Narrador';
  $('narrative-line').textContent = node.text;
  const controls = $('narrative-options');
  controls.replaceChildren();
  const add = (label, action) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'map-nav';
    button.textContent = label;
    button.addEventListener('click', () => { action(); renderNarrative(true); });
    controls.append(button);
  };
  const options = narrativeSession.options();
  for (const option of options) add(option.label, () => narrativeSession.choose(option.id));
  if (!options.length) add(node.next ? 'Continuar' : 'Concluir', () => narrativeSession.next());
  const seenKey = 'ju-seen-' + narrativeSession.currentId();
  const seen = progress.read()?.events.includes(seenKey);
  if (node.next && seen) add('Pular fala', () => narrativeSession.next());
  if (node.next && !seen) progress.complete(seenKey);
  if (focus) controls.firstElementChild?.focus({ preventScroll: true });
}

function markVisited(button) {
  button.classList.add('visited');
  const marker = button.querySelector('.visit-marker');
  marker.textContent = '✓';
  marker.setAttribute('aria-label', 'Visitada');
}
