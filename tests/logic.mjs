import { createNarrative } from '../game/narrative.mjs';
import { createProgressStore, SAVE_KEY } from '../game/progress.mjs';
import { createSceneCache } from '../game/scene-cache.mjs';
import { ORB_STAGES, orbStage } from '../game/orb.mjs';
import { characters, mapStops } from '../game/world.mjs';
import { createBodyAnimator, jujuWave } from '../game/body-animation.mjs';

function check(condition, message) {
  if (!condition) throw new Error(message);
}

export function runTests(episode) {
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
