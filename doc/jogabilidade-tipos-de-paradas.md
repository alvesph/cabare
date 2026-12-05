# O CABARÉ — Tipos de paradas, recompensas e progressão

> **Decisão de produto aprovada para planejamento:** **NÃO** transformar automaticamente toda parada em minijogo. As cenas devem variar em ritmo e função. Documento de design, não alteração imediata do runtime.

## Princípio
O CABARÉ é uma aventura leve, narrativa, visual e divertida, para o grupo inteiro. Cada visita a um personagem é uma oportunidade de descobrir algo da pessoa. O mundo não é uma sequência obrigatória de competições/cronômetros. A variedade é parte da identidade do jogo.

## Categorias de parada (podem combinar-se)
| Tipo | O que o jogador faz | Desfecho plausível | Pontuação? |
|---|---|---|---|
| **Desafio / minijogo** | Resolve puzzle, enigma, sequência ou tarefa curta | Pin bronze/prata/ouro se aprovado para aquela parada | Opcional e específico |
| **Loja / compra** | Seleciona produto/serviço fictício | Item, lembrança ou desbloqueio | Normalmente não |
| **Troca** | Oferece objeto/pista e recebe outro | Item, pista, diálogo, favor | Normalmente não |
| **Descoberta / exploração** | Examina cenário e encontra detalhe ou easter egg | Conhecimento, segredo ou recordação | Não obrigatória |
| **Serviço / criação** | Pede que NPC crie ou conserte algo | Artefato, mapa, desenho ou documento | Normalmente não |
| **Encontro narrativo** | Conversa, vê cena/gesto ou conhece personagem | Registro de visita ou pista | Não obrigatória |

## Regras de design
1. Escolher **tipo principal** da parada de acordo com personalidade e história, **antes** de planejar minijogos. Eventos secundários podem compor a cena; não empilhar 3 desafios num único lugar.
2. **Nenhum pin automático** por visitar, comprar ou trocar. Pontos/pins só existem quando aprovados no planejamento específico; preservar sistemas já definidos para cenas existentes, especialmente Juju.
3. **Não forçar inventário ou economia global por presunção**: se compras/trocas exigirem moeda/item, definir antes origem, quantidade, destino, persistência, consumo, possibilidade de recuperar e fallback. Evitar compras reais e monetização; loja é fictícia dentro do jogo.
4. A progressão poderá usar marcos diversos (desafio completado, item adquirido, diálogo assistido ou visita); **contrato de conclusão por tipo ainda precisa ser definido** antes de mudar `progress.mjs`, pins, `mapStops`, navegação e card final. Não usar o desbloqueio automático de todas as paradas como atalho.
5. **Anti-softlock:** nunca exigir item impossível de recuperar, moeda insuficiente sem alternativa, acerto em quiz sem pista ou ligação externa obrigatória. Respostas erradas podem ensinar e permitir nova tentativa.
6. Recompensas variadas devem manter o jogador interessado: itens colecionáveis, conversas, pequenas surpresas, pistas encadeadas, easter eggs, serviços e pins **apenas onde fizer sentido**.
7. Projetar para celulares em paisagem, TV/desktop, controles por toque/teclado; textos e cues visuais substituem sons essenciais. Evitar cenas longas ou cronometradas. Não depender de áudio.
8. Evitar que uma personalidade vire uma lista de profissões ou estereótipos: cada ambiente deve mostrar humanidade, rotina e relações.
9. **Todos os 13 personagens continuam selecionáveis**; tipo de parada não altera calendário, ordem, identidades nem roteiro aprovado em outras tarefas. A atribuição final das categorias a cada um será decidida individualmente com PH.
10. Planejamento não altera implementação nem autoriza deploy. Verificar integridade das regras da Juju e demais cenas ao criar o sistema futuramente.

## Aplicação inicial sugerida (não é mecânica definitiva)
- **Joaquim:** serviço/troca/aquisição em loja maluca única, com ritmo de multitarefa; Thales aparece em videochamada em Libras como ligação narrativa. Item e custo a definir.
- **Thales:** estúdio de design; serviço/criação ou descoberta visual com Libras natural e, se aprovado depois, pequeno desafio de compreensão com sinais linguisticamente validados. Não obrigar minijogo.
- **Vicente:** oficina aberta; restauração/descobertas/troca possíveis, mas desafios e pins permanecem **indefinidos** no planejamento vigente.
- **Juju:** preservar os desafios, pontuação e pins já definidos; não reinterpretar retroativamente.

## Próxima decisão de design
Definir com PH **se haverá inventário persistente**, como distinguir recompensas simples de itens usados em outras paradas e qual é o contrato de progressão para uma parada sem minijogo. NÃO IMPLEMENTAR essas regras antes do acordo.
