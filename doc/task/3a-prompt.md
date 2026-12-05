# Prompt 3A — FINALIZAR e validar a cena da Juju (prioridade antes do Vicente)

## Instrução de execução
Leia, nesta ordem: `AGENTS.md`, `doc/task/regras-gerais.md`, `doc/task/2-prompt.md` e `doc/task/3-prompt.md`; examine o código e o estado real atual da cena da Juju. **Este prompt corrige as informações desatualizadas dos prompts 2 e 3.** Execute **somente** a finalização da Juju; não execute o prompt 4 do Vicente, nem altere outros cenários.

Antes de mudar código, compare comportamento atual contra a lista abaixo. Preserve tudo que já funciona, corrija o que falta, não reinvente sprites aprovados. Fazer execução completa com evidências e sem autodeclarar testes inexistentes.

## Skills obrigatórias — carregamento explícito

**Antes de implementar**, abra e leia integralmente estes três arquivos de Skill locais, além de `AGENTS.md` e `doc/task/regras-gerais.md`:

1. `.agents/skills/pixel-art-scenarios/SKILL.md` — aplicar à composição de cenário, camadas, escala, elementos e calçada.
2. `.agents/skills/character-animation/SKILL.md` — aplicar aos sprites, figurinos, poses, animações e estados dos NPCs e avatares.
3. `.agents/skills/game-qa/SKILL.md` — aplicar à matriz completa de validação e ao gate de conclusão, incluindo screenshots inspecionadas.

**Não basta citar os nomes:** efetivamente consulte o conteúdo dos três arquivos e aplique os procedimentos pertinentes. Se a interface do Codex permitir invocação explícita de Skills, utilize-a; caso contrário, leia os arquivos pelos caminhos indicados, sem presumir que uma menção ativou a Skill.

No relatório final, inclua uma seção **“Skills utilizadas”** com, para cada uma, o caminho lido, a forma de carregamento/consulta, as atividades concretas em que foi aplicada e eventuais limitações. Não afirme ter usado Skill ou executado testes sem evidências. Falhas de carregamento devem ser informadas claramente.

## 1. Cenário e NPCs — versão aprovada
- Fachada/ateliê exterior da Juju com proporções e pixel art 2D coerentes. **Sem banco**. Não obrigar o jogador a entrar por porta: mostrar título de cena ao chegar; porta permanece decorativa/easter egg opcional.
- Pai e mãe **começam dançando juntos** e retomam dança no final; pai canta *Borbulhas de Amor* em balões, sem gravação musical protegida. Pai com chapéu, mãe e cães usam sprites existentes; cachorro sem correr aleatoriamente por cima da rua. Garantir percurso do pai **pela calçada**, jamais sobre parede.
- Geladeira de perfil encostada na lateral esquerda; abertura visual correta, sem interior vazio desconexo; fica aberta após conclusão. Cavaletes de obras reais organizados, coração anatômico vermelho presente; varal e quadros preservados; cão Janja na janela.
- **Janja** é a única cadela que fala (balões de texto) e mantém sprite de janela, com escala compatível. **Ao abrir diálogo Janja deve trocar para o sprite alternativo de roupinha**; ao fechar, restaurar sprite da janela. Sem deslocar modelo indevidamente.
- Outros cães da família ficam agrupados em local compacto junto à fachada, sem bloquear calçada, sem clipping/atravessar outros animais ou pessoas.
- Quando **Juju NÃO é avatar**, ela pode aparecer como NPC à direita trabalhando em roda de oleiro com pote de barro; loop curto. Quando Juju é avatar, **não duplicá-la**. Na aparição da fantasma, NPC Juju leva susto, amassa/desmonta o pote, dá de ombros e volta a modelar, se houver quadros adequados (não improvisar sprite quebrado).
- Quando Vicente visita a cena da Juju, preservar/implementar o **easter egg romântico opcional** da roda de oleiro inspirado no clima de *Ghost*: mãos na argila, pote entorta, barro respinga; sem áudio/filmagem protegidos e sem pontuação.
- Aviãozinho de publicidade com faixa **“Tupperware”** atravessa a cena **uma vez**, leve, sem pontuar nem impedir progresso.

