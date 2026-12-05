# O CABARÉ — Ajustes e melhorias na cena da Juju

## Objetivo

Refinar a cena da Juju para deixá-la mais coerente visualmente, mais divertida e com melhor leitura de animação e composição.

Trabalhar **somente na cena da Juju**.

Não alterar os outros cenários.

Preservar a identidade visual já construída, mas aplicar os ajustes abaixo.

---

## 1. Ajustes de composição do cenário

### Geladeira
Reposicionar a geladeira para ficar **encostada na lateral esquerda da casa**, em vez de ficar afastada.

### Regras para a geladeira
- A geladeira deve ficar **de lado**, integrada à parede da casa.
- Quando a porta abrir, **não deve aparecer o fundo interno da geladeira de forma estranha ou vazia**.
- A composição deve sugerir que a fantasma realmente estava “dentro” dela.
- A abertura da porta deve favorecer a saída da fantasma.
- A geladeira continua sendo um ponto visual importante da cena.

### Pais dançando — sem banco
- Remover o banco da cena; ele não faz parte da versão atual.
- Pai e mãe começam dançando juntos, com o pai cantando *Borbulhas de Amor*.
- Preservar escala, contato com o chão e espaço de movimentação, sem colisões com animais ou objetos.

### Cavaletes
Como a geladeira vai encostar na lateral da casa, isso afeta o espaço do cavalete do coração.

### Regras para os cavaletes
- Reposicionar o cavalete do coração vermelho.
- Colocar o cavalete do coração **próximo ao outro cavalete do lado direito da casa**.
- Manter os cavaletes organizados e legíveis.
- Não bloquear porta, janela, personagem jogável ou elementos interativos.

### Elementos móveis da rua
Remover os animais genéricos que correm pelo cenário.

### Regras
- Remover cães/gatos genéricos que cruzam a rua nesta cena da Juju.
- Manter apenas os animais da própria cena.
- A ave voando no céu pode permanecer.

---

## 2. Ajuste de proporção da Janja

A Janja precisa ficar um pouco maior para se integrar melhor aos outros cachorros da cena, especialmente à Inês.

### Regras
- Aumentar levemente a escala da Janja.
- Manter a pose característica dela.
- Ajustar proporcionalmente, sem exagerar.
- Garantir que ela continue coerente com o estilo pixel art do jogo.

---

## 3. Sequência narrativa principal — fantasma da geladeira

Refinar a sequência já implementada.

### Fluxo desejado

`IDLE_DANCING → FRIDGE_SHAKE → HANDLE_SEARCH_DIALOG → FATHER_APPROACH → FRIDGE_OPEN → GHOST_EMERGE → SCARE → FATHER_RUNS_BACK → HUG → GHOST_COMPLAINS → GHOST_FLIES_TO_CAMERA → OPTIONAL_JUJU_HUG → RESUME_DANCING`

### Etapas

#### IDLE_DANCING
- Pai e mãe da Juju dançam juntos; o pai canta *Borbulhas de Amor*.
- Cachorros posicionados próximos.
- Janja presente na cena.
- Geladeira fechada.
- Cavaletes visíveis.

#### FRIDGE_SHAKE
- A geladeira vibra.
- Vibração perceptível, mas não exagerada.

#### HANDLE_SEARCH_DIALOG
- Ao interagir com o pai, a dança é pausada e abre-se uma caixa de diálogo com o minijogo da alça desaparecida da geladeira.
- O jogador escolhe entre três objetos ilustrados **dentro da caixa de diálogo**, sem busca pelo cenário: galinha no ninho (escolha errada, o pai faz cara feia e perde-se 1 ponto); caixa de ferramentas (resposta correta provisória); terceiro objeto ainda a definir a partir de uma referência pessoal.
- O pai só abre a geladeira depois que o jogador encontrar a alça.

#### FATHER_APPROACH
- O pai deixa a dança e caminha até a geladeira após receber a alça.

#### FRIDGE_OPEN
- O pai abre a geladeira.

#### GHOST_EMERGE
- A fantasma sai de dentro da geladeira.
- Não mostrar o interior da geladeira de forma estranha.
- A saída da fantasma deve parecer natural.

#### SCARE
- A fantasma assusta o pai.
- O pai faz uma animação clara de susto.

#### FATHER_RUNS_BACK
- O pai corre de volta até a mãe.

#### HUG
- O pai abraça a mãe.
- Aparecem corações.
- A cena precisa ter tom carinhoso e engraçado.

#### GHOST_COMPLAINS
- A fantasma reage frustrada.
- Exibe um balão com:
  - **“Ah, qual é?”**

#### GHOST_FLIES_TO_CAMERA
Depois disso, a fantasma **não simplesmente vai embora para o lado**.

Ela deve:
- voar rapidamente **em direção à câmera / ao jogador**
- crescer de tamanho enquanto avança
- atravessar visualmente a tela
- desaparecer ao final da animação

A ideia é parecer que ela está voando na nossa direção e saindo pela “frente” da cena.

Essa animação deve ser cômica e chamativa.

