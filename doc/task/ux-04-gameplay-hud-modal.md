# UX-04 — Gameplay imersivo com HUD integrada e modal arcade (planejamento)

**Status: PLANEJADO, NÃO IMPLEMENTADO.** Decisão mais recente aprovada para CABARÉ. Consultar UX-01 para geometria, controle, profundidade e mobile.

## Objetivo: o cenário ocupa a tela
- O **mundo do jogo ocupa todo o palco útil do navegador**, preferencialmente fullscreen quando permitido após gesto do jogador, sem cabeçalho de site, rodapé, seção de texto ou bordas obrigatórias.
- **HUD mínima sobreposta DENTRO do próprio jogo**, com opacidade/contraste adequados e sem tapar ações, personagens ou objetos. Não esticar arte: escala lógica uniforme e safe areas em TV e celular.
- **NÃO exibir “Trecho 01/13”, contadores de etapas, “A cidade do cabaré” persistente ou qualquer texto que revele quantas paradas existem.** O jogador descobre o percurso naturalmente. Títulos narrativos somente quando apropriados à história e por tempo limitado.
- **Manter o quadradinho com o ROSTO/retrato oficial do personagem escolhido** na HUD, como já existe no layout atual. **Não trocar esse retrato por texto “JUJU” ou outro nome isolado.** Mostrar nome só se fizer sentido em interação/contexto, sem ocupar faixa superior.
- Medidor de afeto/vida se existente pode permanecer como indicador discreto, preservando semântica e estado; não inventar vidas caso o jogo não use esse sistema.
- Opções como áudio, recomeçar e horário devem entrar no menu de pausa/contexto, quando pertinente, não ocupar cabeçalho extenso. O menu de opções não precisa surgir na intro.

## Navegação provisória vs produto final
- **Manter por enquanto os botões “Trecho anterior” e “Próximo trecho”**, exclusivamente porque são úteis no desenvolvimento e testes atuais. Podem ficar como controles temporários discretos, dentro do palco ou painel de debug.
- **Não retirar nem esconder agora** essas setas sem criar um mecanismo alternativo de QA; elas devem **sumir da experiência final de produção** quando o percurso/gates estiver implementado e validado. Não permitir que o acesso provisório por setas distribua pontos, pins ou ignore progressão em produção.
- Separar a condição de exibição dev/teste da navegação final: definir como controlar esse modo antes de implementar, sem presumir query-string insegura como controle de publicação.

## Modal de “Nova partida” nativo do jogo
- Substituir `window.confirm()` e alertas equivalentes usados em **Nova partida** por um **modal HTML/CSS/JS dentro do palco**, com estética arcade e backdrop escurecido.
- Texto curto: “NOVA PARTIDA?” e “Seu progresso atual será apagado. Deseja começar novamente?”; ações **CANCELAR** e **CONFIRMAR**. Não apagar estado enquanto usuário não confirmar.
- Preservar as regras de salvar/continuar, retorno ao foco anterior, teclado (Esc cancela, Enter/Space atua no botão focado), touch, contraste e rótulo acessível; usar `<dialog>` modal quando adequado, com fallback testado. Evitar confusão com modal nativo do navegador e com confirmação disparada duas vezes.
- **A confirmação deve ser componente reutilizável** pela intro (UX-02) e por Nova partida no gameplay, mantendo comportamento consistente. Ao iniciar do zero sem save, pode iniciar diretamente se não houver estado a perder.
- Não remover salvamentos, inventário, pontuação, progresso ou dados existentes.

## Critérios de aceite
1. Cenário ocupa área útil inteira sem “cara de slide” nem rolagem acidental, em TV, desktop e celular paisagem; retrato usa fallback de UX-01.
2. Nenhuma contagem pública de trechos; jogador descobre lugares. HUD preserva **retrato quadrado oficial do avatar**.
3. Setas de anterior/próximo ainda funcionam para teste **nesta etapa**, sem mudança prematura na progressão; plano de remoção futura documentado.
4. Modal de nova partida aparece **dentro do jogo**, cancela sem apagar e confirma apagando corretamente; `Continuar` preserva/recupera saves.
5. Teclado, touch, foco, leitor de tela, reduced motion, resize/fullscreen e controles não perdem estado nem causam bugs de posição/camada.
6. QA com screenshots reais inspecionadas em 1920×1080, 1366×768, 844×390 e 390×844; registrar NÃO VERIFICADO quando indisponível. Testar `tests/browser.html` e build antes de declarar pronto.

## Escopo
- Planejamento apenas; não alterar o runtime nem o Firebase sem autorização. Não redesenhar sprites. Ler `AGENTS.md`, UX-01, `game-viewport-ui`, `game-qa`; usar `character-animation` se tocar em movimentação visual de personagens.
