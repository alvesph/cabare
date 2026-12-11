# CABARÉ

Estas instruções valem para todo o repositório. **Nome oficial da marca e título visível: CABARÉ**, com acento, SEM artigo. Não usar “O CABARÉ” em logo, abertura, HUD, card final ou título do navegador. O nome anterior permanece apenas como referência histórica em documentos legados; não renomear IDs técnicos, repositório, projeto Firebase, caminhos e saves. “Troféu da Galera” é o nome dos documentos anteriores. Consulte o [índice](doc/Trofeu-da-Galera.md), os [perfis do elenco](doc/elenco.md) e a [direção de arte](doc/direcao-de-arte.md) conforme a etapa solicitada.

## Abertura arcade (planejamento)
- Consulte `doc/task/ux-02-tela-inicial.md` antes de modificar a entrada: **título CABARÉ sobre imagem única em background de tela inteira, com os 13 adultos sentados à mesa de um bar**, arte retro-arcade suavizada/escurecida e microanimações discretas. **Exatamente dois botões: NOVO JOGO e CONTINUAR** (conforme save). **Proibidos quadro central separado, menu de Opções, subtítulos obrigatórios e aparência de slide/site.** Validar TV, desktop e celular. O documento é planejamento, não autoriza implementação ou deploy sem pedido.

## Seleção e gameplay arcade (planejamento)
- Consultar `doc/task/ux-03-selecao-personagens.md`: um avatar de corpo inteiro por vez, sem fundo/cartão próprio, integrado ao ambiente e com idle leve usando frames aprovados; nome e breve perfil em uma única caixa, sem scroll no celular.
- Consultar `doc/task/ux-04-gameplay-hud-modal.md`: cenário ocupa o palco, HUD discreta **dentro do jogo** com **quadradinho do retrato oficial do avatar**. Não mostrar contador “Trecho 01/13” ao jogador; manter setas anterior/próximo apenas por ora para testes, com remoção futura planejada. Confirmar Nova partida com modal acessível dentro do jogo, não `window.confirm()`. Documentos não autorizam implementação/deploy sem solicitação.

## Correção visual prioritária da intro — UX-05 (decisão posterior)
- **PREVALECE `doc/task/ux-05-intro-boteco-compacto.md`** sobre a antiga orientação de 13 pessoas sentadas. Fundo do boteco ocupa **100%** do viewport **com cenário COMPACTO em escala e perspectiva**, 13 adultos **DE PÉ, próximos, maiores e reconhecíveis**; mesa(s) de bar **proporcionais** e sem cadeiras da turma. **NÃO** tentar corrigir diminuindo apenas a mesa ou recortando/maskando personagens em pé como se sentados. Reenquadrar/recriar a composição inteira, inclusive versão retrato.
- Preservar logo rosa CABARÉ e comportamento funcional já implementado (NOVO JOGO central, CONTINUAR apenas com save, modal interno). Juju frontal exige asset oficial localizado e validado; se não existir no ambiente, registrar bloqueio, sem inventar sprite. QA real em `doc/qa-ux-05.md`. Não executar código/deploy fora da task solicitada.

## Evolução do jogo

- Implemente mudanças incrementais em HTML, CSS e JavaScript com módulos ES. Preserve componentes estáveis, controles, sprites e interações existentes.
- Os 13 adultos são selecionáveis. Use os IDs atuais para dados, assets e progresso. Aldebaran é o mascote da cena do PH. Ju e Juju são personagens distintos.
- Preserve a fachada ao personalizar uma cena. Componha céu, horizonte, água, piso, personagem e elementos interativos em camadas. Use a escala comum dos adultos e mantenha Aldebaran proporcionalmente menor.
- Use a mesma URL de retrato na grade e no painel. Sirva os assets do jogo em `assets/`. Mantenha originais, pranchas e os pacotes de referência fora do diretório publicado.
- Use dados para condições e escolhas. Acione comportamentos pelo registro de comandos permitidos. Preserve o progresso versionado e os identificadores usados nas partidas.

## Acessibilidade e revisão

- Confirme que toque, mouse e teclado alcançam os controles, sem rolagem horizontal. Use texto para falas, escolhas e efeitos essenciais. Respeite áudio opcional e movimento reduzido.
- Sirva o projeto por HTTP. Verifique a seleção, os 13 trechos, as ações dos personagens, as revisitas e a recuperação da partida com `tests/browser.html` e testes manuais no navegador.
- Use `python3 tools/build.py CAMINHO_NOVO` para gerar a pasta estática. Inclua novos assets em `tools/runtime-assets.txt` quando entrarem no jogo.

