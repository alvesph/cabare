import { orbStage } from './game/orb.mjs';
import { worldBounds } from './game/viewport.mjs';

export function createCharacterActions({
  $, mapScene, streetPlayer, progress, playerX, canInteract, stopPlayer, beachBusy
}) {
  const npcLayer = $('character-npcs');
  const effects = $('character-effects');
  const dialogue = $('character-dialogue');
  const line = $('character-line');
  const orbButton = $('throw-orb');
  const orbStatus = $('orb-status');
  const heartMeter = $('heart-meter');
  const storyButton = $('vicente-story');
  const gloveButton = $('vicente-glove');
  const actions = $('character-actions');
  const passerSprites = [1, 2, 3].map(number => `assets/npcs/pedestre-${number}-andar.webp`);
  const streetChat = ['E aquele show?', 'A gente chegou cedo!', 'Vamos voltar lá?'];
  const couples = { ju: 'ph', ph: 'ju', juju: 'vicente', vicente: 'juju' };
  const chapters = [
    'a primeira coisa foi olhar o azulejo pelo canto. A luz estava vindo de lado, então a borda parecia torta, mas eu já tinha separado uma régua para conferir.',
    'A régua veio na mesma bolsa da luva da cerveja. Tive que tirar um pano dobrado, duas lixas e um papelzinho em que eu tinha anotado a medida da outra parede.',
    'Aí o rapaz falou que tinha sido na terça. Só que na terça eu estava no Cariri e lembro bem porque o café saiu antes de eu conseguir achar uma tomada.',
    'Foi quando eu virei a peça. Tinha uma marca pequenininha no verso, dessas que você só vê quando aproxima da janela. Eu anotei o lado, a hora e de que cor estava o rejunte.',
    'Depois fui comparar com a outra peça. Parecia igual, mas a outra tinha uma flor a menos no canto. Pra entender isso direito, a gente tem que voltar pro começo da manhã.'
  ];
  let player;
  let passers = [];
  let nextIsGroup = true;
  let soloIndex = 0;
  let spawnAt = Infinity;
  let conversationStarted;
  let lastAction = 0;
  let speechEnds = 0;
  let activity;
  let orbTarget;
  let nextOrbAt = 0;
  let story;
  let affection = 0;
  let glove;
  let dogsInSight = new Set();
  let dogCheckAt = 0;
  let dogReactionAt = 0;

  function preloadPassers(loading) {
    for (const path of passerSprites) {
      const image = new Image();
      image.src = path;
      loading.push(image.decode());
    }
  }

  function preload(id, loading) {
    if (id !== 'ju') return;
    const image = new Image();
    image.src = 'assets/jogadores/ju-sono.webp';
    loading.push(image.decode());
  }

  function wake(now = performance.now()) {
    lastAction = now;
    streetPlayer.classList.remove('asleep');
  }

  function speak(text, x, now, duration = 2100) {
    line.textContent = text;
    dialogue.style.setProperty('--line-x', `${x}%`);
    dialogue.hidden = false;
    speechEnds = now + duration;
  }

  function hideSpeech() {
    dialogue.hidden = true;
    line.textContent = '';
  }

  function hearts(now, full = false) {
    if (full) {
      affection = 100;
      progress.complete('affection');
      heartMeter.style.setProperty('--heart-level', '1');
      heartMeter.setAttribute('aria-valuenow', '100');
    }
    effects.classList.remove('hearts-active');
    void effects.offsetWidth;
    effects.classList.add('hearts-active');
    effects.dataset.heartsUntil = now + 1700;
  }

  function stopStory() {
    story = null;
    dialogue.classList.remove('long-story');
    $('stop-story').hidden = true;
    storyButton.textContent = 'Contar história';
    hideSpeech();
  }

  function startStory(x, now) {
    if (activity) return;
    wake(now);
    story = { x, step: 0, next: now + 650, text: 'Nãoo...' };
    dialogue.classList.add('long-story');
    $('stop-story').hidden = false;
    storyButton.textContent = 'Encerrar história';
    speak(story.text, x, now, Infinity);
  }

  function showGlove(now) {
    wake(now);
    stopStory();
    progress.discover('vicente-glove');
    glove ??= document.createElement('img');
    glove.className = 'beer-glove';
    glove.alt = '';
    glove.src = 'assets/objetos/luva-stella.webp';
    effects.append(glove);
    effects.dataset.gloveUntil = now + 2500;
    gloveButton.textContent = 'Mostrar luva';
    speak('Essa luva vai comigo.', playerX(), now);
  }

  function makePasser(sprite, direction, x, stopX) {
    const element = document.createElement('span');
    element.className = 'street-npc street-passer npc-walking';
    element.classList.toggle('npc-left', direction < 0);
    const image = document.createElement('span');
    image.className = 'street-npc-image';
    image.style.backgroundImage = `url('${sprite}')`;
    const bubble = document.createElement('span');
    bubble.className = 'passer-chat';
    bubble.hidden = true;
    element.append(image, bubble);
    npcLayer.append(element);
    const npc = { element, bubble, direction, stopX, speed: .014 + Math.random() * .003, acted: false };
    placeNpc(npc, x);
    return npc;
  }

  function placeNpc(npc, x) {
    npc.x = x;
    npc.element.style.left = `${x}%`;
  }

  function spawnPassers() {
    const direction = Math.random() < .5 ? 1 : -1;
    const entry = direction > 0 ? -5 : 105;
    if (nextIsGroup) {
      const scene = worldBounds(mapScene);
      const facade = worldBounds(mapScene, mapScene.querySelector('[data-world="alan"]'));
      const spacing = Math.max(5, 4200 / scene.width);
      const facadeCenter = (facade.left + facade.width / 2 - scene.left) / scene.width * 100;
      const center = Math.min(95 - spacing, Math.max(spacing + 5, facadeCenter));
      passers = passerSprites.map((sprite, index) => makePasser(
        sprite, direction, entry - direction * index * spacing,
        center + direction * (1 - index) * spacing
      ));
    } else {
      passers = [makePasser(passerSprites[soloIndex], direction, entry)];
      soloIndex = (soloIndex + 1) % passerSprites.length;
    }
    nextIsGroup = !nextIsGroup;
    spawnAt = Infinity;
  }

  function endConversation() {
    conversationStarted = undefined;
    for (const npc of passers) {
      npc.stopX = undefined;
      npc.bubble.hidden = true;
      npc.element.classList.toggle('npc-left', npc.direction < 0);
      if (activity?.npc !== npc) npc.element.classList.add('npc-walking');
    }
  }

  function updatePassers(now, delta) {
    if (now >= spawnAt) spawnPassers();
    if (!passers.length) return;
    passers = passers.filter(npc => {
      if ((activity?.npc === npc && activity.stage !== 'recover') || npc.x === npc.stopX) return true;
      const next = npc.x + npc.direction * npc.speed * delta;
      if (npc.stopX !== undefined && npc.direction * (next - npc.stopX) >= 0) {
        placeNpc(npc, npc.stopX);
        npc.element.classList.remove('npc-walking');
        npc.element.classList.toggle('npc-left', npc.x > passers[1].stopX);
      } else {
        placeNpc(npc, next);
      }
      const reachedExit = npc.direction > 0 ? npc.x > 106 : npc.x < -6;
      if (!reachedExit) return true;
      npc.element.remove();
      return false;
    });
    if (!passers.length) {
      spawnAt = now + 1700 + Math.random() * 2500;
      return;
    }
    if (passers[0].stopX === undefined || !passers.every(npc => npc.x === npc.stopX)) return;
    conversationStarted ??= now;
    const speaker = Math.floor((now - conversationStarted) / 1650);
    if (speaker >= streetChat.length) {
      endConversation();
      return;
    }
    passers.forEach((npc, index) => {
      if (index === speaker && npc.bubble.hidden) {
        const sceneWidth = mapScene.clientWidth;
        const origin = npc.x * sceneWidth / 100;
        const center = Math.max(60, Math.min(sceneWidth - 60, origin));
        npc.bubble.textContent = streetChat[speaker];
        npc.bubble.style.setProperty('--chat-offset', `${center - origin}px`);
      }
      npc.bubble.hidden = index !== speaker;
    });
  }

  function reset(hasAlan, id) {
    player = id;
    affection = progress.read()?.events.includes('affection') ? 100 : 0;
    wake();
    stopStory();
    activity = null;
    clearEffects();
    passers = [];
    conversationStarted = undefined;
    nextIsGroup = true;
    npcLayer.replaceChildren();
    dogsInSight = new Set();
    dogCheckAt = 0;
    dogReactionAt = 0;
    spawnAt = hasAlan ? performance.now() + 750 + Math.random() * 650 : Infinity;
    heartMeter.hidden = !(player in couples);
    heartMeter.style.setProperty('--heart-level', String(affection / 100));
    heartMeter.setAttribute('aria-valuenow', String(affection));
    storyButton.hidden = player !== 'vicente';
    gloveButton.hidden = player !== 'vicente';
    gloveButton.textContent = glove ? 'Mostrar luva' : 'Pegar luva';
    orbButton.hidden = true;
    refreshHud();
  }

  function refreshHud() {
    actions.hidden = orbButton.hidden && storyButton.hidden;
  }

  function clearEffects() {
    effects.classList.remove('hearts-active');
    delete effects.dataset.orbStage;
    delete streetPlayer.dataset.orbStage;
    orbStatus.textContent = '';
    orbTarget = null;
    glove?.remove();
  }

  function greetDogs(afterGreeting) {
    const now = performance.now();
    stopStory();
    stopPlayer();
    wake(now);
    activity = { kind: 'dog-greeting', started: now, afterGreeting };
    hearts(now);
    speak('ti ti ti ti ti...', playerX(), now, 2700);
  }

  function canAim(npc) {
    return !npc.acted && !activity && canInteract() && npc.x >= 0 && npc.x <= 100 &&
      Math.abs(npc.x - playerX()) <= 7;
  }

  function offerOrb(npc) {
    orbTarget = npc;
    if (orbButton.hidden === !npc) return;
    orbButton.hidden = !npc;
    if (!npc && document.activeElement === orbButton) $('map-walkway').focus({ preventScroll: true });
    refreshHud();
  }

  function setOrbStage(stage) {
    const npc = activity.npc;
    activity.stage = stage;
    effects.dataset.orbStage = stage;
    streetPlayer.dataset.orbStage = stage;
    npc.element.classList.toggle('npc-captured', stage === 'capture' || stage === 'shake');
    if (stage === 'capture') orbStatus.textContent = 'A orbe capturou o pedestre.';
    if (stage === 'shake') orbStatus.textContent = 'A orbe balança três vezes.';
    if (stage === 'release') {
      orbStatus.textContent = 'O pedestre escapou!';
      npc.element.classList.add('npc-surprised');
      progress.discover('alan-orb');
    }
    if (stage === 'recover') {
      npc.element.classList.remove('npc-surprised');
      npc.element.classList.add('npc-walking');
      npc.speed *= 2.3;
    }
  }

  function throwOrb(now = performance.now()) {
    const npc = orbTarget;
    if (!npc || now < nextOrbAt || !canAim(npc)) return false;
    stopStory();
    stopPlayer();
    wake(now);
    npc.acted = true;
    nextOrbAt = now + 12000;
    activity = { kind: 'orb', npc, started: now, stage: null };
    offerOrb(null);
    if (npc.stopX !== undefined) endConversation();
    npc.element.classList.remove('npc-walking');
    streetPlayer.classList.toggle('facing-left', npc.x < playerX());
    effects.style.setProperty('--orb-target', npc.x + '%');
    const handOffset = streetPlayer.offsetWidth * (npc.x < playerX() ? -.24 : .24);
    effects.style.setProperty('--orb-hand-offset', handOffset + 'px');
    effects.style.setProperty('--orb-distance', ((npc.x - playerX()) * mapScene.clientWidth / 100) + 'px');
    setOrbStage('ready');
    return true;
  }

  function runActivity(now) {
    const elapsed = now - activity.started;
    if (activity.kind === 'dog-greeting') {
      if (elapsed >= 2600) {
        const { afterGreeting } = activity;
        activity = null;
        hideSpeech();
        wake(now);
        afterGreeting();
      }
      return;
    }

    const stage = orbStage(elapsed);
    if (stage === 'idle') {
      // Voltar de uma aba suspensa pode pular estados intermediários.
      if (activity.stage !== 'recover') {
        setOrbStage('release');
        setOrbStage('recover');
      }
      activity = null;
      delete effects.dataset.orbStage;
      delete streetPlayer.dataset.orbStage;
      wake(now);
    } else if (stage !== activity.stage) {
      setOrbStage(stage);
    }
  }

  function detectDogs(now) {
    if ((player !== 'ju' && player !== 'juju') || activity?.kind === 'dog-greeting' || beachBusy() || now < dogCheckAt) return;
    dogCheckAt = now + 190;
    const scene = worldBounds(mapScene);
    const selector = player === 'ju'
      ? '.dog-route-one, .dog-route-two, .window-dog, .ju-bulldog'
      : '[data-world="juju"] .window-dog';
    const visibleDogs = new Set();
    let discovered = false;
    for (const dog of mapScene.querySelectorAll(selector)) {
      const rect = worldBounds(mapScene, dog);
      const x = (rect.left + rect.width / 2 - scene.left) / scene.width * 100;
      if (x < 0 || x > 100 || Math.abs(x - playerX()) > 13) continue;
      visibleDogs.add(dog);
      discovered ||= !dogsInSight.has(dog);
    }
    dogsInSight = visibleDogs;
    if (discovered && now >= dogReactionAt) {
      dogReactionAt = now + 900;
      hearts(now);
      if (player === 'ju' && !activity && !story && !streetPlayer.classList.contains('asleep') && $('map-details').hidden) {
        speak('ti ti ti ti ti...', playerX(), now, 1500);
      }
    }
  }

  function update(now, delta) {
    if (Number(effects.dataset.heartsUntil) <= now) effects.classList.remove('hearts-active');
    if (glove && Number(effects.dataset.gloveUntil) <= now) glove.remove();
    if (speechEnds <= now && !dialogue.hidden && !activity && !story) hideSpeech();
    if (story && now >= story.next) {
      story.text = `${story.text} ${chapters[story.step % chapters.length]}`.slice(-850);
      story.step++;
      story.next = now + 1200;
      line.textContent = story.text;
      line.scrollTop = line.scrollHeight;
    }
    detectDogs(now);
    if (activity) runActivity(now);
    updatePassers(now, delta);
    if (player === 'alan') offerOrb(now >= nextOrbAt && passers.find(canAim));
    if (player === 'ju' && !activity && canInteract() && now - lastAction >= 10000) {
      if (!streetPlayer.classList.contains('asleep')) {
        streetPlayer.classList.add('asleep');
        speak('Zzz…', playerX(), now, 1600);
      }
    }
  }

  function arrived(worldId) {
    wake();
    if (worldId === couples[player]) hearts(performance.now(), true);
  }

  $('map').addEventListener('pointerdown', () => wake(), true);
  $('map').addEventListener('keydown', event => {
    wake();
    if (event.code === 'Space' && throwOrb()) event.preventDefault();
    if (event.key === 'Escape' && story) stopStory();
  }, true);
  orbButton.addEventListener('click', () => throwOrb());
  storyButton.addEventListener('click', () => story ? stopStory() : startStory(playerX(), performance.now()));
  $('stop-story').addEventListener('click', stopStory);
  gloveButton.addEventListener('click', () => showGlove(performance.now()));

  return {
    preload, preloadPassers, reset, update, arrived, greetDogs,
    reactWithHearts: () => hearts(performance.now()),
    busy: () => Boolean(activity),
    moved: () => {
      wake();
      if (story) stopStory();
      else if (beachBusy() && !dialogue.hidden) hideSpeech();
    }
  };
}
