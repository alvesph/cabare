# CABARÉ — Abertura arcade e QA

> **STATUS HISTÓRICO — REPROVADO VISUALMENTE PELO USUÁRIO EM 10/12/2026.** Testes funcionais documentados abaixo não significam que a arte foi aprovada. A composição com sprites de pé mascarados para parecerem sentados, mesas grandes e cômodo desproporcional está sendo substituída pela task `doc/task/ux-05-intro-boteco-compacto.md`. Novas evidências de qualidade devem ir para `doc/qa-ux-05.md`; preservar este arquivo como histórico das implementações e limitações detectadas.

## Revisão de profundidade dos personagens

Alterados somente os fundos `assets/cenarios-e-atlas/turma-no-boteco.webp` e `assets/cenarios-e-atlas/turma-no-boteco-retrato.webp` e este registro. A recomposição partiu das mesmas imagens-base do bar. As máscaras seguem o tampo, os copos e a parte dianteira dos braços e assentos das cadeiras. A altura de cada quadro foi recalibrada para mostrar mais do tronco e do antebraço onde o mobiliário permite. Nas primeiras cadeiras, a composição usa também os pixels do quadril que existem na célula original.

A comparação dos bitmaps restringiu as diferenças à região da roda. Foram alterados 8,41% dos pixels em paisagem e 4,64% em retrato. A interface e a lógica de save conservam o código anterior.

| Verificação visual | O que foi conferido |
| --- | --- |
| Airton, Jana, Alan, Juju, Vicente, Gabriel e Joaquim | Rostos e figurinos do quadro oficial preservados. Posição dos sete troncos em relação aos encostos e continuidade no contorno do tampo e dos copos. |
| Genis, Manu, Thales, Lucas, Ju e PH | Rostos legíveis na roda. Posição do tronco no assento e máscara dos braços e bordas das cadeiras. |
| Anatomia sentada completa e posição das pernas | **PENDENTE**. O elenco usa células oficiais em pé. Faltam poses sentadas aprovadas para validar a articulação das pernas e o apoio pleno em cada cadeira, especialmente nas duas posições mais próximas da câmera. |
| Juju frontal | **PENDENTE**. As folhas `juju-andar.webp`, `juju-caminhada.webp`, `juju-aceno.webp` e `juju-aceno-v2.webp`, incluindo as versões localizáveis no histórico de `assets/jogadores/`, mostram perfil ou três quartos. Os retratos públicos são bustos. O bar, a seleção e as interações ainda aguardam a folha frontal aprovada. **REFERÊNCIA FOTOGRÁFICA NÃO VERIFICADA**. |

A busca complementar incluiu as 11 pranchas públicas em `assets/pranchas/`. A prancha identificada como Juju, Ju e Joaquim contém o busto da Juju em três quartos. A folha com vistas frontal, lateral e traseira representa outro personagem. As poses sentadas localizadas são de NPCs da família e dos cães, sem correspondência com os 13 adultos da intro. Os hashes das duas artes atuais coincidem com os arquivos da revisão de profundidade abaixo. [Pranchas públicas inspecionadas](/tmp/cabare-oclusao/pranchas.png).

Antes e depois em Chromium:

| Tela | Antes | Depois |
| --- | --- | --- |
| TV emulada | [Captura](/tmp/cabare-intro-u/mesas-juntas/intro-tv-abertura.png) | [Captura](/tmp/cabare-oclusao/qa/intro-tv-abertura.png) |
| Desktop | [Captura](/tmp/cabare-intro-u/mesas-juntas/intro-desktop-abertura.png) | [Captura](/tmp/cabare-oclusao/qa/intro-desktop-abertura.png) |
| Tablet | [Captura](/tmp/cabare-intro-u/mesas-juntas/intro-tablet-abertura.png) | [Captura](/tmp/cabare-oclusao/qa/intro-tablet-abertura.png) |
| Celular paisagem | [Captura](/tmp/cabare-intro-u/mesas-juntas/intro-landscape-com-save.png) | [Captura](/tmp/cabare-oclusao/qa/intro-landscape-com-save.png) |
| Celular retrato | [Captura](/tmp/cabare-intro-u/mesas-juntas/intro-portrait-abertura.png) | [Captura](/tmp/cabare-oclusao/qa/intro-portrait-abertura.png) |

