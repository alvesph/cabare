# Troféu da Galera

Planejamento em andamento. A ideia é um fliperama de minijogos inspirados nos gostos da turma, leve no celular e rápido de desenvolver. A votação entra como atividade secundária, com os cards na revelação dos prêmios.

## Ideias iniciais de minijogos

**O Enigma do Thales.** Na parada do Thales, a turma precisa decifrar uma pista em Libras. Sugestão pra primeira rodada: mostrar um vídeo curto em que alguém sinaliza uma pista sobre uma lembrança do grupo. A pessoa pode rever o vídeo e escolher entre três respostas. Depois do acerto, aparece a pista em português e a próxima parada é liberada. O enigma e a gravação ficam a definir com alguém fluente em Libras.

**Responde com a Patixa.** Uma conversa fictícia para na hora da resposta. Entre três memes da Patixa que costumam circular na turma, o jogador tenta prever qual foi escolhido para aquela situação por quem montou a rodada. Depois do palpite, o meme aparece na conversa. Três rodadas com imagens estáticas já permitem testar a ideia.

**O Radar do Alan.** Em cada rodada aparecem três pretendentes fictícios. O jogador abre uma pista de cada perfil e tenta prever em quem o Alan daria match. Depois de cada término, aparecem novos rostos e novas pistas que apontam para o mesmo tipo. Os traços do perfil ainda serão definidos pela turma.

**Duelo de luta.** Alternativa inicial para a Patixa, em aberto.

Duelo de fliperama 2D com a Patixa, inspirado nos jogos de luta dos anos 90. Para uma primeira versão em JavaScript e Canvas, a proposta é usar um cenário fixo, um adversário automático, ataque e defesa por toque e um único round curto.

## Mecânicas da votação em consideração

- **Balões.** Os nomes sobem em balões. A pessoa mira e solta a flecha. Se errar, pode tentar de novo. Ao estourar um balão, pode confirmar ou corrigir a escolha.
- **Martelo de circo.** Pra cada categoria, a pessoa avalia cada participante. Segura com o mouse ou o dedo pra subir o medidor e solta em **Pouco**, **Médio** ou **Muito**. No nível mais alto, o sino toca. Dá pra corrigir antes de avançar. A maior média na escala de 1 a 3 é uma opção de apuração.
- **Teste sugerido.** Experimentar duas categorias e quatro nomes fictícios pra sentir o ritmo do martelo antes de ampliar pras 16 perguntas.

## Design system e fotos de referência

PH vai reunir uma foto de cada participante no WhatsApp para orientar os retratos em pixel art. A proposta é testar primeiro um avatar estático, definir enquadramento, paleta e escala, e reaproveitar o padrão nos outros personagens. Poses adicionais entram conforme a mecânica de cada jogo.

Ordem das seis primeiras fotos recebidas: Juju, Ju, Joaquim, Lucas, Manu e Thales.

## Acessibilidade auditiva

O percurso inteiro deve ser jogável com o som desligado, da escolha do personagem ao troféu. Todos os sinais visuais ficam ativos por padrão.

- Mostrar a contagem regressiva e o sinal de partida na tela. Se uma ação depende do tempo, a pista visual deve aparecer no mesmo instante que a sonora.
- No martelo, animar o sino e manter o nível escolhido por escrito até a confirmação. Nos balões, mostrar o nome acertado ou a mensagem “Tente de novo”.
- Legendar falas e sons que dão pistas. Se houver um desafio musical, incluir uma pista visual que permita resolver a mesma rodada sem revelar a resposta.
- Testar cada minijogo com o áudio desligado no celular. O jogador precisa conseguir entender a instrução, agir no tempo certo e saber como avançar.

## Direção visual proposta

Fliperama de festa dos anos 90, com pixel art original, cores vivas e sons curtinhos de videogame. Usar uma fonte pixelada nos títulos e manter perguntas e nomes com uma fonte fácil de ler no celular.

- **Abertura.** Letreiro colorido com o botão “Jogar”.
- **Votação.** Mesma moldura de fliperama para as duas mecânicas em estudo. Balões estouram em confete pixelado. No martelo, o medidor tem três faixas legíveis e o sino toca no nível “Muito”.
- **Revelação.** O card de prêmio parece uma tela de vitória, com a foto em uma moldura pixelada, o nome da pessoa e o título da categoria. Reaproveitar a moldura e variar a cor e o ícone, como uma xícara em “Mais viciado em café”.

