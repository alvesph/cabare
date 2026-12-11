import { createNarrative } from '../game/narrative.mjs';
import { createProgressStore, SAVE_KEY } from '../game/progress.mjs';
import { createSceneCache } from '../game/scene-cache.mjs';
import { ORB_STAGES, orbStage } from '../game/orb.mjs';
import { characters, mapStops } from '../game/world.mjs';
import { createBodyAnimator, jujuWave } from '../game/body-animation.mjs';
import { answerPuppy, chooseHandle, jujuResult, puppies, puppyOptions } from '../game/juju-challenges.mjs';
import { fitWorld, stopBeforeObstacle, toWorld, walkwayX } from '../game/viewport.mjs';

function check(condition, message) {
  if (!condition) throw new Error(message);
}

export function runTests(episode) {
  const camera = fitWorld(840, 300);
  check(camera.scale === .5 && camera.left === 100 && camera.top === 0, 'Escala única e barras laterais');
  const mockWorld = { getBoundingClientRect: () => ({ left: 100, top: 24, width: 640, height: 300 }) };
  const walkway = { left: 0, right: 1280, top: 456, bottom: 537 };
  check(walkwayX(toWorld(mockWorld, 420, 274), walkway) === 50, 'Conversão de toque com escala e deslocamento');
  check(walkwayX(toWorld(mockWorld, 90, 274), walkway) === null, 'Barra fora da área interativa');
  check(walkwayX(toWorld(mockWorld, 420, 120), walkway) === null, 'Clique acima da calçada descartado');
  const solid = [{ left: 220, right: 250, top: 490, bottom: 505 }];
  check(stopBeforeObstacle(100, 320, 497, 10, solid) === 210, 'Destino interrompido antes da base sólida');
  check(stopBeforeObstacle(320, 100, 497, 10, solid) === 260, 'Barreira funciona nos dois sentidos');
  check(stopBeforeObstacle(100, 320, 530, 10, solid) === 320, 'Faixas de profundidade independentes');

  let visual;
  let reduce = false;
  let finished = 0;
  const body = createBodyAnimator((state, frame) => { visual = [state, frame]; }, () => reduce);
  body.reset();
  check(visual[0] === 'idle', 'Corpo inicia em repouso');
  body.locomotion(true, 4);
  check(visual[0] === 'walk' && visual[1] === 4, 'Caminhada usa o quadro escolhido');
  check(body.play('wave', jujuWave, 100, () => finished++), 'Aceno disponível');
  body.locomotion(false);
  check(visual[0] === 'wave' && !body.play('gesture', jujuWave, 110), 'Ação em curso tem prioridade');
  body.update(225);
  check(visual[1] === 1, 'Aceno avança por quadros');
  body.update(1000);
  check(!body.busy() && visual[0] === 'idle' && finished === 1, 'Fim do aceno retorna ao repouso');
  reduce = true;
  body.play('wave', jujuWave, 1100, () => finished++);
  body.update(1400);
  check(visual[1] === jujuWave.reducedFrame, 'Movimento reduzido usa a pose fixa');
  body.reset();
  body.update(3000);
  check(finished === 1 && visual[0] === 'idle', 'Troca de cena cancela ação e callback');
  check(!body.play('wave', {}, 3100), 'Ação sem quadros mantém locomação');

  let value = null;
  const storage = { getItem: () => value, setItem: (_, saved) => { value = saved; }, removeItem: () => { value = null; } };
  const open = (target = () => storage) => createProgressStore(characters, mapStops, target);
  check(open().read() === null, 'Ausência de progresso');
  value = '{';
  check(open().read() === null, 'JSON malformado');
  value = '{"version":2,"player":"ju"}';
  check(open().read() === null, 'Versão incompatível');
  const save = open();
  save.begin('ju');
  save.move('ph');
  save.visit('juju');
  save.visit('juju');
  save.choose('ju-visit', 'cafune');
  save.complete('ju-bulldogs');
  save.discover('alan-orb');
  check(JSON.stringify(open().read()) === value && open().read().visited.length === 1, 'Restauração integral e sem duplicações');
  check(SAVE_KEY === 'cabare-progress', 'Chave de progresso estável');
  const blocked = open(() => { throw new Error('Falha de armazenamento'); });
  blocked.begin('ph');
  check(blocked.read().player === 'ph', 'Fallback em memória');
  save.clear();
  check(open().read() === null, 'Nova partida');

  const handleRoutes = [
    ['galinha'], ['ferramentas', 'galinha'], ['santa', 'galinha'],
    ['ferramentas', 'santa', 'galinha'], ['santa', 'ferramentas', 'galinha']
  ];
  for (const route of handleRoutes) {
    for (let right = 0; right <= puppies.length; right++) {
      const game = open();
      game.begin('juju');
      for (let round = 0; round < puppies.length; round++) {
        const choices = puppyOptions(round);
        check(new Set(choices.map(([id]) => id)).size === 3, 'Três opções por filhote');
        const [id] = choices.find(([choice]) => (choice === puppies[round][0]) === (round < right));
        check(!answerPuppy(game, round + 1, id), 'Não permite adiantar uma rodada');
        check(answerPuppy(game, round, id)?.correct === (round < right), 'Primeira resposta define os pontos da rodada');
        check(!answerPuppy(game, round, id), 'Não pontua ao repetir a resposta');
      }
      check(!jujuResult(game.read().choices).pin, 'Só os filhotes não liberam o pin');
      check(!chooseHandle(game, 'invalida'), 'Objeto desconhecido é ignorado');
      for (const id of route) {
        const response = chooseHandle(game, id);
        check(response === (id === 'galinha' ? 'found' : id), 'Só a galinha entrega a alça');
        check(!chooseHandle(game, id), 'Um objeto não desconta pontos duas vezes');
      }
      const total = right + 4 - route.length;
      const restored = jujuResult(open().read().choices);
      check(restored.total === total, 'Total preservado no save da Juju');
      check(restored.pin === (total >= 7 ? 'ouro' : total >= 4 ? 'prata' : 'bronze'), 'Faixas do pin da Juju');
    }
  }

  const variants = [
    ['ju', 'cafune', 'Pronto', 1],
    ['ph', 'esperar', 'Obrigada', 0],
    ['alan', 'sair', 'bilhete', 0]
  ];
  for (const [player, option, feedback, expectedCalls] of variants) {
    const choices = {};
    let calls = 0;
    const context = {
      player, scene: 'ju', hasEvent: () => false,
      choice: id => choices[id],
      choose: (key, id) => { choices[key] = id; }
    };
    const commands = { hearts: () => { calls++; } };
    const narrative = createNarrative(episode, context, commands);
    check(narrative.current().text.length > 0, 'Entrada condicional');
    narrative.next();
    check(narrative.options().length === 2, 'Duas escolhas visíveis');
    narrative.choose('desconhecida');
    check(!choices['ju-visit'], 'Escolha inválida');
    narrative.choose(option);
    check(narrative.current().text.includes(feedback) && calls === expectedCalls, 'Consequência e efeito');
    check(createNarrative(episode, context, commands).current().text.includes(feedback), 'Consequência em revisita');
    check(!createNarrative(episode, { ...context, scene: 'ph' }, commands).current(), 'Episódio isolado por cena');
  }
  const testEpisode = {
    scene: 'ju', entries: [{ node: 'check' }],
    nodes: { check: { next: 'end', commands: ['constructor', 'not-allowed'] }, end: {} }
  };
  check(createNarrative(testEpisode, { scene: 'ju' }, {}).next() === testEpisode.nodes.end, 'Comandos desconhecidos são ignorados');

  const cache = createSceneCache();
  for (let i = 0; i < 5; i++) cache.set(i, { i });
  cache.retain(2);
  check(!cache.has(0) && !cache.has(4) && cache.get(1).i === 1 && cache.has(3), 'Cache atual e vizinhos');

  let elapsed = 0;
  for (const [name, duration] of ORB_STAGES) {
    check(orbStage(elapsed) === name, 'Etapa da orbe: ' + name);
    elapsed += duration;
  }
  check(orbStage(elapsed) === 'idle', 'Retorno da orbe a idle');
}
