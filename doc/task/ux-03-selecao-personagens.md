# UX-03 — Seleção de personagem em tela cheia (planejamento)

**Status: PLANEJADO, NÃO IMPLEMENTADO.** Decisão mais recente aprovada para o layout de seleção do CABARÉ.

## Conceito
Substituir a grade de 13 retratos + card grande lateral que vira painel abaixo no celular por um **seletor imersivo de um avatar por vez**. Tudo deve caber no viewport do jogo, sem rolagem vertical, mantendo a inspiração arcade anos 90 e os **13 adultos selecionáveis**.

## Composição aprovada
- O **personagem selecionado aparece de corpo inteiro**, com fundo transparente, **integrado visualmente ao background do palco**. **Proibido** colocar o personagem em card retangular, fundo próprio destacado, imagem de retrato esticada como se fosse corpo, ou bloco que pareça slide.
- Setas esquerda/direita e, quando adequado, gesto horizontal/touch ou teclado percorrem o elenco. Estado atual (índice) pode ser discreto, mas sem contador chamativo. NÃO usar a grade antiga ocupando outra parte da tela. Uma faixa compacta de miniaturas de rostos no alto é possibilidade de navegação rápida **somente se não poluir a tela**.
- **Uma única caixa de informações** reúne o **nome, breve perfil e dados essenciais** do personagem (ex.: aniversário quando útil). **Não** mostrar o nome separado de uma caixa de descrição, nem dois cards de apresentação. O botão de confirmação pode ser integrado visualmente abaixo/na caixa, com ação clara.
- O sprite de corpo inteiro faz um **pequeno movimento de espera com personalidade**, dança suave ou gesto breve **somente com frames oficiais/aprovados e sem deformar bitmap**. Não padronizar uma dança igual para todos. Se faltar animação específica, usar pose estática oficial e registrar asset pendente; `prefers-reduced-motion` exibe pose estática.
- A miniatura do rosto usa o retrato oficial já existente; não substituir por rosto sintético. Identidade, roupa e proporções de cada participante devem permanecer reconhecíveis.
- Background ambiental integrado ao personagem, sem quadro de imagem separada; cenário não compete com o avatar. Todos os dados permanecem legíveis em overlay discreto, dentro do palco.
- Quando o jogador escolher outro avatar, fazer transição curta e clara, sem duplicar personagens/sprites e sem perder foco.

## Controles e estado
- Setas/teclas para escolher, toque e swipe horizontal confiáveis; foco visível, opção de confirmar e suporte a controle quando já existente.
- O fluxo de **Nova partida → seleção → confirmar → iniciar jogo** precisa continuar funcionando. Não alterar IDs, saves e lógica de progresso sem auditoria.
- Em celular paisagem, caberem avatar inteiro, **uma** caixa de informações e botão de confirmação sem scroll. No retrato, seguir UX-01 para orientação horizontal e fallback acessível. TV/desktop usam o mesmo palco proporcional.
- Touch targets pelo menos 44×44 CSS px como referência; respeitar safe area, teclado e leitores de tela.

## Auditoria e QA obrigatório
- Ler `AGENTS.md`, `doc/task/regras-gerais.md`, `doc/task/ux-01-viewport-hud-controles.md`, skills `game-viewport-ui`, `character-animation`, `game-qa`; consultar fotos locais privadas **somente em ambiente local autorizado**, sem publicar.
- Auditar `#selection`, `#roster`, `#profile-image`, `#profile-name`, `#profile-description`, `#confirm`, JS e CSS atuais; decidir reutilização antes de alterar.
- Testar os 13 avatares, mudanças repetidas, seleção por clique/setas/swipe, confirmação, avatar selecionado após reload, sprite/fidelidade visual, redimensionamento/rotação e reduced motion.
- Capturas reais inspecionadas em desktop 1920×1080/1366×768 e celular 844×390/390×844. Sem screenshot/teste real: NÃO VERIFICADO, não pronto.
- Não criar assets novos, implementar código nem disparar deploy só por causa deste documento.
