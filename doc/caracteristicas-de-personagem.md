# O CABARÉ — características e ações dos personagens

Use este documento como referência para escrever falas, criar sprites e implementar ações. Os identificadores correspondem aos arquivos de retrato. As fichas pessoais ficam em [Elenco e perfis](elenco.md).

## Alan (`alan`)

- O gosto por Pokémon inspira o orbe de captura. Três pedestres originais remetem ao visual do rock brasileiro dos anos 1980. Cada um tem rosto, silhueta e roupa próprios.
- Os pedestres cruzam apenas o trecho da fachada do Alan. Eles alternam passagens individuais e encontros em que os três param e conversam antes de seguir. Com Alan no controle, a aproximação oferece a opção de captura. O jogador pode lançar a orbe pelo botão ou com Espaço.
- A orbe captura o pedestre, repousa na calçada e balança três vezes. O pedestre reaparece assustado e escapa correndo.

## Ju (`ju`)

- Visitar a casa de PH com Ju ou visitar a casa de Ju com PH libera corações e enche o medidor de afeto.
- Na rua, Ju vai abraçar os amigos da turma quando esses encontros forem adicionados. Ju diz “Só 30 segundos”, conta devagar e solta depois de três segundos.
- Ao chegar perto da janela, Ju diz “ti ti ti ti ti...” enquanto os quatro bulldogues cercam a personagem, dão pequenos pulos pedindo carinho e voltam à janela. O maior preto tem língua comprida, a branca menor leva uma folha na boca e a preta menor tem um olho mais arregalado.
- Manu interrompe com “Sai Rapariga!!!”. Ju recomeça a contagem, ainda mais devagar, e solta Manu cerca de três segundos após a interrupção.
- Ao perceber um cachorro próximo, Ju libera corações e diz “ti ti ti ti ti...”. Depois de dez segundos sem ação, deita e dorme onde parou. Acorda quando o jogador retoma o controle.
- Ao encontrar Aldebaran na praia do PH, Ju e Aldebaran se abraçam por dois segundos. Cada um usa a própria pose de abraço.

## PH (`ph`)

- Ao encontrar Aldebaran, PH sai da calçada para brincar com ele no castelo de areia. Depois, os dois entram no mar e voltam à areia. PH termina o encontro no ponto de onde saiu da calçada.

## Juju (`juju`)

- Visitar a fachada de Vicente libera corações e enche o medidor de afeto. Quando os amigos aparecerem em cena, o encontro também terá essa reação nos dois sentidos.
- Ao passar perto de suas duas cachorras na janela, Juju libera corações.

## Vicente (`vicente`)

- Visitar a fachada de Juju libera corações e enche o medidor de afeto. O encontro direto fica para quando os amigos entrarem nas cenas.
- A reação planejada para quando alguém provocar Vicente começa com “Nãoo...” e emenda uma história que continua ganhando detalhes. O jogador encerra o relato ao se afastar ou pelo botão do balão. No controle de Vicente, o botão de história permite testar a ação.
- Com Vicente no controle, o jogador pode pegar e exibir a luva da cerveja usando a arte existente da Stella.

## Aldebaran (`aldebaran`)

- Aldebaran aparece somente na cena do PH. Brinca e canta na praia. O encontro com Ju é um abraço mútuo. Com PH, o encontro inclui castelo de areia e banho de mar. Os outros personagens recebem um abraço ao chegar à fachada.

## Arte e continuidade

- Os três pedestres usam folhas de caminhada em `assets/npcs/`. A pose de Ju dormindo fica em `assets/jogadores/ju-sono.webp`.
- As reações e o medidor usam sprites do pacote `SPRITS/Hearts/`, copiados para `assets/interface/`.
- Para acrescentar ações, registre o personagem, o gatilho, a reação, as falas, quando a ação termina e as exceções que mudam o comportamento.
