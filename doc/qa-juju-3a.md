# CABARÉ — Implementação e revisão do 3A

Escopo limitado a **Coração de argila**. Vicente participa da visita opcional à Juju. A oficina da parada do Vicente continua como tarefa futura.

## Pausa dos minijogos

O build atual usa `jujuChallengesEnabled = false` em `script.js`. Os desafios dos nomes e da alça, o placar e a concessão de novos pins estão desativados. A sequência da fantasma segue automaticamente após a geladeira vibrar. A fachada registra a visita pelo fluxo normal e a passagem para o Vicente fica disponível desde a chegada. Escolhas e conquistas antigas continuam no save.

No Chromium, `juju-paused` (844 × 390) e `juju-paused-desktop` (1366 × 768) passaram com visita, fala da fantasma, ida e volta ao Vicente e recuperação de um save parcial. Passaram também `ux-landscape`, a suíte `logic` e `python3 tools/build.py dist`. A captura em paisagem foi inspecionada. Em uma cópia temporária com os desafios reativados, o caso `portrait` abriu o desafio da Janja, gravou uma resposta e manteve o diálogo durante a rotação. Aparelhos físicos **NÃO VERIFICADOS**.

## Revisão do 3A com os minijogos em pausa

Em 11 de dezembro de 2026, na `dev`, a inspeção em 844 × 390 mostrou o pai encoberto pela mãe no trajeto da geladeira. A ida e a corrida agora usam uma faixa dianteira da calçada. Na volta, ele toma posição à esquerda antes do abraço. As folhas de caminhada, as poses dos pais e os sprites dos avatares foram reutilizados. `game/juju-family.mjs` e `style.css` ajustam o percurso e a profundidade. `index.html` e `script.js` atualizam as URLs desses recursos. `tests/juju-browser.mjs` mede a posição dos pés em relação à calçada e permite exercitar a narrativa com os desafios pausados.

| Requisito | Resultado | Evidência |
|---|---|---|
| Composição da Juju | PASSOU | Inspeção em paisagem da fachada, janela da Janja, seis cães agrupados, varal, cavaletes, geladeira de perfil, dança e avião. |
| Movimento e profundidade do pai | PASSOU | Pés dentro da calçada nos instantes medidos durante a ida e a volta. [Corrida em paisagem](evidencias/juju-3a/pai-calcada.png) |
| Fantasma, abraço e retorno à dança | PASSOU | `juju` verificou balão, close, abraço de aproximadamente seis segundos, dança final e rotação durante a fala. `flight` e `hug` verificaram a saída e a limpeza dos efeitos na revisita. [Abraço em paisagem](evidencias/juju-3a/abraco.png) |
| Vicente visitante | PASSOU | `vicente` verificou o encontro na roda, o registro do easter egg e a reação da Juju NPC. Com Juju jogável, o teste conferiu a ausência da duplicata na roda. |
| Controles, movimento reduzido e progresso | PASSOU | `reduced`, `ux-landscape` e `juju-paused-desktop` passaram. `juju` percorreu os 13 trechos e recuperou a partida. `logic` passou. |
| Nomeação, alça e pin em gameplay | ADIADOS | O QA do fluxo ativo valida a cena sem esses desafios. A lógica continua na suíte `logic`. |
| Revisão fotográfica e aparelhos físicos | NÃO VERIFICADO | A revisão comparou os sprites já existentes com as capturas do jogo. Nenhuma aparência foi redesenhada. Desktop, celular e rotação foram emulados no Chromium. |

Comandos executados após servir o build por HTTP local. A suíte `logic` foi servida a partir da raiz do repositório.

```sh
python3 tools/build.py dist
for modo in juju vicente reduced flight hug ux-landscape juju-paused-desktop; do
  CABARE_QA_STORY_ONLY=1 CABARE_QA_ROTATE=1 node tests/juju-browser.mjs "$modo"
done
node tests/juju-browser.mjs logic
```

### Skills utilizadas

