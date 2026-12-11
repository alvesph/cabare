const paintings = 'assets/ambientes/juju-quadros/';
const atelier = 'assets/npcs/juju-family/props/';
const workFrames = ['oleiro-1', 'oleiro-2', 'oleiro-susto', 'oleiro-ombros'];

export function createJujuAtelier(stage, avatar) {
  const easels = document.createElement('div');
  easels.className = 'juju-easels';
  easels.setAttribute('aria-hidden', 'true');
  const artwork = ['coracao-vermelho', 'asas-de-borboleta'].map(name => {
    const stand = document.createElement('span');
    const painting = new Image();
    painting.src = paintings + name + '.webp';
    painting.alt = '';
    stand.append(painting);
    easels.append(stand);
    return painting.decode();
  });
  const plane = document.createElement('div');
  plane.className = 'juju-ad-plane';
  plane.setAttribute('aria-hidden', 'true');
  plane.innerHTML = '<span>Tupperware</span><i></i><b></b>';
  plane.addEventListener('animationend', () => plane.remove());

  const potter = new Image();
  potter.className = 'juju-potter';
  potter.alt = '';
  const clay = document.createElement('span');
  clay.className = 'juju-wheel-clay';
  clay.setAttribute('aria-hidden', 'true');
  clay.innerHTML = '<i></i><i></i><i></i>';
  const potImages = new Map();
  const variantNames = avatar === 'juju' ? [] : [...workFrames, ...(avatar === 'vicente' ? ['oleiro-vicente'] : [])];
  const potLoading = variantNames.map(name => {
    const image = new Image();
    image.src = atelier + name + '.webp';
    potImages.set(name, image);
    return image.decode();
  });
  let wheelX = 94;
  let age = 0;

  function display(name, pose) {
    const url = potImages.get(name)?.src;
    if (!url) return;
    if (potter.src !== url) potter.src = url;
    potter.dataset.pose = pose;
  }

  stage.prepend(easels);
  if (avatar !== 'juju') stage.append(potter);
  if (avatar === 'vicente') stage.append(clay);

  return {
    ready: Promise.allSettled([...artwork, ...potLoading]),
    enter() {
      age = 0;
      stage.append(plane);
      display(workFrames[0], 'work');
    },
    leave() { plane.remove(); },
    align(area, house, size) {
      const right = house.right - area.left;
      wheelX = 100 * Math.min(area.width - size * .54, right + size * .55) / area.width;
      potter.style.left = `${wheelX}%`;
      clay.style.left = `${wheelX}%`;
    },
    wheelX: () => wheelX,
    setPot(pose) { display(pose === 'romance' ? 'oleiro-vicente' : workFrames[0], pose); },
    update(state, elapsed, delta, reduced) {
      if (avatar === 'juju' || potter.dataset.pose === 'romance') return;
      age += delta;
      if (state === 'GHOST_EMERGE' && elapsed >= 2600) {
        display(workFrames[2], 'scared');
      } else if (state === 'GHOST_QUESTION' && elapsed < 1700) {
        display(workFrames[3], 'shrug');
      } else {
        display(workFrames[!reduced && age % 2000 >= 460 && age % 2000 < 1120 ? 1 : 0], 'work');
      }
    }
  };
}
