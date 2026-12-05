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

## Regras obrigatórias de identidade, figurino e fonte de assets
1. **DEVE** localizar o asset aprovado do personagem em `assets/jogadores/` e registrar o caminho exato antes de implementar. Conferir os arquivos efetivamente existentes e o mapeamento usado pelo runtime; não adivinhar nomes nem escolher outro personagem por semelhança.
2. **DEVE** preservar identidade, rosto, cabelo, marcas faciais, silhueta, cores, roupas e acessórios do sprite aprovado. **É PROIBIDO** inventar pintas, tatuagens, peças de roupa, acessórios ou substituir o personagem por arte genérica. **Juju não tem pinta no rosto**; qualquer pinta acrescentada indevidamente deve ser removida.
3. **SÓ PODE** alterar um detalhe visual com autorização explícita no planejamento vigente; a alteração vale exclusivamente para o detalhe autorizado (por exemplo, trocar calça por bermuda), mantendo todas as demais características. Não interpretar animação como licença para redesenhar.
4. **DEVE** reutilizar o asset aprovado sem regenerá-lo quando possível. Para novos frames, preservar a mesma identidade e figurino. Se o asset correto ou frames suficientes faltarem, **DEVE** registrar pendência e usar estado estático coerente quando permitido; **NÃO PODE** inventar um substituto.
5. **DEVE** registrar no relatório: personagem/ID, sprite(s) originais localizados, quadros efetivamente usados, mudanças autorizadas e diferenças visuais verificadas. Se não conseguir comprovar a correspondência, **NÃO PODE** declarar aprovação.

## Padrão obrigatório de movimento natural — todos os personagens
1. **DEVE** aplicar animação natural tanto a avatares quanto a NPCs, inclusive Juju e Vicente, respeitando o movimento e a personalidade de cada pessoa. A Juju é referência de qualidade, **NÃO** um molde de gestos idênticos.
2. **DEVE** usar poses e quadros desenhados de verdade com silhueta estável, pés firmes e ponto de apoio consistente. **NÃO PODE** simular articulação com deformação do bitmap inteiro, esticar membros, deslizar os pés nem deslocar o corpo sem caminhada.
3. **DEVE** usar ciclos adequados de idle, caminhada, gestos e ações contextuais, com entrada e saída legíveis, transições suaves entre estados e sem saltos de posição, giros abruptos ou gestos travados. Gestos de braços/mãos precisam ter começo, ação e retorno, sem repetição mecânica excessiva.
4. **DEVE** ajustar ritmo, duração e amplitude ao gesto e ao personagem; usar pequenas pausas quando naturais e evitar loops contínuos sem motivo. **NÃO PODE** inserir novos movimentos sem quadros existentes/aprovados. Reutilizar um controlador de estados não autoriza uniformizar as animações.
5. **DEVE** preservar colisões, direção, profundidade e ponto de apoio durante todo o percurso; cancelar movimentos corretamente em interrupções, saída/reentrada, taps repetidos e mudanças de avatar. Respeitar `prefers-reduced-motion`.
6. **DEVE** validar em navegador com os testes de `game-qa`: inspecionar visualmente idle, caminhar, gesticular, transições, finalização e interrupção. Se não houver frames ou teste visual disponível, marcar **NÃO VERIFICADO/PENDENTE**, jamais aprovar por inferência.

## Referência técnica obrigatória — piloto Juju
- **DEVE** ler integralmente `.agents/skills/character-animation/references/juju-movimento.md` antes de criar, alterar ou validar animações de qualquer avatar/NPC.
- **DEVE** inspecionar os assets existentes `assets/jogadores/juju-caminhada.webp` e `assets/jogadores/juju-aceno-v2.webp`, o controlador `game/body-animation.mjs` e a explicação de quadros em `doc/direcao-de-arte.md`. O documento de referência identifica exemplos existentes; não autoriza inventar quadros ou copiar a aparência da Juju.
- **DEVE** aplicar naturalidade, pés ancorados, estabilidade de escala e transições como critérios de qualidade para TODOS, preservando gestos, roupas, rostos e identidades individuais.
- **DEVE** registrar quais arquivos da referência consultou, os movimentos verificados e as evidências. Referência ainda não validada visualmente **NÃO** equivale a teste aprovado.

## Gate de fotografias locais obrigatório
- **ANTES DE QUALQUER INTERVENÇÃO VISUAL NO PERSONAGEM**, **DEVE** ler `.agents/skills/character-animation/references/fotos-locais.md`, consultar localmente `References/manifest.json` e `References/README.md` e identificar a foto daquele personagem, comparando-a com seu sprite aprovado.
- **DEVE** preservar rosto/cabelo/identidade física com base na foto e preservar roupas/cores/estilo do sprite já aprovado. Fotografias não autorizam inventar figurinos nem acessórios. As exceções valem somente para a mudança explicitamente aprovada.
- **DEVE** conferir identidade antes de produzir quadros de caminhada, gestos, idle ou qualquer reconstrução. **NÃO PODE** mesclar Ju/Juju ou alan-01/alan-02, nem alterar cabelo/traços do Vicente por aproximação.
- **NÃO PODE** publicar ou copiar fotos de `References/` para assets, commits, anexos, relatórios ou ferramentas remotas. Use somente caminhos relativos e observações não sensíveis no QA.
- **SE** as fotos não estiverem acessíveis ao executor, **DEVE** registrar `REFERÊNCIA FOTOGRÁFICA NÃO VERIFICADA`, preservar os sprites existentes e não aprovar reconstruções faciais por inferência.
