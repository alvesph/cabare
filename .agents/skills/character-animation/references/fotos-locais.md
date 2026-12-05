# Referências fotográficas locais — O CABARÉ

## Local e privacidade
- A pasta **`References/`** fica na raiz da cópia **local** do repositório e está excluída do Git pelo usuário.
- **NÃO PODE** adicionar, publicar, copiar para `assets/`, anexar a issues/PRs, registrar em logs, ou enviar as fotografias e seus dados de identificação ao GitHub ou a serviços externos. Não alterar o `.gitignore` para expor essa pasta.
- `References/manifest.json` e `References/README.md` são documentos **locais**. Consultá-los antes de usar fotos, sem presumir estrutura interna além dos campos relatados `foto`, `origem` e `uso`.
- As fotos só devem ser abertas por execução local com acesso autorizado ao diretório; ambientes remotos sem acesso **NÃO PODEM** alegar que consultaram as fotos.

## Diretórios informados pelo responsável
`Airton`, `alan-01`, `alan-02`, `Aldebaran` (mascote), `Gabriel`, `Genilson`, `Janaina`, `Joaquim`, `Ju`, `Juju`, `Lucas`, `Manu`, `PH`, `Thales`, `Vicente`.

**DEVE** verificar nomes e capitalização reais no sistema de arquivos antes de abrir. `alan-01` e `alan-02` são referências distintas; **NÃO PODE** trocar ou deduzir suas identidades. `Ju` e `Juju` também são distintas. `Aldebaran` é o mascote, não um adulto selecionável.

## Contrato obrigatório para qualquer alteração de personagem
1. **DEVE** identificar o personagem e o sprite aprovado em `assets/jogadores/` e confirmar os caminhos reais.
2. **DEVE** consultar `References/manifest.json` e `References/README.md` localmente, localizar a fotografia associada àquele personagem, e examinar sua identidade visual (face, formato da cabeça, cabelo, barba, óculos e traços pertinentes) **antes** de criar, reconstruir ou corrigir arte.
3. **DEVE** usar a fotografia real somente como referência de identidade, **e** o sprite aprovado como fonte de roupa, cores, acessórios, proporções e estilo 2D. Uma foto não autoriza trocar figurino. **NÃO PODE** inventar pinta, cabelo, roupa ou feições; não trocar sprite existente por reconstrução aproximada.
4. **SÓ PODE** alterar o detalhe visual expressamente autorizado para a tarefa (por exemplo, calça por bermuda). Manter intactos os demais detalhes.
5. **DEVE** preservar a identidade ao gerar quadros de movimento, com base no padrão de naturalidade da Juju. Não copiar feições da Juju para outras pessoas.
6. **DEVE** documentar no QA apenas o identificador do personagem, os caminhos relativos de referência, qual sprite oficial foi usado e o resultado da comparação; **NÃO PODE** inserir as fotos originais, miniaturas, base64 ou dados pessoais em relatórios publicados.
7. **SE** `References/` não estiver disponível no ambiente, o agente **DEVE** marcar **REFERÊNCIA FOTOGRÁFICA NÃO VERIFICADA**, não inventar a aparência, não aprovar reconstrução facial e pedir validação local. Pode realizar tarefas independentes que não dependam da foto, sem declarar fidelidade facial validada.
8. **DEVE** executar o gate de `game-qa` e registrar PASSOU/FALHOU/NÃO VERIFICADO para identidade, figurino e movimento, com evidência não sensível.

Esta documentação descreve o protocolo; **não comprova** que as fotos estejam acessíveis no executor remoto.
