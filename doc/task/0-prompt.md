# Prompt para Codex — Refatoração e evolução de O CABARÉ

## Contexto

Repositório: https://github.com/alvesph/cabare

Você é um engenheiro de software sênior especializado em JavaScript, jogos 2D para navegador, otimização de performance, acessibilidade e arquitetura de jogos narrativos.

Analise o código atual de **O CABARÉ** e implemente melhorias incrementais de arquitetura, desempenho e jogabilidade.

**IMPORTANTE: não reescreva o projeto do zero, não migre para Phaser, React ou outro framework e não descaracterize o jogo.**

A implementação atual utiliza HTML, CSS e JavaScript. Preserve essa stack, a identidade visual pixel art, os sprites existentes e todas as funcionalidades já implementadas.

## 1. Conceito do jogo

O CABARÉ é um RPG narrativo 2D de humor, com 13 personagens selecionáveis e um mascote, Aldebaran, vestido de Papai Noel.

Não existe um protagonista fixo. O personagem escolhido pelo jogador assume o protagonismo daquela experiência.

Cada personagem possui:

- Personalidade e comportamentos exclusivos.
- Animações próprias e easter eggs.
- Diálogos e escolhas específicas.
- Interações condicionais com outros personagens.
- Reações diferentes dependendo do cenário e de quem está jogando.

O mapa possui 13 cenários, representados por fachadas que refletem os gostos e características dos amigos.

O jogador percorre os cenários, explora, conversa, toma decisões e desencadeia acontecimentos.

A proposta é permitir experiências narrativas diferentes conforme o personagem selecionado, reutilizando o máximo possível dos recursos.

### Exemplo: Ju

Quando Ju é a personagem jogável:

- Após 10 segundos sem interação, deita e dorme.
- Ao encontrar cachorros, chama os animais.
- Seus quatro bulldogs possuem reações especiais.
- Interações com outros personagens podem desencadear animações e diálogos exclusivos.

Quando outro personagem visita a casa de Ju:

- Ela aparece dormindo em duas cadeiras.
- Sua interação e os acontecimentos podem ser diferentes.

Esses comportamentos já implementados devem ser preservados.

## 2. Primeira etapa — Auditoria técnica

Antes de alterar o código:

1. Leia `README.md`, `AGENTS.md` e os documentos em `doc/`.
2. Inspecione `script.js`, `character-actions.js`, `style.css` e `index.html`.
3. Identifique dependências entre funções, estados e elementos DOM.
4. Analise o carregamento de imagens, áudio, sprites e cenários.
5. Identifique problemas reais de performance, vazamentos de memória e riscos de regressão.
6. Verifique como os recursos gráficos são referenciados e servidos.

Não remova funcionalidades existentes.

Documente brevemente os problemas identificados e as modificações propostas.

## 3. Segunda etapa — Refatoração da arquitetura

Organize gradualmente o JavaScript em módulos ES, preservando o comportamento atual.

Sugestão de responsabilidades:

- `core/`: inicialização, estado e ciclo de vida.
- `scenes/`: cenários, transições e carregamento.
- `characters/`: dados e comportamentos dos personagens.
- `narrative/`: diálogos, escolhas, condições e eventos.
- `assets/`: recursos gráficos e sonoros existentes.
- `ui/`: interface, controles e acessibilidade.

A estrutura é uma referência, não uma obrigação. Adapte-a à arquitetura existente, evitando abstrações desnecessárias.

### Requisitos

- Evitar dependências circulares.
- Reduzir o uso de variáveis globais.
- Centralizar informações dos personagens.
- Isolar regras narrativas da movimentação.
- Criar mecanismos reutilizáveis para animações e eventos.
- Manter identificadores estáveis dos personagens.
- Garantir compatibilidade com hospedagem estática.

Não introduzir bibliotecas externas sem necessidade comprovada.

## 4. Terceira etapa — Sistema narrativo reativo

