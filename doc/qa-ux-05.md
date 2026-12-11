# CABARÉ — UX-05, boteco compacto

## Atualização visual — duas mesas no centro

A abertura atual tem apenas as duas mesas plásticas centrais, vermelha e amarela, com os copos. O ImageGen recebeu como referência as artes anteriores das mesas em cada orientação, com instrução para preservar o par e retirar cadeiras e bancos. Os fundos `turma-no-boteco.webp` e `turma-no-boteco-retrato.webp` foram substituídos por essas versões vazias. A composição com elenco abaixo fica como registro da UX‑05.

Foram inspecionadas as capturas em 1920 × 1080, 1366 × 768, 844 × 390 e 390 × 844. Os quatro casos de intro e a suíte de lógica passaram no Chromium. Novo Jogo, Continuar com save e o modal conservaram o comportamento anterior. O build gerou 185 arquivos. [Desktop](evidencias/ux-05/mesas-desktop.webp) · [Celular em retrato](evidencias/ux-05/mesas-retrato.webp).

## Plano de composição

A base anterior usa figuras em pé cortadas para caber atrás das mesas. A UX‑05 recompõe a sala com um plano contínuo de piso visível desde o fundo, móveis laterais e 13 sprites inteiros em três planos de profundidade. Os enquadramentos são independentes e proporcionais. As coordenadas abaixo são normalizadas, da esquerda para a direita e de cima para baixo, e indicam o apoio dos pés.

| Personagem | Paisagem (x, y) | Retrato (x, y) |
| --- | --- | --- |
| Airton | .28, .62 | .15, .53 |
| Jana | .39, .60 | .32, .55 |
| Juju | .50, .63 | .50, .56 |
| Alan | .61, .60 | .68, .55 |
| Vicente | .72, .62 | .85, .53 |
| Joaquim | .20, .71 | .16, .63 |
| Gabriel | .80, .71 | .84, .63 |
| Genis | .27, .78 | .19, .72 |
| Lucas | .73, .78 | .81, .72 |
| Manu | .18, .87 | .18, .82 |
| Ju | .82, .87 | .82, .82 |
| Thales | .31, .91 | .33, .88 |
| PH | .69, .91 | .67, .88 |

O grupo ocupa o miolo e avança pelas laterais, com os rostos mais ao centro acima do menu. O piso cobre toda a região dos pés. A mesa plástica fica à margem do grupo, com os pés apoiados no piso e o tampo na altura aproximada da cintura no mesmo plano de profundidade. O letreiro continua na área alta e os botões existentes ficam no centro.

## Implementação e fontes

- `assets/cenarios-e-atlas/turma-no-boteco.webp` e `assets/cenarios-e-atlas/turma-no-boteco-retrato.webp` foram recompostos em 836 × 471 e 426 × 923. O ImageGen integrado produziu somente a arquitetura e a mesa com base em `assets/cenarios-e-atlas/boteco.webp`. O prompt pediu interior raso, parede próxima, piso contínuo, uma mesa plástica amarela pequena na lateral, copos proporcionais, vitrine para a rua ao entardecer, azulejos verdes, luz âmbar e TV de tubo. Foram solicitadas versões 16:9 e 9:19,5, sem figuras humanas, cadeiras, marcas ou interface.
- Os 13 integrantes da tabela foram compostos localmente com a célula 0 de `assets/jogadores/<id>-andar.webp`, em escala proporcional. O contato dos pés usa o limite inferior opaco de cada célula e a sombra acompanha a sola. Os sprites de alguns integrantes estão espelhados integralmente para orientar a roda. Juju usa a célula em três quartos de `juju-andar.webp`, com o rosto mais aberto para a câmera.
- O ajuste final aproximou Jana, Juju e Alan do fundo no retrato para que o botão central deixe o rosto e o corpo visíveis. PH e Thales avançaram um pouco para ocupar a parte inferior. Em paisagem, Ju e Lucas foram ajustados no lado direito para manter as figuras afastadas da mesa e seus rostos legíveis.
- `style.css` ajusta apenas o ponto de recorte do fundo nas telas com proporção igual ou superior a 2:1. A mesa e os pés do primeiro plano ficam dentro do enquadramento de 844 × 390. O HTML, os scripts do menu e os saves são idênticos à base.

