# Prêmios e votação

## Mecânicas da votação em consideração
- **Balões.** Os nomes sobem em balões. A pessoa mira e solta a flecha. Se errar, pode tentar de novo. Ao estourar um balão, pode confirmar ou corrigir a escolha.
- **Martelo de circo.** Pra cada categoria, a pessoa avalia cada participante. Segura com o mouse ou o dedo pra subir o medidor e solta em **Pouco**, **Médio** ou **Muito**. No nível mais alto, o sino toca. Dá pra corrigir antes de avançar. A maior média na escala de 1 a 3 é uma opção de apuração.
- **Teste sugerido.** Experimentar duas categorias e quatro nomes fictícios pra sentir o ritmo do martelo antes de ampliar pras 16 perguntas.

## Card do prêmio
Na revelação, cada prêmio gera um card em PNG usando um template pronto. A mesma composição pode receber a foto escolhida, o nome do vencedor ou do grupo, o título do prêmio e o ano. Os cards individuais podem ser complementados por um card geral com a foto da turma. Um botão pra baixar a imagem basta pra primeira versão.

Exemplo de conteúdo para o template:

> Troféu da Galera · 2026\
> Mais viciado em café\
> [Foto]\
> [Nome da pessoa vencedora]

Pra manter leve, a primeira versão pode ter um layout-base e variar a cor e o ícone por categoria. HTML, CSS e JavaScript são a base sugerida. O card pode ser montado no navegador com Canvas e exportado como PNG. Firebase Hosting com um subdomínio próprio e Firestore para os votos são opções já discutidas.

## Categorias do formulário
Mais atrasado, Mais fofoqueiro, Mais tagarela, Mais estressado, Mais engraçado, Mais comilão, Mais fitness, Mais elegante, Mais reclamão, Mais dramático, Mais debochado, Mais viciado em café, Mais prestativo, Mais organizado, Revelação do ano e Personalidade do ano.

## Prêmio coletivo na mesa de bar
O prêmio final será uma foto da turma reinterpretada em pixel art, com os 13 adultos e Aldebaran de Papai Noel reunidos à mesa de bar. No alto, um único letreiro neon com o texto **Feliz 2026**. Para manter os rostos legíveis, distribuir os personagens em dois planos e associar um detalhe pequeno a cada um, na roupa, na mão ou no lugar à mesa. Evitar concentrar os objetos no centro. Montar fundo, letreiro, personagens e objetos em camadas reutilizáveis e exportar a composição final para compartilhar. Usar os retratos do elenco como referências de semelhança.

## Pins de conclusão e prévia dos cenários (03/12/2026)
Uma prévia anterior de cenários (não presente neste repositório) organizava os mundos por mês de aniversário e reusa fundos e peças de um atlas. O ano de nascimento orienta os elementos visuais de cada mundo. Retratos, fundos e objetos ficam em arquivos independentes; não há imagem fixa com personagem composto dentro de um card.

A luva térmica branca da Stella, com faixa vermelha, é uma peça independente no mundo do Vicente. O detalhe é uma bolsa com a luva dentro: Vicente fica com ela e não devolve. No mundo do Lucas, as referências enviadas de Ceará, Fortaleza e Porto Velho aparecem junto das camisas; o pinscher marrom e gordinho fica como easter egg.

Cada minigame concede um pin de bronze, prata ou ouro conforme o resultado. O card final monta todos os pins conquistados em uma arte com “Feliz 2026”, exportável em PNG para baixar e compartilhar no WhatsApp. Naquela prévia, a exploração dos pontos interativos ilustra a atribuição de bronze, prata e ouro; as regras finais de desempenho serão ligadas a cada minigame quando sua jogabilidade estiver definida.
