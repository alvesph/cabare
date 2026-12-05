---
name: game-qa
description: Use obrigatoriamente antes de concluir mudanças em cenas, minigames, animações, controles ou progressão de O CABARÉ. Executa e documenta QA funcional, visual em mobile landscape, colisões, transições, acessibilidade e performance com evidências verificáveis.
---

# QA com evidências — O CABARÉ

Esta skill é **etapa de entrega**, não uma lista cosmética. Consulte `AGENTS.md`, `doc/task/regras-gerais.md` e o checklist da tarefa. Não marque pronto se uma verificação obrigatória falhar.

## 1. Preparar cenário e baseline
- Confira scripts e testes existentes (`tests/browser.html` e outros testes identificados no repositório); sirva o projeto via HTTP conforme instruções de `AGENTS.md`.
- Registre commit/estado testado, ambiente, navegador, viewport e quais assets foram realmente carregados. Não invente execução de navegador ou existência de screenshots.
- Se recursos automatizados forem insuficientes, adicione testes pertinentes sem substituir inspeção visual. Não introduza dependência desnecessária.

## 2. Matriz de testes por categoria
**Funcional**
- Execute cada ação e ramificação disponível: seleção de avatar, diálogos, escolhas certas e erradas, pontuação quando existir, pin, desbloqueio, persistência/recarregamento, múltiplos cliques, revisitas e saída durante sequência.
- Cubra avatares especiais e comuns, não apenas o caso feliz. Para Juju: seis rodadas de nomes, erros da alça, galinha correta, pin 1–9, e diferença de NPC/avatares; só testar recursos implementados, registrando ausências.

**Visual**
- Use navegador com captura de **tela real** em viewport de smartphone **horizontal** (indique resolução) e inspecione visualmente cada imagem, não apenas gere o arquivo.
- Conferir fundo único coerente, camadas, ausência de poluição, proporção, poses, sprites, fontes e interação no limite do viewport; salve evidências com caminhos/links reais.

**Movimentação/colisões**
- Teste calçada dos dois lados e pontos próximos a parede, objetos, bancada, pedras, caixas, animais e NPCs. Os pés não podem subir paredes, atravessar animais/obstáculos ou flutuar. Verifique percurso das cutscenes também.

**Animações/estado**
- Teste início/fim, transições, pausas, saídas, reentradas, toques rápidos e ações concorrentes. Sem personagens duplicados, eventos únicos reiniciando sozinhos ou animações ativas fora da cena.

**Acessibilidade e desempenho**
- Teste teclado/mouse/toque, texto equivalente a sons, legendas, orientação landscape, feedback de escolha, respeito a movimento reduzido, carregamento de cena e ausência de loops ineficientes.

## 3. Evidências e reporte
Entregue tabela com `Requisito | Passou/Falhou/NÃO VERIFICADO | Evidência | Correção/pendência`.
- Inclua comandos executados e suas saídas resumidas, lista de testes automáticos e manuais, capturas **efetivamente inspecionadas**, ambiente e arquivos alterados.
- **Falhou:** corrija e rode novamente; se persistir, declare bloqueio.
- **NÃO VERIFICADO:** indique motivo concreto; nunca infira sucesso.
- **Passou:** somente com execução observada e resultado consistente.
- Falta de ferramenta de navegador não autoriza declarar a inspeção visual aprovada.

## 4. Gate de conclusão
Só classifique uma tarefa como **aprovada** quando os requisitos mandatórios do prompt estiverem verificados e sem falhas. Caso contrário informe **pendente/bloqueada**, o que falta e como reproduzir. Aprovação de testes automatizados não substitui aprovação visual.

## Gate obrigatório de fidelidade e naturalidade dos personagens
- **DEVE** comparar cada personagem implementado com o sprite oficial localizado em `assets/jogadores/`, registrando o caminho original e os arquivos efetivamente renderizados. Verificar rosto, cabelo, marcas faciais, silhueta, cores, acessórios e roupas. **É PROIBIDO** aprovar personagens redesenhados sem autorização, incluindo pinta inventada na Juju ou Vicente substituído.
- **DEVE** conferir que toda modificação visual corresponde a uma exceção expressamente aprovada e afeta somente o item autorizado (ex.: calça por bermuda).
- **DEVE** observar em capturas e execução real os ciclos de idle, caminhada, gestos, transições e interrupções; testar pés fixos ao solo, ritmo natural, braços/mãos, ausência de deformações, deslizamento e movimentos repetitivos artificiais.
- **DEVE** registrar por personagem: referência oficial, diferença encontrada, autorização para a diferença, evidência visual, resultado e correção. Ausência de comparação visual real = **NÃO VERIFICADO**, nunca aprovado.
- **NÃO PODE** aprovar conclusão do 3A ou iniciar o 4 enquanto houver divergência obrigatória de identidade, figurino ou animação da Juju.

## Comparação explícita com o piloto Juju
- **DEVE** consultar `.agents/skills/character-animation/references/juju-movimento.md` em toda validação de animação de personagem e comparar tecnicamente os critérios de naturalidade: pés ancorados, alternância dos braços, estabilidade da silhueta, transição entre repouso/caminhada/gestos, interrupção e movimento reduzido.
- **NÃO PODE** interpretar a documentação da Juju como captura de teste feita ou aprovação visual da cena; registrar evidências da execução real e resultado PASSOU/FALHOU/NÃO VERIFICADO.

## Gate adicional — confronto com fotografias locais privadas
- **DEVE** ler `.agents/skills/character-animation/references/fotos-locais.md` e, em ambiente local autorizado, consultar `References/manifest.json`, `References/README.md` e a foto correspondente para toda mudança de aparência de avatar/NPC.
- **DEVE** confrontar: (1) traços físicos com foto local, (2) roupa/cores/estilo com sprite aprovado, (3) movimento natural com a referência técnica da Juju e (4) toda exceção com autorização explícita.
- **DEVE** identificar trocas de identidade, cabelo inventado, pinta indevida, novas roupas e acessórios não autorizados como **FALHOU**.
- **NÃO PODE** anexar foto real, miniatura, base64 ou material sensível às evidências no GitHub. Registrar apenas caminho relativo, resultado e observações não identificadoras.
- **SEM ACESSO LOCAL À FOTO**, registrar `REFERÊNCIA FOTOGRÁFICA NÃO VERIFICADA`; **NÃO PODE** marcar validação de identidade como PASSOU nem considerar uma reconstrução facial concluída.
