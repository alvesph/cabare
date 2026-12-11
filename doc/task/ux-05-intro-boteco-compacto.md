# UX-05 — Recomposição espacial definitiva da intro: boteco compacto, 13 adultos em pé e fundo full-bleed

**Estado: PRÓXIMA CORREÇÃO VISUAL SOLICITADA; NÃO IMPLEMENTADA.** Esta task é a fonte de verdade MAIS RECENTE para a **composição da arte** da abertura e substitui as orientações de “todos sentados / U de cadeiras / mesas de tamanho predominante” da UX-02 e dos prompts históricos. Não mexer em gameplay, modo passeio, minijogos, seleção ou deploy.

## 0. Evidência real e diagnóstico — leitura obrigatória, sem repetir auditorias caras

Estado consultado na branch `dev` em 10/12/2026, antes desta task:

- `index.html`: a intro é `section#intro`, com `h1#title`, `.intro-menu`, botão `#play` (rótulo NOVO JOGO) e `#continue-game-template` para CONTINUAR.
- `style.css`, aproximadamente linhas 1910–1982: `.intro:not([hidden])` aplica `--intro-art: url('assets/cenarios-e-atlas/turma-no-boteco.webp')`; background `center / cover`; media query de retrato usa `turma-no-boteco-retrato.webp`; título rosa com `intro-neon`; `.intro-menu` usa posicionamento para fixar Novo Jogo no centro. **Auditar a versão atual das regras antes de editar: números de linha são apenas pistas.**
- `script.js`, perto das rotinas finais de progresso, cria CONTINUAR a partir do template somente quando há partida válida; usa confirmação arcade de Nova Partida. **Não reimplementar.**
- `tools/runtime-assets.txt` já publica os dois fundos.
- `doc/qa-ux-02.md` descreve exatamente o problema: uma imagem-base de bar com duas mesas plásticas e personagens extraídos de **células oficiais de sprites em pé**, parcialmente mascarados pelo tampo e pelas cadeiras para parecerem sentados. Registra *pose sentada anatômica PENDENTE* e *Juju frontal PENDENTE*. **Logo, correções de máscara/recorte NÃO resolvem o erro geométrico.**
- O QA documentou verificações funcionais de Novo Jogo, Continuar, confirmação, lógica e build; não repetir/reconstruir funcionalidades sem regressão comprovada. Caminhos de screenshot `/tmp/...` citados no QA são temporários, não presumir que existem no ambiente atual.
- Na captura atual fornecida pelo usuário (imagem retrato), o cenário tem muita parede/piso vazios, mesas grandes em primeiro plano e pessoas pequenas parcialmente escondidas, com orientação lateral da Juju. Esta captura é evidência visual fornecida; produzir screenshots novos do build ao implementar.

### 0.1. Decisão inequívoca sobre a palavra “compacto”

**COMPACTAR O CENÁRIO NÃO É DIMINUIR A IMAGEM, A MESA OU OS PERSONAGENS ISOLADAMENTE.**

Significa **comprimir o espaço cenográfico e aproximar o enquadramento da turma**: menos parede vazia/altura de teto, menos área de piso vazia, menor distância entre mesas e pessoas, câmera virtual mais próxima, móveis em escala humana, pessoas maiores e próximas, sem deixar margens/barras vazias. O **background continua ocupando 100% do palco em desktop, TV e celular**, com enquadramentos próprios que preservem o assunto. Não aplicar uma única transformação de CSS para “consertar” a imagem-base errada.

## 1. Procedimento econômico e ordem de execução

