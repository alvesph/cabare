# Referência técnica — movimentação da Juju

**Status:** exemplo técnico identificado no repositório, ainda sujeito à validação visual final no prompt 3A. Não interpretar como aprovação integral da cena ou de alterações faciais/figurino.

## Fontes concretas (não duplicar assets)
- `assets/jogadores/juju-caminhada.webp`: spritesheet ativa de caminhada, 540 × 84 px, uma pose de repouso e quatro poses de caminhada voltadas para a esquerda, utilizadas duas vezes cada no ciclo. Espelhamento da folha inteira para a direita; braços fora dos bolsos, direção coerente e pés alinhados ao chão.
- `assets/jogadores/juju-aceno-v2.webp`: três células de 60 × 84 px (total 180 × 84 px), com mão subindo, duas poses abertas alternadas e retorno; escala e apoio dos pés alinhados à caminhada.
- `game/body-animation.mjs`: controlador de repouso, caminhada e ações. Ações têm prioridade sobre caminhada, são encerradas após o ciclo e canceladas quando a cena muda; com movimento reduzido, usar pose fixa.
- `doc/direcao-de-arte.md`: seção sobre o piloto de reconstrução da Juju, com explicações de quadros, proporções e convenções de animação.
- `tools/runtime-assets.txt`: lista de inclusão dos sprites no pacote servido.

## Procedimento obrigatório antes de animar outro personagem
1. **DEVE** abrir esta referência, os dois arquivos WebP da Juju e a implementação real em `game/body-animation.mjs`. **DEVE** inspecionar os quadros disponíveis, não apenas ler seus nomes.
2. **DEVE** reproduzir os princípios observáveis: pés ancorados na linha do chão; silhueta/escala estáveis; poses realmente desenhadas; braços e pernas coordenados; gesto com início, desenvolvimento e retorno; passagem natural entre idle, walk e ação.
3. **NÃO PODE** copiar a aparência, roupas, rosto ou gesto específico da Juju para outros personagens. O exemplo define a **qualidade técnica do movimento**, não o mesmo repertório de gestos.
4. **DEVE** localizar o sprite oficial do personagem em `assets/jogadores/` e conferir identidade visual, incluindo marcas faciais, figurino, cores e acessórios, antes de alterar frames. Exceções somente se expressamente autorizadas.
5. **NÃO PODE** deformar bitmap inteiro, improvisar membros nem inventar frames ausentes. Se a ação exigir novos quadros, registrar pendência, manter pose estática coerente quando possível e não declarar a animação aprovada.
6. **DEVE** usar a Skill `game-qa` para comparar o personagem renderizado ao sprite original e inspecionar visualmente caminhada, gestos, transições, interrupção e movimento reduzido em navegador.
7. **DEVE** declarar no relatório os caminhos usados, frames e estados avaliados, observações, evidências de captura e resultado PASSOU/FALHOU/NÃO VERIFICADO.

## Limites da referência
- A naturalidade descrita em `doc/direcao-de-arte.md` é um padrão técnico documentado, **não** certificação de teste visual feito nesta atualização.
- A pinta indevida mencionada no planejamento **não** é parte autorizada da identidade da Juju. A comparação facial deve usar o sprite/retrato aprovado, e qualquer diferença indevida deve ser corrigida.
- Não criar GIF artificial dizendo que foi extraído da execução. Uma demonstração animada adicional só será incluída após captura real validada e aprovação do usuário.