## 2. Desafio obrigatório A — nomes dos seis filhotes da Janja
- Contexto: seis filhotes de **Inês e Café**; diferentes pelagens (preto, branco, caramelo etc.), usar **um sprite-base recolorido** na falta de fotos e evitar inventar retratos individuais.
- Implementar **seis rodadas sucessivas** em janelas de diálogo; cada uma apresenta o filhote e **três opções de nomes**. Uma escolha por rodada; primeira escolha correta vale **+1**, incorreta vale **0**, revela a correta e continua; não permitir farming por segundo clique. Total **0 a 6 pontos**.
- **Nomes fictícios provisórios** somente para prototipagem até chegar lista real: Pipoca, Paçoca, Bolota, Amora, Thor, Farofa. Indicá-los como provisórios na documentação/UI quando pertinente; não alegar que são nomes reais.
- Janja reclama dos **“seis capetinhas”** com humor; todas as informações importantes na tela (sem depender de som). Completar as seis rodadas marca desafio concluído mesmo com 0 pontos.

## 3. Desafio obrigatório B — alça perdida da geladeira (CORREÇÃO IMPORTANTE)
- Abrir **no diálogo com o pai**, usando **três objetos ilustrados e clicáveis dentro da caixa de diálogo** (NÃO uma caça pelo cenário).
- **RESPOSTA CORRETA DEFINITIVA: GALINHA NO NINHO CHOCANDO OVOS**. O pai odeia aves; ao clicar, faz cara de nojo, galinha se levanta e a alça aparece junto aos ovos.
- **Errado 1:** caixa de ferramentas (isca óbvia); pai procura e se irrita.
- **Errado 2:** imagem de **Nossa Senhora Aparecida** (provisória até definição de eventual outra santa); tratar com respeito.
- Iniciar este desafio com **3 pontos**; cada objeto errado **distinto** selecionado tira **1 ponto**, sem clicar novamente na mesma opção; resposta correta encerra o desafio. Assim resultado = 3 (1ª escolha), 2 (2ª), 1 (3ª). Não gerar estado impossível nem permitir fechar o desafio sem resolver.
- Importante: `doc/task/2-prompt.md` e `3-prompt.md` citam galinha errada e caixa de ferramentas certa. **IGNORE explicitamente essas definições antigas**. A galinha é a **única** resposta correta.

## 4. Sequência da fantasma — somente após B
`IDLE_DANCING → FRIDGE_SHAKE → HANDLE_SEARCH_DIALOG → FATHER_APPROACH → FRIDGE_OPEN → GHOST_EMERGE → SCARE → FATHER_RUNS_BACK → HUG → GHOST_COMPLAINS → GHOST_FLIES_TO_CAMERA → OPTIONAL_JUJU_HUG → RESUME_DANCING`

- Vibração da geladeira pode preceder desafio; **não abre nem solta fantasma antes de resolver a alça**.
- Pai instala alça, abre geladeira, fantasma sai com **“BUUU!”** visível; pai se assusta e **corre pela calçada**, volta à mãe e a abraça, corações aparecem.
- Fantasma reclama **“Ah, qual é?”** e **voa em direção à câmera**, crescendo e desaparecendo **uma só vez**, sem reaparecer. Geladeira aberta.
- Quando avatar = **Juju**, ela se aproxima e abraça os pais por aproximadamente **6 segundos** antes da dança voltar; quando outro avatar, sem abraço extra.
- Não pode reiniciar automaticamente no mesmo ingresso. Saída/reentrada e persistência devem obedecer ao estado do jogo e regras atuais sem duplicações; testar interrupções e taps rápidos. Não travar controles permanentemente.

## 5. Pontuação, pin e progressão
- Total máximo = **9** (Janja 0–6 + pai 1–3).
- Pin: **bronze 1–3**, **prata 4–6**, **ouro 7–9**. Como desafio do pai mínimo 1, pontuação final total mínima 1.
- **AMBOS desafios obrigatórios** precisam ser concluídos para entregar pin e destravar a seta de saída. Erros reduzem pontuação, mas **nunca bloqueiam progresso**. Guardar resultado e progresso vinculado ao avatar/jogo; integrar futuramente ao card WhatsApp sem construir o card inteiro nesta tarefa.
- Botão de **skip** somente desenvolvimento/QA, sem pontos/pin/progresso; oculto/inacessível em produção.

