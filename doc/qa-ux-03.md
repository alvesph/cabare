# CABARÉ — QA da seleção de personagens

## Atualização da Juju na seleção

O ImageGen integrado criou `assets/jogadores/juju-frente.webp` como pose frontal estática. O prompt solicitou rosto voltado para a câmera, mãos fora dos bolsos, cabelo longo ondulado, brincos verdes, xale arco-íris, blusa preta, calça cargo verde-oliva e tênis claros, sem pinta, com fundo transparente e silhueta inteira. As referências públicas foram `juju-editado.webp`, `juju-caminhada.webp` e `juju-aceno.webp`. A arte foi enquadrada em uma célula de 60 × 84 px, com as solas na última linha. A conferência visual comparou a orientação, o cabelo, o figurino e o apoio ao chão com as referências públicas. **REFERÊNCIA FOTOGRÁFICA NÃO VERIFICADA.**

`game/character-selection.mjs` carrega a pose frontal na vitrine. O aceno antigo de perfil fica no gameplay, que conserva as folhas de caminhada e aceno. `tools/runtime-assets.txt` inclui o novo WebP e `tests/juju-browser.mjs` verifica que a pose continua frontal após o instante em que o aceno lateral começava. O teste também percorre os 13 perfis e confirma a recuperação de um save.

Seis casos passaram no Chromium, incluindo seleção em desktop, paisagem e retrato, movimento reduzido, viewport no mapa e lógica. O build gerou 186 arquivos. [Captura do seletor em retrato](evidencias/ux-03/juju-frontal-retrato.webp).

Em 11 de dezembro de 2026, o script de entrada e o módulo de seleção receberam a versão `50` nas URLs. No Chromium, o teste carregou primeiro a pose lateral com os módulos em cache por 24 horas. Uma nova navegação no mesmo perfil, após atualizar o HTML servido, buscou o módulo versionado e exibiu a pose frontal. Passaram também `selection-portrait`, `selection-landscape`, `logic` e `python3 tools/build.py dist`.

Validação em 10 de dezembro de 2026 na cópia de trabalho da branch `dev`, sobre `823a6cc`, com UX-01 e UX-04 presentes na base local. O build foi servido por HTTP local e testado no Chromium 131.0.6778.204 com DevTools, Node 24.22.3 e perfis temporários. Toque, TV e celular foram emulados.

## Auditoria e implementação

A seleção anterior gerava os 13 botões de retrato em `#roster`, calculava a navegação pelas colunas da grade e usava `#profile-image` no painel lateral. A confirmação escolhia uma entrada de `characters` de `game/world.mjs`, gravava o ID com `progress.begin` e abria o fluxo já existente de entrada no mapa.

- `index.html` e `style.css` montam a seleção em tela inteira com um palco contínuo, duas setas e uma caixa para nome, perfil, aniversário e confirmação. O palco usa o asset existente `assets/cenarios-e-atlas/palco.webp`, com escala proporcional. Em retrato, o perfil fica abaixo do avatar e a instrução de rotação aparece no topo.
- `game/character-selection.mjs` usa `fitWorld` do UX-01 para dimensionar o avatar em paisagem. Cada célula de sprite conserva sua proporção nativa. A interface usa pixels CSS para manter os controles táteis. Aceno e transição de opacidade são canceláveis. O gesto de toque exige deslocamento predominantemente horizontal.
- `script.js` conecta o seletor ao fluxo de confirmação existente. O elenco, a chave e o formato do save foram reaproveitados. `tools/runtime-assets.txt` inclui apenas o palco entre as artes recém-utilizadas.
- `tests/juju-browser.mjs` adapta o acesso ao mapa e exercita a seleção com eventos de mouse, teclado e toque enviados pelo Chromium.

## Sprites confrontados

