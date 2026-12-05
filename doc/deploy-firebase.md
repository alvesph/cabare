# Firebase Hosting — O CABARÉ

Destino planejado: **https://cabare.bloomstack.com.br**. A zona DNS está na Cloudflare; **não** alterar os serviços de homelab existentes. Este documento não significa que Firebase, DNS ou deploy já estejam configurados.

## Escopo
- Usar **Firebase Hosting clássico**, adequado aos arquivos estáticos deste projeto (HTML, CSS, JavaScript e assets). Não habilitar App Hosting, Firestore, Authentication, Cloud Functions nem cobrança sem decisão explícita.
- O runtime é construído com `python3 tools/build.py dist`; a pasta `dist/` é a **única raiz pública**.
- `References/`, `references/` e `SPRITS/` são privados/locais, não devem ser comitados, publicados, copiados para `dist`, enviados ao Firebase ou incluídos em logs.
- O primeiro deploy é **manual**, via GitHub Actions → **Firebase Hosting - produção** → **Run workflow**. Não há publicação automática por push.

## 1. Criar projeto e site de Hosting
1. Acesse https://console.firebase.google.com/ e crie um projeto com nome identificável (ex.: `O CABARÉ`); guarde o **Project ID real**, que pode diferir do nome. Escolha plano **Spark**, se disponível e suficiente.
2. Abra **Hosting** (não App Hosting) e siga **Get started**. Se for solicitado criar um site Hosting, faça isso antes do deploy; desde outubro/2026, não presuma que um site padrão venha automaticamente com a criação do projeto.
3. Não habilite serviços extras nem crie contas de faturamento sem avaliar custos. Confira limites atuais no console.

## 2. Credenciais e variáveis no GitHub
No repositório `alvesph/cabare`, acesse **Settings → Environments → New environment** e crie `production`. Configure **required reviewers** se sua modalidade/regras de repositório permitirem. O workflow também exige acionamento manual, mesmo sem revisão adicional.

Em **Settings → Secrets and variables → Actions**:
- **Variable** `FIREBASE_PROJECT_ID`: Project ID real do Firebase (não o domínio nem o display name).
- **Secret** `FIREBASE_SERVICE_ACCOUNT`: JSON **completo** da conta de serviço autorizada para publicar Hosting. Nunca comite esse conteúdo nem exponha em chat ou logs.

**Opção orientada pelo Firebase:** no seu terminal com GitHub CLI e Firebase CLI autenticados, `firebase init hosting:github` pode criar/guardar credenciais e workflows automaticamente. Como este repositório **já possui workflow manual**, revise arquivos gerados e não habilite deploy em push/PR nem sobrescreva `firebase.json`. Em alternativa, crie uma conta de serviço de implantação com permissões mínimas apropriadas no Google Cloud IAM, gere uma chave JSON e registre-a somente no GitHub Secret; restrinja acesso, monitore e rotacione a chave. Não utilize chave pessoal.

**O Codex não deve inventar valores nem publicar sem autorização.** Ausência de ID, Hosting site ou segredo é bloqueio legítimo.

## 3. Verificar build local (antes de qualquer deploy)
Na raiz do repositório:
```bash
python3 -m http.server 8000
# Abra http://localhost:8000/tests/browser.html e teste também o jogo.
python3 tools/build.py dist
```
O script exige que o diretório de saída **não exista**. Se `dist/` já estiver presente, remova **somente esse diretório gerado**, depois execute novamente. Não apague arquivos locais não relacionados. Revise `tools/runtime-assets.txt` quando assets de runtime forem adicionados.

## 4. Publicação sob controle
1. Com mudanças e sprites aprovados, confira diff, testes, `.gitignore` e conteúdo de `dist/`.
2. Configure o Project ID e segredo acima e valide que o site Hosting do projeto existe.
3. Abra **Actions → Firebase Hosting - produção → Run workflow** na branch de referência. Se houver proteção do environment, aprove somente a execução desejada.
4. Verifique logs do build e, em caso de sucesso, acesse a URL `.web.app` informada pelo Firebase. Teste seleção, mapa, teclado, toque, carregamento dos módulos/arquivos JSON e imagens.
5. Em caso de falha, **não** tente repetidamente com permissões amplas; corrija a causa. Use o histórico de releases do Hosting para rollback se necessário.

## 5. Domínio personalizado (Cloudflare)
1. No **Firebase Console → Hosting → Add custom domain**, adicione `cabare.bloomstack.com.br`.
2. Siga o assistente oficial para verificação e receba os registros DNS **exatos**, que variam conforme a configuração. **Não invente registros IP, TXT ou CNAME.**
3. Na Cloudflare, altere **somente** os registros do host `cabare`, após conferir colisões com entradas existentes; preserve a zona principal, túneis e demais subdomínios. Para validação e certificado, siga as orientações sobre proxy do assistente Firebase; em caso de conflito, use temporariamente **DNS only** para os registros do Firebase, se indicado.
4. Aguarde a validação do domínio e emissão do certificado TLS pelo Firebase. Confirme HTTPS e compare o conteúdo publicado. Não altere o domínio raiz.

## 6. Checklist obrigatório para o Codex
- Não modificar gameplay, sprites, roupas ou animações como parte desta tarefa de infraestrutura.
- Executar validações e testes de navegador; apontar explicitamente **NÃO VERIFICADO** quando não executados.
- A pasta local `References/` pode não existir em runners do GitHub (isso é esperado); **nenhuma foto privada** deve ir para o runner/build.
- Inspecionar `git status` e preservar trabalho local antes de `git pull`; não usar `reset --hard`.
- Deploy manual apenas; não implementar cron, deploy contínuo ou serviços pagos sem aprovação.
- Nunca registrar, solicitar em texto claro ou comitar chaves/segredos.

## Referências oficiais
- https://firebase.google.com/docs/hosting/quickstart
- https://firebase.google.com/docs/hosting/github-integration
- https://firebase.google.com/docs/hosting/custom-domain
- https://firebase.google.com/docs/hosting/default-site
- https://github.com/FirebaseExtended/action-hosting-deploy
