const folder = 'assets/npcs/juju-family/';
const sideWalk = [1, 2, 3, 4].map(frame => `pai-juju-passo-${frame}`);
const fatherSteps = {
  left: sideWalk,
  right: sideWalk,
  front: ['pai-juju-passo-frente-1', 'pai-juju-passo-frente-2'],
  back: ['pai-juju-passo-costas-1', 'pai-juju-passo-costas-2']
};
const danceFrames = [1, 2, 3, 4].map(frame => `pais-juju-danca-${frame}`);
const danceSteps = [0, 1, 2, 3, 2, 1];
const refrain = ['Quem dera ser um peixe', 'Fazer borbulhas de amor'];
const ghostPoses = {
  floating: 'ghost/fantasma-lencol-neutro',
  leaning: 'ghost/fantasma-lencol-inclinado',
  drifting: 'ghost/fantasma-lencol-ondulando'
};
const restingDogs = [
  ['01', 'deitado', 'sentado', 7, -.27, .78],
  ['02', 'sentado', 'em-pe', 12.4, -.34, .79],
  ['03', 'deitado', 'sentado', 16, -.29, .79],
  ['04', 'deitado', 'sentado', 8.8, -.56, .82],
  ['05', 'sentado', 'em-pe', 14.6, -.61, .77],
  ['06', 'deitado', 'sentado', 17.5, -.55, .68]
];
const mainTimeline = [
  ['IDLE', 9200],
  ['FRIDGE_SHAKE', 1700, 'A geladeira vibrou e os cachorros ergueram as cabeças.'],
  ['FATHER_APPROACH', 3200, 'O pai da Juju para de dançar e vai olhar a geladeira.'],
  ['FRIDGE_OPEN', 1950],
  ['GHOST_EMERGE', 3900, 'A fantasma de lençol sai da geladeira.'],
  ['GHOST_QUESTION', 4400, 'A fantasma pergunta ao pai da Juju: Lembra de mim?'],
  ['SCARE', 3100, 'O pai da Juju recua assustado. Eita!'],
  ['FATHER_RUNS_BACK', 2330],
  ['HUG', 3500, 'Ele corre até a mãe da Juju e os dois se abraçam.'],
  ['GHOST_COMPLAINS', 1800, 'A fantasma resmunga. Ah, qual é?'],
  ['GHOST_FLIES_TO_CAMERA', 1550, 'A fantasma voa em direção ao jogador e seu rosto ocupa a tela.']
];
const familyHugTimeline = [
  ['PARENTS_TOGETHER', 950],
  ['WAIT_FOR_JUJU', Infinity],
  ['JUJU_APPROACH', 2350],
  ['FAMILY_HUG', 6000],
  ['JUJU_RETURNS', 1250]
];
const janjaLines = [
  'Antes eu era filha única… bons tempos.', 'Agora tem filhote pra todo lado. Droga.',
  'Ninguém respeita mais a minha soneca.', 'Eu era a estrela daqui, viu?',
  'Isso aqui virou creche canina.', 'Que saudade do silêncio.',
  'Eu pedi sossego. Ganhei mais cachorro.', 'Era só eu e mamãe. Agora olha isso.'
];
const scriptedStates = ['JUJU_APPROACH', 'FAMILY_HUG', 'JUJU_RETURNS'];

const danceLift = -.55;
const rearLane = .16;
const ghostHoverLift = 1.24;
const curve = t => t * t * (3 - 2 * t);
const between = (from, to, progress) => from + (to - from) * progress;
const part = (progress, start, end) => Math.max(0, Math.min(1, (progress - start) / (end - start)));

function locate(element, x, lift, offset = 0) {
  element.style.left = offset ? `calc(${x}% + var(--family-size) * ${offset})` : `${x}%`;
  element.style.setProperty('--lift', lift);
}

function moveFather(element, [fromX, fromOffset, fromLift], [toX, toOffset, toLift], progress) {
  const lift = between(fromLift, toLift, progress);
  locate(element, between(fromX, toX, progress), lift, between(fromOffset, toOffset, progress));
  element.toggleAttribute('data-family-rear', lift >= .06);
}

