# O CABARÉ — Implementar a cena interativa da família da Juju

## Objetivo

Implementar uma sequência narrativa animada e humorística exclusivamente no cenário da Juju, utilizando os sprites já criados e preservando a arquitetura atual do jogo.

Não modificar os outros 12 cenários.

Não migrar para Phaser ou outro framework.

## 1. Composição do cenário

Preservar a fachada original e a ambientação já aprovada da Juju.

### Cavaletes com pinturas

- Não aumentar a parede lateral.
- Posicionar de 2 a 3 cavaletes com obras da Juju.
- O quadro do coração anatômico vermelho é obrigatório.
- Escolher outras pinturas já transformadas em sprites.
- Distribuir os cavaletes sem bloquear a fachada, a movimentação ou os elementos interativos.
- Manter escala e perspectiva coerentes.

### Geladeira

- Posicionar uma geladeira à esquerda da casa, considerando o ponto de vista do jogador.
- A geladeira deve ficar fechada inicialmente.
- Criar os estados: fechada, vibrando e aberta.
- A porta deve abrir visualmente, preferencialmente com uma animação própria.

### Família dançando — sem banco

- Não colocar banco nesta cena.
- Pai e mãe da Juju começam dançando juntos; o pai canta *Borbulhas de Amor*.
- Utilizar o sprite do pai com chapéu e os sprites adequados para dança e abraço; caso faltem, documentar a pendência sem improvisar.
- Posicionar os cachorros perto do casal, respeitando escala, perspectiva e colisão.
- Manter as características dos cachorros e a pose própria da Janja, sem depender de banco ou assento.

Não inserir o irmão da Juju nesta etapa.

## 2. Sequência narrativa

Implementar a seguinte máquina de estados:

`IDLE_DANCING → FRIDGE_SHAKE → HANDLE_SEARCH_DIALOG → FATHER_APPROACH → DOOR_OPEN → GHOST_APPEAR → FATHER_SCARED → RUN_TO_MOTHER → HUG → GHOST_FRUSTRATED → GHOST_LEAVE → OPTIONAL_JUJU_HUG → RESUME_DANCING`

### IDLE_DANCING

- Pai e mãe dançam juntos; o pai canta *Borbulhas de Amor*.
- Cachorros descansando.
- Geladeira fechada.
- Cavaletes estáticos.

### FRIDGE_SHAKE

Após um intervalo inicial aproximado de 6 a 10 segundos, a geladeira começa a vibrar.

A vibração deve ser curta e perceptível.

Os cachorros podem reagir discretamente, olhando para a geladeira ou levantando as orelhas.

### HANDLE_SEARCH_DIALOG

Ao interagir com o pai, a dança é pausada e abre-se uma janela de diálogo. Ele explica que retirou a alça da geladeira e a perdeu. O minijogo acontece inteiramente dentro da janela, com três objetos ilustrados: galinha no ninho (errado, reação de desgosto do pai e −1 ponto); caixa de ferramentas (correto provisório); terceiro objeto a definir com base em outra característica do pai. Não procurar objetos no cenário. Só abrir a geladeira após encontrar a alça.

### FATHER_APPROACH

O pai caminha até a geladeira.

Usar a animação normal de caminhada, com braços e pernas, se disponível.

### DOOR_OPEN

O pai abre a porta da geladeira.

A porta deve ter uma animação visível de abertura.

### GHOST_APPEAR

O fantasma de lençol branco aparece saindo da geladeira.

- Utilizar o sprite humorístico já produzido.
- Preservar sua silhueta caricata.
- Exibir um balão com "BUUU!".
- Utilizar movimento de flutuação curto.
- Não criar uma apresentação assustadora ou realista.

### FATHER_SCARED

O pai executa uma reação de susto.

Caso haja sprite adequado, utilizar uma pose com braços erguidos ou corpo inclinado para trás.

Não simular artificialmente a reação com movimentos bruscos do sprite inteiro.

### RUN_TO_MOTHER

O pai corre de volta até a mãe, sem banco.

A movimentação deve ser suficientemente rápida para comunicar o susto, mas sem teletransporte.

### HUG

O pai abraça a mãe.