Pra fazer rápido, testar um minijogo com três rodadas curtas na mesma tela.

## Card do prêmio

Na revelação, cada prêmio gera um card em PNG usando um template pronto. A mesma composição pode receber a foto escolhida, o nome do vencedor ou do grupo, o título do prêmio e o ano. Os cards individuais podem ser complementados por um card geral com a foto da turma. Um botão pra baixar a imagem basta pra primeira versão.

Exemplo de conteúdo para o template:

> Troféu da Galera · 2026  
> Mais viciado em café  
> [Foto]  
> [Nome da pessoa vencedora]

Pra manter leve, a primeira versão pode ter um layout-base e variar a cor e o ícone por categoria. HTML, CSS e JavaScript são a base sugerida. O card pode ser montado no navegador com Canvas e exportado como PNG. Firebase Hosting com um subdomínio próprio e Firestore para os votos são opções já discutidas.

## Categorias do formulário

Mais atrasado, Mais fofoqueiro, Mais tagarela, Mais estressado, Mais engraçado, Mais comilão, Mais fitness, Mais elegante, Mais reclamão, Mais dramático, Mais debochado, Mais viciado em café, Mais prestativo, Mais organizado, Revelação do ano e Personalidade do ano.

## Gostos da turma

Alan é fã da Taylor Swift. Gabriel é fã da Patixa Teló e costuma usar os memes dela.

## Escolha de personagem

Depois de tocar em “Jogar”, aparece uma tela inspirada na seleção de personagens de Mortal Kombat. Os retratos da turma em pixel art ficam lado a lado em uma grade, cada um no seu quadrado.

Proposta de interação: tocar num retrato ou usar as setas do teclado move a moldura de seleção. O nome e o retrato ampliado mostram quem está selecionado, mesmo com o som desligado. Ao confirmar, o jogador entra no mapa com aquele avatar.

## Percurso do ano

Ao entrar, cada participante escolhe o próprio avatar. Um mapa original em pixel art representa o início, o meio e o fim do ano. Cada parada tem uma caixa-surpresa que abre o minijogo de alguém da turma. Vencer o desafio libera a próxima parada. No fim do percurso, o jogador recebe seu troféu de conclusão.

Para a primeira versão, o jogador toca na parada liberada e o avatar caminha automaticamente pelo trajeto. Cada minijogo carrega ao abrir. O Firebase Hosting pode servir os arquivos em um subdomínio próprio. O navegador pode guardar o avanço naquele aparelho, e o Firestore pode reunir os votos da turma.

## Mundos da turma e personagens do mapa

Cada minijogo acontece no mundo da pessoa homenageada. O estudo visual do percurso usa uma ilha com trilhas e pontes, inspirada na navegação de Super Mario World. As três primeiras propostas de cenário são o ateliê da Juju, com argila, desenhos e referências de tatuagem, o estúdio de design gráfico do Thales, onde acontece o enigma em Libras, e o palco do Alan, com referências a Taylor Swift e à coleção de criaturas de Pokémon. O percurso segue o calendário de aniversários abaixo.

Uma folha de sprites serve de modelo para a caminhada. Cada personagem terá cabeça própria baseada na foto, com rosto e cabelo em pixel art de frente, de perfil e de costas. Roupa e silhueta podem variar. Reaproveitar a sequência de animação em quatro direções, com uma pose parada e dois passos por direção. Alinhar os pés na grade antes de usar os quadros no jogo.

## Cards de apresentação

Ao escolher o personagem, o jogador pode conhecer a pessoa pelo retrato, pelo texto sobre sua personalidade e seus gostos e pela data de nascimento. Os perfis abaixo orientam os textos dos cards e as peças de cada mundo. A interface monta o card com uma moldura comum em CSS, um retrato transparente, fundo e detalhes temáticos independentes. Nome, apresentação, gostos e nascimento são campos de texto. A grade de seleção e o card usam a mesma URL de retrato para aproveitar o cache. Os prêmios também reaproveitam essas peças. Ao completar cada minigame, o jogador recebe um pin de bronze, prata ou ouro conforme o desempenho; o card final reúne os pins num PNG compartilhável pelo WhatsApp.

Lucas é advogado, mora em Porto Velho (RO) e é presidente da torcida do Porto Velho. Coleciona camisas de futebol e gosta de aquarismo. Usar a coleção, o aquário e um pinscher marrom, baixinho e gordinho como referências visuais. O cão aparece como easter egg.