Oito casos passaram no Chromium. A matriz verificou o centro de Novo Jogo, a presença de Continuar só com save válido, a recuperação da partida, a confirmação e a rotação. Passaram também a [suíte de lógica](/tmp/cabare-oclusao/qa/logic.log), a [seleção](/tmp/cabare-oclusao/qa/selection-desktop.log) e o [reset do mapa](/tmp/cabare-oclusao/qa/reset-landscape.log). `python3 tools/build.py dist` gerou 185 arquivos. Aparelhos físicos **NÃO VERIFICADOS**.

## Revisão com as mesas juntas

A abertura em `index.html` e `style.css` usa o boteco como fundo contínuo com `cover` e enquadramento próprio por orientação. O letreiro rosa fica no topo e seu brilho responde a movimento reduzido. A posição de **NOVO JOGO** parte do centro do viewport nos dois eixos. `script.js` monta **CONTINUAR** a partir de um template somente ao ler um save válido. A presença do segundo botão fica abaixo do primeiro e não altera sua posição. O modal continua compartilhado com o mapa.

As artes usadas em `tools/runtime-assets.txt` são `assets/cenarios-e-atlas/turma-no-boteco.webp` e `assets/cenarios-e-atlas/turma-no-boteco-retrato.webp`. O ImageGen integrado gerou a arquitetura e o mobiliário a partir do boteco existente e de um prompt para duas mesas plásticas quadradas encostadas, cadeiras plásticas vazadas, iluminação âmbar, azulejos verdes e área livre para os controles. O prompt excluiu figuras humanas, texto e marcas. A montagem local inseriu exatamente uma célula de repouso de cada adulto em ambas as artes. As mesas e os braços das cadeiras ocultam a parte inferior dos sprites para sugerir a posição sentada.

O trecho de trás reúne Airton, Jana, Alan, Juju, Vicente, Gabriel e Joaquim. Genis, Manu e Thales ocupam a lateral esquerda, e Lucas, Ju e PH ficam na direita. As fontes foram as folhas `<id>-andar.webp` de `assets/jogadores/` e `juju-caminhada.webp` para a Juju. Os quadros preservam as feições, cores e figurinos públicos, com espelhamento de algumas células inteiras para orientar a roda.

**PENDENTE** · Pose frontal de corpo inteiro da Juju para a apresentação e interações diretas. As folhas de caminhada e aceno encontradas mostram perfil ou três quartos, e o retrato é um busto. A versão auditada conserva o sprite aprovado no bar e a orientação existente no seletor e no mapa. **NÃO VERIFICADO** em aparelhos físicos, Safari e com fotografias privadas.

| Verificação | Resultado |
| --- | --- |
| Fundo em tela cheia, móveis plásticos juntos, 13 rostos e escurecimento | **PASSOU** por inspeção das capturas abaixo. O enquadramento retrato usa a mesma composição com seu próprio recorte. |
| Logo e botão principal | **PASSOU**. `tests/juju-browser.mjs` mede o letreiro rosa acima do centro e o ponto central de Novo Jogo a menos de um pixel CSS do centro do viewport em ambos os eixos. A medição se repete com save válido e durante rotação. |
| Presença condicional e progresso | **PASSOU**. O teste confirma ausência de Continuar no DOM com save ausente ou inválido, inserção abaixo de Novo Jogo com save válido, retomada, cancelamento sem perda e reinício confirmado pelo modal. |
| Suíte e build | **PASSOU**. Casos da intro em cinco resoluções, `tests/browser.html`, seletor desktop e reset do mapa em paisagem. `python3 tools/build.py dist` gerou 185 arquivos. |

