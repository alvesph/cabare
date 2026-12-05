# O CABARÉ

Estas instruções valem para todo o repositório. Use **O CABARÉ**, com acento, na interface. “Troféu da Galera” é o nome dos documentos anteriores. Consulte o [índice](doc/Trofeu-da-Galera.md), os [perfis do elenco](doc/elenco.md) e a [direção de arte](doc/direcao-de-arte.md) conforme a etapa solicitada.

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
- `game-qa`: **usar obrigatoriamente antes de declarar concluída** qualquer tarefa que altere cenários, personagens, minigames, navegação ou progressão.

A ordem atual é **finalizar e validar a Juju pelo `doc/task/3a-prompt.md`** antes de implementar Vicente com `doc/task/4-prompt.md`. Skills são métodos reutilizáveis, não tarefas novas e não autorizam mudanças fora do prompt. Apresente evidências reais e sinalize `NÃO VERIFICADO` para testes não executados.
