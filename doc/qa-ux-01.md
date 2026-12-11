# CABARÉ — UX-01, palco, controles e profundidade

## Auditoria

A referência foi a cópia de trabalho da branch `dev` com o 3A já presente, servida por HTTP e congelada em `/tmp/cabare-ux01-baseline` antes das alterações. A cena usa DOM, sprites WebP e CSS. Os pontos de entrada são `#map`, `#map-scene`, `#map-walkway`, `#street-player` e o painel `#map-details`. `script.js` controla entrada e transições. `character-actions.js` posiciona pedestres e efeitos. `game/juju-family.mjs` controla a cinemática da Juju.

| Tela | Palco anterior em CSS px | Avatar anterior | Fachada anterior |
|---|---:|---:|---:|
| 1920 × 1080 | 1880 × 660 | 78 × 126 | 495 × 430 |
| 1366 × 768 | 1311 × 499 | 78 × 126 | 373 × 324 |
| 844 × 390 | 804 × 226 | 51 × 82 | 146 × 127 |

O CSS anterior combinava altura de viewport, largura independente e três níveis de calçada. A razão variava de 2,63 a 3,55 e mudava o tamanho relativo entre fachada, personagens e piso. O desktop e o celular também mediram rolagem vertical da página. Em 1920 e 1366, o movimento do ponteiro sem clique deixou o avatar parado. Um clique no céu alterou sua posição em ambos. O handler anterior usava apenas o eixo X de qualquer clique na cena.

O confronto dos assets públicos preservados considerou a fachada de 632 × 549, a caminhada da Juju em 540 × 84 (células de 60 × 84), o aceno em 180 × 84, a geladeira de 72 × 120, a fantasma em 64 × 84, o cão de referência em 64 × 56 e a dança em 128 × 84. O corte aparente da fantasma foi tratado pela ordem de camadas e verificado em execução após a mudança. A captura anterior disponível para a cinemática é a revisão visual do 3A com a mesma sequência de jogo.

## Implementação

- O mundo lógico tem **1280 × 600**, escolhido para a composição lateral existente. A câmera usa `min(largura útil / 1280, altura útil / 600)`, centraliza dentro do espaço disponível e usa barras nas sobras. Imagens, rotas, personagens e fachada recebem a mesma transformação.
- O HUD, menu e painel de visita usam pixels CSS. Em paisagem baixa, ações e navegação ficam na lateral, com botões principais de pelo menos 44 × 44. Em retrato, a instrução para girar e a ajuda de controles ficam acessíveis. O título de entrada aparece no próprio palco temporariamente.
- O gesto **Jogar** solicita tela cheia apenas com ponteiro primário de toque e API disponível. O bloqueio opcional de paisagem é solicitado depois do fullscreen. A saída libera o bloqueio aplicado. Recusas seguem para o fluxo existente.
- `game/viewport.mjs` converte `clientX/clientY` em coordenadas lógicas com o retângulo visual do palco. As medidas de elementos transformados são trazidas de volta para o espaço lógico antes de se combinarem com tamanhos de layout ou deslocamentos locais.
- A calçada é a faixa interativa. Céu e barras ficam fora dela. O alvo usa o ponto clicado na calçada, e as bordas usam as regras vigentes de avanço. Arrasto, cancelamento de toque, menu e perda de foco cancelam a intenção pertinente.
- O movimento manual usa uma faixa fixa e limita o destino diante de bases sólidas na mesma profundidade. Pés, e não a altura inteira da silhueta, definem o contato. Aldebaran, abraços, encontro com os cães e animações roteirizadas preservam suas rotas próprias. Os pedestres do Alan têm uma faixa posterior sem mudar o gatilho de proximidade.
- As camadas seguem fundo e horizonte, fachada, bases e objetos, personagens, efeitos e HUD. A fantasma emerge atrás da lateral da geladeira. Após sair, muda para frente da geladeira. No voo, ganha a camada de cinemática e o close ocupa a tela, com remoção ao sair da cena. Os estados, textos, tempos e saves do 3A foram preservados.

Arquivos da etapa: `index.html`, `style.css`, `script.js`, `character-actions.js`, `game/viewport.mjs`, `game/juju-family.mjs`, `tests/logic.mjs`, `tests/juju-browser.mjs` e este relatório. Foram consultadas localmente as skills `game-viewport-ui`, `pixel-art-scenarios`, `character-animation` e `game-qa` e a referência `character-animation/references/juju-movimento.md`. Nenhuma reconstrução de aparência fez parte desta etapa.

## Reprodução

A saída testada foi gerada por `python3 tools/build.py /tmp/cabare-ux01-validated` e servida em HTTP local. A página `tests/browser.html` foi servida da raiz para executar a suíte de lógica. O script de navegador usa Node 22+ e Chromium, sem instalar dependências no jogo.

```sh
python3 tools/build.py /tmp/cabare-ux01-validated
python3 -m http.server 8173 --bind 127.0.0.1 --directory /tmp/cabare-ux01-validated
```

