const characters = [
  ['juju', 'Juju', 'Psicóloga criativa, adora desenhar, tatuagem, cachorros e modelar corações de argila.', '25/01/1991'],
  ['vicente', 'Vicente', 'Artista e restaurador do Cariri, é minucioso, adora uma boa história e uma cerveja.', '26/01/1984'],
  ['joaquim', 'Joaquim (Joa)', 'Farmacêutico carismático e cheio de energia. Gosta de desafios, anime e Libras.', '19/02/1990'],
  ['ju', 'Ju', 'Farmacêutica romântica, fã de brega, abraços e dos seus quatro bulldogs.', '08/04/1986'],
  ['gabriel', 'Gabriel (Gabis)', 'Psicólogo irreverente e sarcástico, gosta de livros, cartas e memes da Patixa Teló.', '08/04/1990'],
  ['thales', 'Thales', 'Designer gráfico baiano, brincalhão e apaixonado por artes.', '16/05/1994'],
  ['alan', 'Alan', 'Farmacêutico animado, fã de viagens, happy hours, Taylor Swift e Pokémon.', '20/05/1990'],
  ['ph', 'PH', 'Comunicativo e irreverente, gosta de natureza, viagens, cerveja, artes e temas nerds.', '05/06/1985'],
  ['jana', 'Janaína (Jana)', 'Trabalha com radiologia e radioterapia e gosta de viagens e maquiagem.', '01/07/1993'],
  ['airton', 'Airton', 'Juiz que gosta de conversar sobre os mais variados assuntos.', '03/11/1970'],
  ['manu', 'Manu', 'Psicóloga sarcástica que ama gatos, viagens, karaokê e funk.', '06/11/1990'],
  ['genis', 'Genilson (Genis)', 'Farmacêutico competitivo, gosta de esportes, aventuras, viagens e lembrancinhas.', '01/12/1991'],
  ['lucas', 'Lucas', 'Advogado de Porto Velho, coleciona camisas de futebol e gosta de aquarismo.', '27/12/1997']
];
const $ = id => document.getElementById(id);
const screens = ['intro', 'selection', 'success', 'map'];
let selected = 0;
let confirmed = null;
const playerKey = 'cabare-personagem';
// Recarregar a página inicia uma nova partida.
try { sessionStorage.removeItem(playerKey); } catch (_) { /* O jogo também funciona sem armazenamento. */ }
const portrait = id => `assets/retratos/${id}${['juju', 'ju', 'joaquim'].includes(id) ? '-editado.png' : '.webp'}`;
const buttons = characters.map(([id, name], index) => {
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'character';
  button.setAttribute('aria-label', name);
  button.innerHTML = `<img src="${portrait(id)}" alt=""><span class="character-name">${name}</span><span class="marker" aria-hidden="true">▼</span>`;
  button.addEventListener('click', () => select(index));
  button.addEventListener('keydown', event => {
    const columns = getComputedStyle($('roster')).gridTemplateColumns.split(' ').length;
    const offsets = {ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns, ArrowUp: -columns};
    if (!(event.key in offsets)) return;
    event.preventDefault();
    select((index + offsets[event.key] + characters.length) % characters.length);
    buttons[selected].focus();
  });
  $('roster').append(button); return button;
});
function select(index) {
  selected = index;
  const [id, name, description, birthday] = characters[index];
  buttons.forEach((button, i) => { button.classList.toggle('selected', i === index); button.setAttribute('aria-pressed', String(i === index)); });
  $('profile-image').src = `${portrait(id)}`;
  $('profile-image').alt = `Retrato de ${name}`;
  $('profile-name').textContent = name;
  $('profile-description').textContent = description;
  $('profile-birthday').textContent = birthday;
  $('profile-number').textContent = String(index + 1).padStart(2, '0');
}
function show(screen) { screens.forEach(id => $(id).hidden = id !== screen); }
$('play').addEventListener('click', () => { show('selection'); buttons[selected].focus(); });
$('confirm').addEventListener('click', () => {
  if (confirmed) return;
  confirmed = characters[selected];
  const [id, name] = confirmed;
  try { sessionStorage.setItem(playerKey, id); } catch (_) { /* A confirmação continua disponível se o armazenamento estiver bloqueado. */ }
  $('success-image').src = `${portrait(id)}`;
  $('success-image').alt = `Retrato de ${name}`;
  $('success-name').textContent = name;
  $('success-message').textContent = `${name} está pronto para entrar no cabaré!`;
  prepareSection(0);
  show('success'); $('open-map').focus();
});
select(0);

