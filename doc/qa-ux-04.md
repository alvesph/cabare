# CABARÉ — QA do gameplay e modal de nova partida

Validação em 10 de dezembro de 2026, na cópia de trabalho da branch `dev` sobre `823a6cc`, com o 3A e o UX-01 que já estavam em desenvolvimento. O build foi servido por HTTP local e exercitado no Chromium 131.0.6778.204 com DevTools e perfis isolados. As dimensões de TV e celular e os eventos de toque foram emulados no navegador.

## Implementação

- `index.html` e `style.css` integram o retrato oficial, o afeto, as ações, as opções e as setas ao viewport. O mundo de 1280 × 600 usa os cálculos do UX-01. O palco preenche a área útil e centraliza a arte com margens quando a proporção da tela difere. Os botões mantêm dimensões em pixels CSS.
- `game/viewport.mjs` expõe à HUD as margens calculadas pela câmera. `game/juju-family.mjs` move as ações existentes da Janja e do pai para a HUD. A chegada à Juju mostra “Coração de argila” por cerca de dois segundos.
- `script.js` usa `showTestNavigation` para controlar a exibição das setas provisórias. A travessia pela calçada e o bloqueio de avanço da Juju continuam no fluxo existente. As setas podem ser ocultadas quando a navegação definitiva for validada, ajustando a opção em código. O pulo local de QA permanece com as regras existentes.
- `game/confirmation.mjs` controla o diálogo compartilhado entre o jogo e o botão de reinício já existente na abertura. O modal foca **CANCELAR**, mantém o foco entre as duas ações, devolve o foco ao botão de origem ao cancelar e só chama a limpeza do save ao confirmar.
- `tests/juju-browser.mjs` acrescenta a matriz de confirmação e atualiza o ponto de toque no céu para ficar fora dos controles sobrepostos. A comparação de posição é feita depois de a caminhada terminar.

## Resultados