- [pixel-art-scenarios](../.agents/skills/pixel-art-scenarios/SKILL.md), lida no repositório e aplicada à inspeção de camadas, calçada, cenário e oclusão em 844 × 390.
- [character-animation](../.agents/skills/character-animation/SKILL.md), lida no repositório com a referência técnica da Juju e aplicada à comparação dos sprites existentes com a execução. Foram inspecionados `juju-caminhada.webp`, `juju-aceno-v2.webp`, `vicente-andar.webp` e as poses oficiais da família. Comparação fotográfica **NÃO VERIFICADA**.
- [game-qa](../.agents/skills/game-qa/SKILL.md), lida no repositório e aplicada aos testes com HTTP local, capturas de navegador, interrupção, revisita, movimento reduzido e recuperação de save. Aparelhos físicos **NÃO VERIFICADOS**.

Resultado para a fila de cenas. **Sim, o escopo narrativo e de navegação da Juju está validado para seguir ao Vicente quando solicitado.** Os minijogos seguem adiados conforme a decisão mais recente.

## Comportamento entregue

Registro da versão com os minijogos ativos.

- O título e os controles da parada aparecem ao chegar, acima do cenário. A fachada, o varal, a mureta, o céu e o mar aprovados foram preservados. Dois cavaletes reutilizam as obras autorais do coração e das asas. O avião com a faixa “Tupperware” faz uma passagem por ingresso.
- A Janja mantém o apoio da pata na janela e troca de roupa durante o diálogo. O desafio usa seis pelagens a partir do mesmo sprite-base. Os nomes **Pipoca, Paçoca, Bolota, Amora, Thor e Farofa são fictícios e provisórios**.
- A geladeira vibra, para fechada e aguarda o diálogo com o pai. Caixa de ferramentas e a imagem provisória de Nossa Senhora Aparecida descontam um ponto cada. A galinha se ergue e revela a alça entre os ovos. Depois da entrega, o pai anda pela calçada, instala a alça e abre a porta de perfil.
- A fantasma aparece com “BUUU!”, faz a pergunta original, reclama e voa para a câmera. A dança volta com a geladeira aberta. A Juju jogável abraça os pais somente nesse perfil. O save guarda que a fantasma apareceu a partir da primeira revelação. Sair depois desse ponto resolve a encenação na revisita, com a porta aberta e a dança retomada.
- Com outro avatar, Juju aparece na roda. Com Vicente, o jogador pode escolher **Modelar juntos**. O easter egg tem barro e pote entortado, sem alterar pontuação. A cena usa as poses e os balões do jogo e nenhum áudio musical novo.
- O total vai de 1 a 9. O save existente registra escolhas e a conquista do pin. Bronze abrange 1–3, prata 4–6 e ouro 7–9. A seta libera após os dois desafios. Em endereço de loopback, `?qa=juju` habilita o botão de teste que troca de trecho sem gravar progresso dessa transição.

## Arquivos e recursos

| Arquivo | Responsabilidade |
|---|---|
| `game/juju-family.mjs` | Palco, diálogos da família, percursos, sequência da fantasma e retomada da dança |
| `game/juju-challenges.mjs`, `game/juju-dialogue.mjs` | Regras, pontuação, escolhas persistidas, imagens e apresentação das rodadas |
| `game/juju-atelier.mjs` | Cavaletes, avião, roda, reação e modelagem com Vicente |
| `index.html`, `script.js`, `style.css` | Marca CABARÉ, integração com o mapa, trava de saída, HUD, diálogo e camadas |
| `tools/runtime-assets.txt`, `assets/npcs/juju-family/` | Manifesto e dez WebP novos descritos abaixo |
| `tests/browser.html`, `tests/logic.mjs`, `tests/juju-browser.mjs` | Regressão de lógica e roteiro de navegador |
| `README.md`, `doc/qa-juju-3a.md` | Acesso e revisão |

