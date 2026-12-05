---
name: pixel-art-scenarios
description: Use ao construir ou corrigir fachadas, oficinas, ateliês e outros cenários 2D pixel art de O CABARÉ. Orienta seleção de sprites, fundos coerentes, camadas, escala, calçadas, composição visual e validação mobile horizontal.
---

# Construção de cenários pixel art — O CABARÉ

## Fonte de verdade
Leia `AGENTS.md`, `doc/task/regras-gerais.md`, o prompt específico solicitado e o planejamento do personagem. Não execute tarefas antigas por conta própria. A tarefa de **finalização da Juju (3a)** precede a construção do **Vicente (4)**.

## Procedimento
1. **Audite o cenário atual.** Localize assets, originais, layers de background e manifestos, lógica de navegação e z-index. Anote o que é aprovado e não deve mudar.
2. **Faça um inventário visual.** Escolha o mínimo de imagens que componham um único fundo coerente. Nunca misture fundos completos duplicados com céu, mar, nuvens ou horizonte globais. Desabilite o fundo global incompatível apenas naquele cenário.
3. **Planeje zonas:** fundo distante, fachada, calçada caminhável, props, NPCs e primeiro plano. Distinga posições visuais de barreiras físicas; as rotas dos pés devem permanecer na calçada. Respeite tamanho de pessoas, cães e objetos.
4. **Preserve identidade.** Fachadas não significam sempre casas. Vicente: oficina aberta, pedras à esquerda (~25%), bancada/oficina (~55%), pátio (~20%); **sem praia nem repetição de Ghost**. Juju: ateliê/fachada e cena familiar aprovados.
5. **Evite poluição.** Mantenha poucos destaques e agrupe objetos menores por função. Inclua espaço para futuros pontos de interação sem antecipar minigames.
6. **Busque assets com cautela.** Primeiro examine os recursos do repositório. A pasta local do usuário não está disponível a menos que ele a forneça. Se recorrer a bancos externos, verifique licença e estilo e registre fonte/créditos; não invente permissão.
7. **Implemente incrementalmente.** Não sobrescreva sprites aprovados; asset novo deve estar no pacote servido e no manifesto adequado.
8. **Valide o layout real.** Teste navegador em orientação landscape, captura da cena inteira e inspecione escala, perspectivas, fundos, obstáculos, legibilidade e layering. Teste passagem nas extremidades e caminhos de NPCs.
9. Acione a skill `game-qa` para documentar o conjunto de testes e evidências. Se não houver navegador ou capturas, informe **NÃO VERIFICADO**; não declare aprovado.

## Não fazer
Não refatorar todas as cenas para corrigir uma, não sobrepor água e céu incompatíveis, não trocar arte por assets genéricos e não criar obstáculos sobre o caminho. Respeitar `prefers-reduced-motion`, acesso sem áudio e desempenho em celulares.
