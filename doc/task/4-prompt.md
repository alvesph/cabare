# Prompt 4 — Implementar o cenário do Vicente (sem minigames)

## Orientação ao Codex
Este arquivo é uma **tarefa executável independente**. Leia primeiro `AGENTS.md` e o planejamento aprovado em `doc/planejamento-personagens/vicente.md`. Consulte `doc/elenco.md`, `doc/direcao-de-arte.md` e o código/asset manifest atuais para reconhecer a arquitetura e os recursos existentes.

**Implemente exclusivamente o cenário do Vicente (Valdivino)** em O CABARÉ. Não execute novamente os prompts 0–3 e não altere desnecessariamente a cena da Juju nem outras cenas. Não refatore o projeto inteiro, não mude a stack HTML/CSS/JS e não altere a seleção dos personagens.

## Skills obrigatórias — carregamento explícito

**Antes de implementar**, abra e leia integralmente estes três arquivos de Skill locais, além de `AGENTS.md` e `doc/task/regras-gerais.md`:

1. `.agents/skills/pixel-art-scenarios/SKILL.md` — aplicar à composição de cenário, camadas, escala, elementos e calçada.
2. `.agents/skills/character-animation/SKILL.md` — aplicar aos sprites, figurinos, poses, animações e estados dos NPCs e avatares.
3. `.agents/skills/game-qa/SKILL.md` — aplicar à matriz completa de validação e ao gate de conclusão, incluindo screenshots inspecionadas.

**Não basta citar os nomes:** efetivamente consulte o conteúdo dos três arquivos e aplique os procedimentos pertinentes. Se a interface do Codex permitir invocação explícita de Skills, utilize-a; caso contrário, leia os arquivos pelos caminhos indicados, sem presumir que uma menção ativou a Skill.

No relatório final, inclua uma seção **“Skills utilizadas”** com, para cada uma, o caminho lido, a forma de carregamento/consulta, as atividades concretas em que foi aplicada e eventuais limitações. Não afirme ter usado Skill ou executado testes sem evidências. Falhas de carregamento devem ser informadas claramente.

## 1. Auditoria de pré-implementação
1. Localize a definição da parada do Vicente, os elementos de cenário existentes e os sprites atuais de Vicente e Café.
2. Identifique e reutilize fundos/objetos existentes adequados à oficina; não sobreponha um fundo inteiro com outro fundo incompatível (especialmente mar, horizonte, céu e nuvens).
3. Confirme as dimensões de sprites, pontos de apoio, escalas e zonas caminháveis da cena.
4. Localize **o sprite existente de Café usando roupinha e sua animação existente das orelhinhas**. Não o substitua.
5. Se algum asset necessário estiver apenas na biblioteca **local do usuário** e indisponível no repositório, sinalize explicitamente; use alternativas existentes/legais coerentes se forem suficientes. Não alegue possuir a pasta local.

## 2. Composição visual — aprovada
- **Esquerda (~25%)**: montanha de pedras variadas, quase da altura da oficina, organizada para não bloquear cena ou calçada.
- **Centro (~55%)**: oficina artesanal **aberta para a calçada**, com bancada de restauração, madeira, marcenaria, ferramentas, azulejos antigos, matrizes de xilogravura e quadros em reparação.
- **Direita (~20%)**: pátio com peças aguardando restauração e espaço visual para objetos secundários.
- Paleta de referência: areia `#C5A477`, terracota `#9A6545`, madeira `#704B38`, verde-sálvia `#667367`, creme `#D9C8A9`, grafite `#373B38`. Pedras em cinza/bege.
- **Sem casa genérica**, **sem praia/mar ao fundo** e **sem repetir a cena de Ghost** da Juju. Cenário único coeso com camadas de profundidade consistentes, sem clutter.
- Preservar passagem do jogador na calçada, sem atravessar parede, bancada, caixas ou animais. Não deslocar a linha de apoio para a parede.

## 3. Personagens e presença
- **Vicente como NPC, se outro avatar estiver selecionado:** concentra-se restaurando um azulejo na bancada; pequeno loop de examinar com lupa e trabalhar com pincel, conforme quadros adequados existentes. Se faltarem quadros, implemente alternativa estática bem acabada e documente a animação pendente; não deforme o sprite.
- **Vicente como avatar jogável:** uma sequência de chegada por visita, levando uma pedra grande à montanha, deixando-a ali (pilha balança discretamente), limpando as mãos e seguindo à bancada. Usar trajetos válidos, sem teleportar ou bloquear controles permanentemente. Se faltarem animações necessárias, registrar pendência em vez de improvisar poses ruins. Não renderizar outro Vicente NPC.
- **Figurino:** Vicente de bermuda; preservar o rosto e identidade atuais. Se demandar novo asset, manter pixel art e proporção.
- **Café:** reutilizar o sprite aprovado com roupinha e somente a **animação das orelhas que já existe**. Posicioná-lo **atrás de uma caixa de madeira próxima à bancada**, ocultando natural e corretamente a metade inferior ausente. NÃO animar cabeça, patas, susto, caminhada ou corpo; NÃO recriar Café.

