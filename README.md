# CABARÉ

Prévia jogável da seleção de personagem e do mapa da turma.

## Executar e testar

Execute `python3 -m http.server 8000` na raiz e acesse [CABARÉ](http://localhost:8000/). O servidor HTTP é necessário para carregar os módulos ES e os episódios em JSON. Abra [os testes de lógica](http://localhost:8000/tests/browser.html) no mesmo servidor.

Use toque ou teclado. Tab alcança os controles, as setas percorrem os retratos e Enter ou Espaço ativa o controle em foco. Escolha o personagem e selecione **Ir para o mapa**. Com foco na calçada, Enter visita a fachada. Em **Coração de argila**, conclua os desafios da Janja e do pai para receber o pin e abrir o próximo trecho.

O jogo guarda personagem, cena, visitas, escolhas, eventos e easter eggs no navegador. Use **Continuar partida** ao voltar. **Nova partida** pede confirmação para reiniciar. Para apagar apenas os dados do jogo durante um teste, use a opção na interface.

### Episódio piloto

Visite a quarta fachada com Ju, PH e outro personagem em partidas separadas. Com Ju, os cães a recebem e ela decide entre fazer carinho ou deixar um recado. Com PH, Ju propõe ler o recado ou esperar. Com outro personagem, Ju dorme nas cadeiras e o jogador pode ler o bilhete ou deixá-la descansar. As falas provisórias têm consequências visíveis. A revisita mostra a consequência salva.

## Publicação

Execute `python3 tools/build.py dist` com um diretório de saída novo. Use essa pasta como raiz estática no Firebase Hosting. O manifesto inclui módulos, dados, assets ativos e licenças. A saída deixa de fora pranchas, PNGs originais e a pasta local `SPRITS`. A arquitetura, as medições e as orientações de extensão estão na [auditoria técnica](doc/auditoria-tecnica.md).

### Arte incorporada

- As nuvens e os reflexos usam camadas dos pacotes *Free Sky with Clouds Background Pixel Art Set* e *Ocean and Clouds Free Pixel Art Backgrounds*, da CraftPix. O mar e os reflexos foram recortados para a faixa de água do mapa. [Licença da CraftPix](https://craftpix.net/file-licenses/)
- O retriever usa oito quadros do *Pet Dogs Pack*, disponibilizado sob CC0. Os quadros foram recortados para a escala da calçada. [Licença local](assets/rua/pet-dogs/LICENSE.txt)
- Os letreiros usam **BoldPixels by YukiPixels**, sem alterações no arquivo WOFF2. [Fonte](https://yukipixels.itch.io/boldpixels) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

O mapa tem 13 trechos com uma fachada por cena, alternando entre direita e esquerda. Toque na fachada para descobrir o título do jogo. No trecho do Alan, os três pedestres alternam caminhadas e conversas. Com Alan, use **Lançar orbe** ou Espaço quando a opção aparecer.

Os cães e o gato que cruzam o mapa correm na areia. O jogador anda pela calçada com as setas ou o mouse. No celular, toque na calçada para escolher onde parar, ou no lado esquerdo ou direito do fundo para caminhar até a saída correspondente.

A orla alterna entre dia, entardecer e noite a cada 24 segundos. Clique no horário acima do mapa para adiantar a fase. Com movimento reduzido, use o botão para mudar o horário.

As portas abrem ao chegar a uma fachada e fecham ao voltar para a rua. Duas cadelas aparecem nas janelas da Juju, e o cão preto aparece na janela do Vicente.

As quatro portas com folhas novas seguem as referências das próprias fachadas. As outras abrem usando recortes da arte original. Os cães ficam nas janelas, mexem as orelhas e mostram «Au!» de vez em quando. Para ouvir, use **Latidos: sem som** nas cenas da Juju e do Vicente. [Latido CC0 de qubodup, a partir de uma gravação de Sadiquecat](https://freesound.org/people/qubodup/sounds/813116/).

Nove portas revelam interiores ilustrados para os respectivos jogos. Nas outras quatro, a abertura mostra o interior que já faz parte da fachada. Aldebaran aparece no último trecho, na cena do PH. Ele brinca com um castelo de areia e canta em balões de HQ. Quando encontra Ju, os dois se abraçam. Quando encontra PH, eles brincam na areia e entram no mar. Os outros personagens recebem um abraço ao chegar à fachada.

No trecho final, a faixa de areia fica atrás da calçada contínua. Com Ju selecionada, os quatro bulldogues a esperam na frente da fachada. O mais velho late e choraminga até ela chegar. Os quatro então cercam a Ju para pedir carinho. É possível ouvir pelo controle de latidos. [Áudio CC0 de _natiKatz](https://freesound.org/people/_natiKatz/sounds/530604/).