function measureFatherPath(points, sceneWidth, familyWidth) {
  let distance = 0;
  const legs = [];
  for (let index = 1; index < points.length; index++) {
    const from = points[index - 1];
    const to = points[index];
    const x = (to[0] - from[0]) * sceneWidth / 100 + (to[1] - from[1]) * familyWidth;
    const y = (to[2] - from[2]) * familyWidth;
    const length = Math.hypot(x, y);
    if (!length) continue;
    const facing = x ? (x < 0 ? 'left' : 'right') : (y > 0 ? 'back' : 'front');
    legs.push({ from, to, start: distance, length, facing });
    distance += length;
  }
  return { legs, distance };
}

export function createJujuFamily({ isJuju, player }) {
  const timeline = [...mainTimeline, ...(isJuju ? familyHugTimeline : []), ['COMPLETED', Infinity]];
  const waitForJuju = timeline.findIndex(([state]) => state === 'WAIT_FOR_JUJU');
  const completed = timeline.length - 1;
  const stage = document.createElement('div');
  stage.className = 'juju-family';
  stage.innerHTML = `
    <div class="juju-fridge" aria-hidden="true">
      <img class="juju-fridge-door" src="${folder}props/geladeira-porta.webp" alt="">
      <img class="juju-fridge-side" src="${folder}props/geladeira-perfil.webp" alt="">
    </div>
    <img class="juju-father" alt=""><img class="juju-mother" alt="">
    <img class="juju-embrace" alt="" hidden>
    <img class="juju-dancers" alt="" hidden>
    <img class="juju-family-hug" alt="" hidden>
    <div class="juju-ghost" aria-hidden="true" hidden><img alt=""><span hidden></span></div>
    <span class="juju-father-song juju-family-bubble" aria-hidden="true" hidden></span>
    <span class="juju-father-reaction juju-family-bubble" aria-hidden="true" hidden>Eita!</span>
    <div class="juju-family-hearts" aria-hidden="true" hidden><i></i><i></i><i></i></div>
    <span class="juju-janja-remark juju-family-bubble" aria-hidden="true" hidden></span>
    <span class="sr-only juju-janja-voice" role="status"></span>
    <span class="sr-only" role="status"></span>`;
  const father = stage.querySelector('.juju-father');
  const mother = stage.querySelector('.juju-mother');
  const embrace = stage.querySelector('.juju-embrace');
  const dancers = stage.querySelector('.juju-dancers');
  const song = stage.querySelector('.juju-father-song');
  const familyHug = stage.querySelector('.juju-family-hug');
  const fridge = stage.querySelector('.juju-fridge');
  const ghost = stage.querySelector('.juju-ghost');
  const ghostSprite = ghost.querySelector('img');
  const closeup = new Image();
  closeup.className = 'juju-ghost-closeup';
  closeup.alt = '';
  closeup.setAttribute('aria-hidden', 'true');
  closeup.hidden = true;
  closeup.src = `${folder}ghost/fantasma-rosto.webp`;
  const speech = ghost.querySelector('span');
  speech.className = 'juju-family-bubble';
  const reaction = stage.querySelector('.juju-father-reaction');
  const hearts = stage.querySelector('.juju-family-hearts');
  const status = stage.lastElementChild;
  const remark = stage.querySelector('.juju-janja-remark');
  const voice = stage.querySelector('.juju-janja-voice');
  const images = new Map();

  let scene, facade, janja;
  let danceX, fridgeX, ghostDoorX, ghostHoverX;
  let startingPoint, handlePoint, recoilPoint, approachPath, returnPath;
  let flightTarget = 50;
  let closeupDismissed = false;
  let eventPath;

  function alignProps() {
    const area = stage.getBoundingClientRect();
    if (!area.width || !area.height) return;
    const house = facade.getBoundingClientRect();
    const fridgeWidth = fridge.offsetWidth;
    const familyWidth = fridgeWidth / .89;
    const dog = janja.getBoundingClientRect();
    const compact = area.width < 630;
    danceX = compact ? 22 : 31;
    const sideWall = house.left + house.width * .028;
    fridgeX = (sideWall - area.left - fridgeWidth * .38) * 100 / area.width;
    ghostDoorX = fridgeX - fridgeWidth * .63 * 100 / area.width;
    ghostHoverX = fridgeX - fridgeWidth * .52 * 100 / area.width;
    startingPoint = [danceX, -.29, danceLift];
    handlePoint = [fridgeX, compact ? -.70 : -.87, -.06];
    recoilPoint = [fridgeX, compact ? -.96 : -1.28, -.19];
    const danceBack = [danceX, startingPoint[1], rearLane];
    const returnLeft = [danceX, -.98, rearLane];
    const returnFront = [danceX, -.98, danceLift];
    const handleBack = [fridgeX, handlePoint[1], rearLane];
    const recoilBack = [fridgeX, recoilPoint[1], rearLane];
    const approach = [startingPoint, danceBack, handleBack, handlePoint];
    const returning = [recoilPoint, recoilBack, returnLeft, returnFront, startingPoint];
    approachPath = measureFatherPath(approach, area.width, familyWidth);
    returnPath = measureFatherPath(returning, area.width, familyWidth);
    const state = timeline[step][0];
    if (['IDLE', 'FRIDGE_SHAKE'].includes(state)) {
      moveFather(father, startingPoint, startingPoint, 0);
    }
    locate(mother, danceX, danceLift, .32);
    locate(dancers, danceX, danceLift);
    locate(familyHug, danceX, danceLift);
    locate(embrace, danceX, danceLift);
    locate(hearts, danceX, danceLift + 1.43);
    locate(song, danceX, danceLift + 1.35, startingPoint[1]);
    song.style.left = `max(84px, ${song.style.left})`;
    locate(fridge, fridgeX, 0);
    locate(reaction, fridgeX, 1.15, recoilPoint[1]);
    remark.style.left = `${(dog.left + dog.width / 2 - area.left) * 100 / area.width}%`;
    remark.style.top = `${(dog.top - area.top + dog.height * .14) * 100 / area.height}%`;
  }
  const observer = new ResizeObserver(alignProps);

  function preload(name) {
    const image = new Image();
    image.src = `${folder}${name}.webp`;
    images.set(name, image);
    return image.decode();
  }

  function pose(element, name) {
    const source = images.get(name).src;
    if (element.src !== source) element.src = source;
  }

  const loading = [
    'pai-juju-neutro', 'mae-juju-neutra-olhos-verdes',
    'pai-juju-abrindo', 'pai-juju-assustado', 'pai-juju-vendo-fantasma', 'pai-juju-recuando',
    ...new Set(Object.values(fatherSteps).flat()),
    ...danceFrames, 'pais-juju-abraco', ...Object.values(ghostPoses)
  ].map(preload);
  if (isJuju) {
    loading.push(preload('juju-abraco-pais-em-pe'));
    pose(familyHug, 'juju-abraco-pais-em-pe');
  }
  const dogs = restingDogs.map(([id, rest, alert, x, lift, size]) => {
    const image = new Image();
    image.alt = '';
    image.className = 'juju-family-dog';
    image.style.setProperty('--dog-size', size);
    locate(image, x, lift);
    stage.append(image);
    const quiet = `dogs/cao-familia-${id}-${rest}`;
    const attentive = `dogs/cao-familia-${id}-${alert}`;
    loading.push(preload(quiet), preload(attentive));
    return { image, quiet, attentive };
  });
  for (const image of fridge.querySelectorAll('img')) loading.push(image.decode());
  loading.push(closeup.decode());
  const heart = new Image();
  heart.src = 'assets/interface/coracao.png';
  loading.push(heart.decode());
  pose(embrace, 'pais-juju-abraco');

  function reactDogs(alert) {
    for (const { image, quiet, attentive } of dogs) pose(image, alert ? attentive : quiet);
  }

  let step = 0;
  let elapsed = 0;
  let heartAge = 0;
  let janjaTimer = 0;
  let janjaShownFor = 0;
  let playerIdleFor = 0;
  let lastPlayerX = 0;
  let lastLine = -1;
  let janjaBag = [];

  function showRemark(text = '') {
    remark.hidden = !text;
    remark.textContent = text;
    voice.textContent = text ? `Janja: ${text}` : '';
  }

  function updateJanja(state, delta) {
    const x = player.x();
    playerIdleFor = x === lastPlayerX ? playerIdleFor + delta : 0;
    lastPlayerX = x;
    if (state !== 'IDLE' && state !== 'COMPLETED') {
      if (!remark.hidden) showRemark();
      return;
    }
    if (janjaShownFor > 0) {
      janjaShownFor -= delta;
      if (janjaShownFor <= 0) showRemark();
      return;
    }
    const nearJanja = isJuju && Math.abs(x - parseFloat(remark.style.left)) <= 24;
    janjaTimer -= delta * (nearJanja ? 1.7 : 1);
    if (janjaTimer > 0 || (!nearJanja && playerIdleFor < 3200)) return;
    if (!janjaBag.length) janjaBag = janjaLines.map((_, index) => index);
    const choices = janjaBag.filter(index => index !== lastLine);
    lastLine = choices[Math.floor(Math.random() * choices.length)];
    janjaBag.splice(janjaBag.indexOf(lastLine), 1);
    showRemark(janjaLines[lastLine]);
    janjaShownFor = 3500;
    janjaTimer = 14000 + Math.random() * 6000;
  }

  function beginFamilyWalk() {
    const start = player.x();
    const side = start < danceX ? -1 : 1;
    const clearance = dancers.offsetWidth * .44 + player.width() / 2 + 4;
    const outside = Math.max(4, Math.min(96, danceX + side * clearance * 100 / stage.clientWidth));
    eventPath = { start, outside, side };
    player.hold();
  }

  function renderFamilyWalk(progress, reduced, returning = false) {
    const { start, outside, side } = eventPath;
    const t = reduced ? 1 : progress;
    const move = returning ? part(t, 0, .66) : part(t, .57, 1);
    const behind = returning ? 1 - part(t, .66, 1) : part(t, .44, .57);
    const x = returning ? between(danceX, outside, move)
      : t < .44 ? between(start, outside, part(t, 0, .44)) : between(outside, danceX, move);
    const direction = returning ? side : t < .44 ? Math.sign(outside - start) : -side;
    const frame = reduced ? 0 : 1 + Math.floor(elapsed / 105) % 8;
    player.move(x, behind, direction, frame);
  }

  function showSong(verse = '') {
    const text = verse ? `♪ ${verse} ♪` : '';
    if (song.textContent === text) return;
    song.hidden = !text;
    song.textContent = text;
    if (verse) status.textContent = `O pai da Juju canta: ${verse}`;
  }

  function enterState() {
    const [state, , line] = timeline[step];
    stage.dataset.state = state;
    if (line) status.textContent = line;
    switch (state) {
      case 'IDLE':
        status.textContent = '';
        delete stage.dataset.fatherFacing;
        fridge.dataset.door = 'closed';
        fridge.style.setProperty('--door-open', 0);
        fridge.style.setProperty('--fridge-shake', '0px');
        father.hidden = mother.hidden = embrace.hidden = familyHug.hidden = ghost.hidden = speech.hidden = reaction.hidden = hearts.hidden = true;
        dancers.hidden = false;
        pose(dancers, danceFrames[0]);
        showSong();
        moveFather(father, startingPoint, startingPoint, 0);
        reactDogs(false);
        heartAge = 0;
        break;
      case 'FRIDGE_SHAKE':
        fridge.dataset.door = 'shaking';
        dancers.hidden = true;
        showSong();
        father.hidden = mother.hidden = false;
        stage.dataset.fatherFacing = 'right';
        pose(father, 'pai-juju-neutro');
        pose(mother, 'mae-juju-neutra-olhos-verdes');
        reactDogs(true);
        break;
      case 'FATHER_APPROACH':
        fridge.dataset.door = 'closed';
        fridge.style.setProperty('--fridge-shake', '0px');
        break;
      case 'FRIDGE_OPEN':
        fridge.dataset.door = 'opening';
        stage.dataset.fatherFacing = 'right';
        pose(father, 'pai-juju-abrindo');
        moveFather(father, handlePoint, handlePoint, 0);
        break;
      case 'GHOST_EMERGE':
        fridge.dataset.door = 'open';
        fridge.style.setProperty('--door-open', 1);
        ghost.hidden = false;
        speech.hidden = true;
        pose(ghostSprite, ghostPoses.leaning);
        break;
      case 'GHOST_QUESTION':
        pose(father, 'pai-juju-neutro');
        pose(ghostSprite, ghostPoses.floating);
        speech.textContent = 'Lembra de mim?';
        speech.hidden = false;
        break;
      case 'SCARE':
        speech.hidden = true;
        break;
      case 'FATHER_RUNS_BACK':
        reaction.hidden = true;
        delete stage.dataset.fatherFacing;
        break;
      case 'HUG':
        father.hidden = mother.hidden = true;
        embrace.hidden = hearts.hidden = false;
        break;
      case 'GHOST_COMPLAINS':
        pose(ghostSprite, ghostPoses.leaning);
        speech.textContent = 'Ah, qual é?';
        speech.hidden = false;
        break;
      case 'GHOST_FLIES_TO_CAMERA':
        speech.hidden = true;
        pose(ghostSprite, ghostPoses.drifting);
        flightTarget = Math.max(24, Math.min(76, player.x()));
        closeupDismissed = false;
        document.body.append(closeup);
        ghost.classList.add('flying');
        // Use the map's stacking context so the ghost can cross in front of the player.
        scene.append(ghost);
        break;
      case 'PARENTS_TOGETHER':
        embrace.hidden = true;
        dancers.hidden = false;
        pose(dancers, danceFrames[0]);
        break;
      case 'JUJU_APPROACH':
        beginFamilyWalk();
        break;
      case 'FAMILY_HUG':
        player.move(danceX, 1, 0, 0);
        player.hide();
        dancers.hidden = true;
        familyHug.hidden = hearts.hidden = false;
        heartAge = 0;
        break;
      case 'JUJU_RETURNS':
        familyHug.hidden = true;
        dancers.hidden = false;
        player.show();
        break;
      case 'COMPLETED':
        restorePlayer();
        hearts.hidden = true;
        janjaTimer = 4600;
        janjaShownFor = 0;
        reactDogs(false);
        break;
    }
  }

  function endGhostFlight() {
    ghost.hidden = hearts.hidden = true;
    ghost.classList.remove('flying');
    if (ghost.parentElement !== stage) stage.append(ghost);
    closeup.hidden = true;
    closeup.remove();
  }

  function dismissCloseup() {
    closeupDismissed = true;
    closeup.hidden = true;
  }

  function restorePlayer() {
    if (!eventPath) return;
    eventPath = undefined;
    player.release();
    familyHug.hidden = true;
    dancers.hidden = false;
  }

  function walkFather(path, progress, cadence, reduced) {
    const distance = path.distance * (reduced ? 1 : progress);
    const leg = path.legs.find(item => distance < item.start + item.length) ?? path.legs.at(-1);
    const position = (distance - leg.start) / leg.length;
    moveFather(father, leg.from, leg.to, position);
    stage.dataset.fatherFacing = leg.facing;
    const frames = fatherSteps[leg.facing];
    pose(father, reduced ? frames[0] : frames[Math.floor(distance / cadence) % frames.length]);
  }

  function floatGhost(x, lift, { clip = 0, opacity = 1, scale = 1 } = {}) {
    locate(ghost, x, lift);
    ghost.style.setProperty('--ghost-clip', `${clip}%`);
    ghost.style.setProperty('--ghost-scale', scale);
    ghost.style.opacity = opacity;
  }

  function render(state, progress, reduced, delta) {
    const bob = reduced ? 0 : Math.sin(elapsed / 220) * .04;
    switch (state) {
      case 'IDLE':
        pose(dancers, danceFrames[reduced ? 0 : danceSteps[Math.floor(elapsed / 265) % danceSteps.length]]);
        showSong(elapsed >= 650 && elapsed < 3880 ? refrain[0] : elapsed >= 4400 && elapsed < 8800 ? refrain[1] : '');
        break;
      case 'FRIDGE_SHAKE':
        fridge.style.setProperty('--fridge-shake', `${reduced ? 0 : Math.sin(elapsed / 40) * Math.sin(progress * Math.PI * 2) ** 2 * 3.2}px`);
        break;
      case 'FATHER_APPROACH':
        walkFather(approachPath, progress, 19, reduced);
        break;
      case 'FRIDGE_OPEN':
        fridge.style.setProperty('--door-open', reduced ? 1 : curve(part(progress, 0, .77)));
        break;
      case 'GHOST_EMERGE': {
        const peek = reduced ? Number(progress >= .38) : curve(part(progress, .13, .46));
        const glide = reduced ? Number(progress >= .57) : curve(part(progress, .48, .83));
        const scale = between(.57, 1, glide);
        const lift = between(between(.28, .39, peek), ghostHoverLift, glide) + bob * glide;
        floatGhost(between(ghostDoorX, ghostHoverX, glide), lift, {
          clip: between(between(88, 42, peek), 0, glide), opacity: peek, scale
        });
        pose(ghostSprite, progress >= .72 ? ghostPoses.floating : ghostPoses.leaning);
        if (progress >= .43) pose(father, 'pai-juju-neutro');
        break;
      }
      case 'GHOST_QUESTION':
        floatGhost(ghostHoverX, ghostHoverLift + bob * .35);
        break;
      case 'SCARE': {
        const recoil = reduced ? Number(progress >= .21) : curve(part(progress, .21, .44));
        moveFather(father, handlePoint, recoilPoint, recoil);
        pose(father, progress < .21 ? 'pai-juju-vendo-fantasma'
          : progress < .44 ? 'pai-juju-recuando' : 'pai-juju-assustado');
        reaction.hidden = progress < .46;
        floatGhost(ghostHoverX, ghostHoverLift + bob);
        break;
      }
      case 'FATHER_RUNS_BACK':
        walkFather(returnPath, progress, 23, reduced);
        floatGhost(ghostHoverX, ghostHoverLift + bob);
        break;
      case 'HUG':
        floatGhost(ghostHoverX, ghostHoverLift + bob);
        break;
      case 'GHOST_COMPLAINS':
        floatGhost(ghostHoverX, ghostHoverLift + bob - (reduced ? 0 : Math.sin(progress * Math.PI) * .13));
        break;
      case 'GHOST_FLIES_TO_CAMERA': {
        const travel = reduced ? 0 : part(progress, 0, .55) ** 1.6;
        const scale = reduced ? 1 : between(1, Math.max(4.6, stage.clientWidth / ghost.offsetWidth * .54), travel);
        floatGhost(between(ghostHoverX, flightTarget, travel), ghostHoverLift - travel * .8,
          { scale, opacity: 1 - part(progress, reduced ? .15 : .5, reduced ? 1 : .65) });
        closeup.hidden = reduced || closeupDismissed || !closeup.naturalWidth || progress < .54;
        closeup.style.opacity = 1 - part(progress, .84, 1);
        break;
      }
      case 'JUJU_APPROACH':
      case 'JUJU_RETURNS':
        renderFamilyWalk(progress, reduced, state === 'JUJU_RETURNS');
        break;
    }
    if (!hearts.hidden) {
      heartAge += delta;
      hearts.style.setProperty('--heart-rise', reduced ? '0px' : `${Math.min(23, heartAge / 195)}px`);
      hearts.style.opacity = state === 'GHOST_FLIES_TO_CAMERA' ? 1 - progress : 1;
    }
  }

  return {
    ready: Promise.allSettled(loading),
    enter(mapScene) {
      scene = mapScene;
      facade = scene.querySelector('.world-art');
      janja = facade.querySelector('[data-dog="janja"]');
      step = elapsed = 0;
      janjaTimer = 4200;
      janjaShownFor = playerIdleFor = 0;
      lastPlayerX = player.x();
      showRemark();
      scene.append(stage);
      alignProps();
      observer.observe(scene);
      observer.observe(facade);
      enterState();
    },
    leave() {
      observer.disconnect();
      restorePlayer();
      endGhostFlight();
      stage.remove();
    },
    suspend() { if (closeup.isConnected) dismissCloseup(); },
    interrupt() {
      if (!stage.isConnected) return;
      if (closeup.isConnected) dismissCloseup();
      const state = timeline[step][0];
      if (!scriptedStates.includes(state)) return;
      restorePlayer();
      step = state === 'JUJU_APPROACH' ? waitForJuju : completed;
      elapsed = 0;
      enterState();
    },
    update(delta, reduced) {
      if (!stage.isConnected || delta <= 0) return;
      const current = timeline[step][0];
      updateJanja(current, delta);
      if (current === 'COMPLETED') return;
      elapsed += delta;
      const waiting = current === 'WAIT_FOR_JUJU';
      if (waiting ? elapsed >= 400 && (player.idle() || (elapsed >= 1650 && player.available())) : elapsed >= timeline[step][1]) {
        elapsed = waiting ? 0 : elapsed - timeline[step][1];
        if (current === 'GHOST_FLIES_TO_CAMERA') endGhostFlight();
        if (current === 'JUJU_RETURNS') restorePlayer();
        step++;
        enterState();
      }
      const [state, duration] = timeline[step];
      render(state, elapsed / duration, reduced, delta);
    }
  };
}