// As paradas seguem a ordem dos aniversários, com PH no trecho final.
const mapStops = [
  {id:'juju', facade:'juju-calcada', world:'Coração de argila', description:'Uma peça de argila em forma de coração espera por você.'},
  {id:'vicente', facade:'vicente-calcada', world:'O olho do restaurador', description:'Um azulejo recém-restaurado precisa de um olhar atento.'},
  {id:'joaquim', facade:'joaquim-calcada', world:'Treino do pergaminho', description:'Observe uma sequência de símbolos e encare o desafio.'},
  {id:'ju', facade:'ju-calcada', world:'Código do recado', description:'Decifre um recado digitado às pressas.'},
  {id:'gabriel', world:'A carta da Patixa', description:'Patixa dá as boas-vindas à casa de cartas.'},
  {id:'thales', world:'O cartaz secreto', description:'Uma pista em Libras revela um cartaz.'},
  {id:'alan', world:'Radar de pretendentes', description:'Entre no palco e investigue as pistas do radar.'},
  {id:'jana', world:'Nécessaire de viagem', description:'Prepare uma nécessaire para a próxima viagem.'},
  {id:'airton', world:'Tribunal do Boteco', description:'Examine as provas de um caso misterioso no tribunal do boteco.'},
  {id:'manu', world:'Qual é o funk?', description:'Descubra qual é a música pelas pistas visuais.'},
  {id:'genis', world:'Subida no Peru', description:'Encare uma aventura pela Montanha Colorida.'},
  {id:'lucas', world:'De quem é esse escudo?', description:'Combine escudos e camisas de futebol.'},
  {id:'ph', world:'Catálogo de espécies', description:'Explore a natureza e descubra novas espécies.'}
];
const sectionCount = mapStops.length;
const sections = new Map();
const visited = new Set();
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const mapScene = $('map-scene');
const streetPlayer = $('street-player');
const guide = $('street-guide');
const guideSong = $('guide-song');
const guideSongs = ['Pan pan pan pão de queijo!', 'Pega o Guanabará e vem!'];
let lastGuideSong = -1;
let songTimer;
const facadeDoors = {
  juju: [.402, .49, .206, .49, 'ajar', '#2e786a'],
  vicente: [.671, .548, .196, .435, 'ajar', '#3d6f5d'],
  joaquim: [.613, .676, .163, .309, 'closed', '#493f45'],
  ju: [.630, .514, .198, .474, 'closed', '#3b3150'],
  gabriel: [.416, .686, .164, .3, 'closed', '#4c2639'],
  thales: [.413, .523, .169, .457, 'closed', '#754c38'],
  alan: [.426, .723, .152, .264, 'closed', '#4b1c3d'],
  jana: [.414, .668, .165, .314, 'closed', '#254840'],
  airton: [.374, .514, .252, .464, 'ajar', '#563926'],
  manu: [.397, .664, .195, .315, 'closed', '#47224a'],
  genis: [.414, .605, .193, .378, 'ajar', '#4d3427'],
  lucas: [.434, .723, .138, .268, 'closed', '#243d58'],
  ph: [.425, .735, .151, .244, 'closed', '#354330']
};
const windowDogs = {
  juju: [
    ['cao-branca', 'Cadela branca na janela esquerda', 21, 79],
    ['cao-caramelo', 'Cadela marrom-clara na janela direita', 81, 79]
  ],
  vicente: [['cao-preto', 'Cão preto na janela da oficina', 41, 79]]
};
let mapPage = 0;
let playerX = 8;
let playerTarget = 8;
let walkFrame = 0;
let gaitDistance = 0;
let manualDirection = 0;
let manualStart = 0;
let crossing = false;
let activeStop = null;
let facadeDestination = false;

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
  streetPlayer.style.setProperty('--gait', '0%');
}