1. Ler esta task, as regras gerais de `AGENTS.md` e o trecho relevante de `doc/qa-ux-02.md`. Consultar a UX-02 **somente** para branding, menu e comportamento. Para viewport e QA, consultar as skills `pixel-art-scenarios`, `character-animation`, `game-viewport-ui`, `game-qa` nos passos pertinentes.
2. Inventariar **apenas** os dois fundos da intro, `#intro`/`.intro-menu`, CSS da intro, `script.js` do menu e `assets/jogadores/` necessário. Não percorrer/regerar as 13 cenas do gameplay.
3. Identificar fonte/frames dos 13 sprites oficiais e particularmente todos os candidatos frontais da Juju (arquivos no repo e `References/` **somente localmente, se existir**, respeitando privacidade). O QA anterior localizou só perfil/três-quartos em `juju-caminhada.webp` e acenos; **não afirmar que existe ou que não existe sem nova inspeção**. Se um sprite frontal aprovado estiver acessível, usá-lo; se não, **REFERÊNCIA FRONTAL NÃO LOCALIZADA**, sem falsificar pose.
4. Definir e registrar um **plano simples de composição em coordenadas normalizadas** antes de gerar arte: caixa útil do grupo, linha do piso, planos de profundidade, posição de cada uma das 13 pessoas, mesas e área livre do menu. Um desenho/rascunho barato deve antecipar o posicionamento; **evitar ciclos cegos de ImageGen e repetidas renderizações full-res**.
5. Produzir/recompor **um fundo-mestre para paisagem** e uma **variante para retrato com enquadramento próprio**, preservando estilo, cores, personagens e sem duplicá-los. É permitido reconstruir o interior do boteco em nova arte se necessário. Não recortar/esticar a composição antiga como “solução”.
6. Verificar primeiro a composição **sem interface e com os 13 personagens**, corrigindo proporção/piso/orientação. Depois sobrepor o logo e os botões já existentes, sem reimplementá-los.
7. Executar QA visual em um conjunto representativo, depois regressão funcional e build. Relatório curto, sem reabrir tarefas de outras cenas.

## 2. Composição de cena — nova direção obrigatória

### 2.1. Pessoas em pé, grupo próximo e reconhecível
- **Todos os 13 adultos estão DE PÉ**, em reunião informal de boteco. **Não há obrigação de poses sentadas, pernas dobradas, bancos ou cadeiras em torno do grupo.**
- Personagens **maiores em relação ao mobiliário e ao cômodo**, próximos uns aos outros e à câmera. Disposição **em U ou semicírculo compacto**, com pequenas variações de profundidade, mas sem formar linha de retrato escolar.
- Mostrar **cabeça, tronco e pernas/corpo inteiro quando possível**; uma oclusão parcial por objetos reais é aceitável, mas nenhum personagem deve terminar abruptamente no tampo como um busto recortado. Em cada posição em pé deve existir coerência entre cabeça, tronco, quadril, pés e linha do chão.
- Não fazer figuras flutuarem sobre o móvel, não atravessar mesa/cadeiras nem ocultar os quadris de todos por uma máscara retangular. Pés ficam na mesma perspectiva do piso. **Não usar recorte de sprite em pé para simular que a pessoa sentou.**
- Usar `assets/jogadores/<id>-andar.webp` como fontes oficiais quando aplicável e `assets/jogadores/juju-caminhada.webp` para a Juju **apenas se sua orientação servir**. Os `assets/retratos/` servem para conferência facial, mas não podem virar corpos artificiais.
- Preservar exatamente **13 pessoas distintas**, sem clones, sem misturar Ju e Juju e sem introduzir Aldebaran como adulto. A lista é: Juju, Vicente, Joaquim, Ju, Gabriel, Thales, Alan, PH, Jana, Airton, Manu, Genis e Lucas.
- Cada pessoa deve manter roupa, cabelo, cor, óculos e proporções já aprovados. Contrastar com retratos/sprites; se uma referência privada estiver inacessível, registrar `REFERÊNCIA FOTOGRÁFICA NÃO VERIFICADA`.

### 2.2. Juju de frente — não repetir o perfil
- **Na intro, Juju deve parecer voltada para a câmera e reconhecível de frente.** Não colocá-la em ângulo lateral acentuado como na imagem atual.
- Buscar sprite oficial frontal **e validar se é da Juju, não de outro personagem**. O relatório `doc/qa-ux-02.md` diz que não o localizou nos assets públicos anteriores; arquivos locais do usuário podem ser diferentes. **Não mentir nem afirmar que foi localizado sem caminho real e evidência visual.**
- Caso não haja sprite frontal utilizável: **não usar perfil fingindo ser frontal, não espelhar/rotacionar a folha lateral para simular frente**, registrar bloqueio específico de asset e apresentar solução parcial distinguindo a pendência. Pode ajustar o posicionamento para deixar o rosto três-quartos mais legível **sem afirmar que virou frontal**.
- Não alterar seleção/gameplay nesta task; registrar em QA se a Juju continuar com orientação errada neles, para outra etapa.

