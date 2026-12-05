# Troféu da Galera — direção de arte

Nesta etapa criamos o planejamento e as imagens em pixel art 2D. O percurso acompanha o mês e o dia dos aniversários. O ano de nascimento inspira os objetos de época. Cada mundo oferece um desafio curto e um easter egg. Falas e pistas têm equivalentes visuais para jogar com o som desligado.

## Peças reutilizáveis

Fundos, retratos, corpos, objetos e molduras ficam em camadas independentes. As peças disponíveis estão em `assets/objetos/` e `assets/detalhes/`. As camisas ilustram os uniformes completos. Para o desafio de encaixe, preparar também as bases sem escudo e os três escudos avulsos.

## Oficina do Vicente

Comparar o azulejo com o original e girar o trecho invertido. Na bolsa da bancada está a luva branca da Stella com borda vermelha para a garrafa de 600 ml. Vicente fica com ela.

## Álbum do Lucas

Encaixar os escudos de Ceará, Fortaleza e Porto Velho nas camisas correspondentes. Um erro mostra a camisa do Ceará e permite outra tentativa. Ao completar as três camisas, aparece a bandeira do Fortaleza. O pinscher marrom e gordinho é uma descoberta opcional.

## Prêmio

Cada minigame concede um pin de bronze, prata ou ouro conforme o desempenho. Os critérios serão definidos por desafio. O card para compartilhar no WhatsApp reúne os pins conquistados e a turma em pixel art à mesa do bar, sob o letreiro neon “Feliz 2026”. A votação é secundária.

## Mapa da cidade

A cidade noturna é inspirada em Fortaleza. Céu, mar, ondas, nuvens, prédios, luzes, chão, pedestres e fachadas são camadas independentes; as fachadas representam as entradas dos minigames. Animações são decorativas, leves, sem vídeo, e respeitam movimento reduzido.


## Ambientes por fachada

O manifesto em `game/scenery.mjs` define piso, camada de horizonte, posição e nuvens por parada. Os recortes em `assets/ambientes/` vêm dos pacotes locais **Free Tiled Surface Textures**, **Free Horizontal Game Backgrounds** e **Free Sky with Clouds Background Pixel Art Set**. O jogo preserva a base da orla, a animação da água e as fachadas. A Ju recebe um piso com mosaico quente. Alan combina mosaico e luz violeta. Genis usa pedra e pinheiros ao fundo. PH preserva a faixa de praia para a sequência com Aldebaran.

Adultos jogáveis e pedestres compartilham a célula 52 × 84 e a mesma linha de apoio. Aldebaran usa uma largura própria. Os objetos e animais preservam as proporções de suas folhas. As variantes em WebP foram derivadas sem substituir os PNGs originais.

### Piloto de reconstrução da Juju

A fachada original, as portas, os vasos que fazem parte da ilustração e as cadelas nas janelas pertencem à entrada. A orla de dia e à noite, os prédios, o mar, os astros, a rua global e as sobreposições de horizonte e piso pertencem ao cenário anterior. Na Juju, o modo de reconstrução desativa esse conjunto antes de montar o pátio.

| Camada | Recurso |
|---|---|
| Céu | Gradiente local e nuvens de `SPRITS/Free-Horizontal-Game-Backgrounds/PNG/game_background_2/layers/clouds_2.png` |
| Astros e nuvens em movimento | Sol em CSS, recortes `lua.png` e `estrelas.png` e duas faixas de nuvens em velocidades diferentes |
| Mar e reflexos | Recortes `mare.png` e `reflexos.png`, animados em uma faixa atrás do pátio |
| Fundo distante | Colinas de `SPRITS/Free-Horizontal-Game-Backgrounds/PNG/game_background_2/layers/rocks_3.png` |
| Base | Lajotas de `SPRITS/Free Tiled Surface Textures/WallTiles (2)/WallTiles (2)_BaseColor.png` |
| Fachada e detalhe | Casa original, mureta baixa em tom cerâmico e varal de artes à esquerda |
| Personagens e efeitos | Juju, família, cães da cena e a ave ao fundo |

Os recortes do pátio estão em `assets/ambientes/`. Os sprites separados da lua, estrelas, mar e reflexos já estão em `assets/cenarios-e-atlas/craftpix/`. O ciclo de dia, entardecer e noite controla a posição e a visibilidade dos astros. Com movimento reduzido, cada horário tem uma composição estática. Para expandir depois da aprovação, associe um conjunto de camadas exclusivas à próxima parada no mapa `rebuilt` de `game/scenery.mjs`. Preserve a linha de apoio e as interações. Na validação, confira o pacote em um navegador com cache desativado e confirme que a parada piloto só solicita o fundo novo. Vicente e as demais paradas continuam na composição atual.