## Skills locais do Codex
Antes de executar um prompt, consulte `doc/task/README.md` e `doc/task/regras-gerais.md`.
As Skills especializadas estão em `.agents/skills/`, cada uma com `SKILL.md`:
- `pixel-art-scenarios`: **usar** para criar ou corrigir composição visual, fundos, camadas, fachadas e layout/caminhos de cenário.
- `character-animation`: **usar** para spritesheets, roupas, proporções, NPCs, caminhada, gestos e transições de animações.
- `game-viewport-ui`: **usar** para escala do mundo, responsividade em TV e celular, HUD, toque, input do mouse, coordenadas e oclusão; consultar `doc/task/ux-01-viewport-hud-controles.md` quando essa tarefa for solicitada.
- `game-qa`: **usar obrigatoriamente antes de declarar concluída** qualquer tarefa que altere cenários, personagens, minigames, navegação ou progressão.

A ordem atual é **finalizar e validar a Juju pelo `doc/task/3a-prompt.md`** antes de implementar Vicente com `doc/task/4-prompt.md`. Skills são métodos reutilizáveis, não tarefas novas e não autorizam mudanças fora do prompt. Apresente evidências reais e sinalize `NÃO VERIFICADO` para testes não executados.

## Regras mandatórias para qualquer implementação de personagem
- **DEVE** identificar e reutilizar o sprite oficial em `assets/jogadores/`; **NÃO PODE** substituir por personagem criado por aproximação. Registrar origem e arquivo renderizado.
- **DEVE** preservar rosto, cabelo, marcas faciais, silhueta, cores, acessórios e roupas aprovadas. **NÃO PODE** adicionar pinta à Juju. Alteração de roupa, como calça por bermuda, **SÓ** quando expressamente aprovada e apenas no elemento autorizado.
- **DEVE** aplicar `.agents/skills/character-animation/SKILL.md` em **todos** os avatares e NPCs que forem tocados, inclusive para movimentos naturais, gestos, caminhada e transições. **NÃO PODE** inventar quadros, deformar sprites ou padronizar movimentos artificiais.
- **DEVE** executar `.agents/skills/game-qa/SKILL.md` e apresentar confronto visual com o sprite original e testes de movimento, indicando arquivos e evidências. Sem verificação, status **NÃO VERIFICADO**. Com falha obrigatória, **NÃO PODE** declarar conclusão.

## Referências fotográficas privadas (obrigatório)
- **DEVE** consultar `.agents/skills/character-animation/references/fotos-locais.md` antes de criar, reconstruir, editar ou validar qualquer personagem, avatar, NPC ou animação que altere sua aparência.
- **DEVE** usar `References/` apenas no computador local; consultar `References/manifest.json` e `References/README.md`, localizar a foto do personagem e confrontá-la com o sprite aprovado. Foto real define traços físicos; sprite aprovado define roupa, cores, proporções e estilo, salvo exceção expressamente autorizada.
- **NÃO PODE** subir fotografias, miniaturas ou dados pessoais de `References/` ao GitHub, a `assets/`, a logs ou relatórios públicos. A pasta já está no `.gitignore`; preserve isso.
- **SE** a pasta não estiver acessível, **DEVE** marcar `REFERÊNCIA FOTOGRÁFICA NÃO VERIFICADA` e **NÃO PODE** afirmar fidelidade facial nem concluir reconstrução de aparência sem validação local.

## Firebase Hosting e deploy (obrigatório)
- **DEVE** ler `doc/deploy-firebase.md` e `.agents/skills/firebase-hosting/SKILL.md` antes de alterar infraestrutura, hosting, domínio, DNS ou CI.
- **DEVE** usar `python3 tools/build.py dist` para construir apenas os arquivos públicos. `References/`, `references/`, `SPRITS/` e segredos nunca podem ser enviados ao GitHub Actions nem ao Firebase.
- **NÃO PODE** executar deploy automático por push, habilitar serviços pagos ou alterar DNS do homelab sem autorização. O deploy para produção é manual no workflow `.github/workflows/firebase-hosting-production.yml`.
- Domínio planejado: `cabare.bloomstack.com.br`. Registros DNS e Project ID devem ser obtidos das interfaces oficiais, nunca deduzidos.