A Juju jogável continua usando `assets/jogadores/juju-caminhada.webp` e `assets/jogadores/juju-aceno-v2.webp`. Vicente jogável continua usando `assets/jogadores/vicente-andar.webp`. Os pais, seis cães do pátio, dois retratos da janela e a fantasma continuam usando os sprites já existentes. A sequência dos pais troca de quadros reais e o gesto do pai no diálogo reaproveita dois sprites de reação e alcance.

Os WebP novos em `assets/npcs/juju-family/` vieram do ImageGen integrado, com recorte e conversão para as dimensões de uso. A referência visual fornecida à ferramenta foram **sprites do jogo**, com exceção das ilustrações de objetos, produzidas a partir do texto. As fotografias ficam locais.

- `dogs/janja-roupinha.webp` usa o mesmo quadro de 64 × 56 e a mesma pose da Janja. O pedido foi acrescentar uma roupa rosa com gola clara e laço mantendo orelhas, focinho e apoio da pata.
- `props/{galinha,galinha-alca,caixa,aparecida}.webp` usa ícones de 80 × 80. O pedido foi desenhar os dois quadros do ninho, a caixa vermelha e uma pequena imagem devocional com manto azul e dourado.
- `props/{oleiro-1,oleiro-2,oleiro-susto,oleiro-ombros,oleiro-vicente}.webp` usa quadros de 100 × 84. Os pedidos usaram o sprite aprovado da Juju, com cabelo ondulado, brinco verde, blusa de arco-íris e rosto sem pinta. A roda tem duas poses de modelagem, um quadro de susto e um de ombros. Para a pose compartilhada, o sprite aprovado do Vicente orientou cabelo, barba, jaqueta e camiseta. A bermuda da pose compartilhada segue o figurino autorizado em planejamento e **não altera a folha jogável**.

## Skills utilizadas

Todos os arquivos abaixo foram consultados localmente no workspace.

| Skill e caminho | Aplicação |
|---|---|
| `.agents/skills/pixel-art-scenarios/SKILL.md` | Cenário existente preservado, cavaletes, zonas dos cães, calçada e revisão das capturas |
| `.agents/skills/character-animation/SKILL.md` | Identidade de sprite, apoio dos pés, quadros de dança e roda, gestos e interrupção |
| `.agents/skills/game-viewport-ui/SKILL.md` | HUD fora da arte, alvos de toque, orientação, camada da fantasma e encaixe do diálogo |
| `.agents/skills/game-qa/SKILL.md` | HTTP, Chromium, testes de condições, navegação, persistência, toque, teclado e capturas |
| `.agents/skills/character-animation/references/juju-movimento.md` | Consulta visual da caminhada, aceno e direção dos quadros no controlador `game/body-animation.mjs` |
| `.agents/skills/character-animation/references/fotos-locais.md` | Conferência local dos apontamentos e preservação da privacidade. O confronto facial permanece pendente |

## Como repetir os testes

Para testar a aplicação que seria publicada, sirva a saída estática. Para `tests/browser.html`, sirva o repositório em uma porta separada e abra apenas a URL de teste local.

```sh
python3 tools/build.py /tmp/cabare-3a-dist-verified
python3 -m http.server 8123 --bind 127.0.0.1 --directory /tmp/cabare-3a-dist-verified
python3 -m http.server 8124 --bind 127.0.0.1
```

Rode as duas últimas linhas em terminais separados. O roteiro usa Node 22+ e Chromium local, com emulação via DevTools. `CABARE_QA_CHROME` pode apontar para o executável disponível. O modo `release` usa um redirecionamento de hostname apenas dentro do navegador, para verificar o botão de QA em endereço que não seja loopback.

```sh
CABARE_URL=http://127.0.0.1:8124 node tests/juju-browser.mjs logic
export CABARE_URL=http://127.0.0.1:8123
export CABARE_QA_DIR=/tmp/cabare-3a-qa/verified
for modo in juju vicente common reduced flight hug skip release portrait; do
  node tests/juju-browser.mjs "$modo"
done
```

