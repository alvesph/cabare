export const puppies = [
  ['pipoca', 'Pipoca', 'Preto e branco', 'original'],
  ['pacoca', 'Paçoca', 'Caramelo', 'caramel'],
  ['bolota', 'Bolota', 'Preto', 'black'],
  ['amora', 'Amora', 'Branco', 'white'],
  ['thor', 'Thor', 'Cinza', 'grey'],
  ['farofa', 'Farofa', 'Marrom', 'brown']
];

export const handleOptions = [
  ['ferramentas', 'Caixa de ferramentas', 'caixa'],
  ['santa', 'Nossa Senhora Aparecida', 'aparecida'],
  ['galinha', 'Galinha chocando ovos', 'galinha']
];

const handleIds = handleOptions.map(([id]) => id);
const correctHandle = 'galinha';
const roundKey = round => `juju-filhote-${round + 1}`;
const handleKey = 'juju-alca';

export function puppyOptions(round) {
  const choices = [0, 1, 2].map(index => puppies[(round + index) % puppies.length]);
  const rotate = round % choices.length;
  return [...choices.slice(-rotate || choices.length), ...choices.slice(0, choices.length - rotate)];
}

export function jujuResult(choices = {}) {
  const dogRounds = puppies.map((_, index) => {
    const selection = choices[roundKey(index)];
    return puppyOptions(index).some(([id]) => id === selection) ? selection : null;
  });
  const nextRound = dogRounds.indexOf(null);
  const dogsDone = nextRound === -1;
  const dogScore = dogRounds.filter((choice, index) => choice === puppies[index][0]).length;
  const attempts = [];
  for (const choice of typeof choices[handleKey] === 'string' ? choices[handleKey].split('-') : []) {
    if (!handleIds.includes(choice) || attempts.includes(choice)) continue;
    attempts.push(choice);
    if (choice === correctHandle) break;
  }
  const handleDone = attempts.includes(correctHandle);
  const handleScore = 3 - attempts.filter(choice => choice !== correctHandle).length;
  const total = dogScore + handleScore;
  const pin = dogsDone && handleDone ? (total >= 7 ? 'ouro' : total >= 4 ? 'prata' : 'bronze') : null;
  return { nextRound, dogsDone, dogScore, attempts, handleDone, handleScore, pin, total };
}

export function answerPuppy(progress, round, id) {
  const result = jujuResult(progress.read()?.choices);
  if (round !== result.nextRound || round < 0 || !puppyOptions(round).some(([option]) => option === id)) return null;
  progress.choose(roundKey(round), id);
  return { correct: id === puppies[round][0], name: puppies[round][1] };
}

export function chooseHandle(progress, id) {
  const { attempts, handleDone } = jujuResult(progress.read()?.choices);
  if (handleDone || attempts.includes(id) || !handleIds.includes(id)) return null;
  progress.choose(handleKey, [...attempts, id].join('-'));
  return id === correctHandle ? 'found' : id;
}