**BLOQUEADO: FALTA SPRITE FRONTAL OFICIAL DA JUJU.** Conferi os quadros de `juju-andar.webp`, `juju-caminhada.webp`, `juju-aceno.webp` e `juju-aceno-v2.webp` e as pranchas públicas. Há ângulos laterais e em três quartos. O quadro desta intro é três quartos e as cenas da seleção e do gameplay conservam a orientação anterior. **REFERÊNCIA FOTOGRÁFICA NÃO VERIFICADA.** Nenhuma foto privada foi usada.

## Capturas reais

As capturas abaixo foram feitas no Chromium 131 com as dimensões indicadas. A coluna Antes registra a revisão de profundidade da UX‑02, com os mesmos fundos confirmados por SHA-256 antes da troca. As capturas foram gravadas no repositório como WebP nas dimensões originais.

| Tela | Antes | Depois | Com save | Centro de Novo Jogo |
| --- | --- | --- | --- | --- |
| TV emulada 1920 × 1080 | [Antes](evidencias/ux-05/tv-antes.webp) | [Depois](evidencias/ux-05/tv-depois.webp) | [Com save](evidencias/ux-05/tv-com-save.webp) | (960, 540) |
| Desktop 1366 × 768 | [Antes](evidencias/ux-05/desktop-antes.webp) | [Depois](evidencias/ux-05/desktop-depois.webp) | [Com save](evidencias/ux-05/desktop-com-save.webp) | (683, 384) |
| Celular paisagem 844 × 390 | [Antes](evidencias/ux-05/landscape-antes.webp) | [Depois](evidencias/ux-05/landscape-depois.webp) | [Com save](evidencias/ux-05/landscape-com-save.webp) | (422, 195) |
| Celular retrato 390 × 844 | [Antes](evidencias/ux-05/portrait-antes.webp) | [Depois](evidencias/ux-05/portrait-depois.webp) | [Com save](evidencias/ux-05/portrait-com-save.webp) | (195, 422) |

## Validação

| Critério | Resultado |
| --- | --- |
| Fundo, enquadramento e piso | **PASSOU** nas quatro dimensões principais. A inspeção confirmou fundo até as bordas, 13 rostos visíveis, pés apoiados, sem cadeiras na roda e sem corte de corpos pelo tampo. O teste também passou em tablet 1024 × 768. Em 4:3, a borda corta parte da mesa lateral e toca a silhueta de Manu. |
| Escala e identificação | **PASSOU** no confronto com os sprites públicos. A área do grupo ocupa aproximadamente 73% da largura e 62% da altura na arte de paisagem. O tampo está próximo de meia altura das figuras de primeiro plano. Alguma sobreposição entre pessoas é visível, especialmente nas laterais. O menu cobre parte dos troncos centrais em paisagem, com os rostos acima dos botões. |
| Novo Jogo, Continuar e confirmação | **PASSOU**. A posição de Novo Jogo ficou dentro de 1 px CSS do centro com ou sem save e durante a rotação. Continuar apareceu abaixo só com save válido. Cancelar preservou o save, Continuar retomou a parada salva e Confirmar abriu o seletor para um jogo novo. |
| Movimento reduzido e entrada | **PASSOU**. Navegação por mouse, teclado e toque. Sem autoplay na intro. A animação do letreiro ficou estática com movimento reduzido. |
| Regressões e build | **PASSOU**. Oito casos no Chromium, com cinco layouts de intro, seleção no desktop, reset no mapa em paisagem e `tests/browser.html`. `tests/logic.mjs` também passou em Node. `python3 tools/build.py dist` gerou 185 arquivos. |
| Juju frontal | **BLOQUEADO: FALTA SPRITE FRONTAL OFICIAL.** A comparação visual confirmou a orientação em três quartos. |
| TV e celulares físicos, Safari | **NÃO VERIFICADO**. Dimensões e toque foram emulados no Chromium Linux. |
