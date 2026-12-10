# Prompt UX-01 — Viewport arcade, HUD limpa, controles e profundidade 2D

**Status: PLANEJADO, NÃO IMPLEMENTADO.** Tarefa transversal de fundação solicitada após inspeção da captura do trecho 1 (Juju) em TV. Só executar mediante pedido explícito ao Codex; não declarar a cena da Juju aprovada, não iniciar Vicente e não antecipar minigames.

## Instrução para o Codex

Leia na íntegra e nessa ordem:
1. `AGENTS.md`, `doc/task/README.md` e `doc/task/regras-gerais.md`;
2. este prompt e `.agents/skills/game-viewport-ui/SKILL.md`;
3. `.agents/skills/pixel-art-scenarios/SKILL.md` e `.agents/skills/game-qa/SKILL.md`;
4. `.agents/skills/character-animation/SKILL.md` **se** qualquer código de animação/posicionamento de avatar ou NPC for alterado.

Audite o HTML/CSS/JavaScript existente e registre os pontos de entrada, estilos, estados e seletores reais antes de alterar qualquer arquivo. Não introduza framework ou engine nova sem demonstração objetiva de necessidade. Entregar mudanças pequenas, reversíveis, com testes. **NÃO recriar nem editar sprites/artes para disfarçar um bug de layout.**

## Problemas observados / motivação

Captura feita em TV widescreen: muito espaço de cabeçalho ("FLIPERAMA DA TURMA", "01 PLAYER", "O PERCURSO DA TURMA", "A CIDADE DO CABARÉ", "01 TRECHO", perfil, opções de partida/latidos/entardecer), seguido de cenário e navegação; o conjunto se parece mais com site do que com fliperama. Ao movimentar o mouse para cima/baixo, personagem aparentemente responde ao ponteiro. Na sequência da fantasma saindo da geladeira, sua cabeça/representação pode passar indevidamente por baixo/atrás de elementos. Cães, NPCs, jogadores e geladeira também exigem proporções coerentes, camadas e trajetos sem atravessamentos. **Hipóteses até reproduzir no navegador; não afirmar causa-raiz sem instrumentar e verificar.**

## Escopo e sequência obrigatória

### Fase A — Auditoria e baseline (sem alterar comportamento)
- Inventariar DOM, CSS (media queries, transforms, aspect-ratio, overflow, image sizing, z-index, containing blocks), JS de ponteiro/click/teclado/toque, `requestAnimationFrame`, ResizeObserver, coordenadas de mundo e unidades misturadas (%, px, rem, viewport).
- Determinar se o jogo usa cenário em elementos DOM ou canvas e como representa as posições. Localizar cena da Juju, geladeira, fantasma, seis cães, pais, jogador, HUD, overlays, botões da navegação.
- Anotar tamanho **natural** dos assets e dimensões atuais do cenário, razão de aspecto, layout em 1920×1080 e 1366×768. Não adivinhar dimensões de sprite nem supor que distorção é apenas da TV.
- Registrar o vídeo/capturas de baseline; se indisponíveis, anotar NÃO VERIFICADO. Não usar fotografias locais privadas no teste.

### Fase B — Geometria do viewport e apresentação arcade
- Definir um **sistema de coordenadas lógicas único**, com proporção-base sugerida 16:9 (ex.: 1280×720; confirmar após auditar assets e jogabilidade). Esse número é **referência, não licença para refatoração integral**.
- Preservar fator uniforme `scale = min(availableWidth / logicalWidth, availableHeight / logicalHeight)`; centralizar o conteúdo e tratar espaço sobrando com letterbox/pillarbox, enquadramento seguro ou cenografia não interativa, **nunca** `scaleX` e `scaleY` independentes.
- Separar viewport de jogo (mundo) da HUD (interface). Redimensionamento da janela, fullscreen, zoom e troca de orientação **não podem modificar escala relativa de pessoas, animais, objetos, fachada ou rota**. Imagens pixel art com renderização nítida (`image-rendering: pixelated` onde adequado), mantendo `object-fit: contain`/dimensões intrínsecas e sem cortar animações.
- Usar um ponto de apoio de cada sprite (sola dos pés; base física de props) e zonas seguras. Todas as entidades da cena devem compartilhar o mesmo referencial/transformação de mundo. Evitar cálculo geométrico misturando CSS escalado com unidades não escaladas; documentar conversão tela ↔ mundo.
- Tratar cabeçalho/rodapé e safe area sem rolagem vertical/horizontal acidental durante gameplay. Texto de HUD permanece legível, não fica deformado pela escala da cena.
- Em celular: **landscape prioritário**, em retrato mostrar aviso acessível para girar e alternativa navegável; nunca obrigar fullscreen ou bloquear navegador incompatível.