| Tela | Antes | Depois |
| --- | --- | --- |
| Desktop 1366 × 768 | [Captura](/tmp/cabare-intro-rosa-qa/intro-desktop-abertura.png) | [Captura](/tmp/cabare-intro-u/mesas-juntas/intro-desktop-abertura.png) |
| Paisagem 844 × 390 | [Captura](/tmp/cabare-intro-rosa-qa/intro-landscape-abertura.png) | [Captura com save](/tmp/cabare-intro-u/mesas-juntas/intro-landscape-com-save.png) |
| Retrato 390 × 844 | [Captura](/tmp/cabare-intro-rosa-qa/intro-portrait-abertura.png) | [Captura com save](/tmp/cabare-intro-u/mesas-juntas/intro-portrait-com-save.png) |
| TV emulada 1920 × 1080 | [Captura](/tmp/cabare-intro-rosa-qa/intro-tv-abertura.png) | [Captura](/tmp/cabare-intro-u/mesas-juntas/intro-tv-abertura.png) |
| Tablet 1024 × 768 | [Captura](/tmp/cabare-intro-rosa-qa/intro-tablet-abertura.png) | [Captura](/tmp/cabare-intro-u/mesas-juntas/intro-tablet-abertura.png) |

## Revisão do letreiro e arte da turma

O letreiro recupera o rosa `#ff76b2`, o peso e as sombras da abertura original. O brilho varia suavemente sem reduzir a opacidade do texto, e fica estático com movimento reduzido. Novo Jogo permanece centralizado no eixo horizontal, abaixo da mesa, na mesma posição com ou sem save. Continuar só aparece após validar o save.

O fundo anterior foi substituído por `assets/cenarios-e-atlas/turma-no-boteco.webp` (836 × 471, 628.372 bytes). O ImageGen gerou somente a arquitetura e a mesa, usando como referência o `boteco.webp` existente. A montagem local inseriu os treze quadros de repouso originais de `assets/jogadores/` atrás do tampo. Na ordem, Airton, Manu, Joaquim, Thales, Jana, Alan, Ju, PH, Juju, Vicente, Gabriel, Genis e Lucas. As fontes são `<id>-andar.webp`, com `juju-caminhada.webp` para Juju. A mesa oculta as pernas. A montagem preserva os pixels das feições e dos figurinos a partir das folhas oficiais e usa espelhamento integral em alguns quadros. Nenhum rosto, pose sentada ou gesto corporal novo foi gerado.

Prompt do ImageGen integrado:

```text
Create a new game background plate, landscape 16:9, pixel art 2D, use the supplied CABARE official empty Brazilian boteco reference for scene identity, earthy amber and teal tiles, old CRT, dusk purple colonial street, lamps and rustic wood. The whole composition must be built for later deterministic insertion of 13 existing game sprites. IMPORTANT: zero people or silhouettes or body parts, no lettering and no UI, render surroundings and furniture only. Fixed straight-on wide shot. The long single rectangular banquet table spans x=6% to x=94%, exact horizontal straight far tabletop edge at y=62% of canvas, front near tabletop edge y=78%; wood apron continues below. A few low cups on tabletop, no tall clutter, no chair backs visible above y=58%. Behind the far edge, leave a clear continuous band x=7% to x=93% from y=38% through y=62%, with low-contrast teal olive tiled wall, where thirteen small sprites will be inserted later. The full 13-seat table should feel plausible in this wide room. Lighting warm amber from above and violet-blue from street. Keep top-center y=7%-24% available for a logo and central bottom y=81%-97% available for a menu. Match the reference's 16-bit Brazilian pixel scene with crisp pixel clusters, modest detail, no smooth airbrushing. Fill full canvas.
```

