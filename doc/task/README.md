# CABARÉ — Ordem de tarefas para Codex

**IMPORTANTE:** leia `AGENTS.md` e `doc/task/regras-gerais.md` antes de executar **qualquer** prompt. Execute apenas a tarefa indicada pelo usuário; **numeração de arquivo não significa que tarefas anteriores foram concluídas**.

| Arquivo | Finalidade | Estado de planejamento |
|---|---|---|
| `0-prompt.md` | Refatoração/arquitetura e evolução geral | Histórico; verificar o que já está implementado antes de usar |
| `1-prompt.md` | Sistema de animações corporais | Histórico, não reexecutar automaticamente |
| `2-prompt.md` | Primeira implementação da Juju | Histórico; partes foram substituídas por decisões posteriores |
| `3-prompt.md` | Ajustes da Juju | Histórico; **desatualizado em certas regras** |
| **`ux-05-intro-boteco-compacto.md`** | **PRÓXIMA TASK VISUAL: recomposição INTEGRAL do bar, full-screen, 13 adultos DE PÉ, agrupados, mesa proporcional, Juju frontal somente com asset real; salvar QA** | **PRIORIDADE ATUAL** |
| `ux-03-selecao-personagens.md` | Seletor fullscreen, avatar de corpo inteiro transparente com idle, caixa única de perfil | **PLANEJADO** |
| `ux-04-gameplay-hud-modal.md` | Gameplay fullscreen, HUD com retrato, navegação provisória de teste e confirmação in-game | **PLANEJADO** |
| `ux-02-tela-inicial.md` | Intro arcade / branding (UX-05 prevalece sobre composição sentada) | **IMPLEMENTADO, REPROVADO VISUALMENTE; ver UX-05 e doc/qa-ux-02.md** |
| `ux-01-viewport-hud-controles.md` | Fundação transversal: HUD arcade, TV, celular, input e layers | **PLANEJADO; executar só quando solicitado; não significa aprovação da Juju** |
| **`3a-prompt.md`** | **PRÓXIMA TAREFA: finalizar e validar a Juju** | **PRIORIDADE — executar antes do Vicente** |
| `4-prompt.md` | Construir cenário do Vicente **sem minigames** | **AGUARDANDO aprovação/QA da Juju** |

## Como executar
**Tarefa visual atual da intro:** peça ao Codex: **"Leia `AGENTS.md` e execute `doc/task/ux-05-intro-boteco-compacto.md` na dev; não refaça a lógica do menu, não faça deploy."**

**A fila das cenas narrativas segue independente:** concluir/validar Juju em `3a-prompt.md` antes de construir Vicente com `4-prompt.md`. Não confundir correção de intro com aprovação das cenas.

## Fonte de verdade e conflitos
- `AGENTS.md` e `ux-02-tela-inicial.md`: marca atual é **CABARÉ**, sem artigo; referências ao nome antigo em textos históricos não são instrução para retroceder.

- `doc/task/regras-gerais.md`: padrões transversais de composição, sprite, proporção, controles, acessibilidade e QA.
- `doc/task/3a-prompt.md`: decisões atuais de finalização da Juju, **sobrepõe pontos conflitantes** nos prompts 2 e 3. Em especial: **galinha chocando ovos é a resposta certa** da alça; caixa de ferramentas é errada.
- `doc/planejamento-personagens/vicente.md`: cenário aprovado do Vicente, sem minigames definidos. `4-prompt.md` é o trabalho futuro para construir esse cenário.

## Entrega e bloqueios
Toda tarefa exige evidência de testes reais, inspeção de screenshots, colisões, animações e acessibilidade conforme `regras-gerais.md`. Uma QA obrigatória sem executar deve constar como **NÃO VERIFICADO**; não marcar trabalho pronto se obrigatório falhar. Se faltarem assets, registrar a pendência, sem improvisar arte ruim.

Ao concluir uma tarefa, informar arquivos alterados e estado: **aprovado / pendente / bloqueado**. Uma futura tarefa é liberada somente depois da validação da tarefa anterior.

## Skills Codex usadas por essas tarefas
As regras permanentes estão em `doc/task/regras-gerais.md`. Os procedimentos reutilizáveis ficam em:
- `.agents/skills/pixel-art-scenarios/SKILL.md` — composição de ambientes
- `.agents/skills/character-animation/SKILL.md` — sprites e animações
- `.agents/skills/game-viewport-ui/SKILL.md` — viewport, HUD e controles, incluindo celular
- `.agents/skills/game-qa/SKILL.md` — matriz de testes e evidências (obrigatória nas entregas)

O prompt da Juju (`3a-prompt.md`) usa as Skills pertinentes para cenário, animação e QA. O prompt do Vicente (`4-prompt.md`) só fica liberado após a Juju passar pela validação. **As Skills não são novos prompts numerados nem tarefas para executar sozinhas.**
