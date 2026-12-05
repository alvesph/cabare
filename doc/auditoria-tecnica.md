# Auditoria técnica do mapa

A seleção e o mapa compartilham estado global entre dois scripts clássicos. O módulo de comportamentos depende de funções, estado mutável e elementos da cena declarados no outro arquivo. Extrair dados, persistência e narrativa, com uma interface explícita para ações, permite evoluir sem reescrever o mapa.

Os três retratos editados em PNG somam aproximadamente 4 MB no disco. A grade solicita os 13 retratos mesmo na abertura. O mapa pré-carrega a próxima cena, mas retém no Map todos os nós e listeners de cenas visitadas. Isso aumenta o conjunto retido durante a exploração, sem evidência independente de vazamento além dessa retenção. Usar WebP, adiar a grade e limitar o cache às cenas próximas.

O loop decorativo já evita atividades ao ocultar a página, mas continua solicitando quadros fora da área visível. Os testes de proximidade leem layout repetidamente, inclusive quando não há mudança de escala. Suspender o loop enquanto estiver oculto e cachear geometria estática quando possível. A animação da orbe precisa de confirmação explícita e estados visualmente distinguíveis.

As imagens originais e pranchas são referências. A publicação estática deve usar uma seleção de arquivos de execução. Cada fachada pode compartilhar o horizonte, a linha da calçada e o ciclo de luz, com camadas configuráveis para tornar característico o entorno de cada parada.

## Arquitetura entregue

| Arquivo | Responsabilidade |
|---|---|
| `script.js` | Entrada ES, controles, mapa e integração com os comportamentos antigos |
| `character-actions.js` | Comportamentos, efeitos, pedestres e diálogos do avatar. Recebe dependências explícitas da entrada |
| `game/world.mjs` | Elenco, ordem do mapa, fachadas, portas e cães nas janelas |
| `game/scenery.mjs` | Composição de piso, horizonte, nuvens e luz por parada |
| `game/scene-cache.mjs` | Retenção da cena ativa e dos vizinhos. Somente a próxima é pré-carregada |
| `game/progress.mjs` | Contrato versionado de armazenamento, validação e recuperação em memória |
| `game/narrative.mjs`, `game/ju.json` | Seleção de entrada, escolhas, condições, comandos e dados do piloto |
| `game/orb.mjs` | Duração e ordem dos estados do easter egg do Alan |
| `game/body-animation.mjs` | Prioridade de ações corporais, avanço de quadros, modo de movimento reduzido e cancelamento |
| `tools/build.py`, `tools/runtime-assets.txt` | Empacotamento estático por lista de arquivos de execução |
| `tests/browser.html`, `tests/logic.mjs` | Testes da narrativa, persistência, cache e estados da orbe |

Alguns controles, transições e ações de praia ainda estão na entrada. Extraia responsabilidades isoladas conforme forem alteradas, usando o contrato de dependências em vez de criar novas variáveis globais.

### Estender a narrativa

Cadastre personagens em `game/world.mjs` com ID estável. Para criar um episódio, associe o ID da cena a entradas ordenadas, nós e escolhas em dados, seguindo `game/ju.json`. As condições podem ler personagem, cena, evento concluído e decisão anterior. Um nó pode encaminhar ao seguinte ou apresentar escolhas. Registre efeitos através de comandos permitidos explicitamente, como `hearts`. Os dados são apenas conteúdo e identificadores. As animações continuam no JavaScript e no CSS e podem ser reaproveitadas pelo registro de comandos.

A chave `cabare-progress` guarda o formato na versão 1. Só são gravados estado significativo e escolhas. Coordenadas temporárias, diálogos abertos e estados de animação são reconstruídos ao voltar. IDs inválidos, registros corrompidos e versões incompatíveis têm recuperação segura. Quando o navegador bloqueia o armazenamento, a partida fica em memória.

### Arte, escala e publicação

A medição dos bitmaps encontrou 468 × 84 nos 13 adultos e nos três pedestres, com nove quadros de 52 × 84. Na primeira pose, o conteúdo opaco ocupa as linhas 4 a 83 em todas as folhas. A diferença anterior vinha do CSS. O adulto jogável chegava a 66 px de largura, o pedestre a 58 px e sua linha de apoio estava 6 px acima. A escala agora é compartilhada entre as duas classes. A largura do Aldebaran em movimento é 28 a 48 px. Suas poses com o castelo mantêm o enquadramento do objeto. O sono da Ju e os animais preservam as próprias proporções.

Os três PNGs editados somavam 4.065.332 bytes. As variantes WebP de até 400 px de altura somam 384.034 bytes, cerca de 90,6% a menos. A resolução ainda cobre a ampliação da seleção. Os originais permanecem no repositório. A pasta de publicação inclui os WebP e omite os PNGs originais, as pranchas e os pacotes de referência. A grade é carregada sob demanda. Ao trocar de cena, o navegador reaproveita imagens compartilhadas e o jogo descarta nós de cenas distantes. O loop decorativo é suspenso fora da tela e enquanto a aba está oculta.

Os ambientes usam recortes locais reutilizáveis, com fallback para a orla e o piso compartilhados. Os pacotes CraftPix identificados estão creditados no README. O pacote de pisos veio da pasta local `Free Tiled Surface Textures`, sem licença encontrada no material fornecido. Confirme a origem e os termos desse pacote antes de publicação pública.

### Medição e validação

Em Chromium headless local, com cache desabilitado e janela de 1.338 × 893, o Resource Timing registrou 117.030 bytes de recursos na abertura e 1.890.800 bytes cumulativos após a seleção e o primeiro trecho, incluindo a pré-carga de Vicente. Uma amostra de dois segundos do `requestAnimationFrame` no trecho da Juju registrou 60 callbacks por segundo. É uma medição de cadência do navegador em desktop, sem comprovação de FPS em dispositivos modestos.

A revisão visual usou as cenas da Ju, do Alan e do PH em desktop e a visita do Vicente em uma janela móvel de 390 × 852. O Chromium percorreu os 13 trechos e simulou imagens ausentes para confirmar o retrato alternativo e a fachada textual visitável. Para repetir a validação de conteúdo e armazenamento, sirva o projeto e abra `/tests/browser.html`.
