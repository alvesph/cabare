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