## 4. Elementos visuais preparados para interações futuras
Montar, mas **não transformar ainda em minigames**, os seguintes elementos:
- Armário ou prateleira fechada com muitos porta-garrafas térmicos de 600 ml; futuramente a porta se abre e as luvas de várias cervejas caem. Por enquanto **somente o objeto cenográfico**, sem lógica de pontuação ou diálogo obrigatório.
- Fogareiro discreto com panela borbulhando, macarrão e frango parcialmente visível; referência à macarronada de quatro horas. Vapor leve, opcional relógio. Sem bloquear passagem ou poluir composição.
- Pequena arte de tatuagem entre os trabalhos, posição final decidida pela melhor composição visual. Reservar como ponto narrativo futuro **sem revelar detalhes íntimos da Juju**.
- Preservar área e condições técnicas para **aparição rápida da Juju em uma janelinha lateral** no futuro: “Vicente, boca de sacola! Tu vai contar essa história de novo?!” Não criar Juju duplicada se for o avatar selecionado. Não desenvolver a interação narrativa completa ainda.
- Não adicionar pontuação, ranking, pin, sequência obrigatória, diálogos longos ou novo minigame.

## 5. Regras globais e acessibilidade
- Preservar seleção, navegação, persistência, controles e demais 12 cenas.
- Priorizar reuso de assets atuais; não introduzir arte de estilos diferentes. Se precisar de asset novo, avaliar qualidade, licença e custo de download; creditar quando obrigatório.
- Preservar rosto e silhueta individual. Não colocar todos com mãos nos bolsos por padrão; **não fazer alteração global dos 13 sprites nesta tarefa**.
- Funcionar em mobile horizontal, com equivalentes visuais de efeitos sonoros, controles por toque e teclado, e respeito a `prefers-reduced-motion`.
- Acessos repetidos à cena e toques rápidos não podem duplicar personagens, animações ou objetos.

## 6. Verificação obrigatória — evidência, não autodeclaração
**Não declarar pronto só porque um teste automatizado passou.**

1. **Funcional:** executar entrada com Vicente selecionado e ao menos dois outros avatares (incluindo Juju quando aplicável); testar revisita, saída durante animação, múltiplos toques e recuperação de estados. Nenhum Vicente ou Café duplicado.
2. **Visual:** abrir a cena real no navegador em resolução típica de celular **horizontal** e inspecionar capturas **da cena completa**; revisar fachada, proporções, profundidade, paleta, legibilidade e ausência de fundos sobrepostos. Capturar também Café atrás da caixa e a pilha de pedras.
3. **Movimentação/colisão:** testar trechos da calçada e caminho até a pilha, limites de paredes, objetos, caixa e animais; garantir que os pés sempre permaneçam na superfície caminhável.
4. **Animação:** checar loop do restaurador, sequência única da pedra, transições, taps rápidos e **apenas orelhas do Café**. Respeitar movimento reduzido.
5. **Acessibilidade/performance:** teclado, toque e indicadores visuais, carregamento adequado de assets e ausência de loops desnecessários.
6. Executar os testes automatizados já existentes no projeto, quando relevantes; descrever os comandos e resultados reais. Testes não executados ou capturas não feitas devem ser marcados **“NÃO VERIFICADO”**, nunca “aprovado”.
7. **Se a QA obrigatória falhar, não marque a tarefa como concluída**; corrija o problema ou apresente explicitamente o bloqueio.

## 7. Entregáveis
Ao terminar, apresentar:
- Arquivos efetivamente alterados.
- Assets reutilizados, criados e pendentes, com caminhos.
- Evidências de testes: comandos/resultados, screenshots inspecionadas e problemas corrigidos.
- Checklist dos itens aprovados e dos pendentes/não verificados.
- Observação explícita: **minigames do Vicente continuam indefinidos** e nenhum deles deve ser implementado nesta tarefa.

**Fonte de verdade para as decisões cênicas: `doc/planejamento-personagens/vicente.md`. Em caso de conflito com textos antigos que já detalham um minigame de azulejo, priorize a decisão atual: construir primeiro o cenário, deixar os minigames para depois.**

## Gate explícito adicional — identidade e movimento do Vicente
- **DEVE** localizar o sprite oficial de Vicente em `assets/jogadores/`, documentar o caminho e usar esse personagem, não uma nova interpretação. **NÃO PODE** criar um Vicente diferente.
- **DEVE** preservar rosto, cabelo, corpo, cores, acessórios e roupa originais, exceto a substituição expressamente aprovada de calça por bermuda. Não alterar mais nenhuma característica sem autorização.
- **DEVE** usar `character-animation` para gestos naturais e individuais, caminhada com pés apoiados, poses reais, transições e interrupções corretas. **NÃO PODE** deformar bitmap para simular membros ou criar frames não aprovados; registrar pendência se faltarem.
- **DEVE** preservar Café estritamente conforme a exceção já definida: sprite original atrás da caixa, apenas animação de orelhas existente.
- **DEVE** usar `game-qa` para comparar o Vicente renderizado ao sprite original e testar visualmente os movimentos. Registrar caminhos, imagens e resultados; **NÃO VERIFICADO** não conta como aprovação.
- **NÃO PODE** iniciar a implementação do Vicente antes de a Juju estar aprovada.

## Referência de movimento obrigatória — Juju como padrão técnico
- **DEVE** consultar `.agents/skills/character-animation/references/juju-movimento.md`, inspecionar os sprites `assets/jogadores/juju-caminhada.webp` e `assets/jogadores/juju-aceno-v2.webp` e o controlador `game/body-animation.mjs` antes de animar Vicente.
- **DEVE** reproduzir os princípios de naturalidade, não a aparência, figurino ou gesto particular da Juju. **NÃO PODE** substituir o sprite oficial do Vicente por arte inventada.
- **DEVE** testar em `game-qa` os movimentos e documentar evidências; **NÃO PODE** iniciar esta tarefa antes da aprovação da Juju.