A [prancha das folhas oficiais](/tmp/cabare-ux03-qa/folhas.png) foi comparada com a [galeria de capturas reais dos 13 avatares](/tmp/cabare-ux03-qa/final/elenco-13.png). As fontes da tabela ficam em `assets/jogadores/`. A conferência visual abrangeu silhueta, rosto, cabelo, roupas, acessórios e encaixe no palco. Todos os sprites do pacote anterior passaram na comparação por SHA-256. A consulta técnica incluiu `game/body-animation.mjs`, `doc/direcao-de-arte.md` e os documentos locais de movimento e fotos da skill `character-animation`.

| ID | Folha oficial | Quadros renderizados | Resultado |
| --- | --- | --- | --- |
| `juju` | `juju-caminhada.webp` e `juju-aceno-v2.webp` | Célula 0 em repouso e sequência 0, 1, 2, 1, 2, 1, 0 no aceno | **PASSOU** |
| `vicente` | `vicente-andar.webp` | Célula 0 | **PASSOU** em repouso |
| `joaquim` | `joaquim-andar.webp` | Célula 0 | **PASSOU** em repouso |
| `ju` | `ju-andar.webp` | Célula 0 | **PASSOU** em repouso |
| `gabriel` | `gabriel-andar.webp` | Célula 0 | **PASSOU** em repouso |
| `thales` | `thales-andar.webp` | Célula 0 | **PASSOU** em repouso |
| `alan` | `alan-andar.webp` | Célula 0 | **PASSOU** em repouso |
| `ph` | `ph-andar.webp` | Célula 0 | **PASSOU** em repouso |
| `jana` | `jana-andar.webp` | Célula 0 | **PASSOU** em repouso |
| `airton` | `airton-andar.webp` | Célula 0 | **PASSOU** em repouso |
| `manu` | `manu-andar.webp` | Célula 0 | **PASSOU** em repouso |
| `genis` | `genis-andar.webp` | Célula 0 | **PASSOU** em repouso |
| `lucas` | `lucas-andar.webp` | Célula 0 | **PASSOU** em repouso |

Os 12 avatares em repouso aguardam quadros oficiais de gestos adequados à seleção. Para Ju, as artes de sono e abraço foram conferidas como ações específicas do jogo. As células de repouso medem 52 × 84 px, com 60 × 84 px para as duas folhas da Juju. A base das solas da Juju está na última linha das duas folhas e o limite inferior do avatar coincidiu durante repouso e aceno no navegador.

## Resultados

As 33 execuções no Chromium passaram, incluindo sete casos da seleção, 25 regressões e a suíte de lógica.