## Elenco e calendário do percurso

As datas estão em ordem de aniversário no ano. Os nomes entre parênteses também identificam a mesma pessoa.

| Pessoa | Nascimento | Referências para apresentação, arte e mundo |
|---|---|---|
| Juju | 25/01/1991 | Psicóloga, gosta de desenho, tatuagem, cachorros e argila. Adora modelar corações. Mora com o namorado Vicente. Em casa são três cães, um preto, uma branca e um marrom. O preto é do Vicente. |
| Vicente (Valdivino) | 26/01/1984 | Do Cariri cearense, formado em fisioterapia, hoje trabalha como artista e restaurador. Metódico, minucioso tanto no trabalho manual quanto nas histórias que conta. Gosta de cerveja e costuma guardar na bolsa a luva térmica da Stella para garrafa de 600 ml; ele não devolve. Namorado da Juju. |
| Joaquim (Joa) | 19/02/1990 | Farmacêutico e empresário, atualmente trabalha exclusivamente como farmacêutico. Proativo, agitado e carismático, gosta de desafios e de animes, especialmente Naruto. É o intérprete de Libras da turma. Ele e o namorado Thales moram juntos. |
| Ju | 08/04/1986 | Farmacêutica, romântica, fã de brega e de abraços. A turma a considera a mais fofa do grupo. Adora cachorros e tem quatro bulldogs. Digita tão rápido que os amigos às vezes precisam decifrar a mensagem. Namorada do PH. |
| Gabriel (Gabis) | 08/04/1990 | Psicólogo, gay, irreverente, divertido e sarcástico. Gosta de ler, jogar cartas e usar memes da Patixa Teló, sua grande fixação. |
| Thales | 16/05/1994 | Baiano, surdo, formado em design gráfico. Gosta de artes e é brincalhão. Mora com o namorado Joaquim. O estúdio de design recebe o enigma em Libras. |
| Alan | 20/05/1990 | Farmacêutico, faz monitorias e trabalha com venda de fármacos. Animado, viaja bastante e está sempre nos happy hours. Fã de Taylor Swift e de Pokémon, tem tatuagens do Mew. O perfil recorrente dos namorados lembra Renato Russo. |
| PH | 05/06/1985 | Formado em Biologia, há cinco anos trabalha em TI como DevOps/SRE. Criador do projeto, pai do Aldebaran e namorado da Ju. Comunicativo, falador e irreverente, leva uma vida um pouco nômade. Gosta de cervejas, natureza, artes, viagens, leitura e temas nerds. |
| Janaína (Jana) | 01/07/1993 | Trabalha com radiologia e radioterapia. Gosta de viagens e maquiagem. Namorada do Genis. O apelido “Jamaica” virou meme quando Ju digitou errado o nome dela. |
| Airton | 03/11/1970 | Juiz, gosta de conversar sobre muitos assuntos. PH vai complementar o perfil. |
| Manu | 06/11/1990 | Psicóloga, sarcástica, ama gatos, viaja muito e gosta de karaokê e funk. Está à procura de alguém legal para amar. A intolerância à lactose e o hábito de localizar o banheiro inspiram uma brincadeira opcional. |
| Genilson (Genis) | 01/12/1991 | Farmacêutico, trabalha com pesquisas farmacêuticas. Competitivo, gosta de academia, esportes, aventuras e viagens. Subiu a Montanha Colorida no Peru com PH. Adora comprar lembrancinhas e namora Jana. |
| Lucas | 27/12/1997 | Advogado em Porto Velho (RO) e presidente da torcida do Porto Velho. Atencioso e ligado a colecionismo, especialmente camisas de futebol. Gosta de aquarismo. PH o descreve como “sobrinho filho”. |

**Aldebaran**, filho do PH, tem sete anos e será o mascote vestido de Papai Noel, conforme a foto recebida. Aparece para dar dicas e explicar piadas internas por escrito. Participa da cena final e não tem minigame próprio.

## Variações de rodada e peças reutilizáveis

**Código da Ju.** O balão e os botões usam texto editável. Reaproveitar o bulldog, os retratos e a moldura; variar os objetos e recados. Ju faz bijuterias em 3D para vender e costuma compartilhar links de afiliados. O episódio de “Jamaica” entra como descoberta opcional.

**Missão do Joa.** Sugestão de desafio visual inspirado no treino de anime: observar o percurso que passa por três símbolos e tocar neles na mesma ordem para levar um pergaminho ao destino. O caminho ganha um símbolo por rodada. A iniciativa e o gosto do Joa por desafios dão identidade à fase.

