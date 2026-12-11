import { answerPuppy, chooseHandle, handleOptions, jujuResult, puppies, puppyOptions } from './juju-challenges.mjs';

const props = 'assets/npcs/juju-family/props/';
const family = 'assets/npcs/juju-family/';
const dressed = 'assets/npcs/juju-family/dogs/janja-roupinha.webp';
const puppy = 'assets/npcs/juju-family/dogs/cao-familia-06-sentado.webp';

export const jujuChoiceImages = [...handleOptions.map(([, , sprite]) => props + sprite + '.webp'),
  props + 'galinha-alca.webp', puppy, dressed];

const feedback = {
  ferramentas: 'O pai revira as ferramentas e fecha a caixa, irritado. “Eu jurava que tinha deixado aqui!”',
  santa: 'O pai olha com cuidado ao redor da imagem de Nossa Senhora Aparecida. A alça não está ali.',
  found: 'O pai torce o nariz. A galinha levanta e a alça aparece junto aos ovos!'
};

export function createJujuDialogue({ progress, onChange, onVisibility }) {
  const dialog = document.createElement('dialog');
  dialog.className = 'juju-dialog';
  dialog.setAttribute('aria-labelledby', 'juju-dialog-title');
  dialog.innerHTML = `
    <header class="juju-dialog-heading">
      <h3 id="juju-dialog-title" tabindex="-1"></h3>
      <span class="juju-dialog-score"></span>
    </header>
    <div class="juju-dialog-message" aria-live="polite" aria-atomic="true"></div>
    <div class="juju-dialog-choices"></div>
    <footer class="juju-dialog-footer"><button type="button" class="map-nav juju-dialog-next" hidden></button></footer>`;
  const title = dialog.querySelector('h3');
  const score = dialog.querySelector('.juju-dialog-score');
  const message = dialog.querySelector('.juju-dialog-message');
  const options = dialog.querySelector('.juju-dialog-choices');
  const next = dialog.querySelector('.juju-dialog-next');
  let kind, trigger, action;
  document.body.append(dialog);

  function result() {
    return jujuResult(progress.read()?.choices);
  }

  function picture(path, className = '', alt = '') {
    const image = new Image();
    image.src = path;
    image.className = className;
    image.alt = alt;
    return image;
  }

  function write(text, image) {
    const line = document.createElement('p');
    line.textContent = text;
    message.replaceChildren(...(image ? [image, line] : [line]));
  }

  function control(label, callback) {
    action = callback;
    next.hidden = !callback;
    next.textContent = label;
    if (callback) next.focus({ preventScroll: true });
  }

  function choice(label, callback, image, used = false) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'juju-dialog-choice';
    button.disabled = used;
    const caption = document.createElement('span');
    caption.textContent = used ? `${label} · já testada` : label;
    if (image) button.append(image);
    button.append(caption);
    button.addEventListener('click', callback);
    return button;
  }

  function showPuppies() {
    const { dogsDone, dogScore, nextRound } = result();
    score.textContent = `${dogScore}/6 pontos`;
    options.replaceChildren();
    if (dogsDone) {
      write('Os seis capetinhas ganharam nome! Os nomes são provisórios nesta versão.');
      control('Voltar à calçada', close);
      return;
    }
    control('', null);
    const [, , coat, palette] = puppies[nextRound];
    const image = picture(puppy, 'juju-dialog-puppy', `Filhote ${coat.toLowerCase()}`);
    image.dataset.coat = palette;
    write(`Filhote ${nextRound + 1} de 6 · ${coat}. Qual é o nome?`, image);
    options.append(...puppyOptions(nextRound).map(([id, name]) => choice(name, () => {
      const answer = answerPuppy(progress, nextRound, id);
      if (!answer) return;
      score.textContent = `${result().dogScore}/6 pontos`;
      options.replaceChildren();
      write(answer.correct ? `Acertou! É ${answer.name}. +1 ponto.` : `É ${answer.name}. Esta rodada valeu 0 ponto.`, image);
      control(nextRound === puppies.length - 1 ? 'Ver resultado' : 'Próximo filhote', showPuppies);
      onChange();
    })));
    title.focus({ preventScroll: true });
  }

  function showHandle() {
    const { attempts, handleDone, handleScore } = result();
    score.textContent = `${handleScore}/3 pontos`;
    options.replaceChildren();
    if (handleDone) {
      const illustrations = document.createElement('span');
      illustrations.className = 'juju-dialog-illustrations';
      const reveal = document.createElement('span');
      reveal.className = 'juju-dialog-reveal';
      reveal.append(picture(props + 'galinha.webp'), picture(props + 'galinha-alca.webp', '',
        'Galinha em pé no ninho, com a alça entre os ovos'));
      illustrations.append(picture(family + 'pai-juju-vendo-fantasma.webp', 'juju-dialog-father'), reveal);
      write(feedback.found, illustrations);
      control('Entregar a alça', close);
      return;
    }
    control('', null);
    write(attempts.length ? 'Ainda falta encontrar a alça. Onde mais você procura?'
      : 'Pai da Juju: Tirei a alça da geladeira e não lembro onde deixei. Pode olhar nestes três lugares?');
    options.append(...handleOptions.map(([id, name, sprite]) => choice(name, () => {
      const answer = chooseHandle(progress, id);
      if (!answer) return;
      if (answer === 'found') {
        showHandle();
      } else {
        score.textContent = `${result().handleScore}/3 pontos`;
        options.querySelectorAll('button').forEach(button => { button.disabled = true; });
        const reaction = answer === 'ferramentas' ? picture(family + 'pai-juju-abrindo.webp', 'juju-dialog-father') : null;
        write(`${feedback[answer]} −1 ponto.`, reaction);
        control('Continuar procurando', showHandle);
      }
      onChange();
    }, picture(props + sprite + '.webp'), attempts.includes(id))));
    title.focus({ preventScroll: true });
  }

  function close(restoreFocus = true) {
    if (!dialog.open) return;
    dialog.close();
    onVisibility(kind, false);
    if (restoreFocus && trigger?.isConnected) trigger.focus({ preventScroll: true });
    kind = trigger = action = null;
  }

  next.addEventListener('click', () => action?.());
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    if (kind === 'janja' ? result().dogsDone : result().handleDone) close();
  });

  return {
    get opened() { return dialog.open; },
    open(challenge, source) {
      if (dialog.open) return;
      kind = challenge;
      dialog.dataset.challenge = kind;
      trigger = source;
      title.textContent = kind === 'janja' ? 'Janja e os seis capetinhas' : 'A alça perdida';
      dialog.showModal();
      onVisibility(kind, true);
      if (kind === 'janja' && !result().dogsDone) {
        score.textContent = `${result().dogScore}/6 pontos`;
        options.replaceChildren();
        write('Janja: Os seis capetinhas da Inês e do Café acabaram com meu sossego. Me ajuda com os nomes? São nomes provisórios nesta versão.',
          picture(dressed, 'juju-dialog-puppy', 'Janja com roupinha'));
        control('Ver filhotes', showPuppies);
      } else if (kind === 'janja') showPuppies();
      else showHandle();
    },
    close
  };
}
