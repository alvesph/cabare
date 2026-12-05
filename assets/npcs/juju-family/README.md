# Sprites da família da Juju

Kit de poses em WebP com transparência. O manifesto de publicação inclui as poses usadas na sequência da geladeira do pátio da Juju.

## Família

| Arquivos | Tamanho de cada imagem | Uso previsto |
|---|---|---|
| `pai-juju-neutro.webp` | 64 × 84 px | Pose em pé. Chapéu claro, camisa de listras e tronco mais cheio, seguindo a referência. |
| `pai-juju-passo-1.webp` a `pai-juju-passo-4.webp` | 64 × 84 px | Caminhada lateral com alternância de braços e pernas. A folha é espelhada para o lado direito. |
| `pai-juju-passo-frente-*.webp`, `pai-juju-passo-costas-*.webp` | 64 × 84 px | Dois passos em cada direção para entrar na faixa ao fundo e voltar à frente do pátio. |
| `pai-juju-abrindo.webp`, `pai-juju-assustado.webp` | 64 × 84 px | Gesto em direção à porta e reação inclinada com as mãos erguidas. |
| `pai-juju-vendo-fantasma.webp`, `pai-juju-recuando.webp` | 64 × 84 px | O pai paralisa ao perceber a fantasma, depois dá um passo para trás antes de correr. |
| `mae-juju-neutra-olhos-verdes.webp` | 64 × 84 px | Pose em pé com olhos verdes, óculos e blusa escura de listras. |
| `pais-juju-abraco.webp` | 96 × 84 px | Pose conjunta do casal para o abraço e para o estado final dos outros personagens. Os corações são animados em camada própria. |
| `pais-juju-danca-1.webp` a `pais-juju-danca-4.webp` | 128 × 84 px | Passos do casal de mãos dadas. O primeiro quadro também serve de pose para a espera após o susto. |
| `juju-abraco-pais-em-pe.webp` | 128 × 100 px | Juju abraça os pais em pé pelos ombros. |
| `irmao-juju-neutro.webp`, `irmao-juju-sorrindo.webp` | 64 × 84 px | Presença na cena e reação sorrindo. Barba escura e camisa clara seguem a foto com a Juju. |

Os sprites dos adultos usam a mesma linha de base para os pés, em escala comparável à dos avatares jogáveis.

O pai é simpático e conserta geladeiras, máquinas de lavar e outros eletrônicos. Um conserto breve ou uma ferramenta pode dar contexto a uma interação futura. A mãe tem olhos verdes, cuida da casa e dos cachorros e pode aparecer conversando com a família ou cuidando dos cães. O irmão é médico e usa roupa cotidiana nestas poses. O contexto profissional pode aparecer na história quando fizer sentido para a cena.

## Cães

Cada arquivo em `dogs/` mede **64 × 56 px**. A escala aparente varia por cão e por pose. Os números da família seguem a ordem da foto de grupo da esquerda para a direita.

| Identificador | Como reconhecer | Poses |
|---|---|---|
| `janja` | Pelagem caramelo lisa, focinho escuro e orelhas grandes em pé. | `sentada-banco`, `sentada`, `em-pe`. A pose de banco deixa espaço para encaixar o apoio sob a pata dobrada. |
| `cao-familia-01` | Preto peludo, focinho grisalho e peito claro. | `em-pe`, `sentado`, `deitado`. |
| `cao-familia-02` | Castanho dourado, orelhas caídas e focinho mais largo. | `em-pe`, `sentado`, `deitado`. |
| `cao-familia-03` | Pelagem mosqueada, faixa clara no rosto e orelhas semierguidas. | `em-pe`, `sentado`, `deitado`. |
| `cao-familia-04` | Preto de pelo curto, porte robusto e focinho arredondado. | `em-pe`, `sentado`, `deitado`. |
| `cao-familia-05` | Castanho avermelhado e peludo, com faixa clara na cara, no peito e nas patas. | `em-pe`, `sentado`, `deitado`. |
| `cao-familia-06` | Menor, preto com faixa branca estreita no focinho e mancha branca no peito. | `em-pe`, `sentado`, `deitado`. |

A Janja aparece na janela direita com a pata apoiada, usando a pose `sentada-banco` desenhada a partir da foto no sofá. O cão castanho do grupo conserva um rótulo separado por enquanto. A foto do grupo mostra todos com camiseta, então os detalhes de pelagem encobertos são interpretações. Os seis cães alternam entre repouso e atenção durante a sequência.

## Fantasma

`ghost/fantasma-lencol-neutro.webp`, `ghost/fantasma-lencol-inclinado.webp` e `ghost/fantasma-lencol-ondulando.webp` medem **64 × 84 px** cada. A personagem é uma mulher adulta de silhueta glamourosa e curvilínea, com o busto pontudo marcado pela costura e pelas dobras do vestido de lençol branco. A barra termina acima da base do quadro para sugerir flutuação. A cena usa as três poses para a aparição, a reclamação e a saída.