O executor desta revisão usou Chromium 131.0.6778.204 em `/tmp/cabare-3a-browser/`, com as dependências extraídas localmente. As capturas dos sprites mostram exclusivamente o jogo em execução.

## Evidências e resultados

As sessões jogáveis usaram Chromium servido por HTTP, escala 1 e movimento normal, exceto no modo `reduced`. O build produziu 179 arquivos. Os dez WebP novos somam 67.636 bytes. Uma amostra headless de um segundo em 844 × 390 registrou 61 callbacks de quadro e 252.296 bytes transferidos para imagens da família, contando cabeçalhos da amostra. A cadência do navegador headless não mede FPS em aparelho físico.

| Requisito | Resultado | Evidência |
|---|---|---|
| Seis rodadas, três opções, revelação, pontuação e clique repetido | Passou | `logic` cobriu 35 combinações, totais de 1 a 9 e recuperação das respostas. `juju` percorreu as seis rodadas por toque e `common` por teclado e mouse |
| Alça perdida, objetos proibidos novamente e pontuação | Passou | Os dois erros e a galinha foram escolhidos na interface. A suíte lógica cobriu ambas as ordens de erro e o acerto na primeira e segunda tentativas |
| Geladeira, percurso do pai e susto | Passou em emulação | `juju-pai-na-calcada.png`, `juju-fantasma.png`, `juju-corrida.png` e `juju-close.png`. Revisão do ponto dos pés e do balão no interior do palco |
| Progressão e persistência | Passou | Pin de ouro e bronze no navegador. Faixas de bronze, prata e ouro na lógica. Percurso pelos 13 trechos, revisita, restauração após recarregar e ausência do botão QA fora de loopback |
| Janja, varal, cavaletes, cachorros e avião | Passou em emulação | `juju-danca.png`, `juju-janja-roupinha.png`, `juju-filhote.png`, `juju-aviao.png` em 844 × 390. Hud externo libera o varal e os cães saem da rota do pai |
| Roda e avatares condicionais | Passou em emulação | `vicente-oleiro.png`, `vicente-romance.png` e `vicente-oleiro-ombros.png`. Sem NPC duplicada para a Juju jogável. Romance salvo sem pontos |
| Acessibilidade em emulação | Passou | Toque, teclado, texto para canto e susto, foco modal, Escape bloqueado durante a alça, orientação em 390 × 844 e troca para 844 × 390 sem reiniciar o diálogo |
| Movimento reduzido e saídas durante voo ou abraço | Passou em emulação | Modos `reduced`, `flight` e `hug`. Limpeza do close, liberação do avatar e retomada da dança na revisita. O abraço completo durou cerca de seis segundos no modo `juju` |
| Fidelidade de animação aos sprites do jogo | Inspeção visual em emulação | A roda mantém cabelo ondulado, brinco, arco-íris e face sem pinta da Juju. A pose de Vicente mantém cabelo encaracolado, jaqueta escura e camiseta azul. As folhas oficiais de caminhada e aceno permanecem sem alterações |
| Confronto com as fotografias privadas | **REFERÊNCIA FOTOGRÁFICA NÃO VERIFICADA** | Os caminhos do manifesto local de Juju e Vicente não resolvem como escritos. As fotos foram localizadas nas pastas individuais, mas não foram abertas nas ferramentas de captura ou enviadas a serviços. Comparação facial com as fotos pendente |
| Android Chrome e iPhone Safari em aparelho físico | **NÃO VERIFICADO** | Esta revisão usou navegador headless com toque e rotação emulados |

As capturas geradas estão em `/tmp/cabare-3a-qa/verified/` e `/tmp/cabare-3a-qa/tested/`. Os logs por modo estão no diretório pai. Os arquivos são evidências locais. O pacote estático exclui `references/`, `References/` e `SPRITS/`.

**Aprovação para seguir ao Vicente: não.** O confronto facial local continua como condição de aprovação do 3A.