Implementar a infraestrutura de um sistema de storytelling baseado em dados, preferencialmente JSON.

O sistema deve permitir:

1. Identificar o personagem jogável.
2. Identificar a cena atual.
3. Executar diálogos condicionais.
4. Apresentar escolhas ao jogador.
5. Registrar consequências das decisões.
6. Acionar animações e eventos existentes.
7. Controlar acontecimentos já realizados.
8. Permitir diferentes desfechos sem duplicar cenas inteiras.

### Tipos de comportamento

**Passivo:** ocorre sem intervenção direta, como Ju dormir após dez segundos.

**Reativo:** ocorre quando uma condição é satisfeita, como Ju encontrar um cachorro.

**Narrativo:** ocorre a partir de escolhas, diálogos ou acontecimentos anteriores.

Utilize um modelo de eventos ou máquina de estados simples para representar esses comportamentos.

Evite grandes estruturas de `if/else` específicas para cada personagem.

A execução de ações narrativas deve usar um registro de comandos permitidos. Não executar código arbitrário proveniente de arquivos JSON.

O sistema precisa ser extensível para os 13 personagens.

### Escopo narrativo desta implementação

Criar a infraestrutura funcional e utilizar a Ju como episódio piloto.

Não escrever automaticamente 13 histórias completas.

Não substituir ou inventar características pessoais dos participantes.

## 5. Quarta etapa — Otimização de performance

### Carregamento de assets

- Separar recursos utilizados no jogo dos materiais de referência.
- Garantir que pranchas e imagens de desenvolvimento não sejam publicadas desnecessariamente.
- Preservar os recursos originais no repositório.
- Priorizar WebP para imagens compatíveis.
- Identificar PNGs grandes que possam ser convertidos sem perda visual perceptível.
- Evitar downloads duplicados.
- Implementar carregamento sob demanda por cena.
- Pré-carregar somente os recursos necessários para a próxima transição.
- Implementar tratamento de erros e recursos alternativos quando apropriado.

### Memória

Revisar o armazenamento de cenas em `Map`.

Criar uma política de cache que considere:

- Cena atual.
- Cena seguinte.
- Cena anterior, quando útil.
- Descarte seguro de recursos antigos.

Evitar manter elementos DOM, referências e listeners desnecessários após a saída de uma cena.

Não descartar recursos compartilhados ainda utilizados.

### Animações

- Revisar o loop com `requestAnimationFrame`.
- Evitar processamento quando o jogo estiver pausado, oculto ou fora da área visível.
- Priorizar transformações CSS eficientes.
- Reduzir leituras de layout dentro de loops frequentes.
- Evitar animações simultâneas desnecessárias.
- Preservar `prefers-reduced-motion`.
- Evitar eventos disparados repetidamente sem necessidade.

Não reduzir arbitrariamente a qualidade visual.

### Metas iniciais de performance

Utilizar como referência, não como resultados garantidos:

- Download inicial desejado: até 3 MB.
- FPS desejado: 60.
- FPS mínimo de referência em aparelhos modestos: 30.
- Transições sem congelamentos perceptíveis.

Registrar medições reais sempre que possível, informando ambiente e metodologia.

## 6. Quinta etapa — Melhorias na jogabilidade

### Controles

Aprimorar a experiência em dispositivos móveis.

- Manter suporte a teclado.
- Melhorar a precisão dos controles por toque.
- Permitir movimentação sem ações acidentais.
- Deixar claramente identificados os objetos interativos.
- Preservar navegação acessível.

### Diálogos

Criar uma interface reutilizável para diálogos narrativos.

Deve oferecer:

- Identificação de quem está falando.
- Texto legível em celulares.
- Duas ou mais escolhas quando necessário.
- Opção de continuar.
- Opção de pular falas já visualizadas.
- Feedback visual de escolhas.
- Suporte completo sem áudio.