Em outro terminal:

```sh
export CABARE_URL=http://127.0.0.1:8173
export CABARE_QA_DIR=/tmp/cabare-ux01-evidence/validated
export CABARE_QA_ROTATE=1
for modo in ux-tv ux-desktop ux-tablet ux-compact ux-landscape ux-wide ux-portrait ux-phone ux-zoom ux-full juju vicente reduced flight hug common portrait skip release; do
  node tests/juju-browser.mjs "$modo"
done
```

O executor desta revisão usou Chromium 131.0.6778.204 headless com DevTools e um perfil temporário por cenário. Capturas e logs em `/tmp/cabare-ux01-evidence/`; os arquivos `*-baseline.png` foram registrados antes do UX-01. A execução com toque usa emulação, não amostras de aparelhos físicos.

## Matriz de validação

Os valores do palco abaixo são os retângulos renderizados. Em todos os tamanhos, a proporção foi 2,133333 e o jogo manteve área navegável e controles visíveis, sem barras de rolagem do documento. A razão entre altura do avatar e largura do palco ficou em 0,096912. A razão equivalente da fachada ficou em 0,309363.

| Resolução ou cenário | Resultado no Chromium | Evidência |
|---|---|---|
| TV emulada 1920 × 1080 | Passou | Palco 1904 × 892,5. `validated/ux-tv-viewport.png` |
| Desktop 1366 × 768 | Passou | Palco 1271,5 × 596. `validated/ux-desktop-viewport.png` |
| Tablet 1024 × 768 | Passou | Palco 1008 × 472,5. `validated/ux-tablet-viewport.png` |
| Celular 640 × 360 | Passou | Palco 504 × 236,25. Navegação visível após ajuste do painel lateral. `entrega/ux-compact-viewport.png` |
| Celular 844 × 390 | Passou | Palco 689 × 323. Passo perto da geladeira permanece na calçada. `entrega/ux-landscape-viewport.png` |
| Celular 915 × 412 | Passou | `validated/ux-wide-viewport.png` |
| Retrato 360 × 640 e 390 × 844 | Passou | Instrução para girar, palco inteiro e navegação. `validated/ux-phone-viewport.png`, `validated/ux-portrait-viewport.png` |
| Zoom 125% emulado | Passou | Área CSS reduzida e DPR 1,25 no Chromium. `validated/ux-zoom-viewport.png` |
| Mouse, toque, teclado e menu | Passou | Hover e clique/tap no céu mantiveram a posição. Calçada alcançou a coordenada lógica esperada. Cancelamento de toque, arrasto e teclado com opções abertas preservaram a posição. O indicador de áudio mudou ao alternar os latidos |
| Colisão e cinemática | Passou | A lógica isolada bloqueou bases sólidas nos dois sentidos e liberou profundidades diferentes. No palco, avatar e pai usaram a calçada em faixas distintas. Foram inspecionados `validated/juju-pai-na-calcada.png`, `juju-fantasma.png`, `juju-corrida.png`, `juju-close.png` e `juju-abraco.png` |
| Rotação e movimento reduzido | Passou em emulação | Rotação durante a fala da fantasma e com diálogo da Janja aberto preservou o estado. `validated/juju-fantasma-rotacao.png`, `validated/portrait-rotacao-dialogo.png`. O modo reduzido manteve o roteiro com o efeito frontal suprimido |
| Fullscreen e fallback | Passou em emulação | O Chromium aceitou fullscreen e recusou o bloqueio de orientação. O jogo seguiu jogável, inclusive ao sair do fullscreen. A API de fullscreen ausente e a solicitação recusada foram simuladas separadamente |
| Regressão e build | Passou | Seleção com 13 avatares, percurso nos 13 trechos, pins, desafios, retomada, revisitas e saídas durante voo/abraço. `tests/browser.html` passou. Build final com 180 arquivos e 163 assets idênticos ao baseline por SHA-256 |
| Overscan de TV, notch, desempenho e suporte de orientação em aparelhos físicos | **NÃO VERIFICADO** | As capturas e os inputs foram de Chromium emulado. Nenhuma TV física, Android ou iPhone foi usada nesta revisão |

Amostra headless em 844 × 390 registrou 50 callbacks de quadro em um segundo durante a execução concorrente da matriz. É uma medida local da cadência do navegador. A última amostra dedicada de um segundo sem interação manteve o retângulo do palco idêntico, com índice de deslocamento de layout igual a 0. O log da medição está em `entrega/ux-stability.log`.

O pacote final está em `/tmp/cabare-ux01-entrega/`. Os testes de toque, arrasto, menu e áudio foram repetidos contra esse pacote. Os cenários de regressão que antecederam o último refinamento de arrasto estão nos logs `v2/` e `validated/`. As três pastas locais `References/`, `references/` e `SPRITS/` ficaram fora do pacote. A validação do UX-01 refere-se ao viewport e às interações verificadas. A aprovação do 3A continua pendente no próprio relatório.
