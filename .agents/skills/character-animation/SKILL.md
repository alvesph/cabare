---
name: character-animation
description: Use ao criar, adaptar, depurar ou validar spritesheets, corpos, figurinos, gestos, caminhada, NPCs e sequências animadas dos personagens de O CABARÉ. Garante identidade visual, quadros reais, proporções e estados sem duplicação.
---

# Animação de personagens — O CABARÉ

## Contexto
Leia `AGENTS.md`, `doc/task/regras-gerais.md`, o prompt específico e `doc/direcao-de-arte.md`. Respeite Ju e Juju como pessoas distintas e não assuma que um sprite contém todos os quadros necessários.

## Procedimento
1. Inspecione a spritesheet existente: dimensões reais, espaçamento, direção, frame idle, ciclos de caminhada, alinhamento dos pés e desenhos aprovados; registre sprites faltantes.
2. Preserve os **rostos já aprovados**, alterando somente corpo/roupa quando a tarefa pedir. **Manu e Gabriel mais cheinhos; Ju cheinha, porém menos que Manu; PH e Vicente de bermuda.** Evite caricatura corporal exagerada.
3. Use o exemplo de movimento de braços da Juju como **referência de qualidade**, não como pose única. Personagens e NPCs precisam de gestos compatíveis com suas personalidades; evite braços congelados com mãos sempre nos bolsos. Só anime o que a tarefa explicitamente autorizar.
4. Quadros corporais precisam ser verdadeiros sprites: não simule braço, cabeça ou joelho deformando o bitmap inteiro. Se não houver quadros adequados, prefira estado estático coerente e reporte o asset pendente.
5. Use controlador de estados consistente (idle, walk, gestos e ações contextuais), com prioridades e cancelamento seguro na saída da cena. Não repita eventos únicos em loop, não duplique NPC quando avatar corresponde ao morador.
6. Mantenha escala e posição de apoio estáveis entre quadros, orientação coerente e bom recorte em pixel art sem blur. Respeite obstáculos, calçada e z-order durante toda sequência.
7. **Exceção expressa: Café do Vicente.** O sprite antropomorfizado com roupinha existe e exibe somente a metade superior. Deve ficar **atrás de caixa de madeira**, escondendo o corpo ausente, e usar **somente a animação de orelhas existente**. NÃO invente movimento de patas, cabeça ou susto.
8. Conduza o QA com `game-qa`: testar estado inicial, transições, taps repetidos, interrupção, revisita, `prefers-reduced-motion`, capturas em landscape e nenhum clipping.

## Saída
Documente arquivos e sprites usados, quadros adicionados, testes realmente feitos, capturas inspecionadas e itens **NÃO VERIFICADO**. Não classifique tarefa como concluída se um requisito obrigatório falhar.