### Fase B2 — Celular é plataforma de primeira classe (critério obrigatório)
- Planejar experiência mobile **antes** da implementação de cada fase, sem assumir que TV/desktop resolve mobile. Verificar `meta viewport`, notch/safe areas (`env(safe-area-inset-*)`), barras dinâmicas do navegador, altura útil de `visualViewport` quando apropriado, zoom e orientação.
- **Landscape prioritário**: preservar mundo inteiro, personagens legíveis e HUD sem cobrir ação ou diálogos; evitar conteúdo interativo atrás do notch e cantos arredondados. **Portrait**: oferecer aviso claro "Gire o celular" e alternativa acessível de navegação/retorno; não deixar usuário preso em tela impossível de fechar.
- Controles de toque dimensionados para dedos (referência mínima **44×44 CSS px** para alvos essenciais, com espaçamento), sem depender de `:hover`, cursor ou click-to-walk inacessível. Se o fluxo exigir deslocamento contínuo, estudar botões direcionais sobrepostos ou D-pad discreto **apenas após auditar controles existentes**, sem bloquear visão.
- `pointerdown`/`pointerup`/`pointercancel` e touch devem evitar movimento fantasma, clique duplo e controle preso quando dedo sai da região ou chega uma notificação. Definir `touch-action` localmente, não bloquear scroll do documento fora do gameplay.
- Balões/menus: tipografia e contraste legíveis em telas pequenas, quebra de linha, áreas de toque, foco e botão de fechar visível, sem cair atrás de teclado virtual, navbar móvel ou HUD.
- Performance: evitar resize/layout thrashing e imagens desnecessárias; verificar escala nítida, carga inicial, interação e animações em hardware mobile real quando disponível.
- Matriz adicional: 360×640 e 390×844 em retrato; 640×360, 844×390 e 915×412 em paisagem; testar também ao girar o aparelho durante cutscene, com painel de diálogo aberto e em modo de economia/movimento reduzido. Se apenas emulador, informar explicitamente que aparelho real NÃO VERIFICADO.

### Fase B3 — Solicitação opcional de modo paisagem ao iniciar
- **Decisão de produto:** ao tocar em **Jogar** (gesto explícito), tentar colocar a experiência em tela cheia via Fullscreen API **quando suportada e apropriada**; depois, somente se disponível/permitido, solicitar orientação `landscape` com Screen Orientation API (`screen.orientation.lock('landscape')`). Tratar rejeições da Promise e ausência das APIs sem erro fatal. Não alegar que o navegador permite forçar a rotação física.
- **Android e iOS/Safari podem divergir**: fullscreen e bloqueio de orientação não são universalmente suportados; confirmar recursos por detecção de capacidade e testes reais, não por detecção de nome de navegador. Não requisitar fullscreen automaticamente ao carregar a página.
- Se bloqueio de orientação for recusado/não suportado e a tela continuar em retrato, mostrar instrução curta **"Para jogar, gire o celular na horizontal"**, com acesso a voltar/ajuda e sem perder estado ou aprisionar o usuário. Caso o usuário gire fisicamente o aparelho, retomar o jogo automaticamente com escala uniforme.
- **Não girar automaticamente o desenho com CSS 90° em retrato como solução padrão**: a interface ficaria visualmente de lado para quem segura o aparelho verticalmente e dificultaria controles/leitura. Rotação visual por CSS pode ser protótipo opcional separado, somente com autorização explícita e validação de hit-tests, toque, safe area, diálogos, acessibilidade, proporção e iOS/Android.
- Ao fechar fullscreen, abandonar/retornar à tela inicial ou sair do jogo, restaurar estado de orientação quando aplicável e remover listeners; preservar progresso e áudio. Ao alternar entre retrato/paisagem com diálogo ou cutscene em execução, não reiniciar evento, clonar personagem nem quebrar coordenadas de toque.
- QA obrigatório: Android Chrome e iPhone Safari em aparelho real **se disponíveis**, nos dois sentidos de rotação; permissões negadas, API ausente, fullscreen negado, app em aba comum e na tela inicial/PWA se aplicável. Separar em relatório **recurso suportado**, **solicitação aceita** e **fallback testado**; o emulador não comprova suporte real.

