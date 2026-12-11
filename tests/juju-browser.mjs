import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import { puppies, puppyOptions } from '../game/juju-challenges.mjs';
import { characters } from '../game/world.mjs';

const mode = process.argv[2] ?? 'juju';
const storyOnly = process.env.CABARE_QA_STORY_ONLY === '1';
const base = process.env.CABARE_URL ?? 'http://127.0.0.1:8093';
const scenePort = new URL(base).port;
const evidence = process.env.CABARE_QA_DIR ?? '/tmp/cabare-3a-qa';
await mkdir(evidence, { recursive: true });
const profile = await mkdtemp(evidence + '/chrome-');
const browser = spawn(process.env.CABARE_QA_CHROME ?? 'chromium', [
  ...(process.env.CABARE_QA_NO_SANDBOX === '1' ? ['--no-sandbox'] : []),'--disable-gpu','--no-proxy-server','--host-resolver-rules=MAP cabare.test 127.0.0.1',
  '--remote-debugging-pipe','--user-data-dir=' + profile
], {stdio:['ignore','ignore','inherit','pipe','pipe']});
const pending = new Map();
const exceptions = [];
const failed = [];
let serial = 0, waiting = '', sessionId;
browser.stdio[4].setEncoding('utf8');
browser.stdio[4].on('data', chunk => {
  waiting += chunk;
  let end;
  while ((end = waiting.indexOf('\0')) !== -1) {
    const event = JSON.parse(waiting.slice(0,end));
    waiting = waiting.slice(end+1);
    if (event.method === 'Runtime.exceptionThrown') exceptions.push(event.params.exceptionDetails);
    if (event.method === 'Network.responseReceived' && event.params.response.status >= 400) failed.push(event.params.response.url);
    if (event.id && pending.has(event.id)) {
      const { resolve, reject } = pending.get(event.id);
      pending.delete(event.id);
      if (event.error) reject(new Error(JSON.stringify(event.error)));
      else resolve(event.result);
    }
  }
});
browser.on('exit', () => {
  for (const { reject } of pending.values()) reject(new Error('Chromium encerrou'));
});
function send(method, params = {}, session = sessionId) {
  const id = ++serial;
  return new Promise((resolve,reject) => {
    pending.set(id,{resolve,reject});
    browser.stdio[3].write(JSON.stringify({id,method,params,sessionId:session})+'\0');
  });
}
const js = async expression => {
  const { result, exceptionDetails } = await send('Runtime.evaluate', {expression,returnByValue:true});
  assert.ok(!exceptionDetails, JSON.stringify(exceptionDetails));
  return result.value;
};
const select = selector => `document.querySelector(${JSON.stringify(selector)})`;
const save = () => js("JSON.parse(localStorage.getItem('cabare-progress'))");
async function until(expression, name, timeout = 18000) {
  for (let attempt = 0; attempt < timeout / 32; attempt++) {
    const value = await js(expression);
    if (value) return value;
    await delay(32);
  }
  throw new Error(name + ' · Estado: ' + await js("document.querySelector('.juju-family')?.dataset.state") + ' · JS: ' + JSON.stringify(exceptions));
}
const state = name => until(select(`.juju-family[data-state="${name}"]`)+ '?.isConnected', name);
const viewportModes = {
  'ux-tv': [1920, 1080], 'ux-desktop': [1366, 768], 'ux-tablet': [1024, 768],
  'ux-compact': [640, 360], 'ux-landscape': [844, 390], 'ux-wide': [915, 412],
  'ux-portrait': [390, 844], 'ux-phone': [360, 640], 'ux-zoom': [1366, 768],
  'ux-full': [844, 390]
};
const confirmationModes = {
  'reset-tv': [1920, 1080, false],
  'reset-desktop': [1366, 768, false],
  'reset-landscape': [844, 390, true],
  'reset-portrait': [390, 844, true],
  'reset-fallback': [844, 390, true],
  'reset-fullscreen': [844, 390, true]
};
const selectionModes = {
  'selection-tv': [1920, 1080, false], 'selection-desktop': [1366, 768, false],
  'selection-tablet': [1024, 768, false], 'selection-landscape': [844, 390, true],
  'selection-compact': [640, 360, true], 'selection-portrait': [390, 844, true],
  'selection-reduced': [844, 390, true]
};
const introModes = {
  'intro-tv': [1920, 1080, false], 'intro-desktop': [1366, 768, false],
  'intro-tablet': [1024, 768, false], 'intro-landscape': [844, 390, true],
  'intro-portrait': [390, 844, true]
};
const viewportTest = Object.hasOwn(viewportModes, mode);
const confirmationTest = Object.hasOwn(confirmationModes, mode);
const selectionTest = Object.hasOwn(selectionModes, mode);
const introTest = Object.hasOwn(introModes, mode);
const modeTouch = introTest ? introModes[mode][2] : selectionTest ? selectionModes[mode][2] : confirmationTest ? confirmationModes[mode][2]
  : !['logic','common','flight','hug','release','desktop','juju-paused-desktop','ux-tv','ux-desktop','ux-tablet','ux-zoom'].includes(mode);
