# Prompt UX-02 — Tela de abertura / attract screen do CABARÉ

> **ATENÇÃO — DIREÇÃO VISUAL SUPERADA EM 10/12/2026:** a intro já foi implementada, mas sua COMPOSIÇÃO FOI REPROVADA por proporção incorreta. A tarefa **`doc/task/ux-05-intro-boteco-compacto.md` prevalece sobre qualquer indicação abaixo de personagens sentados, U de cadeiras ou mesa grande**. Nova composição: **13 adultos DE PÉ, juntos, cenário de boteco compacto que preenche 100% da tela em paisagem e retrato, mesa(s) plástica(s) proporcional(is)**. NÃO basta reduzir móveis. Preservar nesta UX-02 apenas regras compatíveis (logo rosa, menu overlay, saves, modal, animação discreta, QA). Status correto: **IMPLEMENTADA TECNICAMENTE, REPROVADA VISUALMENTE — AGUARDANDO UX-05**. Consulte `doc/qa-ux-02.md` para histórico e limitações da Juju frontal.

## Objetivo e motivação
A tela inicial atual tem aparência de **slide / landing page**, em vez de abertura de videogame. Transformá-la numa tela de atração ("attract screen") de fliperama 2D pixel art: visualmente marcante e divertida, **limpa, focada e sem excesso de painéis ou textos**. O jogo é um presente-surpresa para a turma; revelar a atmosfera sem entregar as histórias de todos os personagens.

## Preparação obrigatória do Codex
1. Ler integralmente `AGENTS.md`, `doc/task/README.md`, `doc/task/regras-gerais.md`, `doc/task/ux-01-viewport-hud-controles.md`, `.agents/skills/game-viewport-ui/SKILL.md` e `.agents/skills/game-qa/SKILL.md`.
2. Auditar a tela atual em `index.html` (especialmente `section#intro`, `h1#title`, `button#play`, `#continue-game`, `#reset-from-intro`, `.topline`), `style.css` e handlers de `script.js`, verificando estado da partida, botões ocultos, eventos de teclado, redimensionamento e recursos existentes em `assets/`.
3. Criar registro de baseline com screenshots inspecionadas antes de implementar. Não assumir que CSS atual está incorreto sem evidência. Sem teste real, registrar NÃO VERIFICADO.

## Nome oficial — regra mandatória para futuras alterações
- O nome do jogo na identidade visual, logo, títulos visíveis, `<title>` do navegador, HUD, seleção, transições e card final passa a ser **CABARÉ**.
- **Não** usar "O CABARÉ" como marca/título nem criar novo logotipo com artigo. Manter acento. Frases em prosa como "a cidade do cabaré" são naturais e não precisam ser alteradas por substituição cega.
- Atualização técnica de textos/sprites visuais deve ser feita como tarefa de implementação quando autorizada, preservando IDs do HTML, nomes de arquivos, projeto Firebase, domínio, URLs, identificadores de progresso, nomes de pacotes e demais valores técnicos. **Não renomear repositório nem projeto Firebase.**
- Documentos históricos podem conservar o nome anterior como contexto; a decisão presente prevalece como marca. Não executar replace global que modifique citações ou quebre links.

## Direção criativa DEFINITIVA — aprovada após referências visuais

**Esta seção substitui expressamente as composições antigas que sugeriam cidade em quadro central, banner separado, subtítulo fixo, botão Jogar, configurações ou terceira opção. Não misturar layouts.** As quatro referências enviadas (Tetris, Caveboy Escape, Hollowvale e The Epic Journey) orientam hierarquia visual e atmosfera, mas **não** devem ser copiadas ou usadas como assets: criar identidade própria em pixel art consistente com CABARÉ.