### Fase C — HUD enxuta, com cara de jogo
- No trecho, priorizar 1) identificação discreta do jogo "O CABARÉ"; 2) personagem ativo; 3) vidas/progresso quando disponíveis e semanticamente válidos; 4) acesso a pausa/configurações; 5) navegação de teste provisória, futuramente removida da produção. **Sem contador de trechos.** **Decisão mais recente (UX-04): não exibir contador de trechos ou nome “JUJU” isolado. Preservar o quadradinho de retrato oficial do avatar na HUD; deixar o percurso ser descoberto naturalmente.**
- Título grande "A CIDADE DO CABARÉ" aparece **na entrada/transição**, não como bloco persistente ocupando área do cenário; não remover narrativa/identificação necessária.
- Agrupar "Nova partida", "Latidos: sem som" e "Entardecer" em menu/painel secundário acessível, **mantendo controles disponíveis, rotulados e funcionais**, sem retirar o indicador textual do áudio. Não ocultar controles essenciais apenas por tamanho de tela.
- Rodapé de site removido; **manter Anterior/Próximo temporariamente para QA**, conforme UX-04, sem tratar isso como navegação definitiva. **Não liberar progresso, pular desafios, pins ou bypass de requisitos** para limpar layout. Se um botão é dev-only, não expor em produção.
- Conservar o visual pixel art, paleta, tipografia legível e acessibilidade: foco visível, teclado, toque, aria-label e contraste. Evitar textos minúsculos em TV vista à distância.

### Fase D — Semântica de entrada e limites de movimento
- Movimento vertical do **ponteiro em hover** NÃO move o avatar nem altera profundidade/camada; apenas mover o mouse sem clicar, arrastar ou tocar não deve executar comandos.
- Auditar o comportamento intencional atual: se click-to-walk existe, preservar apenas deslocamento explícito por clique/tap válido em zona caminhável; se o design for apenas lateral, limitar o deslocamento lateral ao eixo do caminho. Teclado/controle direcional devem ser previsíveis; no touch mostrar interações usáveis. Não presumir gamepad existente; só habilitar se houver suporte e testes.
- Separar posição de cursor, intenção de comando, alvo navegável e coordenada de jogador. Em click/touch, converter corretamente coordenadas viewport → mundo considerando escala, deslocamento, letterbox e scroll.
- Bloquear destinos fora de caminho e em barreiras. Cancelar inputs presos ao sair da cena, pausar, abrir diálogo e retornar; preservar ações de cutscene sem interferência do mouse.
- Não deixar setas/teclas de movimento rolarem a página quando o jogo tiver foco, respeitando navegação via teclado em menus/dialogs.

### Fase E — Ordenação, animações e colisões
- Documentar layers no cenário: céu e horizonte → fundo/fachada → objetos estáticos → corredor caminhável/personagens/animais (ordenar por base física quando adequado) → foreground/oclusões intencionais → efeitos temporários da cinemática → UI de diálogos/HUD.
- **Z-index é apresentação, colisão é simulação**: estabelecer obstáculos estáticos, hitboxes menores que a silhueta e pés/anchor no piso; não resolver atravessamento apenas elevando `z-index`. NPC, cães e jogador não podem ocupar uma rota sólida de modo incoerente.
- Fantasma da geladeira: definir explicitamente origem (porta), início da aparição, ponto de ancoragem, oclusão correta pela moldura enquanto emerge, caminho sem atravessar a casa/personagens, e transição intencional para layer cinemática **acima do cenário** no voo para a câmera. Preservar roteiro, duração, gatilhos, texto e efeito de close-up já aprovados; evitar aparição de cabeça isolada atrás/embaixo de elementos sem justificativa visual. Limpar a layer ao sair/trocar trecho.
- Não deformar sprite nem alterar proporções durante tween; aumentos de close-up devem ser **uniformes** e por efeito de câmera claramente distinguível. Para cães verificar apoio no piso, escala relativa, formação e ausência de clipping, sem empilhar z-index indiscriminadamente.
- Não introduzir física completa, pathfinder ou novos frames se não forem necessários. Para animação/personagens, seguir skill de animação e política de fotos privadas.

