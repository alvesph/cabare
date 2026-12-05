const folder = 'assets/ambientes/';
const craftpix = 'assets/cenarios-e-atlas/craftpix/';
const source = name => name ? folder + name + '.webp' : '';
const jujuPictures = ['ceu-no-cabelo', 'coracao-vermelho', 'asas-de-borboleta']
  .map(name => source('juju-quadros/' + name));
const rebuilt = {
  juju: [
    ['sky', ''],
    ['stars', craftpix + 'estrelas.png'],
    ['sun', ''],
    ['moon', craftpix + 'lua.png'],
    ['clouds-far', source('nuvens-altas')],
    ['clouds-near', source('juju-nuvens')],
    ['distance', source('juju-colinas')],
    ['sea', craftpix + 'mare.png'],
    ['reflection', craftpix + 'reflexos.png'],
    ['base', source('juju-lajotas')],
    ['detail', '']
  ]
};
const palettes = {
  vicente: ['azulejo', '#8facb8', 'morro', '#d0a878', '32%', 'nuvens-largas'],
  joaquim: ['pedra', '#ecac79', 'rochedos', '#e87757', '68%', 'nuvens-altas'],
  ju:      ['mosaico', '#dbbfa5', '', '#ff8eaa', '28%', 'nuvens-largas'],
  gabriel: ['mosaico', '#b48abf', 'morro', '#ab5898', '75%', 'nuvens-baixas'],
  thales:  ['azulejo', '#83c5c6', 'rochedos', '#73cdd0', '20%', 'nuvens-altas'],
  alan:    ['mosaico', '#bca6f0', '', '#b690fa', '72%', 'nuvens-baixas'],
  jana:    ['pedra', '#e7caa1', 'rochedos', '#c8a071', '46%', 'nuvens-largas'],
  airton:  ['azulejo', '#d1a876', 'morro', '#b67c62', '58%', 'nuvens-altas'],
  manu:    ['mosaico', '#d496be', '', '#ed70aa', '83%', 'nuvens-largas'],
  genis:   ['pedra', '#c5a27c', 'pinheiros', '#9fbc76', '12%', 'nuvens-baixas'],
  lucas:   ['tropical', '#85ad9d', 'morro', '#6993d5', '64%', 'nuvens-altas'],
  ph:      ['', '#c7bb92', 'pinheiros', '#76b58c', '55%', 'nuvens-largas']
};

const url = path => path ? 'url("' + path + '")' : 'none';

export const usesRebuiltScenery = id => Object.hasOwn(rebuilt, id);

export function preloadScenery(id) {
  const [floor, , horizon, , , clouds] = palettes[id] ?? [];
  const paths = usesRebuiltScenery(id)
    ? rebuilt[id].map(([, sprite]) => sprite)
    : [floor, horizon, clouds].map(source);
  if (id === 'juju') paths.push(...jujuPictures);
  return Promise.allSettled(paths.filter(Boolean).map(path => {
    const image = new Image();
    image.src = path;
    return image.decode();
  }));
}

function createJujuClothesline() {
  const clothesline = document.createElement('div');
  clothesline.className = 'atelier-clothesline';
  const cord = document.createElement('span');
  cord.className = 'atelier-cord';
  clothesline.append(cord);
  for (const path of jujuPictures) {
    const print = document.createElement('span');
    print.className = 'atelier-print';
    const picture = new Image(64, 64);
    picture.alt = '';
    picture.src = path;
    print.append(picture);
    clothesline.append(print);
  }
  return clothesline;
}

export function composeScenery(element, id) {
  element.querySelector('.rebuilt-scenery')?.remove();
  element.toggleAttribute('data-rebuilt-scenery', usesRebuiltScenery(id));
  if (usesRebuiltScenery(id)) {
    const backdrop = document.createElement('div');
    backdrop.className = 'rebuilt-scenery';
    backdrop.setAttribute('aria-hidden', 'true');
    for (const [layer, sprite] of rebuilt[id]) {
      const piece = document.createElement('div');
      piece.dataset.sceneryLayer = layer;
      if (sprite) piece.style.setProperty('--scenery-sprite', url(sprite));
      backdrop.append(piece);
    }
    if (id === 'juju') backdrop.append(createJujuClothesline());
    element.prepend(backdrop);
    element.removeAttribute('data-custom-floor');
    return;
  }

  const [floor, color, horizon, light, position, clouds] = palettes[id] ?? ['', '#c7bb92', '', 'transparent', '50%', ''];
  element.style.setProperty('--scene-floor', url(source(floor)));
  element.style.setProperty('--scene-horizon', url(source(horizon)));
  if (clouds) element.style.setProperty('--scene-clouds', url(source(clouds)));
  else element.style.removeProperty('--scene-clouds');
  element.style.setProperty('--scene-ground', color);
  element.style.setProperty('--scene-light', light);
  element.style.setProperty('--skyline-x', position);
  element.toggleAttribute('data-custom-floor', Boolean(floor));
}