### Composição obrigatória
- **Imagem ilustrativa em background de tela inteira, atrás do título e do menu** — não uma imagem, quadro, card ou retângulo separado no centro.
- **Assunto do background:** uma mesa de bar com **todos os 13 personagens adultos do elenco** reunidos, conversando e se divertindo. Clima caloroso de amizade e confraternização, divertido e afetivo, com detalhes de um bar brasileiro. Não adicionar mascote como décimo quarto adulto; a participação de Aldebaran fica para sua cena no percurso.
- Preservar os rostos, roupas e identidades dos sprites **oficiais existentes**, distinguindo **Ju de Juju**; não inventar aparências nem usar fotos reais privadas em arquivos publicados. A cena é uma **ilustração única de conjunto**, não treze miniaturas de fotos coladas. Para a criação e conferência de arte de personagens, aplicar `character-animation`, referências locais somente quando disponíveis e consentidas, e QA de identidade. Se não houver forma de conferir fidelidade visual, marcar **REFERÊNCIA FOTOGRÁFICA NÃO VERIFICADA** e não alegar correspondência perfeita.
- O background deve ter **opacidade perceptivelmente reduzida ou overlay escurecido** e contraste suficiente para ler logo e botões sem bordas pesadas. Escurecer/desfocar o fundo com critério, mantendo a mesa e os 13 personagens reconhecíveis; evitar imagem inteira simplesmente esmaecida até perder a identidade.
- Criar atmosfera de arcade retrô 2D; movimento ambiental **sutil e pontual** — luz do bar piscando suavemente, letreiro, reflexos e pequenos gestos APENAS se existirem frames coerentes/aprovados. Preferir imagem base estática com 1–3 camadas animadas discretas. Não simular anatomia deformando bitmaps nem criar vídeos longos pesados.
- **Logo textual “CABARÉ”** (sem “O”) sobreposto diretamente ao background, destacado e legível; pode estar no topo ou ter posicionamento ajustado à arte, mas **nunca** isolado em faixa de cabeçalho de site. Usar tratamento de título retro-arcade compatível com a pixel art (sombra/contorno/brilho discreto).
- **Menu com exatamente duas ações visíveis:** **NOVO JOGO** e **CONTINUAR**. Não mostrar Jogar, Opções, Configurações, Créditos, Sair, Ranking ou subtítulo explicativo na composição aprovada. Sem terceira ação decorativa. Ações grandes, legíveis e com estados de hover, foco e touch.
- **CONTINUAR** só deve estar interativo quando existir save válido: quando não existir, definir tratamento discreto/estado desabilitado ou oculto **depois de auditar lógica e teste UX**; nunca permitir botão que não faz nada. Preservar recuperação de partida e confirmação de reinício se houver progresso anterior.
- **NOVO JOGO** deve iniciar o fluxo de nova partida / seleção de personagem. Se houver partida salva, solicitar confirmação antes de apagar/substituir estado existente, reaproveitando fluxo atual se possível. Não mudar modelo de saves.
- Sem cabeçalho `FLIPERAMA DA TURMA / 01 PLAYER`, faixa acima da arte, card central de imagem, slogans rotativos, rodapé decorativo redundante, listas de recursos, notificações técnicas ou interface de landing page.
- A imagem de bar é o **palco inteiro** com o texto e botões dentro: o usuário deve sentir que está diante do menu de um jogo, e não de uma apresentação.

### Wireframe de composição (apenas geometria de interface)
```text
┌────────────────────────────────────────────────────────────┐
│                                                            │
│                      C A B A R É                           │
│                                                            │
│      [FUNDO ÚNICO EM TELA INTEIRA: TURMA SENTADA NUM BAR]  │
│          [a mesa e os personagens continuam visíveis]      │
│                                                            │
│                     ▶ NOVO JOGO                            │
│                       CONTINUAR                            │
│                                                            │
└────────────────────────────────────────────────────────────┘
```
**Importante:** a mesa não deve ficar escondida sob os botões, e nem os botões devem ficar ilegíveis sobre rostos. Ajustar a composição visual do background para reservar espaço negativo natural para o menu; não recortar a turma na TV ou no celular.

### Responsividade específica desta arte de fundo
- Layout nativo para TV/desktop em paisagem, mantendo proporção dos personagens e tipografia legível à distância.
- Em celular horizontal, preservar os **13 personagens ou composição equivalente aprovada** sem achatar, distorcer ou cortar rostos; avaliar reenquadramento por arte em camadas, versões responsivas derivadas do mesmo master ou letterboxing intencional. **Não** impor `background-size: cover` cegamente se cortar participantes. Guardar áreas seguras de toque (referência ≥44×44 CSS px) e notch.
- Em retrato, seguir a UX-01: tentar orientação paisagem no gesto explícito quando suportado e oferecer fallback acessível para girar o aparelho; não girar a imagem 90° em CSS como padrão. Nunca bloquear acesso aos botões sem alternativa.
- Não usar três telas diferentes de apresentação; preservar a mesma identidade e composição em todos os tamanhos. A decisão sobre enquadramento efetivo requer screenshots reais e inspeção.

