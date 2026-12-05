# O CABARÉ — Planejamento da cena do Vicente (Valdivino)

> **Status:** cenário e ambientação aprovados para documentação; **minigames, pontuação e fluxo de desafios ainda não definidos**. Este documento é planejamento, não autorização para implementar automaticamente. Consolidado a partir das decisões da conversa.

## Identidade do personagem
- Vicente (Valdivino), namorado da Juju; formação em fisioterapia; artista e restaurador, também interessado em xilogravura e marcenaria.
- Metódico, minucioso e detalhista, especialmente ao trabalhar e contar histórias. Acumula objetos encontrados, inclusive pedras grandes que tenta levar para casa.
- Figurino: **bermuda**, coerente com o personagem real; preservar rosto e identidade do sprite existente. Sua reação verbal característica começa com **“Nãooo...”**; Juju o chama de **“boca de sacola”**.
- Origem no Ceará é contexto pessoal, mas **não é necessário tematizar Cariri nem repetir paisagens regionais**. Outros personagens também são cearenses.
- **Não repetir** a cena de argila inspirada em *Ghost*: ela pertence exclusivamente ao cenário da Juju.

## Composição espacial aprovada
A cena não é uma casa genérica. É a fachada de uma **oficina de restauração aberta para a calçada**, inteiramente legível sem entrar por uma porta.

| Faixa horizontal aproximada | Ambiente |
|---|---|
| **25% à esquerda** | Montanha enorme de pedras acumuladas pelo Vicente, quase da altura da oficina; variadas em tamanho; podem ter etiquetas engraçadas |
| **55% ao centro** | Oficina aberta, protagonista visual: bancada de restauração, azulejos antigos, peças de madeira, ferramentas, formões, matrizes de xilogravura, quadros e objetos em reparo |
| **20% à direita** | Pequeno pátio/área externa com peças aguardando restauração; inserir elementos secundários de modo organizado |

A distribuição é uma referência de composição, não coordenadas rígidas. Priorizar circulação livre, linha do chão, profundidade correta e legibilidade no **celular horizontal**. Montanha não pode esconder oficina nem bloquear a calçada. Prateleira de luvas integrada discretamente à oficina, não como obstáculo.

### Paleta aprovada
Oficina artesanal antiga, quente e envelhecida: **areia #C5A477**, **terracota #9A6545**, **madeira escura #704B38**, **verde-sálvia #667367**, **creme #D9C8A9**, **grafite #373B38**. Pedras em cinza/bege. Ajustar conforme o conjunto de sprites, sem alterar a direção geral.

### Objetos e detalhes cênicos
- **Armário/prateleira fechada de porta-garrafas térmicos de 600 ml**, com muitas unidades de marcas variadas (Stella, Heineken, Skol e outras). Vicente costuma trazer esses porta-garrafas dos bares. **Interação futura:** abrir, vários caem, ele se assusta, tenta esconder e começa uma justificativa interminável. Reservar a possibilidade de animação, mas **não definir minigame/pontuação agora**. Reusar sprite-base com variações visuais quando viável.
- **Fogareiro e panela de macarronada com frango parcialmente aparente**, vapor/borbulhas discretos. Referência ao episódio em que levou **quatro horas** para preparar a macarronada numa casa de praia. Possível relógio alusivo às quatro horas. Colocar em canto visualmente seguro, separado das ferramentas, sem poluir a cena; interação futura, sem regras ainda.
- **Pequeno desenho/quadro de tatuagem** entre os trabalhos da oficina, posição exata em aberto. Referência para uma conversa cômica futura sobre uma tatuagem da Juju; **não expor detalhes íntimos pessoais**. A piada deve recair na indiscrição e nas histórias do Vicente, não sobre a intimidade dela.
- **Café**, cachorro do Vicente: usar **exatamente o sprite existente com roupinha**, antropomorfizado e mostrando só metade superior do corpo. Posicionar **atrás de uma caixa de madeira perto da bancada**, com parte inferior escondida e apoio visual convincente. **Preservar exclusivamente a animação de orelhinhas já existente.** Não adicionar movimentos de cabeça, patas, caminhada, susto ou outra animação, nem recriar o sprite.

## Estados e presença dos personagens
**Quando o jogador é outra pessoa:** Vicente é NPC concentrado restaurando um azulejo antigo na bancada. Pequeno loop de lupa, pincel e inspeção cuidadosa, com fluidez e sem exagero; não duplicar NPC caso Vicente seja o avatar escolhido.