### Progresso

Implementar persistência local usando `localStorage`, com versionamento do formato de dados.

Salvar:

- Personagem selecionado.
- Cena atual.
- Cenas visitadas.
- Escolhas realizadas.
- Eventos relevantes concluídos.
- Easter eggs descobertos.

Permitir iniciar uma nova partida.

Não apagar o progresso automaticamente ao recarregar a página.

Prever recuperação segura caso os dados estejam ausentes, corrompidos ou incompatíveis.

Não adicionar banco de dados ou Firebase Authentication nesta etapa.

## 7. Sexta etapa — Episódio piloto da Ju

Usar a casa da Ju para validar o sistema narrativo.

Criar três situações de teste:

**Cenário A — Jogando como Ju**

Manter o comportamento de dormir após dez segundos, as interações com cachorros e a recepção dos bulldogs.

**Cenário B — Jogando como PH**

Permitir visitar a cena da Ju, com comportamento e diálogo diferentes, preservando as interações existentes entre eles.

**Cenário C — Jogando como outro personagem**

A Ju aparece dormindo nas cadeiras e oferece uma interação diferente das anteriores.

As três situações devem utilizar o mesmo cenário-base e compartilhar recursos visuais.

Adicionar um pequeno exemplo de diálogo com escolhas e consequências visíveis.

Os diálogos novos devem ser curtos e claramente identificados como conteúdo provisório para revisão.

Não alterar o comportamento dos personagens apenas para demonstrar novas funcionalidades.

## 8. Sétima etapa — Documentação

Atualizar:

- `README.md`
- `AGENTS.md`
- `doc/jogabilidade.md`
- Demais documentos diretamente afetados.

Eliminar instruções desatualizadas que descrevem a seleção de personagens como única funcionalidade existente.

Documentar:

- Arquitetura atualizada.
- Funcionamento do motor narrativo.
- Como adicionar personagens e comportamentos.
- Como criar diálogos condicionais.
- Como reutilizar animações.
- Política de carregamento de recursos.
- Persistência de progresso.
- Instruções de execução e testes.

O `AGENTS.md` deve estabelecer que novas funcionalidades sejam implementadas incrementalmente, sem reescrever componentes estáveis.

## 9. Testes e validação

Validar, no mínimo:

- Seleção dos 13 personagens.
- Navegação entre as 13 cenas.
- Comportamentos existentes da Ju.
- Interações do Aldebaran.
- Animações e ações especiais existentes.
- Controles por teclado e toque.
- Diálogos condicionais.
- Salvamento e recuperação de progresso.
- Reentrada em cenas já visitadas.
- Carregamento e falhas de imagens.
- Navegação com áudio desligado.
- Preferência por movimento reduzido.

Adicionar testes automatizados para a lógica narrativa e persistência, utilizando ferramentas leves quando necessário.

Não declarar testes como aprovados sem executá-los.

## 10. Restrições obrigatórias

- Não migrar para Phaser.
- Não adicionar React, Vue ou frameworks semelhantes.
- Não reescrever o projeto inteiro.
- Não eliminar easter eggs existentes.
- Não modificar a identidade visual sem necessidade.
- Não adicionar serviços pagos.
- Não implementar multiplayer.
- Não implementar todas as histórias agora.
- Não alterar o repositório com assets gerados desnecessariamente.
- Não comprometer a compatibilidade com Firebase Hosting.

Preservar especialmente as ações já implementadas dos personagens.

## 11. Entrega esperada

Execute as melhorias em etapas pequenas, verificáveis e com mudanças bem delimitadas.

Ao terminar:

1. Resuma as alterações realizadas.
2. Liste os arquivos modificados.
3. Explique as melhorias de desempenho.
4. Informe medições realizadas e limitações.
5. Apresente o funcionamento do sistema narrativo.
6. Descreva como testar os três cenários da Ju.
7. Informe testes executados, aprovados e pendentes.
8. Aponte riscos e próximas melhorias recomendadas.