O pátio usa a mureta baixa original. O varal de artes ocupa o lado esquerdo, apoiado na mureta e atrás dos personagens. O retrato de cabelos azuis estrelados, o coração anatômico vermelho com a porta e a figura com asas de borboleta ficam pendurados com pregadores, com o coração em destaque no meio. Os três WebP de 64 × 64 px em `assets/ambientes/juju-quadros/` foram gerados com o imagegen a partir das obras autorais da Juju, com paletas reduzidas e silhuetas legíveis em tamanho pequeno. As capturas de origem ficam em `references/juju/artes/`.

A geladeira fica de perfil junto à lateral esquerda da fachada. O painel lateral opaco esconde o interior enquanto a porta entreabre e a fantasma sai pela borda. O jogador e os NPCs ficam maiores neste trecho para acompanhar a escala da casa. A fantasma paira acima da geladeira para falar com o pai, com o figurino inteiro visível. Os seis cães se agrupam à esquerda, em duas fileiras à frente da mureta. Os pais dançam de mãos dadas no espaço livre entre os cães e a fachada. O pai canta em balões de fala até a geladeira vibrar. Ele se afasta para o fundo do pátio, vai até a geladeira e retorna pela mesma faixa, chegando à esquerda da mãe para abraçá-la. Janja acompanha da janela direita. A ave permanece no céu. Os demais animais da rua ficam fora desse trecho. O [catálogo da família](../assets/npcs/juju-family/README.md) lista os sprites usados e a sequência.

### Animação corporal e luz no piloto

As 13 folhas de caminhada originais têm 468 × 84 px, em nove células de 52 × 84 px. A primeira célula contém a pose parada e as oito seguintes compõem o ciclo de caminhada. A silhueta opaca ocupa as linhas 4 a 83 na pose inicial. Cabeça, braços, tronco e pernas estão no mesmo bitmap. As variações de braços nas folhas atuais são pequenas e não formam sequências próprias. As poses especiais de Ju e Aldebaran ficam em arquivos separados.

O controlador em `game/body-animation.mjs` combina repouso, caminhada e ações com quadros próprios. As ações têm prioridade sobre a caminhada. O ciclo de atualização da cena avança os quadros, termina a ação e devolve o controle. Trocar de trecho cancela a ação. Com movimento reduzido, a ação usa uma pose fixa.

O piloto aciona o aceno quando Juju chega à própria fachada. `assets/jogadores/juju-aceno-v2.webp` tem 180 × 84 px, com três células de 60 × 84 px voltadas para a esquerda. O espaço lateral acomoda a mão aberta. A sequência começa com a mão subindo, alterna duas poses abertas e volta pela primeira pose. Os pés ficam alinhados com a caminhada. Agachar, levantar, sentar, coçar a cabeça, gesticular, pegar objetos e reagir têm estados reservados. Para uma futura folha, alinhe os pés à base da célula de 52 × 84 px, preserve a direção da folha de caminhada e entregue, como referência, de três a cinco quadros legíveis com pose inicial e final compatíveis com o repouso. Gestos mais amplos podem usar uma célula própria desde que mantenham a escala e o apoio.

Na Juju, o sol fica visível de dia e no entardecer. A lua só é revelada à noite. A visibilidade do astro que sai muda antes do efeito de transição, inclusive em trocas rápidas pelo botão de horário.

A versão ativa da caminhada da Juju é `assets/jogadores/juju-caminhada.webp`. Ela tem 540 × 84 px. Uma célula de repouso e quatro poses completas de caminhada voltadas para a esquerda compõem a folha. As quatro poses são usadas duas vezes cada no ciclo. Cabeça, tronco e pés têm a mesma direção. A folha é espelhada como um todo para andar à direita. Os dois braços ficam fora dos bolsos, e os pés permanecem alinhados à linha do chão. As folhas anteriores ficam como referências locais fora do pacote estático.

As duas folhas vieram do imagegen integrado, com o retrato da Juju como referência facial e o aceno original como referência do figurino. Para caminhada, o pedido foi desenhar a personagem inteira de perfil esquerdo, com braços visíveis e alternados em oposição às pernas. Para o aceno, o pedido foi desenhar três quadros do mesmo perfil com a outra mão aberta ao lado da coxa, preservando a escala e o apoio dos sapatos.