| Requisito | Resultado | Evidência |
| --- | --- | --- |
| Palco, HUD e retrato oficial | **PASSOU** | O viewport ocupou **1920 × 1080**, **1366 × 768**, **844 × 390** e **390 × 844** sem rolagem do documento. O mundo manteve razão 2,133333 e o retrato razão 1, com a URL `assets/retratos/juju-editado.webp`. Cabeçalho, rodapé e total de paradas ficaram fora da apresentação do gameplay. |
| Inspeção visual | **PASSOU** | Capturas reais de [TV emulada](/tmp/cabare-ux04-evidence/final/reset-tv-hud.png), [desktop](/tmp/cabare-ux04-evidence/final/reset-desktop-hud.png), [celular em paisagem](/tmp/cabare-ux04-evidence/final/reset-landscape-hud.png) e [celular em retrato](/tmp/cabare-ux04-evidence/final/reset-portrait-hud.png). A composição mantém fachada, avatar e cães visíveis. O modo retrato mostra a orientação para girar o celular. |
| Controles, entrada e colisões | **PASSOU** | Mouse e toque alcançaram os alvos da calçada. Hover, toque no céu, arrasto e toque cancelado deixaram o avatar no lugar. As setas do teclado não movimentaram o avatar com opções abertas. A travessia perto da geladeira manteve os pés dentro da calçada. Os controles principais mediram pelo menos 44 px e o menu alterou o indicador de áudio. [Logs de paisagem](/tmp/cabare-ux04-evidence/final/ux-landscape.log) e [desktop](/tmp/cabare-ux04-evidence/final/ux-desktop.log). |
| Navegação provisória e progresso | **PASSOU** | As setas avançaram e voltaram com a partida habilitada. A regressão jogou os desafios da Juju, verificou o pin, percorreu os 13 trechos e restaurou a última parada após recarregar. [Log do percurso](/tmp/cabare-ux04-evidence/final/juju.log). |
| Animações, diálogos e revisitas | **PASSOU** | Foram exercitados os desafios da Janja e do pai, entradas com avatares distintos, avanço e revisita, saída durante voo e abraço, reação do Vicente, movimento reduzido e rotação com diálogo aberto. A rotação preservou a opção escolhida. [Fantasma](/tmp/cabare-ux04-evidence/final/juju-fantasma.png), [abraço](/tmp/cabare-ux04-evidence/final/juju-abraco.png) e [diálogo após rotação](/tmp/cabare-ux04-evidence/final/portrait-rotacao-dialogo.png). |
| Modal, teclado e árvore de acessibilidade | **PASSOU** | Mouse, toque, Enter, Espaço e Esc. Tab funciona nos dois sentidos dentro do diálogo. A árvore de acessibilidade expôs `alertdialog` com título e descrição, e o cancelamento restaurou o foco. [Modal em paisagem](/tmp/cabare-ux04-evidence/confirmacao/reset-landscape-confirmacao.png) e [modal em retrato](/tmp/cabare-ux04-evidence/confirmacao/reset-portrait-confirmacao.png). |
| Fallback do modal | **PASSOU** | Com `showModal()` desativado, o diálogo cobriu todo o viewport, bloqueou o fundo e manteve foco, cancelamento e confirmação. [Captura](/tmp/cabare-ux04-evidence/confirmacao/reset-fallback-confirmacao.png) e [log](/tmp/cabare-ux04-evidence/confirmacao/reset-fallback.log). |
| Cancelamento, recuperação e reinício | **PASSOU** | Cancelar na abertura ou no jogo conservou integralmente a partida de teste, incluindo pin, escolhas, evento, visita e item descoberto. Continuar restaurou a mesma partida. Confirmar removeu a chave do jogo e preservou a chave independente do navegador. [Log do desktop](/tmp/cabare-ux04-evidence/confirmacao/reset-desktop.log). |
| Fullscreen opcional | **PASSOU** | O Chromium entrou e saiu de fullscreen e abriu o modal durante fullscreen. As simulações de recusa e ausência da API mantiveram o jogo navegável. [Fullscreen](/tmp/cabare-ux04-evidence/final/ux-full.log) e [modal em fullscreen](/tmp/cabare-ux04-evidence/confirmacao/reset-fullscreen.log). |
| Build e assets | **PASSOU** | `python3 tools/build.py dist` gerou **181 arquivos**. Os **163 assets** têm o mesmo SHA-256 do build anterior à UX-04. `References/`, `references/` e `SPRITS/` estão fora de `dist`. |
| Validação física e leitores de tela | **NÃO VERIFICADO** | Ambiente sem TV física, Android, iPhone ou leitor de tela instalado. Overscan, recortes de hardware, Safari e anúncio falado precisam de validação nesses ambientes. |

O Chromium recusou o bloqueio de orientação mesmo com fullscreen aceito. A partida permaneceu navegável. A amostra de um segundo em 844 × 390 teve deslocamento de layout igual a zero com retângulo do palco estável. O percurso da Juju registrou 61 callbacks de quadro em um segundo nessa execução local.

Também passaram tablet 1024 × 768, celular compacto 640 × 360 e zoom de 125% emulado. [Tablet](/tmp/cabare-ux04-evidence/final/ux-tablet-viewport.png), [celular compacto](/tmp/cabare-ux04-evidence/final/ux-compact-viewport.png) e [zoom](/tmp/cabare-ux04-evidence/final/ux-zoom.log).

## Reprodução

```sh
python3 tools/build.py dist
python3 -m http.server 8205 --bind 127.0.0.1 --directory dist
```

Em outro terminal, com Node 22+ e Chromium disponíveis:

```sh
export CABARE_URL=http://127.0.0.1:8205
export CABARE_QA_DIR=/tmp/cabare-ux04-evidence/final
export CABARE_QA_ROTATE=1
for modo in reset-tv reset-desktop reset-landscape reset-portrait reset-fallback reset-fullscreen \
  ux-tv ux-desktop ux-tablet ux-compact ux-landscape ux-portrait ux-full ux-zoom \
  juju vicente common reduced portrait flight hug skip release; do
  node tests/juju-browser.mjs "$modo"
done
```

Para `tests/browser.html`, sirva a raiz do projeto em outra porta e execute `CABARE_URL=http://127.0.0.1:8206 node tests/juju-browser.mjs logic`. A execução retornou [OK](/tmp/cabare-ux04-evidence/final/logic.log).
