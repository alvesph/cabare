# Melhoria adicional — Sistema de animações corporais dos personagens

## Contexto

Atualmente, os 13 avatares de O CABARÉ possuem movimentação corporal limitada.

Durante a caminhada, os personagens apresentam principalmente movimento das pernas, enquanto os braços e a parte superior do corpo permanecem pouco expressivos, frequentemente parecendo estar com as mãos nos bolsos.

Isso reduz a naturalidade das animações e limita a capacidade de representar suas personalidades.

## Objetivo

Evoluir o sistema de animações para permitir que personagens jogáveis e NPCs realizem movimentos corporais variados, expressivos e reutilizáveis.

As animações precisam apoiar o storytelling e os easter eggs, sem exigir a criação de um sistema completamente diferente para cada personagem.

## 1. Auditoria dos sprites existentes

Antes de implementar:

- Examinar as spritesheets atuais dos 13 personagens.
- Identificar a quantidade e a organização dos quadros.
- Verificar quais movimentos já existem.
- Identificar limitações dos sprites com braços estáticos.
- Verificar se existem partes do corpo separadas.
- Avaliar quais animações exigem novos quadros.
- Documentar os movimentos ausentes.

Não tentar criar movimentos complexos apenas com transformações CSS de personagens inteiros.

## 2. Biblioteca de animações reutilizáveis

Preparar uma biblioteca de movimentos com estados padronizados:

| Estado | Movimento |
|---|---|
| idle | Parado, respirando ou piscando |
| walk | Caminhar movimentando braços e pernas |
| crouch | Agachar |
| stand-up | Levantar |
| sit | Sentar |
| get-up | Levantar de uma posição sentada |
| wave | Acenar |
| scratch-head | Coçar a cabeça |
| gesture | Gesticular durante diálogos |
| pick-up | Pegar um objeto |
| react | Reagir com surpresa |
| interact | Executar uma interação contextual |

Não é obrigatório produzir imediatamente todas essas animações para os 13 personagens.

Criar primeiro a infraestrutura para utilizá-las e identificar quais assets ainda precisam ser produzidos.

## 3. Animações exclusivas

Manter suporte a comportamentos individuais, como:

- Ju: dormir, acordar, chamar cachorros e abraçar.
- Alan: preparar o braço, lançar a orbe e reagir.
- Vicente: gesticular durante uma história longa.
- PH: abaixar para examinar plantas e animais.
- Aldebaran: brincar, abraçar e realizar movimentos infantis.

Esses exemplos devem reutilizar estados comuns sempre que possível.

Preservar todas as animações exclusivas já implementadas.

## 4. Máquina de estados

Implementar ou evoluir um controlador de animação que permita transições previsíveis.

Exemplos:

- idle → walk → idle
- idle → crouch → stand-up → idle
- idle → sit → get-up → idle
- idle → gesture → idle
- idle → throw → recover → idle

As animações devem ter prioridades adequadas.

Uma ação especial não pode ser interrompida acidentalmente por uma animação de caminhada.

As animações também não podem deixar personagens presos permanentemente em um estado.

## 5. Movimento durante diálogos

Permitir pequenas animações enquanto os personagens conversam.

Exemplos:

- Movimentar uma mão para enfatizar uma fala.
- Inclinar levemente a cabeça.
- Coçar a cabeça ao demonstrar dúvida.
- Reagir com surpresa.
- Cruzar os braços ou mudar de postura.

Evitar movimentos excessivos ou repetitivos.

As animações devem parecer naturais dentro da estética pixel art.

## 6. Produção de novos sprites

Caso os quadros existentes sejam insuficientes:

1. Identificar exatamente os novos sprites necessários.
2. Documentar as dimensões, direção, quantidade de quadros e pose inicial/final.
3. Manter o design visual e a identidade de cada personagem.
4. Preservar proporção corporal e alinhamento dos pés.
5. Evitar imagens borradas ou interpolação inadequada.
6. Não substituir sprites originais por versões genéricas.

Se não houver recursos adequados para gerar novas poses com qualidade, não improvisar animações defeituosas.

Nesse caso, preparar a infraestrutura e registrar os assets pendentes.

## 7. Performance

- Reutilizar sequências e controladores de animação.
- Carregar somente os sprites necessários para o personagem e a cena atual.
- Evitar animações complexas em NPCs distantes ou invisíveis.
- Não criar loops de animação redundantes.
- Respeitar a preferência por movimento reduzido.
- Manter compatibilidade com dispositivos móveis.

## 8. Integração com o piloto da Juju

Como a reconstrução visual está sendo validada inicialmente na cena da Juju:

- Manter o escopo da reconstrução de cenário restrito à Juju.
- Utilizar o piloto para validar também o controlador de animações.
- Implementar ao menos um movimento adicional real, desde que exista um sprite adequado.
- Não modificar automaticamente os sprites dos outros personagens.
- Não expandir o sistema de animações para todos os personagens antes de verificar a qualidade visual do piloto.

## Critérios de aceitação

- O sistema permite executar movimentos além da caminhada.
- As animações são reutilizáveis e possuem estados bem definidos.
- Movimentos de braços não são simulados de forma artificial quando os sprites não oferecem quadros adequados.
- A identidade visual dos personagens é preservada.
- Não existem transições bruscas ou personagens presos em poses.
- O sistema é compatível com futuras animações exclusivas.
- A performance e os controles existentes são preservados.

**Importante: priorizar qualidade e consistência visual. Não gerar uma grande quantidade de animações improvisadas apenas para cumprir a lista de movimentos.**