| Requisito | Resultado | Evidência |
| --- | --- | --- |
| Tela útil, perfil e escala | **PASSOU** | O avatar, a caixa e a confirmação ficaram dentro da tela sem rolagem e sem sobreposição, nos 13 perfis em cada dimensão. Capturas inspecionadas de [TV emulada](/tmp/cabare-ux03-qa/final/selection-tv-layout.png), [desktop](/tmp/cabare-ux03-qa/final/selection-desktop-layout.png), [tablet](/tmp/cabare-ux03-qa/final/selection-tablet-layout.png), [celular em paisagem](/tmp/cabare-ux03-qa/final/selection-landscape-layout.png) e [retrato](/tmp/cabare-ux03-qa/final/selection-portrait-layout.png). |
| Mouse, teclado e toque | **PASSOU** | Setas físicas e visuais, clique, toque e swipe nos dois sentidos. O primeiro e o último se conectam. Movimento vertical e toque cancelado não mudaram a seleção. Os botões mediram pelo menos 44 × 44 px. [Log de paisagem](/tmp/cabare-ux03-qa/final/selection-landscape.log). |
| Troca rápida e rotação | **PASSOU** | Dezoito avanços consecutivos mantiveram um único sprite, perfil correspondente e foco. A rotação de 390 × 844 para 844 × 390 preservou o personagem ativo e ajustou o aviso de orientação. [Captura da rotação](/tmp/cabare-ux03-qa/final/selection-portrait-rotacao.png). |
| Movimento e interrupção | **PASSOU** | O aceno oficial executou, voltou ao repouso e foi interrompido ao trocar a Juju por Vicente. Com movimento reduzido, a Juju ficou na pose 0 após 2,5 s, com zero animações no elemento. [Aceno](/tmp/cabare-ux03-qa/final/selection-landscape-aceno.png) e [log do modo reduzido](/tmp/cabare-ux03-qa/final/selection-reduced.log). |
| Acessibilidade | **PASSOU** no Chromium | Foco inicial no título, Tab entre os botões, indicação visual de foco e confirmação por Enter. A árvore de acessibilidade expôs os rótulos das duas setas e o nome do personagem como título do perfil. [Log desktop](/tmp/cabare-ux03-qa/final/selection-desktop.log). |
| Confirmação, save e recuperação | **PASSOU** | Navegar deixou o armazenamento sem save. Confirmar selecionou Gabriel, abriu o mapa e gravou o ID esperado. Após recarregar, Continuar recuperou exatamente o mesmo save e o retrato oficial de Gabriel. [Log da seleção](/tmp/cabare-ux03-qa/final/selection-desktop.log). |
| Regressão do jogo | **PASSOU** | O percurso da Juju incluiu desafios, pin, revisita, passagem pelos 13 trechos e recuperação da última parada. Também passaram as saídas durante voo e abraço, o encontro do Vicente, o viewport em fullscreen e o modal de nova partida. [Percurso](/tmp/cabare-ux03-qa/final/juju.log), [voo](/tmp/cabare-ux03-qa/final/flight.log), [abraço](/tmp/cabare-ux03-qa/final/hug.log), [Vicente](/tmp/cabare-ux03-qa/final/vicente.log), [fullscreen](/tmp/cabare-ux03-qa/final/ux-full.log) e [modal](/tmp/cabare-ux03-qa/final/reset-landscape.log). |
| Build estático e privacidade | **PASSOU** | `python3 tools/build.py dist` gerou 183 arquivos. Os 163 assets anteriores mantiveram o SHA-256 do baseline. O manifesto acrescentou o palco existente. `References/`, `references/` e `SPRITS/` estão ausentes do pacote. |
| Aparelhos físicos, Safari e leitor de tela | **NÃO VERIFICADO** | A execução usou Chromium em Linux. Overscan, recortes físicos, desempenho em aparelho e anúncio falado ficaram fora da sessão. |
| Comparação com fotografias | **NÃO VERIFICADO** | Foram consultados os metadados locais em `references/`. A validação de aparência usou somente os sprites oficiais reaproveitados. Nenhuma foto integra a galeria, o build ou o relatório. |

## Reprodução

O build exige um caminho de saída novo.

```sh
python3 tools/build.py dist
python3 -m http.server 8211 --bind 127.0.0.1 --directory dist
```

Em outro terminal, com Node e Chromium:

```sh
export CABARE_URL=http://127.0.0.1:8211
export CABARE_QA_DIR=/tmp/cabare-ux03-qa/final
for modo in selection-tv selection-desktop selection-tablet selection-landscape \
  selection-compact selection-portrait selection-reduced; do
  node tests/juju-browser.mjs "$modo"
done
```

As regressões foram rodadas contra o mesmo build com `CABARE_QA_ROTATE=1`:

```sh
export CABARE_QA_ROTATE=1
for modo in juju vicente common reduced portrait flight hug skip release \
  ux-tv ux-desktop ux-tablet ux-compact ux-landscape ux-wide ux-portrait ux-phone ux-zoom ux-full \
  reset-tv reset-desktop reset-landscape reset-portrait reset-fallback reset-fullscreen; do
  node tests/juju-browser.mjs "$modo"
done
```

Para a suíte `tests/browser.html`, sirva a raiz do projeto em outra porta e execute `CABARE_URL=http://127.0.0.1:8213 node tests/juju-browser.mjs logic`. A suíte retornou [OK](/tmp/cabare-ux03-qa/final/logic.log).