async function click(selector, touch = modeTouch) {
  await until(`(() => { const e=${select(selector)}; return e && e.getClientRects().length && !e.disabled })()`, selector);
  const [x,y] = await js(`(() => { const e=${select(selector)}; e.scrollIntoView({block:'center'}); const r=e.getBoundingClientRect(); return [r.x+r.width/2,r.y+r.height/2] })()`);
  if (touch) {
    await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  } else {
    await send('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});
    await send('Input.dispatchMouseEvent',{type:'mouseReleased',x,y,button:'left',clickCount:1});
  }
}
async function key(key, code, integer, modifiers = 0) {
  const args = {key,code,modifiers,windowsVirtualKeyCode:integer,nativeVirtualKeyCode:integer};
  await send('Input.dispatchKeyEvent',{type:'rawKeyDown',...args});
  if (key==='Enter') await send('Input.dispatchKeyEvent',{type:'char',...args,text:'\r',unmodifiedText:'\r'});
  await send('Input.dispatchKeyEvent',{type:'keyUp',...args});
}
async function choose(label, keyboard = false) {
  const selector = '.juju-dialog-choice';
  const index = await js(`[...document.querySelectorAll('${selector}')].findIndex(e=>e.textContent.trim()===${JSON.stringify(label)})`);
  assert.ok(index >= 0, label);
  const option = selector + ':nth-child(' + (index+1) + ')';
  if (!keyboard) return click(option);
  await js(select(option)+'.focus()');
  await key('Enter','Enter',13);
}
const next = () => click('.juju-dialog-next');
async function capture(label) {
  await js(select('#map-scene') + '?.scrollIntoView({block:"center"})');
  const result = await send('Page.captureScreenshot',{format:'png',fromSurface:true});
  await writeFile(evidence+'/'+mode+'-'+label+'.png',Buffer.from(result.data,'base64'));
}
async function openMap(name) {
  await until('document.readyState === "complete" && Boolean(document.querySelector("#play"))','carregamento do jogo');
  await click('#play');
  const index = characters.findIndex(([, label]) => label === name);
  assert.ok(index >= 0, name);
  for (let count = 0; count < index; count++) await click('#selection-next');
  await until(`${select('#profile-name')}.textContent===${JSON.stringify(name)}`,name);
  await click('#confirm');
  await click('#open-map');
  await state('IDLE');
}

async function selectionFlow(home, viewport) {
  await until('document.readyState === "complete" && Boolean(document.querySelector("#play"))','carregamento do jogo');
  await click('#play');
  await until(select('#selection')+'?.dataset.character==="juju"','seletor pronto');
  assert.equal(await js('document.activeElement.id'),'selection-title');
  assert.equal(await save(),null);
  const current = () => js(select('#selection')+'.dataset.character');
  const geometry = () => js(`(() => {
    const within = element => {
      const r = element.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.left >= 0 && r.top >= 0 &&
        r.right <= innerWidth + .5 && r.bottom <= innerHeight + .5;
    };
    const selection = document.querySelector('#selection');
    const actor = selection.querySelector('.selection-avatar');
    const r = actor.getBoundingClientRect();
    const profile = document.querySelector('.selection-profile');
    const p = profile.getBoundingClientRect();
    const buttons = [...selection.querySelectorAll('button')];
    return { viewport:[innerWidth,innerHeight],
      height:r.height, ratio:r.width / r.height, ground:r.bottom,
      noScroll:document.documentElement.scrollHeight===innerHeight &&
        document.documentElement.scrollWidth===innerWidth &&
        selection.scrollHeight===selection.clientHeight && selection.scrollWidth===selection.clientWidth,
      within:[actor,profile,...buttons].every(within),
      touch:buttons.every(button => button.offsetHeight>=44 && button.offsetWidth>=44),
      apart:r.right<=p.left || r.bottom<=p.top, count:selection.querySelectorAll('.selection-avatar').length
    };
  })()`);
  async function checkCharacter([id,label,description,birthday]) {
    await until(`${select('#selection')}.dataset.character===${JSON.stringify(id)}`,id);
    assert.deepEqual(await js("['#profile-name','#profile-description','#profile-birthday'].map(selector=>document.querySelector(selector).textContent)"),[label,description,birthday]);
    const asset = 'assets/jogadores/' + (id==='juju' ? 'juju-frente' : id+'-andar') + '.webp';
    assert.ok(await js(`getComputedStyle(${select('.selection-avatar')}).backgroundImage.includes(${JSON.stringify(asset)})`));
    const measure = await geometry();
    assert.ok(measure.noScroll && measure.within && measure.touch && measure.apart && measure.count===1,JSON.stringify(measure));
    assert.ok(Math.abs(measure.ratio-(id==='juju'?60:52)/84)<.002,JSON.stringify(measure));
    return measure;
  }
  const initialGeometry = await checkCharacter(characters[0]);
  // Check after the previous lateral wave would have started.
  await delay(2300);
  const finalGeometry = await checkCharacter(characters[0]);
  assert.equal(finalGeometry.ground,initialGeometry.ground);
  assert.equal(await js(select('.selection-avatar')+'.getAnimations().length'),0);
  await capture('layout');

  for (let index = 1; index < characters.length; index++) {
    await click('#selection-next');
    await checkCharacter(characters[index]);
    if (mode==='selection-landscape') {
      await delay(250);
      await capture(characters[index][0]);
    }
  }
  await click('#selection-next');
  assert.equal(await current(),'juju');
  await click('#selection-prev');
  assert.equal(await current(),'lucas');
  await key('ArrowRight','ArrowRight',39);
  assert.equal(await current(),'juju');
  await key('ArrowLeft','ArrowLeft',37);
  assert.equal(await current(),'lucas');
  const focused = await js('document.activeElement.id');
  for (let index = 0; index < 18; index++) await key('ArrowRight','ArrowRight',39);
  await checkCharacter(characters[4]);
  assert.equal(await js('document.activeElement.id'),focused);
  assert.equal(await save(),null);
  if (!modeTouch) {
    await key('Tab','Tab',9);
    assert.equal(await js('document.activeElement.id'),'selection-next');
    assert.ok(await js('document.activeElement.matches(":focus-visible")'));
    await key('Tab','Tab',9);
    assert.equal(await js('document.activeElement.id'),'confirm');
  } else {
    const [x,y] = await js(`(() => {
      const r=${select('.selection-avatar')}.getBoundingClientRect();
      return [r.x+r.width/2,r.y+r.height/2];
    })()`);
    const swipe = async (dx,dy,end='touchEnd') => {
      await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
      await send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+dx,y:y+dy}]});
      await send('Input.dispatchTouchEvent',{type:end,touchPoints:[]});
    };
    await swipe(-75,3);
    await checkCharacter(characters[5]);
    await swipe(72,4);
    await checkCharacter(characters[4]);
    await swipe(4,65);
    assert.equal(await current(),'gabriel');
    await swipe(-64,0,'touchCancel');
    assert.equal(await current(),'gabriel');
    assert.deepEqual(await js('[scrollX,scrollY]'),[0,0]);
  }
  if (mode==='selection-portrait') {
    assert.equal(await js(`getComputedStyle(${select('.selection-orientation')}).display`),'block');
    await send('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:1,mobile:true});
    assert.equal(await js(`getComputedStyle(${select('.selection-orientation')}).display`),'none');
    await checkCharacter(characters[4]);
    await capture('rotacao');
  }
  const tree = await send('Accessibility.getFullAXTree');
  assert.ok(tree.nodes.some(node=>node.name?.value==='Personagem anterior' && node.role?.value==='button'));
  assert.ok(tree.nodes.some(node=>node.name?.value==='Próximo personagem' && node.role?.value==='button'));
  assert.ok(tree.nodes.some(node=>node.name?.value==='Gabriel (Gabis)' && node.role?.value==='heading'));
  if (modeTouch) await click('#confirm');
  else await key('Enter','Enter',13);
  await until(select('#success')+'?.hidden===false','confirmação do avatar');
  assert.equal(await js(select('#success-name')+'.textContent'),'Gabriel (Gabis)');
  assert.equal((await save()).player,'gabriel');
  await click('#open-map');
  await state('IDLE');
  const persisted = await save();
  await send('Page.navigate',{url:home});
  await click('#continue-game');
  await state('IDLE');
  assert.deepEqual(await save(),persisted);
  assert.ok(await js(select('#map-player-image')+'.src.endsWith("/gabriel.webp")'));
  console.log('Seleção preservada em '+viewport.join('×')+'. 13 perfis, primeiro e último, controles e save verificados.');
}
async function puppyRounds(right = 6, screenshot = false) {
  await click(screenshot ? '.window-dog[data-dog=janja]' : '.juju-talk-janja');
  await until(select('.juju-dialog[open]')+'?.open','diálogo da Janja');
  assert.equal(await js(select('.window-dog[data-dog=janja]')+'.hasAttribute("data-dressed")'),true);
  if (screenshot) await capture('janja-roupinha');
  await next();
  for (let round=0; round<6; round++) {
    const options=puppyOptions(round);
    assert.equal(await js("document.querySelectorAll('.juju-dialog-choice').length"),3);
    if (screenshot && round===1) await capture('filhote');
    const [, name] = options.find(([id]) => (id===puppies[round][0]) === (round < right));
    if (round===0) await js("window.qaChoice = [...document.querySelectorAll('.juju-dialog-choice')].find(b=>b.textContent===" + JSON.stringify(name) + ")");
    await choose(name,!modeTouch);
    await until(select('.juju-dialog-next')+'?.hidden === false','feedback do filhote');
    if (round===0) {
      const before = await save();
      await js('qaChoice.click();qaChoice.click()');
      assert.deepEqual(await save(),before);
    }
    await next();
  }
  await next();
  assert.equal(await js(select('.window-dog[data-dog=janja]')+'.hasAttribute("data-dressed")'),false);
}
async function handleSearch(wrong = [], screenshot = false) {
  await state('HANDLE_SEARCH_DIALOG');
  assert.equal(await js(select('.juju-fridge')+'.dataset.door'),'closed');
  assert.equal(await js(select('.juju-ghost')+'.hidden'),true);
  await click('.juju-talk-father');
  await key('Escape','Escape',27);
  assert.equal(await js(select('.juju-dialog')+'.open'),true);
  assert.equal(await js("document.querySelectorAll('.juju-dialog-choice img').length"),3);
  if (screenshot) await capture('alca-opcoes');
  for (const option of wrong) {
    await choose(option);
    await next();
    assert.equal(await js(`[...document.querySelectorAll('.juju-dialog-choice')].find(b=>b.textContent.startsWith(${JSON.stringify(option)})).disabled`),true);
  }
  await choose('Galinha chocando ovos',!modeTouch);
  await delay(340);
  assert.equal(await js(select('.juju-dialog-reveal img:last-child')+'.naturalWidth'),80);
  if (screenshot) await capture('alca-encontrada');
  if (mode==='reduced') assert.equal(await js(select('.juju-fridge')+'.dataset.door'),'closed');
  await next();
}
async function revisit() {
  await click('#map-next');
  await until(select('.map-scene[data-stop=vicente]')+'?.isConnected','saída liberada');
  assert.equal(await js("document.querySelectorAll('.juju-family,.juju-ghost-closeup,#street-player[data-juju-family-role]').length"),0);
  await click('#map-prev');
  await state('RESUME_DANCING');
  assert.equal(await js(select('.juju-fridge')+'.dataset.door'),'open');
  assert.equal(await js(select('.juju-ghost')+'.hidden'),true);
}
async function resetFlow(home) {
  const answers = Object.fromEntries(puppies.map(([id], index) => ['juju-filhote-' + (index + 1), id]));
  const fixture = {
    version: 1, player: 'juju', scene: 'juju', visited: ['juju'],
    choices: { ...answers, 'juju-alca': 'galinha' },
    events: ['juju-fantasma-vista', 'juju-pin-ouro'], eggs: ['ju-snore']
  };
  await until(select('#play')+'?.isConnected','abertura carregada');
  await js(`localStorage.setItem('cabare-progress', ${JSON.stringify(JSON.stringify(fixture))});
    localStorage.setItem('qa-independent-key','preservar');`);
  await send('Page.navigate',{url:home});
  await click('#continue-game');
  await state('RESUME_DANCING');
  await until(select('#map-player-image')+'?.naturalWidth > 0','retrato oficial carregado');
  assert.deepEqual(await save(),fixture);

  const dimensions = await js(`(() => {
    const stage = ${select('#map-scene')}, viewport = ${select('#map-viewport')};
    const actor = ${select('#street-player')}.getBoundingClientRect();
    const photo = ${select('#map-player-image')};
    const frame = stage.getBoundingClientRect();
    const portrait = photo.getBoundingClientRect();
    return {
      screen: [innerWidth,innerHeight], viewport: [viewport.clientWidth,viewport.clientHeight],
      world: [stage.offsetWidth, stage.offsetHeight], ratio: frame.width/frame.height,
      actorRatio: actor.width/actor.height, portraitRatio: portrait.width/portrait.height,
      portrait: new URL(photo.src).pathname, inset: [frame.left,frame.top,frame.width,frame.height],
      controls: [...document.querySelectorAll('#map-prev,#map-next,#map-options summary,.juju-hud button')]
        .filter(el => el.getClientRects().length).map(el => el.getBoundingClientRect().height),
      noScroll: document.documentElement.scrollHeight===innerHeight &&
        document.documentElement.scrollWidth===innerWidth && viewport.scrollHeight===viewport.clientHeight,
      hud: viewport.contains(photo) && viewport.contains(${select('#heart-meter')}) &&
        viewport.contains(${select('#map-test-navigation')}) && viewport.contains(${select('#map-scene-actions')})
    };
  })()`);
  assert.deepEqual(dimensions.viewport,dimensions.screen);
  assert.deepEqual(dimensions.world,[1280,600]);
  assert.ok(Math.abs(dimensions.ratio-1280/600)<.001);
  assert.ok(Math.abs(dimensions.actorRatio-52/84)<.001);
  assert.equal(dimensions.portraitRatio,1);
  assert.match(dimensions.portrait,/juju-editado\.webp$/);
  assert.ok(dimensions.noScroll && dimensions.hud && dimensions.controls.every(height => height>=44),JSON.stringify(dimensions));
  assert.ok(!/trecho\s*\d+\s*(?:de|\/)|de 13 no total|cidade do cabaré/i.test(await js(select('#map')+'.innerText')));
  await delay(2200);
  await capture('hud');

  await click('#map-next');
  await until(select('.map-scene[data-stop=vicente]')+'?.isConnected','proximo de teste');
  assert.equal((await save()).scene,'vicente');
  await click('#map-prev');
  await state('RESUME_DANCING');
  assert.deepEqual(await save(),fixture);

  if (mode==='reset-fullscreen') {
    const { result } = await send('Runtime.evaluate',{
      expression:`new Promise(resolve => {
        const invoke = () => document.documentElement.requestFullscreen().then(()=>resolve(true),()=>resolve(false));
        document.addEventListener('click',invoke,{once:true,capture:true});
      })`,returnByValue:true
    });
    assert.ok(result);
  }
  const overlay = '#new-game-confirmation';
  const dismiss = overlay+' [value=cancel]';
  const confirm = overlay+' [value=confirm]';
  const openModal = async (trigger) => {
    await click(trigger);
    await until(select(overlay)+'?.hasAttribute("open")','modal de nova partida');
    assert.equal(await js("document.activeElement.value"),'cancel');
    assert.deepEqual(await save(),fixture);
  };
  await click('#map-options summary');
  if (mode==='reset-fullscreen') await until('document.fullscreenElement!==null','fullscreen com modal');
  await openModal('#new-game');

  const ax = await send('Accessibility.getFullAXTree');
  assert.ok(ax.nodes.some(node => node.role?.value === 'alertdialog' && node.name?.value === 'NOVA PARTIDA?' &&
    node.description?.value === 'Seu progresso atual será apagado. Deseja começar novamente?'));
  if (mode==='reset-fallback') {
    assert.equal(await js(select('.cabinet')+'.hasAttribute("inert")'),true);
    assert.equal(await js(select('.cabinet')+'.getAttribute("aria-hidden")'),'true');
    assert.ok(await js(`(() => {
      const rect = ${select(overlay)}.getBoundingClientRect();
      return rect.x === 0 && rect.y === 0 && rect.width === innerWidth && rect.height === innerHeight;
    })()`));
    await js(select('#map-prev')+'.focus()');
    assert.equal(await js("document.activeElement.value"),'cancel');
  }
  await delay(350);
  await capture('confirmacao');
  await key('Tab','Tab',9);
  assert.equal(await js("document.activeElement.value"),'confirm');
  await key('Tab','Tab',9);
  assert.equal(await js("document.activeElement.value"),'cancel');
  await key('Tab','Tab',9,8);
  assert.equal(await js("document.activeElement.value"),'confirm');
  await key('Tab','Tab',9,8);
  assert.equal(await js("document.activeElement.value"),'cancel');
  if (mode==='reset-desktop') await key('Enter','Enter',13);
  else if (mode==='reset-tv') await key(' ','Space',32);
  else if (mode==='reset-fallback') await key('Escape','Escape',27);
  else await click(dismiss);
  await until(select(overlay)+'?.hasAttribute("open") === false','cancelamento');
  assert.equal(await js('document.activeElement.id'),'new-game');
  assert.deepEqual(await save(),fixture);

  if (mode==='reset-fullscreen' && await js('!!document.fullscreenElement')) {
    await send('Runtime.evaluate',{expression:'document.exitFullscreen()',awaitPromise:true});
  }

  await send('Page.navigate',{url:home});
  await openModal('#play');
  await key('Escape','Escape',27);
  await until(select(overlay)+'?.hasAttribute("open") === false','Escape na abertura');
  assert.equal(await js('document.activeElement.id'),'play');
  await click('#continue-game');
  await state('RESUME_DANCING');
  assert.deepEqual(await save(),fixture);
  await click('#map-options summary');
  await openModal('#new-game');
  if (mode==='reset-desktop') {
    await key('Tab','Tab',9);
    await key('Enter','Enter',13);
  } else await click(confirm);
  await until('document.querySelector("#intro")?.hidden === false && document.querySelector("#play")?.disabled === false','abertura após confirmar');
  assert.equal(await save(),null);
  assert.equal(await js("localStorage.getItem('qa-independent-key')"),'preservar');
  assert.equal(await js(select('#continue-game')+' === null'),true);
  console.log(JSON.stringify(dimensions));
}