**Detalhes escondidos.** Cada mundo tem uma interação opcional descrita abaixo. O jogador pode avançar mesmo sem encontrá-la.

## Prêmio coletivo na mesa de bar

O prêmio final será uma foto da turma reinterpretada em pixel art, com os 13 adultos e Aldebaran de Papai Noel reunidos à mesa de bar. No alto, um único letreiro neon com o texto **Feliz 2026**. Para manter os rostos legíveis, distribuir os personagens em dois planos e associar um detalhe pequeno a cada um, na roupa, na mão ou no lugar à mesa. Evitar concentrar os objetos no centro. Montar fundo, letreiro, personagens e objetos em camadas reutilizáveis e exportar a composição final para compartilhar. Usar os retratos do elenco como referências de semelhança.

## Segundo lote de fotos de referência

Ordem informada por PH: PH, Genis, Vicente, Alan, Aldebaran, Alan, Gabriel, Airton e Jana. As fotos 4 e 6 representam o mesmo Alan. As nove referências complementam o primeiro lote com oito retratos individuais, incluindo o mascote Aldebaran de Papai Noel. O pacote reúne os 14 retratos em WebP com transparência.

## Proposta atual de jogabilidade

O mês e o dia do aniversário posicionam cada mundo no mapa. Ju e Gabis dividem uma parada com duas portas, visitáveis em qualquer ordem. Meses sem aniversários passam na paisagem. O ano de nascimento orienta só a arte, por exemplo um rádio de botões para Airton (1970) ou uma moldura de álbum noventista para Lucas (1997).

Uma tela e uma rodada por pessoa. Meta de 15 a 25 segundos por fase, com 5 a 8 minutos estimados para o percurso com transições. O tempo é uma meta de design, sem contagem regressiva obrigatória. A votação é opcional e fica fora dessa estimativa. Todas as pistas são visuais. Toques também permitem selecionar e posicionar peças. Após um erro, manter o progresso e oferecer dica do Aldebaran. Textos e imagens de rodada são reaproveitáveis. Validar a pista em Libras e definir com Gabis a reação favorita antes de fechar o conteúdo.

| Aniversário | Mundo | O que o jogador faz |
|---|---|---|
| 25/01 · Juju | Coração de argila | Junta as duas metades de um coração e escolhe um carimbo. A marca escolhida aparece na peça pronta. |
| 26/01 · Vicente | O olho do restaurador | Na bancada do Cariri, compare o azulejo com o original. Gire a peça invertida e alinhe o friso. Vicente abre a caderneta e começa a contar, em detalhes, como percebeu o desvio. |
| 19/02 · Joa | Treino do pergaminho | Observa três símbolos acenderem e toca neles na mesma ordem. Pode rever a sequência. |
| 08/04 · Ju | Código da Ju | Decifre um recado digitado às pressas e toque no objeto mencionado. Sortear um recado curto sobre bijuteria 3D, link de afiliada ou os quatro bulldogs. Exemplos inventados para testar: “olha o bricno q eu fiz” e “cupmo no likn”. A recompensa é o abraço dos quatro cães. |
| 08/04 · Gabis | A carta da Patixa | Lê uma situação do grupo e joga uma de três cartas de reação da Patixa. Gabis revela a favorita dele. Qualquer escolha completa a fase. |
| 16/05 · Thales | O cartaz secreto | Vê uma pista curta em Libras e escolhe qual dos três cartazes do estúdio ela descreve. Pode rever o vídeo ou pedir uma dica visual. |
| 20/05 · Alan | Radar do Alan | Abre pistas em três fichas colecionáveis de pretendentes fictícios e palpita em quem Alan daria match. O verso revela o tipo de sempre. |
| 05/06 · PH | Catálogo de espécies do PH | Toque em três bichos ou plantas para preencher o caderno. Cada toque, inclusive repetido, faz PH inventar um nome. Cada toque na garrafa de vódica anima PH e aumenta o exagero do próximo nome. O gerador combina palavras para continuar variando. |
| 01/07 · Jana | Nécessaire de viagem | Vê dois itens de maquiagem numa lista e os coloca na nécessaire entre quatro itens abertos na mala. |
| 03/11 · Airton | Tribunal do Boteco | Airton julga um caso fictício. Leia a acusação, vire uma prova e escolha o veredito. Exemplo: acusam alguém de pegar a última batata, mas a foto mostra que ela continua debaixo do guardanapo. Ao bater o martelo, aparece a sentença escolhida. |
| 06/11 · Manu | Qual é o funk? | Um trecho curto, uma pista ilustrada sobre o clipe ou a história da faixa e três títulos aparecem juntos. O jogador escolhe o nome. Se errar, Manu diz “Sua Rapariga”, com a frase em balão sincronizado, e deixa tentar de novo. Definir as faixas e testar cada pista no mudo antes de fechar a rodada. |
| 01/12 · Genis | Subida no Peru | Traça uma trilha curta entre três marcos da Montanha Colorida, passando pela lembrancinha antes do cume. O tempo rende um recorde opcional. |
| 27/12 · Lucas | De quem é esse escudo? | Encaixe escudos reais nas camisas correspondentes de Ceará, Fortaleza e Porto Velho. Arraste ou toque no escudo e depois na camisa. A cada erro, aparece a camisa do Ceará e o jogador pode tentar de novo. Ao completar as três camisas, aparece a bandeira do Fortaleza. Se errar uma associação, aparece a camisa do Ceará. |

