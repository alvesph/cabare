# O CABARÉ — Regras gerais obrigatórias de cenário, personagens e QA

**Status:** decisões aprovadas em planejamento. Aplicar em TODAS as tarefas futuras de cenário/personagens. Não reimplementar o jogo inteiro ao ler este arquivo.

## 1. Fluxo de trabalho e escopo
- Leia `AGENTS.md`, este arquivo e o planejamento específico da cena antes de alterar código. Verifique o que já existe no repositório e preserve recursos aprovados.
- Execute **uma tarefa de cada vez**, respeitando a prioridade do índice em `doc/task/README.md`. Não extrapole para outros cenários.
- O cenário da **Juju deve ser concluído e validado antes do início da implementação do Vicente**. O prompt 4 do Vicente já está escrito, mas aguarda essa aprovação.
- Separe claramente planejamento, assets ausentes, implementação e testes. Não declarar entregue trabalho que não foi executado. Não confundir descrição de cena com minigame aprovado.
- Em caso de conflito, prevalecem as **decisões mais recentes expressas nos documentos de finalização** sobre prompts históricos. Apontar conflitos relevantes.

## 2. Identidade visual dos personagens
- 13 avatares adultos; Ju e Juju são diferentes. Preservar rostos/retratos já aprovados.
- Não forçar corpo, roupa e pose idênticos: **Manu** e **Gabriel** mais cheinhos; **Ju** também cheinha, mas menos que Manu. Fazer adaptações respeitosas de silhueta, tronco, braços e animação; não exagerar nem redesenhar rostos.
- **PH e Vicente usam bermuda**, não calça padrão. Roupas devem representar a pessoa.
- O piloto da **Juju** define o padrão de qualidade dos braços fora dos bolsos e movimentos de mãos; não duplicar literalmente todas as poses. Cada pessoa deve ter gesto próprio (ex.: Ju acena; gestos de Vicente e Genis devem combinar com suas personalidades). Válido para NPC e avatar jogável.
- Priorizar sprite original, spritesheet existente e quadro de animação real. Não simular braço com deformação artificial de bitmap inteiro. Se faltarem quadros, registrar asset pendente, sem criar arte desconexa.
- Compartilhar sistema/controlador de estados, mas respeitar diferentes corpos, figurinos, silhuetas, alinhamento dos pés e poses. Personagens nunca devem parecer flutuar.

## 3. Cenários distintos, coerentes e limpos
- Fachada representa uma **parada interativa**, não necessariamente uma casa. Pode ser oficina, ateliê, estúdio, bar etc. Cada local deve expressar a personalidade correspondente. Não clonar a mesma casa nem reproduzir praia/orla em todos os trechos.
- **Uma composição de fundo coerente por cena:** não empilhar fundos completos incompatíveis com céu, mar, nuvens ou horizonte duplicados. Se necessário, desligar elementos herdados do cenário global antes de montar a parada específica.
- Separar claramente camadas: fundo distante, céu/horizonte, fachada, elementos decorativos, piso/calçada, objetos de interação, NPCs/avatar e primeiro plano. Z-order correto para objetos e animais.
- Evitar poluição visual: destacar alguns objetos característicos, agrupar itens menores por zonas e manter foco visual; evitar elementos redundantes.
- Manter escala/perspectiva uniforme: pés no chão **caminhável**, caminhos válidos, paredes e objetos sólidos com colisões; NPCs/cachorros não podem atravessar caixas, personagens, paredes ou entre si. Testar especialmente trajetos durante cutscenes.
- **Juju** tem cenário próprio já aprovado; **Vicente** terá oficina aberta na composição 25% pedras / 55% oficina / 20% pátio, documentada em `doc/planejamento-personagens/vicente.md`. NÃO repetir *Ghost* no Vicente.

## 4. Uso de assets, áudio e performance
- Inspecionar `assets/`, sprites e documentação de referências antes de criar qualquer recurso. **Não recriar o Café do Vicente**: usar sprite já existente com roupinha e **somente** animação existente das orelhinhas, atrás de uma caixa que esconda a metade inferior.
- A biblioteca de ambientes local do usuário **não está automaticamente disponível ao Codex**; só utilizar se for fornecida ao repositório/ambiente. Novos assets externos (Kenney, itch.io, OpenGameArt etc.) só após checar origem, direitos/licença e compatibilidade com pixel art 2D. Registrar créditos necessários.
- Reutilização máxima, imagens leves e carregamento por cena. Evitar animações redundantes e vazamentos ao trocar de parada. Avaliar no celular real/emulador horizontal, priorizando fluidez.
- Áudio é opcional e configurável; todos os sons e diálogos importantes precisam de indicação visual/textual. Não incorporar gravações protegidas de *Ghost* ou *Borbulhas de Amor*.
- Respeitar `prefers-reduced-motion`, usuários surdos, interação por teclado/mouse/toque e leitura clara dos balões.