Oito casos passaram no Chromium. A matriz de abertura conferiu cinco tamanhos, ocultação sem save ou com save inválido, posição estável de Novo Jogo, retomada, reinício pelo modal, ausência de scroll e movimento reduzido. Passaram também a suíte de lógica, a seleção desktop e o reset pelo mapa em paisagem. O build `python3 tools/build.py dist` gerou 184 arquivos. Foram inspecionados [TV](/tmp/cabare-intro-rosa-qa/intro-tv-abertura.png), [desktop](/tmp/cabare-intro-rosa-qa/intro-desktop-abertura.png), [tablet](/tmp/cabare-intro-rosa-qa/intro-tablet-abertura.png), [paisagem](/tmp/cabare-intro-rosa-qa/intro-landscape-abertura.png) e [retrato](/tmp/cabare-intro-rosa-qa/intro-portrait-abertura.png).

Em retrato, a arte fica menor para manter as treze figuras inteiras. **NÃO VERIFICADO** em aparelhos físicos, Safari e com fotografias privadas. A conferência de rosto e figurino usou as folhas públicas do jogo.

## Registro da primeira entrega

Implementação na cópia de trabalho da branch `dev` sobre `823a6cc`. A auditoria confirmou a câmera e a orientação opcionais do UX‑01, o seletor do UX‑03 e o modal compartilhado do UX‑04. A abertura anterior exibia a moldura de site, texto explicativo e o botão Jogar. No desktop e na TV emulada, o documento ainda tinha rolagem vertical.

**Estado da entrega** · Abertura e fluxo funcionais. Composição definitiva do elenco **PENDENTE**.

## Origem da arte e pendência

O fundo provisório usa `assets/cenarios-e-atlas/boteco.webp`, cenário pixel art de 576 × 384 já presente no repositório. A abertura aplica um degradê para contraste e uma variação lenta de luz por CSS. O enquadramento é proporcional e usa a mesma imagem em todas as orientações.

O inventário encontrou as poses de repouso e caminhada usadas pelo seletor nas folhas oficiais de `assets/jogadores/`, os retratos em `assets/retratos/` e poses sentadas específicas dos NPCs da família da Juju. O acervo auditado não contém uma cena aprovada da turma à mesa nem poses sentadas para os 13 adultos. Para a versão definitiva, falta uma ilustração coletiva aprovada que preserve os 13 rostos, figurinos e silhuetas, com margem para logo e menu e enquadramento legível em retrato. A aprovação depende do confronto de cada personagem com o sprite oficial, incluindo a distinção entre Ju e Juju, e da inspeção dos recortes. **Identidade da composição e referência fotográfica NÃO VERIFICADAS.** As capturas e o build usam exclusivamente a arte pública do jogo.

## Arquivos

- `index.html` e `style.css` trazem o logo textual, os dois botões, o fundo contínuo e o layout responsivo.
- `script.js` conecta Novo Jogo e Continuar ao seletor, ao armazenamento e ao modal existentes. Confirmar na abertura limpa o save e o estado derivado antes de entrar no seletor. O reinício pelo menu do mapa conserva o fluxo de recarregamento.
- `tools/runtime-assets.txt` inclui a arte existente do boteco. `tests/juju-browser.mjs` cobre os fluxos da abertura e atualiza os testes do modal compartilhado.

## Capturas antes e depois

Chromium 131.0.6778.204 via DevTools em Linux. As capturas foram inspecionadas nas dimensões abaixo. As medidas e gestos de TV e celular foram emulados.

| Tela | Antes | Depois |
| --- | --- | --- |
| TV 1920 × 1080 | [Captura](/tmp/cabare-ux02-qa/antes/intro-tv-abertura.png) | [Captura](/tmp/cabare-ux02-qa/depois/intro-tv-abertura.png) |
| Desktop 1366 × 768 | [Captura](/tmp/cabare-ux02-qa/antes/intro-desktop-abertura.png) | [Captura](/tmp/cabare-ux02-qa/depois/intro-desktop-abertura.png) |
| Tablet 1024 × 768 | [Captura](/tmp/cabare-ux02-qa/antes/intro-tablet-abertura.png) | [Captura](/tmp/cabare-ux02-qa/depois/intro-tablet-abertura.png) |
| Celular paisagem 844 × 390 | [Captura](/tmp/cabare-ux02-qa/antes/intro-landscape-abertura.png) | [Captura](/tmp/cabare-ux02-qa/depois/intro-landscape-abertura.png) |
| Celular retrato 390 × 844 | [Captura](/tmp/cabare-ux02-qa/antes/intro-portrait-abertura.png) | [Captura](/tmp/cabare-ux02-qa/depois/intro-portrait-abertura.png) |