function walkTo(x, onArrival) {
  cancelAnimationFrame(walkFrame);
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
    streetPlayer.style.setProperty('--gait', `${frame * 12.5}%`);
    if (progress < 1) {
      walkFrame = requestAnimationFrame(step);
    } else {
      stopWalking();
      onArrival?.();
    }
  }
  walkFrame = requestAnimationFrame(step);
}

function updateProgress() {
  const ready = visited.has(mapStops[mapPage].id);
  $('map-next').disabled = crossing || mapPage === sectionCount - 1;
  $('map-prev').disabled = crossing || beachBusy() || mapPage === 0;
  $('map-progress').textContent = visited.size === mapStops.length
    ? 'Percurso concluído! Todas as fachadas foram visitadas.'
    : `${ready ? 'Fachada visitada' : 'Fachada por visitar'} · ${visited.size} de ${sectionCount} no total`;
  $('map-progress').classList.toggle('ready', ready);
}

function visitWorld(world, button) {
  if (crossing || characterActions.busy() || beachBusy()) return;
  facadeDestination = true;
  manualDirection = 0;
  closeWorld();
  const scene = mapScene.getBoundingClientRect();
  const facade = button.getBoundingClientRect();
  const meetingDogs = world.id === 'ju' && confirmed?.[0] === 'ju';
  const x = meetingDogs && !juWasWelcomed
    ? juDogPosition(scene) + streetPlayer.offsetWidth * 42 / scene.width
    : (facade.left + facade.width / 2 - scene.left) * 100 / scene.width;
  const visit = () => {
    characterActions.arrived(world.id);
    visited.add(world.id);
    button.classList.add('visited');
    button.querySelector('.visit-marker').textContent = '✓';
    button.querySelector('.visit-marker').setAttribute('aria-label', 'Visitada');
    $('world-name').textContent = world.world;
    $('play-snore').hidden = world.id !== 'ju' || meetingDogs;
    revealGuide(button, meetingDogs ? 'Os quatro bulldogues vieram receber você!' : world.description, true);
    updateProgress();
  };
  if (world.id === 'ph' && (beachPhase === beachPhases.playing || beachPhase === beachPhases.running)) {
    pendingBeachVisit = visit;
    walkTo(x);
  } else if (meetingDogs) {
    walkTo(x, () => welcomeJu(visit));
  } else {
    walkTo(x, visit);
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
    loading.push(interior.decode());
  } else {
    const fittedDoor = new Image();
    fittedDoor.src = `assets/fachadas/portas/${world.id}.webp`;
    doorSource = fittedDoor.src;
    loading.push(fittedDoor.decode());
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
  for (const [sprite, description, x, y] of dogs) {
    const window = document.createElement('span');
    window.className = 'window-dog';
    window.style.setProperty('--window-x', `${x}%`);
    window.style.setProperty('--window-y', `${y}%`);
    const image = new Image();
    image.src = `assets/rua/${sprite}-orelhas.webp`;
    const dog = document.createElement('span');
    dog.className = 'window-dog-sprite';
    dog.style.backgroundImage = `url("${image.src}")`;
    window.setAttribute('aria-hidden', 'true');
    window.append(dog);
    art.append(window);
    loading.push(image.decode().then(() => {
      dog.style.setProperty('--dog-ratio', image.naturalWidth / 5 / image.naturalHeight);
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
  const facades = [];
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
  button.addEventListener('click', () => visitWorld(world, button));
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
  const scene = mapScene.getBoundingClientRect();
  const bubble = guideSong.getBoundingClientRect();
  const halfWidth = bubble.width / 2;
  const anchor = guide.getBoundingClientRect().left + guide.offsetWidth / 2;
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
  const windows = mapScene.querySelectorAll('.window-dog');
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
let juWasWelcomed = false;
let bulldogAudio;
let nextBulldogCall = Infinity;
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
  const dog = juBulldogs.querySelector('.bulldog-mais-velho').getBoundingClientRect();
  return (dog.left + dog.width / 2 - scene.left) * 100 / scene.width;
}

function arrangeBulldogs(group) {
  const player = streetPlayer.getBoundingClientRect();
  const center = player.left + player.width / 2;
  const positions = [[-.67, -.19], [-.92, .06], [.73, -.15], [.96, .08]];
  const dogs = [...group.querySelectorAll('.ju-bulldog')];
  dogs.forEach((dog, index) => {
    const [side, depth] = positions[index];
    const rect = dog.getBoundingClientRect();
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
  const scene = mapScene.getBoundingClientRect();
  const reach = streetPlayer.offsetWidth * 52 / scene.width;
  if (!facadeDestination && $('map-details').hidden && Math.abs(playerX - juDogPosition(scene)) <= reach) {
    welcomeJu();
    return;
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
  const shoreY = (scene.bottom - $('map-walkway').getBoundingClientRect().top) * 100 / scene.height;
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
  placeGuide(beachSpots(mapScene.getBoundingClientRect()).castle);
}

function playerBeachPosition(scene) {
  const player = streetPlayer.getBoundingClientRect();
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
  const origin = playerBeachPosition(mapScene.getBoundingClientRect());
  beachPlay = { origin, position: origin, step: 0, elapsed: 0 };
  setBeachPose(beachPhases.withPH, 'playing');
  mapScene.dataset.beachActivity = 'sidewalk';
  updateProgress();
}

function endBeachEncounter(nextPhase, pose) {
  setBeachPose(nextPhase, pose);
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
  const scene = mapScene.getBoundingClientRect();
  const spots = beachSpots(scene);
  if (beachPlay) {
    updateBeachPlay(delta, spots);
    return;
  }
  const shop = mapScene.querySelector('[data-world="ph"] .world-art').getBoundingClientRect();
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
  if (document.hidden || mapScene.classList.contains('scene-offscreen')) return;
  if (barkingDog && now >= barkEndsAt) stopBark();
  if (now >= nextBarkAt) playWindowBark(now);
  updateBulldogs(now);
  characterActions.update(now, delta);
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
  previousSceneFrame = performance.now();
  sceneFrame = requestAnimationFrame(updateScene);
}

function renderMap() {
  closeWorld();
  juBulldogs?.classList.remove('gathering');
  const { id } = mapStops[mapPage];
  $('map-objects').replaceChildren(prepareSection(mapPage).button);
  mapScene.dataset.stop = id;
  mapScene.dataset.facadeSide = mapPage % 2 === 0 ? 'right' : 'left';
  characterActions.reset(id === 'alan', confirmed[0]);
  stopBark();
  stopBulldogCall();
  juBulldogs = mapScene.querySelector('.ju-bulldogs');
  nextBulldogCall = juBulldogs && !juWasWelcomed ? performance.now() + 650 : Infinity;
  const hasWindowDogs = Boolean(windowDogs[id]);
  $('dog-sound').hidden = !hasWindowDogs && !juBulldogs;
  nextBarkAt = hasWindowDogs ? performance.now() + 6000 + Math.random() * 3000 : Infinity;
  const chapterNumber = String(mapPage + 1).padStart(2, '0');
  $('map-chapter').textContent = chapterNumber + (id === 'ph' ? ' · TRECHO FINAL' : ' · TRECHO');
  $('map-page').textContent = `Trecho ${mapPage + 1} de ${sectionCount}`;
  $('map-endpoint').textContent = mapPage === 0 ? '🚩 INÍCIO' : mapPage === sectionCount - 1 ? '🏆 CHEGADA' : '✦ CONTINUA';
  updateProgress();
  resetScene();
  if (mapPage + 1 < sectionCount) prepareSection(mapPage + 1);
}

async function changeSection(direction, walkToExit = true) {
  const destination = mapPage + direction;
  if (crossing || beachBusy() || destination < 0 || destination >= sectionCount) return;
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
  renderMap();
  $('map-walkway').focus({ preventScroll: true });
  if (walkToExit) walkTo(direction > 0 ? 7 : 93);
}

function stepPlayer(direction) {
  if (crossing || characterActions.busy() || beachBusy() || !$('map-details').hidden) return;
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

$('open-map').addEventListener('click', async () => {
  if (!confirmed || crossing) return;
  crossing = true;
  const [id, name] = confirmed;
  const avatar = new Image();
  avatar.src = `assets/jogadores/${id}-andar.webp`;
  const coastDay = new Image();
  coastDay.src = 'assets/cenarios-e-atlas/orla-beira-mar-dia.webp';
  $('open-map').setAttribute('aria-busy', 'true');
  const initialImages = [prepareSection(0).ready, avatar.decode(), coastDay.decode()];
  characterActions.preload(id, initialImages);
  await Promise.allSettled(initialImages);
  $('open-map').removeAttribute('aria-busy');
  $('map-player-name').textContent = name;
  $('map-player-image').src = portrait(id);
  streetPlayer.style.setProperty('--avatar-sheet', `url("${avatar.src}")`);
  streetPlayer.classList.toggle('portrait-faces-left', id === 'juju');
  positionPlayer(8);
  crossing = false;
  nextAtmosphereChange = performance.now() + atmosphereDuration;
  show('map');
  renderMap();
  $('map-walkway').focus({ preventScroll: true });
});
$('map-prev').addEventListener('click', () => changeSection(-1, false));
$('map-next').addEventListener('click', () => changeSection(1, false));
$('close-world').addEventListener('click', () => closeWorld(true));
guide.addEventListener('click', () => {
  if (crossing || beachBusy()) return;
  if (beachPhase === beachPhases.playing && ['ju', 'ph'].includes(confirmed[0])) {
    closeWorld();
    beginBeachEncounter();
  } else {
    talkToGuide(guide, 'Olha bem as janelas e os telhados. Tem surpresa escondida por aí!');
  }
});
$('time-of-day').addEventListener('click', nextAtmosphere);
$('dog-sound').addEventListener('click', event => {
  dogSoundEnabled = !dogSoundEnabled;
  event.currentTarget.setAttribute('aria-pressed', String(dogSoundEnabled));
  event.currentTarget.textContent = dogSoundEnabled ? 'Latidos: com som' : 'Latidos: sem som';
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
const coarsePointer = matchMedia('(pointer: coarse)');
mapScene.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (button && button.id !== 'map-walkway') return;
  if (crossing || characterActions.busy() || beachBusy()) return;
  if (button?.id === 'map-walkway' && !event.detail) {
    prepareSection(mapPage).button.click();
    return;
  }

  const scene = mapScene.getBoundingClientRect();
  const target = (event.clientX - scene.left) * 100 / scene.width;
  const touch = event.pointerType === 'touch' ||
    (!event.pointerType && (event.sourceCapabilities?.firesTouchEvents || coarsePointer.matches));
  const direction = target < 50 ? -1 : 1;
  pendingBeachVisit = null;
  closeWorld();
  facadeDestination = false;
  manualDirection = 0;
  if (touch || target < 4 || target > 96) {
    walkTo(direction < 0 ? 4 : 96, () => stepPlayer(direction));
  } else {
    walkTo(target);
  }
});
$('map').addEventListener('keydown', event => {
  if (event.key === 'Escape' && (!$('map-details').hidden || !guideSong.hidden)) {
    closeWorld(true);
    return;
  }
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || !$('map-details').hidden) return;
  event.preventDefault();
  const direction = event.key === 'ArrowLeft' ? -1 : 1;
  if (crossing || characterActions.busy() || beachBusy() || manualDirection === direction || event.repeat) return;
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
window.addEventListener('blur', () => {
  if (!manualDirection) return;
  manualDirection = 0;
  if (!crossing) stopWalking();
});

let snore;
$('play-snore').addEventListener('click', () => {
  snore ??= new Audio('assets/rua/ronco.wav');
  snore.currentTime = 0;
  snore.play().catch(() => {});
});

// Pausa os detalhes decorativos quando o mapa não está visível.
if ('IntersectionObserver' in window) {
  new IntersectionObserver(entries => {
    mapScene.classList.toggle('scene-offscreen', !entries[0].isIntersecting);
  }, { threshold: 0 }).observe(mapScene);
}
document.addEventListener('visibilitychange', () => {
  document.documentElement.classList.toggle('page-hidden', document.hidden);
  if (document.hidden) stopBulldogCall();
});