## 6. Implementação e QA sem exceções
- Use `doc/task/regras-gerais.md` como contrato global para proporção corporal, braços fora dos bolsos, fundos por camadas, áudio opcional, acessibilidade e mobile **landscape**. Não modificar os 13 sprites nesta tarefa.
- Testes **funcionais**: seis rodadas, 3 alternativas de cada desafio, totais 1/3/4/6/7/9 e limites, cada ordem de erros na alça, toques repetidos, estado de progresso, pin, saída, revisita, outros avatares, Juju e Vicente, sem duplicação de NPC.
- Testes **visuais comprovados** por screenshot real em mobile horizontal: cães, Janja com/sem roupa, sprite/pose de Juju, céu/background, cavaletes, geladeira, fantasma, pai andando **na calçada** e retorno à dança; inspecionar imagens e corrigir escala/colisão/oclusão.
- Testes **de animação**: sequência, transições rápidas, saída durante abraço/voo, interações múltiplas, no-loop, movimento reduzido.
- Testes **de acessibilidade/performance**: legibilidade das 3 alternativas, interação por toque/teclado, equivalência visual de sons, ausência de carga excessiva.
- Testes que não puder executar são **NÃO VERIFICADO**, com motivação. **Não declarar tarefa pronta** se houver falha em qualquer QA obrigatória; corrigir ou registrar bloqueio claramente.

## 7. Entregue
1. Lista de arquivos/recursos alterados; preservar o resto.
2. Checklists de regras atendidas x pendentes, evidências e resultados reais.
3. Capturas e comandos usados nos testes.
4. Nota do que ficou provisório (nomes reais dos filhotes, imagem da santa, novos sprites ausentes).
5. Status claro: **Juju aprovada para seguir ao Vicente? sim/não com justificativa**.

**Somente após a cena da Juju ser aprovada, o `doc/task/4-prompt.md` do Vicente poderá ser executado.**

## Gate explícito adicional — identidade e movimento da Juju
- **DEVE** localizar primeiro os sprites oficiais em `assets/jogadores/`, registrar caminhos e conferir os arquivos renderizados. **NÃO PODE** inventar personagens ou substituir Juju, Vicente ou outros avatares por arte genérica.
- **DEVE** preservar rosto, cabelo, silhueta, roupa, cores e acessórios do sprite aprovado. **Juju não tem pinta no rosto; remover qualquer pinta inventada.** Só mudar roupas quando expressamente autorizado.
- **DEVE** usar a Skill `character-animation` para movimento natural de Juju, pais, NPCs e avatares dentro do escopo: caminhada com pés apoiados, gestos de braços/mãos com frames reais, transições e interrupções coerentes, sem deformar bitmaps ou inventar quadros.
- **DEVE** usar `game-qa` para comparação visual com os sprites oficiais e avaliação real da naturalidade das animações, indicando captura/resultado por personagem. Se não puder verificar, registrar **NÃO VERIFICADO**; falha impede aprovação.
- **NÃO DEVE** iniciar o Vicente nem descartar arquivos locais da implementação interrompida; auditar e aproveitar apenas o que cumprir estas regras.

## Referência de animação obrigatória da Juju
- **DEVE** consultar `.agents/skills/character-animation/references/juju-movimento.md` e inspecionar `assets/jogadores/juju-caminhada.webp`, `assets/jogadores/juju-aceno-v2.webp` e `game/body-animation.mjs` antes de alterar animações.
- **DEVE** usar os princípios de naturalidade da referência sem mudar rosto, marca facial, roupas ou proporções aprovadas da Juju. **NÃO PODE** adicionar pinta.
- **DEVE** relatar conformidade e evidências visuais reais na Skill `game-qa`; referência documentada não é QA aprovado.