async function introFlow(home) {
  const ready = () => until(select('#intro')+'?.hidden === false && '+select('#play')+'?.disabled === false','abertura pronta');
  await ready();
  assert.deepEqual(await js("[...document.querySelectorAll('#intro button')].map(b=>b.textContent.trim())"),['NOVO JOGO']);
  assert.equal(await js(select('#continue-game')+' === null'),true);
  assert.equal(await js(select('#title')+'.textContent'),'CABARÉ');
  assert.equal(await js(`(() => {
    const intro = ${select('#intro')};
    const r = intro.getBoundingClientRect();
    return r.width === innerWidth && r.height === innerHeight &&
      document.documentElement.scrollHeight === innerHeight &&
      document.documentElement.scrollWidth === innerWidth &&
      [...intro.querySelectorAll('button:not([hidden])')].every(button => {
        const b = button.getBoundingClientRect();
        return b.width >= 44 && b.height >= 44 && b.bottom <= r.bottom && b.left >= 0 && b.right <= r.right;
      });
  })()`),true);
  assert.equal(await js("getComputedStyle(document.querySelector('#intro'),'::before').animationName"),
    mode === 'intro-portrait' ? 'none' : 'intro-lamp');
  assert.equal(await js("getComputedStyle(document.querySelector('#title')).animationName"),
    mode === 'intro-portrait' ? 'none' : 'intro-neon');
  const buttonCenter = () => js(`(() => {
    const r = ${select('#play')}.getBoundingClientRect();
    return [r.x + r.width/2, r.y + r.height/2];
  })()`);
  const initialCenter = await buttonCenter();
  const viewportCenter = await js('[innerWidth / 2, innerHeight / 2]');
  assert.ok(initialCenter.every((point, axis) => Math.abs(point - viewportCenter[axis]) < 1));
  const backdrop = await js(`(() => {
    const scene = getComputedStyle(document.querySelector('#intro'));
    const title = document.querySelector('#title');
    const box = title.getBoundingClientRect();
    return [scene.backgroundSize, scene.backgroundImage, box.top, box.bottom, (box.left + box.right) / 2, getComputedStyle(title).color];
  })()`);
  assert.ok(backdrop[0].includes('cover'));
  assert.match(backdrop[1], mode === 'intro-portrait' ? /turma-no-boteco-retrato\.webp/ : /turma-no-boteco\.webp/);
  assert.ok(backdrop[2] >= 0 && backdrop[3] < viewportCenter[1]);
  assert.ok(Math.abs(backdrop[4] - viewportCenter[0]) < 1);
  assert.equal(backdrop[5],'rgb(255, 118, 178)');
  assert.equal(await js("document.querySelector('#intro').querySelectorAll('audio, video').length"),0);
  assert.equal(await js('window.qaMediaStarts'),0);
  await delay(400);
  await capture('abertura');
  if (mode==='intro-desktop') await key(' ','Space',32);
  else await click('#play');
  await until(select('#selection')+'?.hidden === false','nova seleção sem save');
  assert.equal(await save(),null);
  if (mode==='intro-portrait') {
    assert.equal(await js("getComputedStyle(document.querySelector('.selection-orientation')).display"),'block');
  }
  if (mode==='intro-desktop') {
    await js("localStorage.setItem('cabare-progress','{inválido')");
    await send('Page.navigate',{url:home});
    await ready();
    assert.equal(await js(select('#continue-game')+' === null'),true);
  }

  const fixture = {version:1, player:'alan', scene:'vicente', visited:['juju','vicente'],
    choices:{'juju-alca':'galinha'}, events:['ju-bulldogs'], eggs:['ju-snore']};
  await js(`localStorage.setItem('cabare-progress',${JSON.stringify(JSON.stringify(fixture))});`);
  await send('Page.navigate',{url:home});
  await ready();
  assert.equal(await js(select('#continue-game')+'.disabled'),false);
  assert.equal(await js(select('#continue-game')+'.getClientRects().length'),1);
  assert.deepEqual(await buttonCenter(),initialCenter);
  assert.equal(await js(`${select('#continue-game')}.getBoundingClientRect().top >
    ${select('#play')}.getBoundingClientRect().bottom`),true);
  await delay(300);
  await capture('com-save');
  if (mode==='intro-portrait') {
    await send('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:1,mobile:true});
    await until('innerWidth === 844 && innerHeight === 390','rotação da intro');
    assert.deepEqual(await buttonCenter(),[422,195]);
    await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
    await until('innerWidth === 390 && innerHeight === 844','retorno ao retrato');
    assert.deepEqual(await buttonCenter(),initialCenter);
  }
  if (mode==='intro-desktop') {
    await key('Tab','Tab',9,8);
    assert.equal(await js('document.activeElement.id'),'play');
    await key('Enter','Enter',13);
  } else await click('#play');
  await until(select('#new-game-confirmation')+'?.hasAttribute("open")','modal de nova partida');
  await delay(300);
  await capture('modal');
  if (modeTouch) await click('#new-game-confirmation [value=cancel]');
  else await key('Escape','Escape',27);
  assert.deepEqual(await save(),fixture);
  assert.equal(await js('document.activeElement.id'),'play');
  await click('#continue-game');
  await until(select('.map-scene[data-stop=vicente]')+'?.isConnected','save recuperado');
  assert.deepEqual(await save(),fixture);

  await send('Page.navigate',{url:home});
  await ready();
  await click('#play');
  await click('#new-game-confirmation [value=confirm]');
  await until(select('#selection')+'?.hidden === false','nova seleção após confirmar');
  assert.equal(await save(),null);
  await click('#confirm');
  await click('#open-map');
  await state('IDLE');
  assert.deepEqual(await save(),{version:1,player:'juju',scene:'juju',visited:[],choices:{},events:[],eggs:[]});
}

try {
  await once(browser,'spawn');
  const { targetId } = await send('Target.createTarget',{url:'about:blank'});
  ({sessionId} = await send('Target.attachToTarget',{targetId,flatten:true}));
  await send('Runtime.enable');
  await send('Network.enable');
  await send('Page.enable');
  const viewport = introModes[mode] ?? selectionModes[mode] ?? confirmationModes[mode] ?? viewportModes[mode] ?? (mode === 'portrait' ? [390,844] : modeTouch ? [844,390] : [1366,768]);
  await send('Emulation.setDeviceMetricsOverride',{width:viewport[0],height:viewport[1],deviceScaleFactor:1,mobile:modeTouch});
  if (modeTouch) await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
  if (viewportTest && modeTouch && mode !== 'ux-full') {
    await send('Page.addScriptToEvaluateOnNewDocument',{source:`
      window.qaFullscreenRequests = 0;
      document.documentElement?.setAttribute('data-qa', 'mobile');
      Element.prototype.requestFullscreen = function () {
        qaFullscreenRequests++;
        return Promise.reject(new DOMException('Fullscreen recusado pelo teste', 'NotAllowedError'));
      };
      if (${JSON.stringify(mode)} === 'ux-compact') Element.prototype.requestFullscreen = undefined;
    `});
  }
  if (mode==='ux-full') await send('Page.addScriptToEvaluateOnNewDocument',{source:`
    window.qaOrientation = 'API indisponível';
    if (screen.orientation?.lock) {
      const lock = screen.orientation.lock.bind(screen.orientation);
      screen.orientation.lock = async (...args) => {
        try { await lock(...args); qaOrientation='aceita'; }
        catch (error) { qaOrientation='recusada'; throw error; }
      };
    }
  `});
  if (mode==='reset-fallback') await send('Page.addScriptToEvaluateOnNewDocument',{
    source:"HTMLDialogElement.prototype.showModal=undefined;"
  });
  if (introTest) await send('Page.addScriptToEvaluateOnNewDocument',{source:`
    window.qaMediaStarts = 0;
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      qaMediaStarts++;
      return play.call(this);
    };
    if (${mode==='intro-portrait'}) {
      Element.prototype.requestFullscreen = function () {
        return Promise.reject(new DOMException('Fullscreen recusado pelo teste','NotAllowedError'));
      };
    }
  `});
  if (['reduced','reset-portrait','selection-reduced','intro-portrait'].includes(mode)) await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  const home = mode === 'release' ? 'http://cabare.test:'+scenePort+'/?qa=juju' : base + (mode === 'skip' ? '/?qa=juju' : '/');
  await send('Page.navigate',{url:mode==='logic' ? base + '/tests/browser.html' : home});
  if (mode==='logic') {
    const result = await until("document.querySelector('#result')?.dataset.status",'suíte');
    assert.equal(result,'pass',await js("document.querySelector('#result').textContent"));
  } else if (mode === 'juju-paused' || mode === 'juju-paused-desktop') {
    await openMap('Juju');
    assert.equal(await js(select('#map-next') + '.disabled'), false);
    assert.equal(await js("document.querySelector('.juju-dialog')"), null);
    assert.ok(await js("[...document.querySelectorAll('.juju-talk-janja, .juju-talk-father, .juju-challenge-status')].every(el => !el.getClientRects().length)"));
    await capture('calcada');
    await until(select('.juju-family[data-state="GHOST_QUESTION"]') + '?.isConnected', 'pergunta da fantasma', 32000);
    await capture('fantasma');
    assert.equal((await save()).events.includes('juju-fantasma-vista'), true);
    await click('[data-world="juju"]');
    await until(select('#world-name') + '.textContent === "Coração de argila"', 'visita à Juju');
    assert.deepEqual((await save()).visited, ['juju']);
    assert.deepEqual((await save()).choices, {});
    assert.ok(!(await save()).events.some(event => event.startsWith('juju-pin-')));
    await click('#close-world');
    await click('#map-next');
    await until(select('.map-scene[data-stop=vicente]') + '?.isConnected', 'entrada no Vicente');
    await click('#map-prev');
    await until(select('[data-world="juju"].visited') + '?.isConnected', 'revisita marcada');
    const partial = { ...(await save()), choices: { 'juju-filhote-1': 'pipoca' } };
    await js(`localStorage.setItem('cabare-progress', ${JSON.stringify(JSON.stringify(partial))})`);
    await send('Page.navigate', {url:home});
    await click('#continue-game');
    await until(select('[data-world="juju"].visited') + '?.isConnected', 'recuperação da Juju');
    assert.deepEqual(await save(), partial);
    assert.equal(await js(select('#map-next') + '.disabled'), false);
  } else if (confirmationTest) {
    await resetFlow(home);
  } else if (selectionTest) {
    await selectionFlow(home, viewport);
  } else if (introTest) {
    await introFlow(home);
  } else {
    const avatar = mode === 'vicente' ? 'Vicente' : ['common','flight','release'].includes(mode) ? 'Alan' : 'Juju';
    await openMap(avatar);
    assert.equal(await js("document.querySelector('.juju-hud h3').textContent"),'Coração de argila');
    assert.equal(await js("document.documentElement.scrollWidth > document.documentElement.clientWidth"),false);
    assert.equal(await js(select('#map-next')+'.disabled'),!storyOnly);
    assert.equal(await js("document.querySelectorAll('.juju-potter').length"),avatar === 'Juju' ? 0 : 1);
    assert.equal(await js("document.querySelectorAll('.juju-family-dog').length"),6);
    if (viewportTest) {
      if (mode==='ux-zoom') {
        await send('Emulation.setDeviceMetricsOverride',{width:1092,height:614,deviceScaleFactor:1.25,mobile:false});
        await delay(100);
      }
      await delay(2200);
      const geometry = await js(`(() => {
        const world = document.querySelector('#map-scene'), shell = document.querySelector('#map-viewport');
        const rect = world.getBoundingClientRect(), container = shell.getBoundingClientRect();
        const actor = document.querySelector('#street-player').getBoundingClientRect();
        const house = document.querySelector('.world-facade').getBoundingClientRect();
        const walkway = document.querySelector('#map-walkway').getBoundingClientRect();
        return { world:[world.offsetWidth,world.offsetHeight], screen:[innerWidth,innerHeight],
          ratio:rect.width/rect.height, avatar:actor.height/rect.width, house:house.height/rect.width,
          scale:rect.width/world.offsetWidth, rect:[rect.x,rect.y,rect.width,rect.height],
          walkway:[walkway.x,walkway.y,walkway.width,walkway.height],
          inside:rect.left>=container.left-1 && rect.right<=container.right+1 &&
            rect.top>=container.top-1 && rect.bottom<=container.bottom+1,
          room:document.documentElement.scrollHeight<=innerHeight,
          dock:document.querySelector('#map-next').getBoundingClientRect().bottom<=innerHeight,
          documentWidth:document.documentElement.scrollWidth
        };
      })()`);
      assert.deepEqual(geometry.world,[1280,600]);
      assert.ok(Math.abs(geometry.ratio-1280/600)<.002 && geometry.inside,JSON.stringify(geometry));
      assert.ok(geometry.room && geometry.dock && geometry.documentWidth<=geometry.screen[0]+1,JSON.stringify(geometry));
      if (mode==='ux-landscape') {
        const { result } = await send('Runtime.evaluate',{expression:`new Promise(resolve => {
          let layoutShift = 0;
          const world = document.querySelector('#map-scene');
          const frame = world.getBoundingClientRect().toJSON();
          const sources = new Set();
          const observer = new PerformanceObserver(list => {
            for (const entry of list.getEntries()) {
              if (entry.hadRecentInput) continue;
              layoutShift += entry.value;
              for (const source of entry.sources) sources.add(source.node?.className ?? '');
            }
          });
          observer.observe({type:'layout-shift'});
          setTimeout(() => {
            observer.disconnect();
            const after = world.getBoundingClientRect().toJSON();
            resolve({layoutShift, stableFrame:JSON.stringify(frame)===JSON.stringify(after), sources:[...sources]});
          },1000);
        })`,awaitPromise:true,returnByValue:true});
        assert.ok(result.value.stableFrame && result.value.layoutShift < .001,'1 s sem deslocamento perceptível do palco');
        console.log('Layout shifts em 1 s sem interação:',JSON.stringify(result.value));
      }
      const [x,y,w,h] = geometry.rect;
      const old = await js(select('#street-player')+'.style.left');
      for (const [ax,ay] of [[x+w*.4,y+h*.15],[x+w*.65,y+h*.42],[x+w*.8,y+h*.19]]) {
        await send('Input.dispatchMouseEvent',{type:'mouseMoved',x:ax,y:ay});
      }
      const pointerAt = async (x,y,touch=false) => {
        if (touch) {
          await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
          await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
        } else {
          await send('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});
          await send('Input.dispatchMouseEvent',{type:'mouseReleased',x,y,button:'left',clickCount:1});
        }
      };
      const sky = [x+w*.28,y+h*.26];
      assert.ok(await js(`document.elementFromPoint(${sky.join(',')}).matches('#map-scene, #map-scene [aria-hidden="true"]')`));
      await pointerAt(...sky,modeTouch);
      await delay(110);
      assert.equal(await js(select('#street-player')+'.style.left'),old);
      const [wx,wy,ww,wh]=geometry.walkway;
      if (modeTouch) {
        await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:wx+ww*.20,y:wy+wh*.6}]});
        await send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});
        assert.equal(await js(select('#street-player')+'.style.left'),old);
        if (mode==='ux-landscape') {
          const origin = {x:wx+ww*.27,y:wy+wh*.6};
          await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[origin]});
          await send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:origin.x+32,y:origin.y}]});
          await send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[origin]});
          await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
          assert.equal(await js(select('#street-player')+'.style.left'),old);
        }
      }
      await pointerAt(wx+ww*.22,wy+wh*.64,modeTouch);
      const pointerPrecision = 120 / ww;
      await until(`Math.abs(parseFloat(${select('#street-player')}.style.left)-22) < ${pointerPrecision}`,'alvo da calçada no mundo');
      if (mode==='ux-landscape') {
        await pointerAt(wx+ww*.55,wy+wh*.63,modeTouch);
        await until(`Math.abs(parseFloat(${select('#street-player')}.style.left)-55) < ${pointerPrecision}`, 'calçada perto da geladeira');
        assert.ok(await js(`(() => {
          const feet = ${select('#street-player')}.getBoundingClientRect().bottom;
          const lane = ${select('#map-walkway')}.getBoundingClientRect();
          const fridge = ${select('.juju-fridge')}.getBoundingClientRect();
          return feet > lane.top && feet < lane.bottom && feet - fridge.bottom > 13;
        })()`));
      }
      await until(select('#street-player')+'.dataset.bodyState === "idle"','fim da caminhada');
      const arrived=await js(select('#street-player')+'.style.left');
      await click('#map-options summary');
      await until(select('#map-options')+'.open','menu aberto');
      if (mode==='ux-compact') {
        await click('#dog-sound');
        assert.equal(await js(select('#map-audio')+'.textContent'),'Latidos ligados');
        await click('#dog-sound');
        assert.equal(await js(select('#map-audio')+'.textContent'),'Som desligado');
      }
      if (!modeTouch) {
        await key('ArrowRight','ArrowRight',39);
        await delay(100);
        assert.equal(await js(select('#street-player')+'.style.left'),arrived);
        await key('Escape','Escape',27);
      } else await click('#map-options summary');
      await until(select('#map-options')+'?.open === false','menu fechado');
      if (mode==='ux-full') {
        const full = await js('Boolean(document.fullscreenElement)');
        console.log('Fullscreen emulado:',full);
        console.log('Orientação emulada:',await js('qaOrientation'));
        if (full) {
          await send('Runtime.evaluate',{expression:'document.exitFullscreen()',awaitPromise:true});
          await until('!document.fullscreenElement','sair de fullscreen');
        }
      } else if (modeTouch) {
        assert.equal(await js('qaFullscreenRequests'),mode==='ux-compact' ? 0 : 1);
      }
      if (mode==='ux-portrait' || mode==='ux-phone') {
        assert.equal(await js(`getComputedStyle(${select('#map-orientation')}).display`),'block');
      }
      console.log(JSON.stringify(geometry));
      await capture('viewport');
    }
    else if (mode==='release') assert.equal(await js(select('.juju-skip')+'.hidden'),true);
    else if (mode==='portrait') {
      assert.equal(await js(`getComputedStyle(${select('#map-orientation')}).display`),'block');
      await capture('orientacao');
      await click('.juju-talk-janja');
      await next();
      await choose('Pipoca');
      await until(select('.juju-dialog-next')+'?.hidden === false','primeiro nome salvo');
      await send('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:1,mobile:true});
      assert.equal(await js(select('.juju-dialog')+'.open'),true);
      assert.equal(await js(`getComputedStyle(${select('#map-orientation')}).display`),'none');
      assert.equal((await save()).choices['juju-filhote-1'],'pipoca');
      await next();
      assert.equal(await js(select('.juju-dialog-message')+'.textContent.includes("Filhote 2 de 6")'),true);
      await capture('rotacao-dialogo');
    } else if (mode==='skip') {
      const start = await save();
      await click('.juju-skip');
      await until(select('.map-scene[data-stop=vicente]')+'?.isConnected','pulo de QA');
      assert.deepEqual(await save(),start);
    } else {
      if (mode==='juju') {
        const { result } = await send('Runtime.evaluate',{expression:`new Promise(resolve => {
          let count = 0;
          const start = performance.now();
          function next(now) {
            count++;
            if (now - start < 1000) requestAnimationFrame(next);
            else resolve(count);
          }
          requestAnimationFrame(next);
        })`,awaitPromise:true,returnByValue:true});
        console.log('Amostra headless em 1 s: '+result.value+' callbacks de quadro');
        const assets = await js(`performance.getEntriesByType('resource')
          .filter(r => /juju-family/.test(r.name) && r.initiatorType === 'img')
          .reduce((total, resource) => total + resource.transferSize, 0)`);
        console.log('Transferência de imagens da família na amostra: '+assets+' bytes');
        await capture('danca');
        await until(`getComputedStyle(${select('.juju-ad-plane span')}).display !== "none" && ${select('.juju-ad-plane')}.getBoundingClientRect().left > 80`,'avião à vista');
        await capture('aviao');
      }
      if (mode==='vicente') {
        await capture('oleiro');
        await click('.juju-make-pot');
        await until(select('.juju-potter[data-pose=romance]')+'?.complete','romance na roda');
        assert.ok((await save()).eggs.includes('juju-roda-vicente'));
        assert.equal(await js(select('#map-next')+'.disabled'),!storyOnly);
        await capture('romance');
        await until(select('.juju-potter[data-pose=work]')+'?.complete','controle liberado');
      }
      if (storyOnly) {
        assert.equal(await js(select('.juju-dialog')),null);
        assert.deepEqual((await save()).choices,{});
      } else {
        await puppyRounds(mode==='common' ? 0 : 6,mode==='juju');
        assert.equal(await js(select('#map-next')+'.disabled'),true);
        const wrong = ['common','juju'].includes(mode) ? ['Caixa de ferramentas','Nossa Senhora Aparecida'] : [];
        await handleSearch(wrong,mode==='juju');
        assert.equal(await js(select('.juju-challenge-status')+'.dataset.pin'),mode==='common' ? 'bronze' : 'ouro');
      }
      assert.equal(await js(select('#map-next')+'.disabled'),false);
      await state('FATHER_APPROACH');
      const fatherOnWalkway = `(() => {
        const feet = ${select('.juju-father')}.getBoundingClientRect().bottom;
        const pavement = ${select('#map-walkway')}.getBoundingClientRect();
        return feet >= pavement.top && feet <= pavement.bottom;
      })()`;
      if (mode==='juju') {
        await delay(1200);
        assert.ok(await js(fatherOnWalkway));
        await capture('pai-na-calcada');
      }
      await state('FRIDGE_OPEN');
      assert.equal(await js(select('.juju-fridge-handle')+'.hidden'),false);
      await until(select('.juju-ghost span:not([hidden])')+'?.textContent === "BUUU!"','BUUU!');
      assert.ok(await js(`(() => {
        const speech = ${select('.juju-ghost span')}.getBoundingClientRect();
        const scene = ${select('#map-scene')}.getBoundingClientRect();
        return speech.top >= scene.top && speech.left > scene.left && speech.right < scene.right;
      })()`));
      if (mode==='juju') await capture('fantasma');
      if (mode==='juju' && process.env.CABARE_QA_ROTATE === '1') {
        await state('GHOST_QUESTION');
        await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
        await until("innerWidth===390",'giro durante a cinemática');
        assert.equal(await js(select('.juju-family')+'.dataset.state'),'GHOST_QUESTION');
        await capture('fantasma-rotacao');
        await send('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:1,mobile:true});
        await until("innerWidth===844",'retorno à paisagem');
      }
      if (mode==='vicente') {
        await until(select('.juju-potter[data-pose=shrug]')+'?.complete','ombros');
        await capture('oleiro-ombros');
      }
      await state('FATHER_RUNS_BACK');
      if (mode==='juju') {
        await delay(650);
        assert.ok(await js(fatherOnWalkway));
        await capture('corrida');
      }
      await state('HUG');
      assert.equal(await js(select('.juju-family-hearts')+'.hidden'),false);
      await state('GHOST_FLIES_TO_CAMERA');
      if (mode==='flight') await revisit();
      else {
        if (mode==='reduced') assert.equal(await js(select('.juju-ghost-closeup')+'.hidden'),true);
        else {
          await until(select('.juju-ghost-closeup:not([hidden])')+'?.complete','close da fantasma');
          if (mode==='juju') await capture('close');
        }
        if (avatar==='Juju') {
          await state('FAMILY_HUG');
          if (mode==='hug') {
            await revisit();
            assert.equal(await js("document.querySelectorAll('.juju-ad-plane').length"),1);
          }
          else {
            const hug = Date.now();
            if (mode==='juju') await capture('abraco');
            await state('JUJU_RETURNS');
            assert.ok(Date.now()-hug>=5750);
          }
        }
        await state('RESUME_DANCING');
        assert.equal(await js(select('.juju-ghost')+'.hidden'),true);
        if (mode!=='hug') assert.equal(await js(select('.juju-ad-plane')+'===null'),true);
        if (mode==='juju') {
          await capture('danca-final');
          await revisit();
          const stops=['vicente','joaquim','ju','gabriel','thales','alan','jana','airton','manu','genis','lucas','ph'];
          for (const stop of stops) {
            await click('#map-next');
            await until(select(`.map-scene[data-stop=${stop}]`)+'?.isConnected',stop);
          }
          await send('Page.navigate',{url:home});
          await click('#continue-game');
          await until(select('.map-scene[data-stop=ph]')+'?.isConnected','recarregar do save');
          const persisted = await save();
          assert.equal(persisted.player,'juju');
          assert.equal(persisted.events.includes('juju-pin-ouro'),!storyOnly);
        }
      }
    }
  }
  assert.deepEqual(exceptions,[]);
  assert.deepEqual(failed,[]);
  console.log(mode+' · passou · '+viewport.join('×'));
} catch(error) {
  if (sessionId) try { await capture('falha'); } catch {}
  throw error;
} finally {
  browser.kill();
}