## Surpresas opcionais de cada mundo

| Mundo | Onde tocar e o que acontece |
|---|---|
| Juju | No verso do coração pronto aparecem três marcas de patas na argila. |
| Vicente | Abra a bolsa junto à bancada. Dentro está a luva térmica da Stella para garrafa de 600 ml. Vicente fica com ela: ele não devolve. |
| Joa | Desenrole a ponta do pergaminho depois do treino. Há um vale-lámen no rodapé. |
| Ju | Toque no corretor do teclado. Ele sugere “Jamaica” e o retrato da Jana espia por cima do chat. |
| Gabis | Vire o baralho. O verso da última carta esconde mais uma reação da Patixa. |
| Thales | Toque nas marcas de registro do cartaz. As camadas de tinta se alinham e revelam uma carinha brincalhona. |
| Alan | Toque na tatuagem de Mew. Aparece uma ficha rara de pretendente com o mesmo perfil das outras. |
| PH | A garrafa de vódica muda a expressão de PH e o vocabulário do catálogo a cada toque. Exemplo para uma samambaia: *Samambaia fortalezensis*, depois *Samambaia saideirensis* e *Samambaia saideirensis var. chamouberensis*. |
| Jana | Abra o bolso lateral da mala. A etiqueta da bagagem diz “Jamaica”, escrita pela Ju. |
| Airton | Vire o porta-copos. No verso alguém escreveu “Cabe recurso até a próxima rodada”. |
| Manu | Toque na placa do banheiro. Manu responde em balão: “Já conferi. Pode reservar.” |
| Genis | Abra a mochila no cume. Até a lembrancinha ganhou uma miniatura de lembrança. |
| Lucas | Na comemoração final, tocar na bandeira do Fortaleza revela o comentário do Lucas: “Maioria na mesa vocês têm. Na minha camisa, quem manda sou eu!” |

Som, música e falas podem acompanhar todas as fases. Pistas, piadas e resultados têm equivalente visual simultâneo. Na fase musical, a pista visual precisa distinguir a faixa entre os três títulos mesmo com o volume zerado; a animação do ritmo por si só não basta.

## Pins de conclusão e prévia dos cenários (03/12/2026)

A prévia HTML/CSS/JavaScript em `Cenarios` organiza os mundos por mês de aniversário e reusa fundos e peças de um atlas. O ano de nascimento orienta os elementos visuais de cada mundo. Retratos, fundos e objetos ficam em arquivos independentes; não há imagem fixa com personagem composto dentro de um card.

A luva térmica branca da Stella, com faixa vermelha, é uma peça independente no mundo do Vicente. O detalhe é uma bolsa com a luva dentro: Vicente fica com ela e não devolve. No mundo do Lucas, as referências enviadas de Ceará, Fortaleza e Porto Velho aparecem junto das camisas; o pinscher marrom e gordinho fica como easter egg.

Cada minigame concede um pin de bronze, prata ou ouro conforme o resultado. O card final monta todos os pins conquistados em uma arte com “Feliz 2026”, exportável em PNG para baixar e compartilhar no WhatsApp. Na prévia atual, a exploração dos pontos interativos ilustra a atribuição de bronze, prata e ouro; as regras finais de desempenho serão ligadas a cada minigame quando sua jogabilidade estiver definida.