### Comportamento e animação
- A abertura é a tela de atração: os personagens no bar compõem atmosfera e **não** executam as histórias/diálogos dos cenários. Manter loop de baixo custo e sem distrações.
- Se o usuário não interagir, a cena pode ter microanimações discretas contínuas, **sem** slides, câmera girando, zoom dramático ou alternância de personagens. `prefers-reduced-motion` deve oferecer fundo estático.
- Som opcional e desligável, sem autoplay obrigatório; não usar música de terceiros sem licença. A experiência funciona com som desligado.
- Teclado (Tab, Enter, Space), toque e clique devem acionar a escolha correta com feedback; respeitar foco visível e evitar execução duplicada. Movimento do cursor sozinho não move personagens.

### Restrições de referência
- As quatro imagens enviadas são **inspiração para estrutura e direção de arte** (título sobre fundo, botões integrados, atmosfera); não copiar elementos protegidos, mascotes, lettering, ilustrações ou layouts exatos. A cena dos 13 amigos no bar é o diferencial autoral do CABARÉ.
- A imagem final não está aprovada nem criada por este documento: **planejamento apenas**. Antes de gerar arte, auditar assets aprovados, definir composição e obter autorização específica de implementação.

## Confirmação de NOVO JOGO dentro do jogo (decisão mais recente)
- Se houver partida salva, mostrar **modal arcade interno**, com confirmação de exclusão do progresso e ações Cancelar/Confirmar; **não usar `window.confirm()` nem diálogo nativo do navegador**. Sem save existente, pode iniciar seleção diretamente.
- O componente de confirmação é compartilhado com o menu de gameplay e descrito em `doc/task/ux-04-gameplay-hud-modal.md`. Preservar foco, teclado, touch e comportamento de Continuar.

## Restrições de implementação
- Preservar a base HTML/CSS/JS, a seleção e o progresso. Não refatorar outros trechos, não mexer nas histórias, falas, personagens, sprites ou minigames. Sem framework novo e sem alterar a arquitetura sem justificativa.
- Reutilizar assets e recursos existentes; não regenerar retratos privados. `References/`, `references/`, `SPRITS/` e credenciais nunca entram em GitHub/Hosting.
- Executar implementação somente na branch **dev**, após autorização. **Não** fazer merge em main nem deploy para produção sem pedido explícito.
- Compatibilidade com a UX-01: a tarefa do viewport e HUD do gameplay segue separada; o redesign da abertura **não** substitui nem declara UX-01 concluída. Planejamento da Juju e demais personagens mantém seu próprio estado.

## Critérios de aceite / QA
1. Logo visível **CABARÉ**, sem artigo. A abertura não contém os textos anteriores de site ou slide.
2. **Um background contínuo de tela inteira** mostra todos os 13 adultos reunidos em mesa de bar, sem duplicações ou substituições de identidade e sem quadro central separado; luz/opacidade preservam leitura de personagens e menu.
3. **Somente NOVO JOGO e CONTINUAR** como ações. Novo Jogo respeita confirmação de reset de save existente; Continuar retoma save válido e tem comportamento coerente quando não há save. Nenhum botão decorativo/inativo.
4. Animações mínimas, fluidas, de baixo custo e respeitando movimento reduzido. Nada de carrossel, slide, zoom cinematográfico ou spoilers de minijogos.
5. QA visual REAL com comparação antes/depois em TV 1920×1080, desktop 1366×768, tablet, celular paisagem 844×390 e retrato 390×844; verificar escala uniforme, ausência de recortes de rostos, áreas seguras, toque, legibilidade e ausência de scroll acidental. Dispositivos não testados: **NÃO VERIFICADO**.
6. Testes de teclado, touch, clique, fluxo de seleção, salvamento, continuar, confirmação de nova partida e volta à abertura. Nenhuma alteração de identidade dos 13 nem quebra de progresso.
7. Conferir `tests/browser.html`, build `python3 tools/build.py dist`, arquivos públicos carregados e exclusão de `References/` e `SPRITS/` do pacote. Registrar PASSOU/FALHOU/NÃO VERIFICADO e imagens inspecionadas.

## Entrega esperada quando implementada
- Diagnóstico e screenshot antes/depois, inventário de assets reutilizados, arquivos alterados, evidências de testes e problemas pendentes.
- Revisão pontual de outros textos de marca apenas no escopo autorizado, sem replace global.
- Status **planejado → em implementação → validado** só com QA comprovada.
- Não executar publicação no Firebase neste prompt.

**Comando futuro ao Codex:**
> Leia `AGENTS.md`, `doc/task/regras-gerais.md`, `doc/task/ux-01-viewport-hud-controles.md` e `doc/task/ux-02-tela-inicial.md`. Use `game-viewport-ui` e `game-qa`. Implemente somente a abertura arcade e a padronização visual do nome **CABARÉ** na branch dev, preservando o progresso e documentando QA real. Não fazer deploy.