### 2.3. Móveis de boteco proporcionais, SEM cadeiras da turma
- Preservar identidade de boteco cearense/brasileiro e a paleta de mobiliário plástico promocional de cerveja (amarelo/vermelho/verde/azul, sem logotipos obrigatórios).
- **Usar uma ou duas mesas plásticas quadradas NORMAIS**, integradas à cena e sem ocupar o primeiro plano como dois blocos gigantes. A dimensão relativa deve parecer natural para pessoas adultas de pé ao redor; altura de tampo aproximadamente na região da cintura de um adulto em pé, em vez de cobrir peito/cabeça.
- As mesas NÃO precisam crescer para preencher o viewport. **Quem preenche a tela é a composição da sala+grupo**, não a mesa.
- **Retirar cadeiras do círculo de pessoas e da cena de destaque.** Bancos discretos encostados ao balcão podem existir ao fundo apenas se ajudarem a leitura e mantiverem escala coerente.
- Evitar perspectiva impossível com mesas mais altas que personagens, tampo sobreposto às cabeças, copos maiores que mãos, chão enorme ocupando a metade inferior da imagem.

### 2.4. Interior menor visualmente, mas tela sempre totalmente preenchida
- Preservar atmosfera que já funciona: azulejos verdes, balcão/bar, garrafas, TV de tubo, iluminação âmbar, janela/rua ao entardecer, letreiro rosa. Reorganizar/desenhar apenas o necessário.
- **Reenquadrar o campo de visão**: reduzir área ociosa de piso/teto e parede, baixar altura percebida da sala, trazer o fundo mais para perto do grupo (menos profundidade aparente), posicionar conjunto humano+mesas em destaque.
- Em TV/desktop, o elenco deve ser o tema dominante, com presença visual nítida. Como referência inicial de arte — **não hardcode no CSS** — o conjunto da turma pode ocupar em torno de **70–85% da largura útil** do background e **45–65% da altura útil**, variando com proporções e preservação do logo/menu; medir resultado em screenshots, não forçar números deformando sprites.
- O fundo é **full-bleed**: cobre 100% da área de intro, **sem letterbox visível, sem retângulo externo, sem poster e sem fundo preto**. Se usar `background-size: cover`, a arte precisa ter *safe zones* para não recortar rostos. Melhor produzir variantes corretas de composição do que fazer crop destrutivo.
- Layout responsivo: **dois enquadramentos da MESMA cena** são permitidos para paisagem e retrato. Não duplicar personagens, não trocar rostos entre variantes, não desproporcionar grupo, não esconder 5 pessoas fora da viewport para preencher celular. A cena deve continuar com **13 integrantes reconhecíveis**; talvez necessidade de reaproximar grupo e rearranjar sobreposição, mas mantendo a mesma lógica.
- Fundo e pessoas são **arte cenográfica**, NÃO cards/elementos soltos de interface. Deixar respiro localizado atrás do logo e do botão, porém sem “zonas vazias” enormes que estraguem o enquadramento.

## 3. Interface já funcional — preservar, NÃO reescrever

- **Logo CABARÉ** rosa vibrante, sombra arcade e animação sutil (parar em `prefers-reduced-motion`); sobreposto na parte alta da imagem, sem faixa HTML externa.
- **NOVO JOGO** visual e funcionalmente no **centro do viewport nos eixos X e Y**; não simplesmente “centralizado no contêiner da arte” se esse não cobre a tela. Não deslocar ao surgir CONTINUAR.
- **CONTINUAR** aparece **SOMENTE** com save válido, abaixo de Novo Jogo, ausente do DOM quando não existe save; sem buraco reservado.
- Modal de confirmação de nova partida **interno**, já existente; cancelar preserva save; confirmar reinicia; tecla Esc e acessibilidade. **Não recriar o modal.**
- Não mover logo/menu para fora do background, não criar cartaz vertical, card de arte ou nova cabeçalho/rodapé.
- Pode ajustar tamanho/contraste do logo ou botões apenas se necessário para manter leitura sobre a nova arte e após avaliar visualmente; **não refazer identidade do letreiro**.

## 4. Critérios de aceite objetivos (falhas bloqueiam “concluído”)