**Objetivo final:** transformar o código existente em uma base leve, modular e reutilizável para um RPG narrativo reativo com 13 personagens, sem sacrificar a performance ou os comportamentos exclusivos que dão personalidade ao jogo.

Priorize a estabilidade, a experiência do jogador e a facilidade de manutenção em vez da complexidade tecnológica.

## 8. Padronização de escala e proporção dos personagens

Foi identificada uma possível inconsistência visual entre os tamanhos dos personagens jogáveis, NPCs e demais elementos animados.

Alguns NPCs parecem desproporcionalmente maiores ou menores do que os personagens selecionáveis, prejudicando a coerência visual do cenário.

### Análise obrigatória

Antes de modificar os assets, investigar:

1. As dimensões originais dos sprites e spritesheets.
2. O tamanho efetivamente renderizado de cada personagem.
3. As regras CSS responsáveis pela escala.
4. A proporção entre personagens jogáveis, NPCs, animais e objetos.
5. A influência da resolução, do tamanho da tela e do posicionamento no cenário.
6. Se existem margens transparentes nos sprites que provocam diferenças aparentes de tamanho.

### Melhorias propostas

- Estabelecer uma escala visual de referência para os personagens adultos.
- Padronizar a altura aparente dos personagens jogáveis e NPCs humanos, respeitando diferenças naturais de estatura.
- Manter Aldebaran proporcionalmente menor, por ser uma criança.
- Preservar diferenças intencionais de tamanho entre animais.
- Alinhar os pés dos sprites à mesma linha do chão.
- Corrigir inconsistências de escala sem distorcer as proporções das imagens.
- Centralizar parâmetros de escala para evitar valores arbitrários espalhados pelo CSS.
- Garantir consistência em computadores e celulares.
- Preservar a estética pixel art com renderização nítida, evitando borrões causados por redimensionamento inadequado.

### Cuidados importantes

Não redimensionar indiscriminadamente os arquivos originais.

Priorizar inicialmente correções no CSS e nas configurações de renderização.

Caso algum sprite precise ser editado, justificar a alteração e preservar o arquivo original.

Distinguir diferenças intencionais de estatura de erros na padronização visual.

### Critérios de aceitação

- Personagens adultos e NPCs humanos apresentam proporções visualmente coerentes quando estão no mesmo plano.
- Aldebaran mantém aparência e estatura de criança.
- Animais mantêm escalas compatíveis com seus respectivos tipos.
- Nenhum personagem parece flutuar ou afundar na calçada.
- As proporções permanecem consistentes nas 13 cenas.
- A renderização continua nítida em dispositivos móveis.

Criar uma comparação visual antes e depois, quando possível, e documentar as regras de escala adotadas.

## Melhoria adicional — Ação especial do Alan: lançamento de orbe

### Problema identificado

Atualmente, quando Alan encontra um NPC próximo, o lançamento da orbe pode ser acionado automaticamente.

A animação apresenta problemas de naturalidade e ritmo:

- Alan não executa um movimento convincente de lançamento com o braço.
- A ação é iniciada automaticamente em encontros.
- O NPC é capturado e libertado muito rapidamente.
- Falta uma sequência visual que comunique claramente a captura.
- A orbe não apresenta uma animação de suspense antes de libertar o personagem.

### Comportamento desejado

Transformar o lançamento da orbe em um **easter egg especial, opcional e ocasional**, inspirado de forma genérica em jogos de captura de criaturas, mantendo identidade visual própria e sem utilizar personagens, nomes, sons ou elementos gráficos protegidos de outras franquias.

### Requisitos de interação

