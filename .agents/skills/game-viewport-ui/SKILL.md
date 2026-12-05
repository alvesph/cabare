---
name: game-viewport-ui
description: Use em O CABARÉ para corrigir viewport de jogo 2D, escala de sprites, HUD, responsividade, input de mouse/teclado/toque, layers, coordenadas e oclusão. Obrigatória na tarefa UX-01 e alterações futuras nessas áreas.
---

# Viewport, HUD e controles de fliperama — O CABARÉ

## Quando usar
Toda alteração na relação mundo↔tela, layout durante gameplay, HUD, responsividade em TV/desktop/mobile, tratamento de pointer events, scroll durante a partida, coordenadas de personagem, profundidade/z-index e clipping de objetos. Esta skill é **procedimento**, não tarefa autônoma.

## Leitura prévia
Leia `AGENTS.md`, `doc/task/regras-gerais.md`, prompt em execução e `.agents/skills/game-qa/SKILL.md`. Quando envolver cenário, leia `pixel-art-scenarios`; quando modificar sprites/poses ou movimentação de NPC/avatares, leia `character-animation` e referências exigidas. Nunca inferir disponibilidade de fotografias locais.

## Procedimento
1. **Reproduzir, não presumir.** Registrar viewport, DPR/zoom, navegador, screenshot e comportamento observado. Audit DOM, CSS, JS, origens de coordenadas e handlers reais. Relatar hipótese separada da causa comprovada.
2. **Definir espaço lógico.** Uma geometria de mundo coerente (preferencialmente proporção 16:9 para o palco), escala uniforme e centralização. Converter ponteiro de pixels do navegador para coordenadas de mundo usando retângulo do palco e escala aplicada; ignorar letterbox ao calcular alvo. Nunca esticar entidades com eixos diferentes.
3. **Separar HUD do palco.** UI compacta, legível, focável e responsiva. Título grande só em introdução/transição; ações secundárias recolhíveis e sempre acessíveis. Não retirar sinais textuais de áudio e progresso.
4. **Separar hover de comando.** `pointermove` sozinho não move jogador. Caminhar somente quando input explícito e zona válida; prevenir scroll acidental só durante gameplay e sem impedir atalhos/acessibilidade dos controles.
5. **Posicionar pela base.** Usar ponto de apoio dos pés/objeto, hitbox física, caminho, layer de renderização e oclusão controlada. `z-index` sozinho não corrige colisão. Não modificar sprite aprovado para resolver CSS.
6. **Tratar cinemática separadamente.** Manter narrativa e estados existentes; nas sequências da fantasma distinguir oclusão inicial na porta de efeito frontal do voo à câmera. Animação temporária não pode ficar por cima permanentemente nem reaparecer após saída.
7. **Preservar produto.** Não alterar nome, identidade dos 13, desafios, pins, saves, política de fotos privadas, workflow manual, assets ou DNS. Não adicionar framework só por conveniência.
8. **Entregar com QA real.** Usar `game-qa` com inspeção de screenshots em TV/desktop, tablet, mobile horizontal e retrato; testar redimensionamento, mouse-hover, clicks, touch, teclado, z-order, cães, fantasma e regressão. Sem execução real, status NÃO VERIFICADO.

## Contrato obrigatório de celular
- Validar os dois modos de orientação, priorizando experiência horizontal; retrato deve orientar e permitir sair/navegar sem travar.
- Alvos touch essenciais com área mínima de referência 44×44 CSS px e separação adequada; nada que dependa exclusivamente de hover.
- Tratar notch/safe area, barra dinâmica, teclado virtual, toques cancelados e rotação durante animações ou diálogos.
- Preservar relação de aspecto, leitura dos balões e visibilidade dos personagens sem zoom/scroll involuntários; relatar desempenho em dispositivo real versus emulador.
- Cenas e HUD não podem obstruir controles móveis; avaliar botões direcionais ou D-pad só após auditoria da entrada já existente.

## Orientação de tela ao iniciar o jogo
- A ação do usuário em **Jogar** é o único momento para tentar fullscreen e, após isso, `screen.orientation.lock('landscape')` quando APIs e permissões permitirem. Nunca fazer bloqueio obrigatório ao carregar; tratar `Promise` rejeitada e falta de suporte.
- Se continuar em retrato, orientar a girar o aparelho fisicamente com tela acessível, botão de voltar e estado preservado; retomar ao detectar paisagem.
- Não usar rotação visual automática via CSS de 90° como padrão. Apenas experimento separado e aprovado, validando toque, eixos, leitura e screen safe area.
- Testar Android e iOS em dispositivos reais quando possível, fullscreen permitido/negado, mudança de orientação durante diálogo/cutscene, saída de fullscreen e retorno ao jogo. Marcar NÃO VERIFICADO se não houver aparelho.

## Erros frequentes proibidos
- Aplicar `width:100%; height:100%` a sprite com razão intrínseca diferente ou usar `scaleX != scaleY` para ocupar 100% da TV.
- Calcular `x/y` de input em tela sem descontar letterboxing, zoom e origem do stage.
- Recalcular caminho visual a partir de `getBoundingClientRect` em unidades inconsistentes com CSS transformado.
- Empurrar tudo para `z-index:9999` ou usar `pointer-events:none` como correção indiscriminada.
- Confundir falta de evidência com teste aprovado ou reproduzir foto privada num screenshot.

## Saída mínima
Arquivo(s), diagnóstico, decisão de escala e colisões, resolução dos testes, resultado por critério, evidências reais, regressões e status; explicitar teste NÃO VERIFICADO e impedimentos.
