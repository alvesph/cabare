# Prompt UX-02 — Tela de abertura / attract screen do CABARÉ

> **Status: PLANEJADO, NÃO IMPLEMENTADO.** Nome oficial aprovado: **CABARÉ**, sem artigo "O". Esta tarefa documenta o redesign da abertura, não autoriza automaticamente alterar o jogo ou publicar no Firebase.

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

## Direção criativa aprovada — arcade attract screen
- **Logo CABARÉ** grande e legível como foco visual, com identidade tipográfica pixel art e brilho/neon discreto, evitando imagem pesada ou efeitos excessivos.
- **Um único cenário de cidade pixel art** ao fundo, evocando o universo do mapa existente. Preferir reutilizar camadas/recursos públicos disponíveis; não criar outra cidade visualmente desconexa ou duplicar mar, céu e fachada.
- Atmosfera de fliperama anos 1990: pequenos pontos de luz nas janelas, estrelas ou brilho controlado, movimento ambiental lento e esporádico. Não mostrar spoilers das cenas nem deixar a tela visualmente carregada.
- A composição deve ter hierarquia clara: 1) título; 2) atmosfera/cenário; 3) ação principal **Jogar**; 4) opção **Continuar** somente quando o progresso salvo permitir; 5) opção secundária de configurações/áudio **se existente ou autorizada**.
- Máximo sugerido: **3 ações primárias visíveis**. Não introduzir créditos, menu de opções ou botões falsos sem funcionalidade real. O botão **Nova partida** deve preservar confirmação de reset se estiver disponível; não apagar saves ao entrar.
- Texto de apoio opcional, **uma frase curta por vez**, por exemplo "13 amigos. 13 paradas." / "Escolha seu personagem." / "Descubra os segredos da turma.". Estes são textos candidatos, não obrigação de alterná-los. Evitar slogans empilhados, blocos explicativos e texto técnico.
- Remover/reduzir a apresentação de cabeçalhos genéricos ("FLIPERAMA DA TURMA", "01 PLAYER"), rodapé decorativo redundante, linhas explicativas repetitivas e molduras múltiplas na abertura. Não retirar instruções necessárias para acessibilidade; podem ser acessíveis por controles/contexto.
- **Não** colocar slideshow ou carrossel automático de cartões; preferir uma cena ambiente estática com microanimações leves e sem pressa, com versão estática no movimento reduzido.
- Não incluir música protegida nem depender de sons: áudio opcional, não automático, com equivalentes visuais.

## Composição / layout de referência (não implementar como HTML literal)
```text
┌───────────────────────── PALCO 16:9 ──────────────────────────┐
│                                                               │
│                         CABARÉ                                │
│                  [ pequeno destaque neon ]                    │
│                                                               │
│               cenário urbano pixel art discreto               │
│                                                               │
│                         ▶ JOGAR                               │
│                    CONTINUAR (se houver save)                  │
│                  CONFIGURAÇÕES (se houver)                     │
│                                                               │
└───────────────────────────────────────────────────────────────┘
```
- O logo deve ficar dentro da área segura; cenário ocupa boa parte da área disponível, sem parecer slide. Não alterar proporções de sprites: escala uniforme e layout responsivo, conforme UX-01.
- Em TV 16:9: centro visível a distância, poucos elementos, botão Jogar em destaque. No desktop/notebook: mesmo senso de palco. No celular horizontal: logo e botões visíveis sem scroll; áreas de toque confortáveis (referência ≥44×44 CSS px). Em retrato: cumprir estratégia de orientação definida na UX-01, mantendo retorno/navegação acessíveis.
- Safe areas/notch, barras dinâmicas, zoom, fullscreen opcional e rotação não podem esconder ações. O título é texto acessível (não apenas imagem).

## Interações e animações
- Botão **Jogar** deve manter a transição existente para seleção dos 13 personagens (estilo fliperama/luta). **Continuar** deve retomar corretamente a partida salva, quando existente; evitar exibir opção inválida.
- Entrada: fade simples ou revelação suave do logo e da cidade (duradouro o suficiente para perceber, não prolongado). `prefers-reduced-motion`: sem efeitos ou com composição estática.
- Microanimações podem incluir janela acendendo, 1–2 estrelas e um brilho leve no título, com ciclos discretos que não distraiam; não adicionar personagens em movimento por default nem criar eventos que reexecutam ao voltar de outra tela.
- Sem captura de movimento do mouse para mover personagens/cenário de maneira involuntária; hover/foco apenas indicam estado do botão.
- Inputs: Enter/Space quando foco está no botão, navegação por Tab com foco visível, touch no celular. Não incluir avisos que indiquem teclas não implementadas. Diálogos e reset devem ser acessíveis e não gerar múltiplos disparos.

## Restrições de implementação
- Preservar a base HTML/CSS/JS, a seleção e o progresso. Não refatorar outros trechos, não mexer nas histórias, falas, personagens, sprites ou minigames. Sem framework novo e sem alterar a arquitetura sem justificativa.
- Reutilizar assets e recursos existentes; não regenerar retratos privados. `References/`, `references/`, `SPRITS/` e credenciais nunca entram em GitHub/Hosting.
- Executar implementação somente na branch **dev**, após autorização. **Não** fazer merge em main nem deploy para produção sem pedido explícito.
- Compatibilidade com a UX-01: a tarefa do viewport e HUD do gameplay segue separada; o redesign da abertura **não** substitui nem declara UX-01 concluída. Planejamento da Juju e demais personagens mantém seu próprio estado.

## Critérios de aceite / QA
1. A tela de abertura mostra **CABARÉ** e não "O CABARÉ"; title do navegador e marca nas demais telas, quando parte da implementação de naming, ficam consistentes.
2. A abertura transmite atmosfera de jogo 2D arcade, com poucos elementos e sem aparência de slide; antes/depois capturados e realmente inspecionados.
3. Botão Jogar inicia seleção; Continuar só aparece com save e retoma; Nova partida, se disponível, pede confirmação antes de resetar. Foco e toque funcionam.
4. Nenhum botão decorativo/inativo; não aparecem spoilers da história; loops de animação discretos, sem memória vazando ao trocar telas.
5. Sem distorções nem barra de rolagem acidental em TV 1920×1080, desktop 1366×768, tablet, celular paisagem 844×390 e retrato 390×844; testar rotação e safe areas, marcando dispositivo real NÃO VERIFICADO se apenas simulador.
6. Acessível sem áudio; textos legíveis, contraste, foco e `prefers-reduced-motion` funcionando; botões touch usáveis.
7. Testar `tests/browser.html` e build estático `python3 tools/build.py dist`, checando exclusão de `References/` e `SPRITS/`. Relatar status PASSOU/FALHOU/NÃO VERIFICADO com evidências.

## Entrega esperada quando implementada
- Diagnóstico e screenshot antes/depois, inventário de assets reutilizados, arquivos alterados, evidências de testes e problemas pendentes.
- Revisão pontual de outros textos de marca apenas no escopo autorizado, sem replace global.
- Status **planejado → em implementação → validado** só com QA comprovada.
- Não executar publicação no Firebase neste prompt.

**Comando futuro ao Codex:**
> Leia `AGENTS.md`, `doc/task/regras-gerais.md`, `doc/task/ux-01-viewport-hud-controles.md` e `doc/task/ux-02-tela-inicial.md`. Use `game-viewport-ui` e `game-qa`. Implemente somente a abertura arcade e a padronização visual do nome **CABARÉ** na branch dev, preservando o progresso e documentando QA real. Não fazer deploy.
