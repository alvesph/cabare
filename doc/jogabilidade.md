# Jogabilidade e mundos

## Ideias iniciais de minijogos
**O Enigma do Thales.** Na parada do Thales, a turma precisa decifrar uma pista em Libras. Sugestão pra primeira rodada: mostrar um vídeo curto em que alguém sinaliza uma pista sobre uma lembrança do grupo. A pessoa pode rever o vídeo e escolher entre três respostas. Depois do acerto, aparece a pista em português e a próxima parada é liberada. O enigma e a gravação ficam a definir com alguém fluente em Libras.

**Responde com a Patixa.** Uma conversa fictícia para na hora da resposta. Entre três memes da Patixa que costumam circular na turma, o jogador tenta prever qual foi escolhido para aquela situação por quem montou a rodada. Depois do palpite, o meme aparece na conversa. Três rodadas com imagens estáticas já permitem testar a ideia.

**O Radar do Alan.** Em cada rodada aparecem três pretendentes fictícios. O jogador abre uma pista de cada perfil e tenta prever em quem o Alan daria match. Depois de cada término, aparecem novos rostos e novas pistas que apontam para o mesmo tipo. Os traços do perfil ainda serão definidos pela turma.

**Duelo de luta.** Alternativa inicial para a Patixa, em aberto.

Duelo de fliperama 2D com a Patixa, inspirado nos jogos de luta dos anos 90. Para uma primeira versão em JavaScript e Canvas, a proposta é usar um cenário fixo, um adversário automático, ataque e defesa por toque e um único round curto.

## Escolha de personagem
Depois de tocar em “Jogar”, aparece uma tela inspirada na seleção de personagens de Mortal Kombat. Os retratos da turma em pixel art ficam lado a lado em uma grade, cada um no seu quadrado.

Proposta de interação: tocar num retrato ou usar as setas do teclado move a moldura de seleção. O nome e o retrato ampliado mostram quem está selecionado, mesmo com o som desligado. Ao confirmar, o jogador entra no mapa com aquele avatar.

## Percurso do ano
Ao entrar, cada participante escolhe o próprio avatar. Um mapa original em pixel art representa o início, o meio e o fim do ano. Cada parada tem uma caixa-surpresa que abre o minijogo de alguém da turma. Vencer o desafio libera a próxima parada. No fim do percurso, o jogador recebe seu troféu de conclusão.

Para a primeira versão, o jogador toca na parada liberada e o avatar caminha automaticamente pelo trajeto. Cada minijogo carrega ao abrir. O Firebase Hosting pode servir os arquivos em um subdomínio próprio. O navegador pode guardar o avanço naquele aparelho, e o Firestore pode reunir os votos da turma.

## Mundos da turma e personagens do mapa

Cada fachada ocupa sua própria cena. A posição alterna entre direita e esquerda, deixando espaço no lado oposto para novos objetos e ações.
Cada minijogo acontece no mundo da pessoa homenageada. O percurso usa uma cidade noturna em pixel art inspirada em Fortaleza, Ceará, nas cores do CABARÉ, com ruas e luzes de fliperama. Cada minigame aparece como um estabelecimento independente com uma placa com o nome do jogo; o mapa não usa trajeto tracejado. As três primeiras propostas de cenário são o ateliê da Juju, com argila, desenhos e referências de tatuagem, o estúdio de design gráfico do Thales, onde acontece o enigma em Libras, e o palco do Alan, com referências a Taylor Swift e à coleção de criaturas de Pokémon. O percurso segue o calendário de aniversários abaixo.

Uma folha de sprites serve de modelo para a caminhada. Cada personagem terá cabeça própria baseada na foto, com rosto e cabelo em pixel art de frente, de perfil e de costas. Roupa e silhueta podem variar. Reaproveitar a sequência de animação em quatro direções, com uma pose parada e dois passos por direção. Alinhar os pés na grade antes de usar os quadros no jogo.

## Variações de rodada e peças reutilizáveis
**Código da Ju.** O balão e os botões usam texto editável. Reaproveitar o bulldog, os retratos e a moldura; variar os objetos e recados. Ju faz bijuterias em 3D para vender e costuma compartilhar links de afiliados. O episódio de “Jamaica” entra como descoberta opcional.

**Missão do Joa.** Sugestão de desafio visual inspirado no treino de anime: observar o percurso que passa por três símbolos e tocar neles na mesma ordem para levar um pergaminho ao destino. O caminho ganha um símbolo por rodada. A iniciativa e o gosto do Joa por desafios dão identidade à fase.

**Detalhes escondidos.** Cada mundo tem uma interação opcional descrita abaixo. O jogador pode avançar mesmo sem encontrá-la.

## Proposta atual de jogabilidade
O mês e o dia do aniversário posicionam cada mundo no mapa. Ju e Gabis fazem aniversário em 08/04 e têm paradas separadas, com distância entre elas no mapa. Meses sem aniversários passam na paisagem. O ano de nascimento orienta só a arte, por exemplo um rádio de botões para Airton (1970) ou uma moldura de álbum noventista para Lucas (1997).

Uma tela e uma rodada por pessoa. Meta de 15 a 25 segundos por fase, com 5 a 8 minutos estimados para o percurso com transições. O tempo é uma meta de design, sem contagem regressiva obrigatória. A votação é opcional e fica fora dessa estimativa. Todas as pistas são visuais. Toques também permitem selecionar e posicionar peças. Após um erro, manter o progresso e oferecer uma dica visual. Textos e imagens de rodada são reaproveitáveis. Validar a pista em Libras e definir com Gabis a reação favorita antes de fechar o conteúdo.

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

## Prévia atual do mapa

A cidade está dividida em 13 cenários, com uma parada por trecho. PH fica no fim do percurso, após as demais pessoas. Nesta prévia, a visita é registrada ao chegar à fachada e abrir sua apresentação. Durante os testes, todas as quadras ficam disponíveis por meio dos botões de navegação, independentemente das visitas registradas. O avatar atravessa pela direita e entra na nova quadra pela esquerda. É possível voltar e revisitar paradas. Os minigames e a mecânica do boss entram em etapas futuras.


## Partida e piloto narrativo

O progresso fica no navegador. **Continuar partida** recupera a cena e as visitas. **Nova partida** pede confirmação e começa de novo. O episódio provisório da Ju diferencia a visita da própria Ju, de PH e de outro personagem. A decisão altera o desfecho apresentado na hora e nas revisitas. O ronco, a recepção dos bulldogs, os corações e a animação do Aldebaran permanecem disponíveis.

Com Alan, **Lançar orbe** ou Espaço aciona a captura opcional quando um pedestre está ao alcance. Alan prepara o braço, a orbe viaja, captura, balança três vezes e libera o pedestre. A exploração pode continuar sem usar a ação.

Os trechos usam combinações de piso, nuvens, horizonte e cores próprias. A fachada, a perspectiva e a linha da calçada são compartilhadas com o sistema de movimentação e ações existente.