## 5. UX e progressão
- Acesso via navegador/link, sem instalação obrigatória. **Celular horizontal** como orientação principal; em retrato exibir indicação clara para girar. Se suportado, fullscreen/lock de orientação pode ser solicitado sem comprometer navegadores incompatíveis.
- Cena deve apresentar título automaticamente ao entrar; porta não precisa ser clicada para carregar uma fase.
- Todas as interações devem ser acessíveis sem ouvir sons. Pontuação/bronze/prata/ouro **somente quando definidos no planejamento da respectiva cena**.
- **Variedade de paradas (planejamento transversal):** leia `doc/jogabilidade-tipos-de-paradas.md`. Nem toda parada exige minijogo: compras fictícias, trocas, serviços, explorações e encontros narrativos são possíveis. Não criar pontos/pins, inventário, moedas ou condições de progressão sem decisão explícita da cena; preservar desafios e regras já aprovados da Juju. O contrato geral de progressão sem minijogo permanece pendente de definição, e **esta regra não altera o runtime automaticamente**.
- **Libras autêntica:** nenhuma animação ou tradução improvisada deve ser apresentada como Libras correta. No planejamento de Joaquim e Thales, a surpresa é preservada; não contatar os homenageados sem autorização. A representação futura exige fontes licenciadas e validação linguística externa com sinalizantes fluentes, preferencialmente pessoas surdas, mais alternativas acessíveis.
- Botão de **pular cena** é exclusivamente para ambiente de desenvolvimento/teste, não concede pontuação, pin nem progresso. Em produção, avançar quando os desafios obrigatórios estiverem concluídos e o pin concedido. Evitar bloquear o usuário por erros de resposta.

## 6. QA obrigatória — gate real de conclusão
Cada tarefa de implementação deve produzir **evidências** de:
1. **Funcional:** cada opção de diálogo, alternativas erradas/certas, score, progresso, persistência, revisita e avatar selecionado conforme escopo; toques repetidos e saídas durante sequências.
2. **Visual:** capturas reais inspecionadas em pelo menos resolução mobile landscape; proporção, posição, perspectiva, fundo, sobreposições, sprite legível e sem poluição. Não basta dizer que a screenshot foi gerada; **inspecioná-la**.
3. **Movimentação/colisão:** caminhar somente onde permitido, pés no chão, desvio de obstáculos, profundidade correta, cães/objetos sem clipping.
4. **Animações/estados:** transições, interruptibilidade, ausência de loops indevidos, múltiplos taps, avatar/NPC sem duplicação e limpeza ao sair.
5. **Acessibilidade/performance:** texto para cues de áudio, interação por teclado/toque, movimento reduzido, carregamento e responsividade.
- Registrar **comandos de teste, resultados reais, arquivos alterados, screenshots e checklist por requisito**. Não mascarar itens não executados: escrever **NÃO VERIFICADO**.
- Teste unitário/browser aprovado não prova qualidade visual. Falha em qualquer item obrigatório **bloqueia marcar como pronto** até correção ou registro de bloqueio.

## 7. Contrato explícito de identidade e movimento para TODO o elenco
- **DEVE** localizar e utilizar os arquivos oficiais do personagem em `assets/jogadores/` antes de criar ou animar avatares e NPCs. Registrar o caminho usado. Se não localizar o sprite aprovado, **NÃO PODE** inventar substituto: registrar bloqueio.
- **DEVE** preservar rosto, cabelo, marcas faciais, silhueta, figurino, cores e acessórios do sprite original; **NÃO PODE** acrescentar pintas, tatuagens ou roupas não aprovadas. **Juju não tem pinta no rosto.**
- **DEVE** aplicar exclusivamente as alterações expressamente autorizadas por tarefa, como calça por bermuda, sem modificar o restante.
- **DEVE** produzir movimento natural para TODOS os personagens: gestos individuais, braços/mãos com poses reais, ciclos de caminhada sem deslizar pés, transições e interrupções consistentes. **NÃO PODE** deformar o bitmap para fingir articulação ou reutilizar poses idênticas sem respeitar cada personagem.
- **DEVE** usar `character-animation` para construção e `game-qa` para conferir fidelidade visual e movimento em navegador real. O resultado da comparação e os caminhos dos assets **DEVEM** constar do relatório; sem verificação real, indicar **NÃO VERIFICADO**.
- Os prompts 3A e 4 **DEVEM** aplicar este contrato diretamente, não apenas mencioná-lo por referência. A cena do Vicente **NÃO PODE** começar antes da aprovação da Juju.