1. Nunca lançar a orbe automaticamente apenas porque um NPC entrou no raio de proximidade.
2. Exibir um botão contextual "Lançar orbe" quando Alan estiver próximo de um NPC elegível.
3. Executar a ação somente após confirmação explícita do jogador.
4. Disponibilizar a ação tanto no teclado quanto no celular.
5. Aplicar um cooldown por NPC ou encontro para evitar repetições excessivas.
6. Impedir múltiplos lançamentos simultâneos.
7. Permitir que NPCs continuem normalmente quando o jogador ignorar a opção.
8. Evitar que a ação seja obrigatória para avançar na história.

### Sequência visual

Implementar uma máquina de estados com as seguintes etapas:

**IDLE → READY → THROW → TRAVEL → CAPTURE → SHAKE → RELEASE → RECOVER → IDLE**

**READY:** Alan interrompe a caminhada e se posiciona na direção do NPC.

**THROW:** Alan executa uma animação visível de braço, preparando e lançando a orbe. Utilizar sprites específicos, se existirem. Não simular movimento de braço de maneira visualmente inadequada com o sprite inteiro.

**TRAVEL:** A orbe se desloca até o NPC com interpolação suave.

**CAPTURE:** Um efeito luminoso representa a entrada do NPC na orbe. A transição deve ser perceptível, sem desaparecimento instantâneo.

**SHAKE:** A orbe aumenta levemente de tamanho, repousa no chão e balança três vezes, com pausas entre os movimentos.

**RELEASE:** A orbe se abre com efeito visual. O NPC reaparece, demonstra surpresa e foge.

**RECOVER:** Alan retorna à posição de repouso e recupera o controle normal.

### Diretrizes de implementação

- Reutilizar o sistema de animações existente.
- Criar sprites adicionais apenas quando realmente necessários.
- Separar animações visuais da lógica de eventos.
- Evitar temporizadores independentes e difíceis de sincronizar.
- Permitir cancelamento e limpeza segura da animação ao trocar de cena.
- Manter proporções consistentes de Alan, NPC e orbe.
- Garantir que a ação não bloqueie permanentemente o jogador.
- Respeitar `prefers-reduced-motion`, usando uma sequência visual simplificada.
- Implementar controles acessíveis e equivalentes visuais para os efeitos sonoros.
- Não adicionar Phaser apenas para implementar esta ação.

### Critérios de aceitação

- Aproximar-se de um NPC não dispara a captura.
- O jogador consegue decidir se deseja executar a ação.
- Alan apresenta uma preparação e um lançamento visualmente convincentes.
- A captura, as três sacudidas e a libertação são claramente perceptíveis.
- O NPC retorna ao mundo após a animação.
- A ação não é repetida involuntariamente.
- A movimentação e as demais interações continuam funcionando normalmente.

Preservar o humor e a identidade visual de O CABARÉ.

## Melhoria adicional — Customização de cenário por personagem usando a pasta `sprites`

### Contexto atual

Atualmente, o jogo utiliza uma base de cenário relativamente padronizada para todas as fachadas, com reaproveitamento de elementos como:

- céu
- mar
- calçada
- rua
- chão
- muros
- fundo geral da praia/orla

As fachadas variam, mas o cenário-base ainda é muito semelhante entre os personagens.

Existe uma pasta chamada **`sprites`** contendo elementos visuais reutilizáveis de composição de cenário, como peças de:

- chão
- muro
- céu
- mar
- pisos
- detalhes de rua
- outros blocos de ambientação

### Objetivo

Permitir que cada parada do mapa tenha um **cenário próprio e mais personalizado**, preservando a fachada principal já existente, mas **substituindo ou reconstruindo o fundo e os elementos de entorno** com base nos sprites disponíveis na pasta `sprites`.

Cada cenário deve refletir melhor a identidade, os gostos e o universo do personagem representado naquela casa.

### Requisitos

1. **Manter a fachada/casa como elemento principal da cena.**
2. **Reconstruir o cenário ao redor da fachada** usando os sprites da pasta `sprites`.
3. O novo cenário pode alterar:
   - chão
   - muro
   - céu
   - mar
   - rua
   - calçada
   - objetos de fundo
   - pequenos detalhes decorativos
