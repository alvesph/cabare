# O CABARÉ — Planejamento da cena do Joaquim (Joa)

> **Status: conceito aprovado para planejamento; conteúdo e mecânicas ainda sujeitos a revisão. NÃO IMPLEMENTAR automaticamente.** Este arquivo descreve o que o jogador encontrará, não autoriza mudar sprites, código ou regras de progressão.

## Quem é Joaquim
- Farmacêutico; já conciliou emprego de farmacêutico com negócios próprios, incluindo uma farmácia e um ponto de venda de açaí. Hoje trabalha exclusivamente como farmacêutico.
- Proativo, energético, carismático, agitado e muito dedicado ao trabalho; tendência a acumular tarefas. Humor baseado na correria e nas demandas simultâneas, não em incompetência.
- Gosta de desafios e de animes, especialmente Naruto. A referência ao anime deve ser **easter egg discreto**, não tema principal.
- É fluente em Libras e conversa naturalmente em Libras com o namorado **Thales**, designer gráfico surdo, também fluente. Não usar a língua de sinais como piada nem como detalhe superficial.
- Preservar rosto, roupa e sprites oficiais já existentes; nenhuma alteração de aparência foi aprovada.

## Conceito aprovado: A LOJA MALUCA DO JOA
**Um único estabelecimento improvável**, que mistura farmácia, balcão de açaí e administração/escritório no mesmo imóvel. **Não** criar três lojas lado a lado. Substituir conceitualmente a fachada rosa com foco em Naruto por uma composição comercial 2D estilo arcade, colorida, coesa e legível.

### Composição sugerida (ajustar após auditar a cena e assets)
- **Área A: farmácia (esquerda)** — prateleiras, balcão de atendimento, letreiro/cross farmacêutico e embalagens genéricas fictícias; evitar nomes reais, instruções de automedicação e símbolos ilegíveis.
- **Área B: açaí (centro)** — máquina/liquidificador, copos roxos e pedidos visuais. Pode compartilhar o balcão com a farmácia de modo absurdamente engraçado, mas deixar separação visual clara entre alimentos e medicamentos; o humor é a quantidade de tarefas, **não** servir comida junto a medicamentos ou sugerir prática sanitária real.
- **Área C: escritório minúsculo (direita)** — telefone, recibos, agenda lotada, calculadora e um tablet/notebook com videochamada de Thales. Todos no **mesmo estabelecimento**, com elementos sobrepostos intencionalmente, porém sem poluição visual.
- Fachada aberta para a calçada, como palco lateral de videogame; nenhuma porta obrigatória. Um letreiro cômico provisório como “JOA — RESOLVE TUDO” pode ser testado na arte, mas texto final não está aprovado.
- A calçada é corredor livre e contínuo; elementos internos da loja não podem bloquear ou comprimir o espaço caminhável. Estabelecer chão, paredes, NPCs, frente de balcão, fundo e overlays com layers/anchors. Verificar em TV e celular horizontal (skill `game-viewport-ui`).

## Apresentação ambiental (não é minijogo)
- Joaquim se reveza rapidamente entre atendimento da farmácia, copos de açaí e telefone/documentos do escritório. Ritmo acelerado, mas legível e com pausas para o jogador interagir.
- Ações em loop **curto e limitado**; interromper ao abrir diálogo, trocar cena ou iniciar uma cutscene. Sem teleporte, colisão ou atravessamento de balcões e clientes.
- Balões visuais indicam demandas (“Tem pedido!”, “O telefone!”, “Só um minutinho!” — falas provisórias). Não depender de áudio para compreensão.
- Se Joaquim for o avatar selecionado, **não duplicar Joaquim como NPC**; usar uma variante do evento de entrada que respeite a identidade do avatar e não bloqueie controles.
- Pôster/objeto discreto de Naruto como easter egg, sem copiar arte protegida desnecessariamente. Preferir alusão original a “missão ninja” quando adequado.

## Gancho com Thales: videochamada em Libras
- Tablet/notebook com **chamada curta e ocasional**, em posição que não prejudique a cena nem a jogabilidade. Ao interagir, ampliar a janela para mostrar rosto, tronco e **as duas mãos** com precisão; versão pequena pode mostrar apenas indicação de chamada.
- Joaquim e Thales sinalizam espontaneamente; não limitar Libras a um quiz ou transformar a surdez de Thales em piada.
- **O jogo é uma surpresa**: NÃO contatar Joaquim ou Thales nem solicitar vídeos, fotos, traduções ou validação a eles sem autorização explícita futura.
- NÃO inventar gestos, sentenças ou traduções em Libras nem afirmar fluência de animação gerada por IA. Planejar somente placeholder claramente sinalizado, p.ex. “animação Libras pendente de validação”, ou sequência real obtida de fontes licenciadas e validada por consultoria independente com fluência em Libras, preferencialmente pessoa surda. Disponibilizar alternativa textual acessível sem presumir que todos os surdos usam Libras.
- A chamada estabelece um elo narrativo com a futura cena de design do Thales. Eventos não ficam disparando a cada segundo.

## Tipo de parada: SERVIÇO / TROCA / AQUISIÇÃO — não precisa de minijogo
- **Proposta principal:** o jogador chega com uma necessidade/item contextual, conversa com Joaquim e recebe ou troca por um objeto de utilidade narrativa. Pode obter um cupom, ingrediente, ferramenta ou outro item *fictício*; **item exato, destino e custo ainda NÃO DEFINIDOS**.
- A interação deve ser rápida, com escolhas simples e resultado claro; evitar cronômetro, reflexos, repetição punitiva ou pontuação obrigatória. Não estabelecer automaticamente moedas, economia global ou inventário sem decisão de sistema.
- A troca não deve criar softlock: se item requerido foi perdido, existir caminho de recuperação, nova conversa ou alternativa de obtenção; não bloquear progresso essencial por resposta errada. O usuário decide depois quais itens são opcionais ou necessários.
- Recompensa **não precisa de pin bronze/prata/ouro**; pode ser item, pista, favor, diálogo ou reconhecimento de visita. Não substituir os critérios já aprovados da Juju.
- Possível gag ao clicar várias vezes no balcão: Joaquim responde “Tô fazendo três coisas ao mesmo tempo!” (texto ilustrativo não aprovado).

## Limites de escopo e implementação futura
- Nenhuma mecânica exata, item, troca, inventário, diálogos em Libras, score ou final da cena está aprovado. Primeiro discutir com PH.
- Não alterar `game/world.mjs`, `assets/`, `index.html`, CSS, ou scripts neste planejamento.
- Quando autorizado, o Codex lê `AGENTS.md`, `doc/task/regras-gerais.md`, `pixel-art-scenarios`, `game-viewport-ui`, `character-animation` quando necessário e `game-qa`, preserva a branch `dev` e produz QA de proporção, colisão, acessibilidade, mobile, TV e regressão.
- A instrução vigente de sequência de implementação (finalizar Juju antes de Vicente) permanece; planejar Joaquim **não** significa autorizar início de implementação.