1. **A imagem cobre 100% do viewport da intro** em desktop, TV e celular, inclusive retrato; sem bordas/barras vazias, scroll acidental ou distorção.
2. O cenário aparenta **interior de boteco COMPACTO**: pouca parede/piso ocioso; 13 pessoas maiores e agrupadas; móveis proporcionais. **Proibido entregar apenas “mesa reduzida”: isso é falha.**
3. **Todos os 13 adultos em pé** e reconhecíveis, com pés/torso coerentes; sem troncos cortados no tampo, sem cadeiras ocupando primeiro plano.
4. Mesa quadrada de boteco aproximadamente à altura da cintura dos integrantes em pé, nunca maior que o personagem. Copos e cadeiras de fundo também proporcionais.
5. Juju **frontal de verdade com asset validado**, ou sinalização explícita **BLOQUEADO: FALTA SPRITE FRONTAL OFICIAL**, sem apresentar perfil como solução aprovada.
6. Letreiro rosa e botões continuam como overlays; NOVO JOGO central; CONTINUAR condicional. Saves e modal preservados.
7. Mostrar **capturas reais inspecionadas** em 1920×1080, 1366×768, 844×390 e 390×844; conferir especificamente conjunto/corpos/mesa/recortes em CADA tamanho.
8. Documentar comparativo visual da arte antiga versus nova, com motivo de troca dos fundos; medir screenshot da intro sem save e com save.
9. Testar introdução→seleção; voltar/continuar; confirmação de reset; motion reduzido; regressão `tests/browser.html`, `tests/juju-browser.mjs` (casos relevantes), `tests/logic.mjs`, `python3 tools/build.py dist` se esses comandos estiverem disponíveis. Não criar suites completas novas para cenas não tocadas. `References/` e `SPRITS/` não podem ir para `dist`.
10. Relatório em `doc/qa-ux-05.md`, com arquivos alterados, assets fonte, número de integrantes, resultados PASSOU/FALHOU/NÃO VERIFICADO, links **persistentes dentro do repositório** para capturas se forem publicáveis; não usar `/tmp/...` como única evidência, pois desaparece.

## 5. Implementação e prevenção de desperdício de tokens

- **Primeiro diagnosticar e planejar o enquadramento** em poucas linhas; **depois** gerar a arte. Não executar 10 variações similares sem revisar o que falhou.
- Preferir novo master da arte com palco coerente em vez de editar pixel por pixel o bitmap antigo com máscaras de cadeira. **É aceitável substituir os dois fundos atuais** `turma-no-boteco.webp` e `turma-no-boteco-retrato.webp` por novas versões verificadas, sem mudar caminhos ou lista de assets, para evitar mexer no JS/CSS funcional.
- Se gerar nova cena por ferramenta de imagem, produza **primeiro apenas cenário SEM pessoas**, na perspectiva e escala desejadas, **depois componha** 13 figuras oficiais a partir de frames apropriados, com coordenadas e pés coerentes; não deixar o gerador inventar feições de pessoas reais.
- Usar arte base adequada ao aspecto e as duas variantes; preservar pixel art nítido/consistente, paleta e resolução eficiente (webp). Não adicionar dependência nova nem framework/engine.
- Se o Codex não possuir fonte de arte frontal específica da Juju, **não bloquear toda a correção da sala**: concluir apenas o que foi efetivamente corrigido e deixar orientação frontal como bloqueio rastreável, nunca marcar toda UX-05 como 100% validada.
- Não tocar `main`, não fazer deploy, não modificar DNS, infra, histórias, minijogos ou mecânica de progressão. **Commits somente em `dev`.**

## 6. Prompt curto de execução para o Codex

> Na branch dev, execute `doc/task/ux-05-intro-boteco-compacto.md`. Inspecione os dois assets atuais, o CSS da intro e `doc/qa-ux-02.md`; priorize reconstruir a composição **inteira** como boteco compacto full-screen com 13 adultos **de pé, grandes e próximos**, mesas de bar proporcionais e sem cadeiras na roda. Mantenha logo rosa, Novo Jogo central, Continuar apenas com save e modal já implementados. Juju frontal somente se houver asset oficial verificável; caso contrário, registre bloqueio sem improvisar. QA com screenshots reais; não mexa em gameplay e não faça deploy.