## Sequência no pátio

O controlador `game/juju-family.mjs` monta a cena uma vez por entrada. Os pais dançam de mãos dadas no pátio enquanto o pai canta dois trechos curtos do refrão de “Borbulhas de Amor” em balões. A geladeira vibra após 9,2 segundos visíveis. O pai se afasta para o fundo do pátio e caminha até a geladeira. A fantasma aparece de corpo inteiro, com a silhueta do figurino visível, e pergunta “Lembra de mim?”. O balão dura 4,4 segundos. Quando a fala termina, o pai se assusta, volta pela faixa ao fundo e chega pela esquerda para abraçar a mãe. Enquanto o casal se abraça, a fantasma diz “Ah, qual é?”, avança e o sprite `ghost/fantasma-rosto.webp` ocupa toda a janela por um instante. Com movimento reduzido, o casal fica na primeira pose de dança e a fantasma desaparece no lugar. A porta continua aberta no estado final. O controlador usa o relógio do mapa e pausa com a cena escondida ou com o painel da fachada aberto.

Com Juju selecionada, os pais ficam de mãos dadas depois que a fantasma desaparece. Juju se aproxima por trás do casal em silêncio, abraça os dois por cerca de seis segundos e volta à calçada. Se o jogador der um comando enquanto ela está a caminho, Juju tenta se aproximar de novo quando o controle fica livre. Durante a pose de abraço, o jogador pode sair da ação e retomar o controle. Janja comenta em caixas de texto junto à janela durante a espera inicial e depois do desfecho. As falas rodam sem repetição imediata e aparecem mais cedo com Juju perto da janela.

Os WebP em `props/` separam o painel lateral da geladeira e a porta, com uma abertura parcial atrás do painel. O pedido ao imagegen integrado foi uma geladeira retrô de esmalte turquesa vista de perfil, com a grelha traseira e a porta de canto. Para o susto, foram usadas as poses anteriores como referência para um rosto frontal em pixel art, com olhos arregalados, boca aberta e o véu em tons claros e roxos. O close cobre a janela e entra somente na versão com movimento normal.

## Referências e geração

Produção com o imagegen integrado a partir de `references/juju/`. Em `familia/` estão as fotos de casal de **15:13:48** e **15:14:00**, a foto do irmão com a Juju em `image.png` e a foto de grupo de **15:14:09**, usada para os seis cães. A foto de **15:13:10**, usada para Janja, está em `cachorros/`. A folha de caminhada atual da Juju serviu de referência de escala e estilo. As fotos são material de trabalho local e ficam fora do pacote publicado.

Os pedidos de geração especificaram pixel art com contorno legível, transparência real e poses isoladas em uma faixa por personagem. Para os adultos, foram pedidos os traços e o figurino das fotos, com uma pose neutra e gestos curtos. No refinamento do pai, o pedido acrescentou largura moderada ao tronco e uma barriga levemente arredondada em todas as poses, mantendo altura, rosto e chapéu. Para cada cão, foi pedida a pelagem e a anatomia visíveis na referência, com variações individuais. Para o fantasma, o pedido final foi uma mulher adulta em pixel art com silhueta curvilínea, vestido opaco de lençol branco, busto pontudo e três variações de flutuação. A primeira versão de lençol cômico foi usada como referência para o tecido.

Para a sequência da geladeira, três pedidos ao imagegen integrado usaram as poses originais do casal como referência de figurino, contorno e proporções. Foram pedidos quatro passos completos do pai voltados à esquerda com braços e pernas alternados, três poses isoladas com o pai se erguendo, alcançando a porta e se assustando com as mãos erguidas, e uma pose de corpo inteiro com o casal se abraçando. Os recortes foram alinhados pela base dos pés.

Para acertar a cor dos olhos da mãe, o pedido ao imagegen integrado foi trocar apenas a cor das íris visíveis atrás dos óculos nas três poses. A paleta verde foi aplicada aos quadros originais, preservando as poses e a transparência. No abraço, ela está de olhos fechados.

Na dança, o pedido ao imagegen integrado foi desenhar quatro passos de bolero de corpo inteiro, com o pai de chapéu à esquerda, a mãe de óculos e olhos verdes à direita, as mãos unidas e a boca do pai alternando a pose do canto. Para o abraço em pé, o pedido usou a roupa de arco-íris da Juju e colocou os braços dela sobre os ombros dos pais, alinhados pela altura dos pés.

Para o trajeto do pai, o pedido ao imagegen integrado foi alternar os passos em dois quadros de frente e dois de costas, com o mesmo chapéu e os pés alinhados.