- Usar sprites de abraço, se disponíveis.
- Posicionar corretamente os dois personagens.
- Exibir pequenos corações animados.
- Manter a animação por aproximadamente 2 a 3 segundos.
- O abraço deve ter tom romântico e carinhoso.

### GHOST_FRUSTRATED

O fantasma percebe que o casal está abraçado.

- Interrompe sua tentativa de assustar.
- Faz um movimento de frustração.
- Pode exibir um pequeno balão "Ah, qual é?!"
- Não interrompe o abraço.

### GHOST_LEAVE

O fantasma se afasta flutuando e desaparece fora da área visível.

A geladeira permanece aberta.

### OPTIONAL_JUJU_HUG / RESUME_DANCING

- Se a personagem jogável for Juju, ela se aproxima, abraça os dois pais por aproximadamente 6 segundos e depois se afasta.
- Com qualquer outro personagem, não ocorre o abraço familiar adicional.
- Em ambos os casos, pai e mãe retomam a dança; os corações desaparecem gradualmente.
- O fantasma não reaparece.
- A geladeira permanece aberta.
- Os cachorros voltam ao comportamento normal.
- A cena continua jogável.

## 3. Regras de execução

A geladeira pode vibrar automaticamente, mas a abertura e a aparição da fantasma só ocorrem após a conclusão do minijogo da alça. A sequência completa acontece uma vez por entrada na cena da Juju.

Não utilizar loops automáticos que reiniciem a sequência indefinidamente.

Após o evento terminar, manter o estado final da cena.

Se o jogador sair e entrar novamente na cena, a sequência poderá acontecer novamente.

Se o jogador permanecer na mesma cena, não reiniciar o evento.

Não bloquear permanentemente a movimentação do jogador.

## 4. Animações e recursos

Inspecionar os sprites existentes antes de implementar.

Reutilizar:
- Pai com chapéu.
- Mãe da Juju.
- Fantasma.
- Cachorros da família.
- Janja.
- Obras de arte.
- Animações de caminhada, dança, abraço e gestos disponíveis.

Caso faltem sprites necessários, identificar e documentar os recursos pendentes.

Não improvisar animações corporais defeituosas.

Não substituir os sprites existentes sem necessidade.

## 5. Implementação técnica

- Isolar a sequência narrativa em um módulo ou controlador próprio.
- Utilizar uma máquina de estados simples.
- Evitar múltiplos `setTimeout` independentes e difíceis de cancelar.
- Permitir interromper e limpar a animação ao sair da cena.
- Garantir que todos os estados possam ser finalizados corretamente.
- Evitar criar múltiplos elementos DOM a cada execução.
- Carregar os sprites somente quando necessários.
- Não manter animações executando em cenas invisíveis.
- Respeitar `prefers-reduced-motion`.
- Preservar os controles de teclado e celular.

A sequência não deve interferir nas animações existentes dos personagens jogáveis.

## 6. Validação

Verificar:

1. Todos os personagens estão corretamente proporcionados.
2. Não existe banco; pai e mãe começam e terminam dançando.
3. Cachorros aparecem próximos ao casal.
4. Cavaletes exibem as obras da Juju.
5. Geladeira fica à esquerda da casa.
6. Geladeira vibra antes de abrir.
7. O desafio da alça ocorre na janela de diálogo antes de o pai caminhar e abrir a geladeira.
8. Fantasma aparece saindo da geladeira.
9. Pai se assusta e retorna à mãe.
10. O abraço apresenta corações.
11. Fantasma demonstra frustração e vai embora.
12. Geladeira permanece aberta.
13. A sequência não se repete enquanto o jogador permanece na cena.
14. Se Juju for a jogadora, ela abraça os dois pais por cerca de 6 segundos após a fantasma; nos demais casos não há abraço extra.
15. A cena continua funcionando normalmente.
16. Nenhuma outra fachada foi alterada.

## 7. Entrega

Ao finalizar:

- Informar os arquivos modificados.
- Explicar a máquina de estados utilizada.
- Listar sprites utilizados e recursos eventualmente ausentes.
- Descrever como testar a cena.
- Confirmar quais comportamentos anteriores foram preservados.
- Informar os testes efetivamente realizados.

**Importante: implementar somente a cena da Juju. Não expandir a mecânica para os outros personagens sem nova solicitação.**