## Matriz de validação

| Requisito | Resultado | Evidência |
| --- | --- | --- |
| Logo, menu, legibilidade e viewport | **PASSOU** | Inspeção de cinco tamanhos, dois botões dentro da área útil, tamanho mínimo de 44 × 44 px e ausência de rolagem do documento. Contraste do texto calculado sobre o fundo sólido dos botões em estado de repouso de 12,82:1 em Novo Jogo, 15,33:1 em Continuar habilitado e 6,89:1 em Continuar desabilitado. |
| Novo Jogo e Continuar | **PASSOU** | Mouse, toque, Shift+Tab, Enter e Espaço. Sem save ou com JSON inválido, Continuar permaneceu desabilitado. Com save válido, o mapa voltou a Vicente com o estado preservado. [Desktop](/tmp/cabare-ux02-qa/validado/intro-desktop.log). |
| Modal e reinício | **PASSOU** | Cancelar por toque ou Esc preservou o save e devolveu o foco. Confirmar abriu a seleção diretamente e a nova partida iniciou no primeiro trecho, com escolhas, eventos e visitas vazios. [Modal](/tmp/cabare-ux02-qa/depois/intro-landscape-modal.png) e [log](/tmp/cabare-ux02-qa/validado/intro-landscape.log). |
| Movimento reduzido, áudio e orientação | **PASSOU** no Chromium | A luz ficou estática com movimento reduzido. O teste monitorou chamadas de reprodução e confirmou zero na abertura. Recusa de fullscreen em retrato manteve a seleção acessível e seu aviso de orientação visível. [Retrato](/tmp/cabare-ux02-qa/validado/intro-portrait.log). |
| Build e dados privados | **PASSOU** | `python3 tools/build.py dist` gerou 184 arquivos. Os 164 assets anteriores mantiveram SHA-256 idêntico. `References/`, `references/` e `SPRITS/` estão ausentes. |
| Regressões da seleção e do mapa | **PASSOU** | Seleção dos 13 avatares em desktop e celular, modal do mapa com e sem `showModal`, fullscreen, percurso da Juju pelos 13 trechos e encontro do Vicente. [Seleção](/tmp/cabare-ux02-qa/depois/selection-landscape.log), [fallback](/tmp/cabare-ux02-qa/depois/reset-fallback.log), [percurso](/tmp/cabare-ux02-qa/depois/juju.log) e [Vicente](/tmp/cabare-ux02-qa/depois/vicente.log). |
| Ilustração definitiva e reconhecimento do elenco | **PENDENTE / NÃO VERIFICADO** | O fundo provisório contém o boteco. A arte de conjunto com os 13 personagens sentados ainda precisa ser produzida e aprovada. |
| TV e celulares físicos, Safari e leitor de tela falado | **NÃO VERIFICADO** | A execução usou Chromium em Linux, com dimensões e eventos emulados. |

## Reprodução

Com um caminho de build novo, rode `python3 tools/build.py dist` e sirva o resultado com `python3 -m http.server 8217 --bind 127.0.0.1 --directory dist`. Execute `CABARE_URL=http://127.0.0.1:8217 node tests/juju-browser.mjs MODO` com `intro-tv`, `intro-desktop`, `intro-tablet`, `intro-landscape` ou `intro-portrait`.

Para `tests/browser.html`, sirva a raiz do projeto em outra porta e execute o modo `logic`. [Resultado da suíte](/tmp/cabare-ux02-qa/depois/logic.log).
