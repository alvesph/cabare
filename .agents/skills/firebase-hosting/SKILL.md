---
name: firebase-hosting
description: Configurar, auditar e operar com segurança o build estático e o Firebase Hosting de O CABARÉ, sem deploy automático ou publicação de referências privadas.
---

# Firebase Hosting — O CABARÉ

**DEVE** ler `doc/deploy-firebase.md`, `AGENTS.md`, `tools/build.py` e `tools/runtime-assets.txt` antes de tarefas de infraestrutura, DNS, build ou deploy.

**DEVE** preservar o jogo existente. Não criar backend, banco ou autenticação sem solicitação. **NÃO PODE** presumir Project ID, configuração de DNS, credenciais nem existência de site Hosting.

**DEVE** gerar exclusivamente `dist/` com `python3 tools/build.py dist` (diretório novo), testar arquivos gerados e verificar ausência de `References/`, `references/`, `SPRITS/` e qualquer fotografia privada. **NÃO PODE** enviar referências locais, chaves ou dados pessoais para GitHub, CI ou Firebase.

**DEVE** usar o workflow manual `.github/workflows/firebase-hosting-production.yml`, com `FIREBASE_PROJECT_ID` e `FIREBASE_SERVICE_ACCOUNT` configurados fora do código. **NÃO PODE** publicar automaticamente por push nem fazer deploy live sem aprovação expressa do PH.

**DEVE** validar `cabare.bloomstack.com.br` somente com registros exibidos pelo Console do Firebase, preservando o DNS do homelab. Se faltar acesso a Firebase/Cloudflare, documente instruções e marque `NÃO CONFIGURADO` em vez de supor sucesso.

**DEVE** deixar evidência de build, testes, URL e resultado do deploy. Nunca declarar concluído algo que não foi executado.