### Fase F — Matriz de testes / gate obrigatório
Executar e registrar capturas reais inspecionadas, pelo menos:
- TV/desktop 1920×1080, desktop 1366×768, tablet 1024×768, celular landscape 844×390 e celular retrato 390×844. Incluir janela reduzida e zoom de navegador. Testar se a TV efetiva tem overscan/safe-area; se não disponível, marcar NÃO VERIFICADO.
- Screenshot antes/depois, com o mesmo trecho e personagem; verificar proporções de casa, geladeira, pai/mãe, Juju, cães e retratos. Testar fullscreen e resize durante a cutscene.
- Mover o ponteiro horizontal e verticalmente **sem clicar**: avatar imóvel; clicar em alvo válido/inválido; teclado; touch; teclado com menu aberto; orientação.
- Testar fantasma entrando/surgindo/voando até a câmera, pai retornando, cães e avatar transitando perto da geladeira/objetos, múltiplos cliques, pausa, sair/voltar e troca de personagem.
- Regressão de seleção dos 13 personagens, progressão, áudio desligado, legendas, `prefers-reduced-motion`, sem perda do progresso nem desbloqueio indevido.
- Medir ausência de layout shift preocupante e de barra de rolagem do documento no gameplay. Se houver canvas/sprites, verificar nitidez e performance.
- Executar testes existentes (`tests/browser.html` e demais descobertos) e `python3 tools/build.py dist`; confirmar que `dist/References`, `dist/references`, `dist/SPRITS` não existem.
- **Qualquer erro crítico de colisão, distorção ou controle = FALHOU**. Ausência de navegador/captura = NÃO VERIFICADO, não aprovação.

## Critérios de aceite verificáveis
1. Proporção do **mundo e sprites** constante em todos viewports verificados; sem achatamento, stretching ou sprite recortado indevidamente.
2. HUD reduzida e legível; cena é a área visual dominante; ações essenciais preservadas e acessíveis.
3. Apenas hover/movimento vertical do mouse não desloca avatar.
4. Pés sobre o piso caminhável; obstáculos/animais não atravessados; fluxo da fantasma sem passagem errada de cabeça/corpo por moldura, parede ou layer.
5. A cena e suas interações não dependem de áudio; menus/teclado/toque funcionam; não há rolagem acidental da página.
6. Nenhuma imagem oficial, identidade, roteiro, desafio, pin, recompensa ou progresso foi alterado fora do escopo.
7. QA contém resolução, browser, evidência visual realmente inspecionada, resultado por requisito, arquivos alterados e status PASSOU/FALHOU/NÃO VERIFICADO.

## Entregáveis
- Resumo de auditoria: causa-raiz comprovada por problema, mapa DOM/CSS/JS e decisões de geometria.
- Implementação incremental somente nos arquivos necessários, com comentários em conversões não triviais.
- Matriz QA e capturas antes/depois (somente assets públicos do jogo).
- Relatório de regressão, limites e riscos, com **status da tarefa separado da aprovação do 3A**.
- Não executar deploy nem mudar Firebase/DNS/CI sem autorização específica.

**Prompt para executar depois:** "Leia AGENTS.md, doc/task/regras-gerais.md, doc/task/ux-01-viewport-hud-controles.md e a skill game-viewport-ui. Implemente apenas UX-01, em fases, com QA real e sem redesenhar assets ou alterar o conteúdo dos desafios."