#### OPTIONAL_JUJU_HUG / RESUME_DANCING
- A geladeira permanece aberta e a fantasma não volta.
- Se a personagem jogável for Juju, ela se aproxima e abraça os dois pais por cerca de 6 segundos, depois se afasta.
- Para qualquer outro personagem, não há abraço familiar adicional.
- Nos dois casos, pai e mãe retomam a dança juntos.
- A cena não reinicia automaticamente enquanto o jogador continuar ali.

---

## 4. Ação especial da Juju com os pais

Adicionar uma interação especial quando a personagem jogável for **Juju**.

### Condição
Essa ação deve acontecer **somente quando a personagem selecionada for a Juju**.

### Sequência
Após a saída da fantasma, se a personagem jogável for Juju, ela se aproxima dos pais e abraça os dois por aproximadamente **6 segundos**. Depois se afasta e os pais voltam a dançar. Para os demais personagens, os pais voltam diretamente à dança.

### Regras
- Não há banco nem interação de sentar.
- Manter o abraço afetuoso, proporcional e sem teletransporte.
- Fazer a transição de volta à dança com suavidade.

---

## 5. Falas da Janja

A Janja será uma cachorra especial da cena.

Ela é a única cachorra que “fala”, por meio de balões de texto.

### Conceito
A Janja reclama do fato de que antes a casa era mais tranquila e agora está cheia de filhotes/cachorros.

### Regras
- A Janja pode exibir balões periodicamente.
- Não precisa falar o tempo todo sem parar.
- As falas devem aparecer em intervalos razoáveis.
- O tom deve ser engraçado e resmungão.
- As falas devem acontecer especialmente quando Juju estiver por perto, ou em momentos ociosos.

### Exemplos de falas
Criar várias falas curtas inspiradas nesse estilo:

- “Antes essa casa era só minha e da minha mãe…”
- “Agora tem filhote pra todo lado. Droga.”
- “Eu tinha mais paz nessa casa.”
- “Era tudo mais silencioso antes.”
- “Ninguém respeita mais o meu descanso.”
- “Eu era a estrela daqui, viu?”
- “Tá lotado de cachorro nessa casa.”
- “Saudade de quando eu era filha única.”
- “Eu tinha sossego. Agora tenho companhia demais.”
- “Isso aqui virou creche canina.”

### Observações
- Variar os textos.
- Evitar repetição excessiva da mesma fala.
- Não deixar os balões atrapalharem a leitura da cena.
- Janja é a única cachorra com esse tipo de fala.

---

## 6. Comportamento geral da cena

### Regras gerais
- A geladeira pode vibrar antes da interação, mas a fantasma só aparece depois da conclusão do desafio da alça; não repetir a sequência durante a mesma entrada.
- Não repetir automaticamente em loop contínuo.
- A Janja pode continuar com falas ocasionais mesmo após o evento principal.
- A cena precisa continuar leve e funcional.
- Não travar movimentação do jogador além do necessário.
- Manter compatibilidade com teclado e celular.
- Respeitar `prefers-reduced-motion`, oferecendo versão simplificada das animações mais chamativas.

---

## 7. Implementação técnica

### Diretrizes
- Ajustar a composição da cena da Juju.
- Atualizar posicionamento dos elementos.
- Refatorar a sequência da fantasma, se necessário.
- Implementar a nova animação “voando para a câmera”.
- Implementar o comportamento da Janja com balões de fala.
- Implementar a ação extra da Juju abraçando os pais.
- Evitar criar múltiplos elementos duplicados a cada execução.
- Garantir limpeza correta de estados ao sair da cena.

### Não fazer
- Não modificar os outros cenários.
- Não reativar os animais genéricos correndo nesta cena.
- Não transformar a cena em uma sequência infinita.
- Não alterar desnecessariamente a fachada da casa.

---

## 8. Critérios de aceitação

A tarefa só estará concluída quando:

- A geladeira estiver encostada na lateral da casa.
- A abertura da geladeira estiver visualmente melhor.
- A fantasma sair de dentro da geladeira de forma convincente.
- O desafio da alça seja resolvido na caixa de diálogo antes de abrir a geladeira; o pai se assuste e corra para a mãe.
- O abraço e os corações funcionem bem.
- A fantasma diga “Ah, qual é?” e voe em direção ao jogador, aumentando de tamanho até desaparecer.
- Não exista banco; pai e mãe comecem e terminem dançando.
- O cavalete do coração esteja reposicionado.
- A Janja esteja um pouco maior e mais proporcional.
- A Janja tenha falas variadas reclamando da casa cheia.
- Quando a personagem for Juju, ela abrace os pais por cerca de 6 segundos após a saída da fantasma.
- Os animais genéricos correndo tenham sido removidos desta cena.
- A ave no céu possa permanecer.
- Nenhum outro cenário tenha sido alterado.

---

## 9. Entrega

Ao final:

1. Listar arquivos alterados.
2. Explicar os ajustes de layout da cena.
3. Explicar a nova animação da fantasma.
4. Informar como foi implementado o comportamento da Janja.
5. Informar como foi implementada a interação especial da Juju.
6. Descrever como testar a cena.