**Quando Vicente é o personagem selecionado:** sequência de chegada **uma vez por visita**: ele entra carregando pedra grande, leva à pilha, coloca a pedra, a pilha balança discretamente sem desmoronar, limpa as mãos, ajeita a bermuda e segue para a bancada. Evitar teleporte, colisão e caminhadas fora da calçada. A prateleira de luvas permanece fechada até uma interação futura.

**Participação rápida da Juju:** ao acionar futuramente a referência da tatuagem, Juju surge **numa janelinha lateral / cameo rápido**, interrompendo a história antes que Vicente revele detalhes. Falas de referência:
- Vicente: “Nãooo! Vocês não sabem a história dessa tatuagem... Essa tatuagem foi paga com o próprio corpo!”
- Juju: “Vicente, boca de sacola! Tu vai contar essa história de novo?!”
- Vicente: “Mas eu nem comecei!”
Tratar essas falas como proposta criativa, sujeita a revisão antes de implementar. **Se o avatar for Juju, ela própria faz a interrupção; não renderizar Juju duplicada.** A aparição é curta, não requer NPC Juju parado o tempo todo e não repete a interação romântica da cena dela. Pode ser interação comum ou futuramente minigame, **indefinido**.

## Regras de composição e reutilização
- Criar **um fundo coeso por cena**. Evitar camadas redundantes de backgrounds inteiros, mar, céu e nuvens incompatíveis; a oficina **não precisa de praia nem de mar**. Organizar camadas de fundo distante, fachada, objetos, calçada, personagens e primeiro plano com z-order consistente.
- Cenários dos demais personagens devem ser variados; **fachada não significa sempre casinha**. Não reproduzir automaticamente o fundo da orla.
- Preferir sprites existentes no repositório e na biblioteca local de ambientes do usuário (esta última precisa ser disponibilizada antes do uso). Materiais novos podem vir de bibliotecas confiáveis como Kenney, itch.io ou OpenGameArt, **após conferência de licença, estilo e escala**. Não presumir que assets locais estão disponíveis no GitHub.
- Evitar poluição visual. Distribuir os elementos por zonas; objetos pequenos agrupados; preservar calçada livre, escalas coerentes e contraste de elementos interativos.
- Não redesenhar rostos aprovados; preservar proporção individual e roupas características. Reutilizar animações, mas sem padronizar todos com mãos no bolso; gestos e braços devem fazer sentido para cada personagem.
- Todas as falas e sons essenciais têm equivalentes visuais/textuais; respeitar preferência por movimento reduzido.

## QA e critérios de aceitação para futura implementação
1. **Funcional:** verificar chegada com Vicente selecionado e visita com outros avatares, estados sem NPC duplicado, retorno à cena e eventos futuros sem disparos repetidos.
2. **Visual:** capturas reais da cena completa em celular horizontal, inspeção de paleta, legibilidade, escala, perspectiva, enquadramento, posicionamento da pilha, bancada, panela, armário e Café.
3. **Movimentação:** trajetória válida sobre calçada, colisão e sobreposição corretas; nada de personagens ou animais atravessando paredes, objetos ou caixas; Café não flutua.
4. **Animações e estado:** loops discretos, transições e taps rápidos; Café **só mexe as orelhas**; a entrada com pedra não repete automaticamente na mesma visita.
5. **Acessibilidade e desempenho:** controles por toque/teclado, indicações textuais de efeitos, movimento reduzido, desempenho responsivo.
6. **Evidência:** testes executados, resultados e capturas demonstrativas; testes não executados marcados **“não verificado”**. Teste automatizado aprovado **não substitui inspeção visual**. Não declarar concluído caso uma verificação obrigatória falhe.

## Pendente — não inventar ainda
- Definição dos **minigames**, mecânicas, ordem, erros, pontuação e pins do Vicente.
- Decidir quais eventos descritos acima virarão desafios e quais serão apenas easter eggs.
- Seleção final dos recursos gráficos, posição exata da tatuagem, ajustes finos de objetos e animações de interações futuras.
- Nada deste documento, sozinho, altera a implementação ou as cenas existentes.

> **Registro da decisão:** a cena da Juju e a interação *Ghost* permanecem exclusivas dela. Vicente tem cenário próprio; sua cena romântica, se houver, deverá ser outra e ainda não foi definida.
