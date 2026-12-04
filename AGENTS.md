O CABARÉ

Estas instruções valem para todo o repositório. O nome exibido ao jogador é O CABARÉ, com acento. “Troféu da Galera” é o nome usado nos documentos anteriores. Use doc/Trofeu-da-Galera.md como índice; consulte doc/elenco.md para os perfis e doc/direcao-de-arte.md para a composição em camadas. Leia os demais documentos apenas quando a etapa solicitada exigir. Trabalhe uma etapa por vez conforme o pedido do PH.

Primeira entrega — abertura e escolha do personagem

Abra com o título O CABARÉ e o botão Jogar. Um toque ou Enter leva à seleção.

Mostre Escolha seu personagem acima de uma grade de retratos quadrados. A referência é a seleção clássica de Mortal Kombat: rostos lado a lado, moldura de seleção bem visível e retrato ampliado de quem está em destaque. Use a pixel art original da turma e a atmosfera colorida de um fliperama dos anos 90.

Ao tocar em um rosto ou navegar com as setas, atualize a moldura, o nome e a apresentação. Monte o painel com retrato, texto curto sobre personalidade e gostos e data de aniversário conforme o perfil documentado. Mantenha a seleção provisória até a pessoa acionar Confirmar personagem.

Ao confirmar, registre o identificador escolhido na sessão e mostre uma confirmação visível com o nome. Ofereça Trocar personagem para voltar à grade. A entrega termina nessa confirmação. Mapa, minigames, votação, pins e card final entram em etapas futuras, conforme o PH orientar.

Elenco e arquivos

Use os WebP individuais de assets/retratos/. O nome do arquivo sem extensão serve como identificador estável.

| Arquivo | Nome na tela |
|---|---|
| juju.webp | Juju |
| vicente.webp | Vicente |
| joaquim.webp | Joaquim (Joa) |
| ju.webp | Ju |
| gabriel.webp | Gabriel (Gabis) |
| thales.webp | Thales |
| alan.webp | Alan |
| ph.webp | PH |
| jana.webp | Janaína (Jana) |
| airton.webp | Airton |
| manu.webp | Manu |
| genis.webp | Genilson (Genis) |
| lucas.webp | Lucas |
| aldebaran.webp | Aldebaran (mascote) |

Os 13 adultos são selecionáveis. Aldebaran é o guia e pode apresentar uma dica curta por escrito. Ju e Juju são personagens distintos.

Arte, desempenho e acessibilidade

Use o mesmo arquivo de retrato na grade e no painel. Componha fundo, moldura, retrato e texto em camadas independentes. As imagens em assets/pranchas/ são referências de criação.

Prefira HTML, CSS e JavaScript simples para esta tela estática. Carregue só as imagens da abertura e da seleção.

No celular, permita tocar, conferir o painel e confirmar sem rolagem horizontal. No teclado, Tab alcança os controles, as setas percorrem a grade e Enter ou Espaço ativa o controle em foco.

Mostre o nome e um marcador de seleção além da cor. Dê nome acessível a cada opção e anuncie a confirmação em texto. Som é opcional. Respeite a preferência por movimento reduzido.

Como revisar esta etapa

Percorra Jogar → destacar Ju → destacar Juju → confirmar → trocar por toque e por teclado. Confira se o nome, o retrato e o perfil acompanham cada escolha, se os 13 adultos estão disponíveis e se a confirmação fica clara com o áudio desligado. Ao entregar, indique ao PH como abrir a tela para avaliar o visual antes da próxima etapa.