4. O cenário deve continuar coerente com o estilo visual pixel art já adotado.
5. A composição deve continuar leve e compatível com navegação em navegador e Firebase Hosting.
6. Não substituir indiscriminadamente a casa/fachada quando o objetivo for apenas personalizar o ambiente.
7. Permitir reaproveitamento inteligente de peças, mas com composições suficientemente distintas entre os personagens.
8. Preservar a jogabilidade e os pontos de interação da cena.
9. Garantir que os elementos interativos continuem claramente visíveis.
10. Manter consistência de perspectiva, escala, linha do chão e profundidade entre fachada, personagem e cenário.

### Direção criativa

A ambientação de cada casa deve refletir o personagem homenageado.

Exemplos de intenção visual:

- **Ju**: ambiente acolhedor, cachorros, clima mais doméstico e afetivo.
- **Thales**: cenário com linguagem visual mais ligada a design, composição e comunicação visual.
- **Lucas**: elementos que remetam a futebol, cores de torcida, referências discretas ao universo dele.
- **PH**: natureza, plantas, bichos e elementos que remetam ao olhar curioso sobre espécies.
- **Alan**: cenário com clima mais pop, colecionável, divertido e colorido, sem infringir direitos autorais.
- **Jana**: viagem, organização, itens pessoais e estética de deslocamento.
- **Airton**: boteco, conversa, observação e um clima mais de julgamento/brincadeira.
- **Manu**: humor, música, referências a funk, gatos e irreverência.
- **Juju**: ateliê, artes, coração, textura criativa.
- **Vicente**: restauração, oficina, azulejo, trabalho manual.
- **Joaquim**: energia, desafio, treino, pistas visuais.
- **Genis**: aventura, trilha, viagem, lembranças.
- **Gabriel**: humor, cartas, meme, teatralidade social.

Esses exemplos são direcionamentos visuais. Não criar caricaturas ofensivas nem descaracterizar os personagens.

### Implementação técnica

- Identificar como o cenário-base atual é montado.
- Refatorar a composição de cenários para permitir **camadas parametrizadas por personagem**.
- Criar uma estrutura de dados que associe cada personagem a:
  - sprites de fundo
  - sprites de chão
  - sprites de céu
  - sprites de mar
  - muros
  - objetos decorativos
  - overlays e detalhes opcionais
- Sempre que possível, compor o cenário por camadas reutilizáveis em vez de gerar imagens únicas rasterizadas.
- Permitir que a fachada existente continue sendo inserida sobre essa composição.
- Evitar hardcode excessivo espalhado pelo código.
- Garantir que a troca de cenário não quebre animações, colisões, navegação ou pontos de visita.
- Se necessário, implementar fallback para o cenário padrão quando algum conjunto de sprites ainda não estiver definido.

### Critérios de aceitação

- Cada personagem passa a ter um cenário visualmente mais próprio, sem depender apenas da troca de fachada.
- A fachada continua preservada e integrada ao cenário.
- O fundo pode ser reconstruído usando os sprites da pasta `sprites`.
- O jogo continua leve, funcional e visualmente coerente.
- Jogador percebe diferença real entre as paradas.
- Os cenários reforçam a personalidade de cada personagem.
- A navegação e os elementos interativos continuam claros.
- O sistema permite futuras trocas sem refazer toda a cena manualmente.

### Observação importante

Quando solicitado a “trocar o cenário”, interpretar corretamente que o objetivo é:

- **preservar a casa/fachada**
- **substituir o fundo e o entorno**
- **reconstruir a cena com base nos sprites da pasta `sprites`**
- **personalizar visualmente cada parada conforme o personagem**

Não substituir a identidade visual da casa quando a solicitação for apenas mudar o ambiente ao redor.