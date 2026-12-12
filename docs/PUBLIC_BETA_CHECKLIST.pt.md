# Checklist até à beta pública e à v1.0

Gerado a partir de `docs/roadmap.json` por `node tools/roadmap.cjs` — edita o JSON, não este ficheiro. ✅ feito · ⬜ por fazer · 👤 dono · 🛠 desenvolvimento · 🤝 ambos · ✋ uma autorização para o desenvolvimento agir.

## Antes do repositório público (beta testers) — 17/17

### ✅ P01 · 👤 GitHub: e-mail privado (impede que volte a aparecer)

_Feito: 2026-11-30_

1. github.com → a tua foto → **Settings → Emails**.
2. Marca **Keep my email addresses private**: as edições feitas no site do GitHub passam a usar o endereço `ismaelmatoso@users.noreply.github.com`.
3. Marca **Block command line pushes that expose my email**.
4. Porquê: as edições feitas no site (URL do relay, licença) foram assinadas com o teu endereço pessoal; esta opção impede que volte a acontecer.

### ✅ P02 · 👤 ✋ Autorizar reescrever o autor das 3 edições feitas no site, no repositório público

_Feito: 2026-11-30_

1. O repositório público `smollspenda-app` tem 3 commits feitos no site (licença) assinados com o teu endereço pessoal.
2. Só muda o autor para o endereço privado; os ficheiros ficam exatamente iguais. Precisa de um force push ao `main` desse repositório.
3. Faz primeiro o P01, senão a próxima edição no site volta a trazer o endereço.
4. Marca este ponto para autorizar: o desenvolvimento faz e verifica.

### ✅ P03 · 🛠 Repositório privado: a edição feita no site (URL do relay) passa ao endereço privado

_Feito: 2026-11-30_

1. Reescrito com o envio da v0.51.0; o `git log` do `main` só mostra o endereço privado.

### ✅ P04 · 👤 Proteger a conta do GitHub

_Feito: 2026-11-30_

1. **Settings → Password and authentication**: autenticação de dois fatores ligada, códigos de recuperação guardados fora do telemóvel.
2. **Settings → Developer settings → Personal access tokens**: só o token `PUBLIC_REPO_TOKEN` (fine-grained, só `smollspenda-app`, Contents leitura/escrita).
3. **Settings → Applications**: remove o que não reconheças.

### ✅ P05 · 👤 Repositório público: deteção de segredos e proteção no envio

_Feito: 2026-11-30_

1. `smollspenda-app` → **Settings → Code security** → liga **Secret scanning** e **Push protection** (grátis em repositórios públicos).

### ✅ P06 · 👤 Relay de sugestões (o teu e-mail fica fora da app)

_Feito: 2026-12-01_

1. script.google.com → abre o projeto das sugestões → Code.gs: apaga tudo e cola o `relay/Code.gs` atual → Guardar (ícone do disco).
2. Definições do projeto (roda) → Propriedades do script → Adicionar propriedade: nome `TO` (maiúsculas), valor o teu e-mail privado → Guardar propriedades do script.
3. Escolhe `testRelay` no menu de funções por cima do editor → Executar → Rever autorizações → a tua conta Google → Avançadas → Ir para o projeto → Permitir. Executa outra vez: tem de chegar o e-mail `[SmollSpenda] relay test` (vê também o Lixo/Spam).
4. Implementar → Gerir implementações → lápis → Versão: Nova versão → Implementar. Executar como: Eu. Quem tem acesso: Qualquer pessoa. Um script guardado NÃO fica ativo até implementares uma nova versão.
5. Abre o URL /exec num navegador: tem de mostrar `{"ok":true,"relay":"smollspenda","version":2,"configured":true}`. `configured:false` = o passo 2 está errado; página de início de sessão = o acesso não é Qualquer pessoa; página de erro = faltou o passo 4.
6. Na app: Ajuda e Sugestões → escreve um texto NOVO de 15+ caracteres (nunca igual a um teste anterior) → Guardar Sugestão → deve dizer Enviada; o e-mail chega em um minuto.
7. Se ainda falhar: script.google.com → Execuções (menu da esquerda) lista cada chamada e o erro; cola-o para o desenvolvimento.

### ✅ P07 · 👤 Token das releases públicas (PUBLIC_REPO_TOKEN)

_Feito: 2026-11-30_

1. Token fine-grained, só `smollspenda-app`, Contents leitura/escrita, guardado no segredo `PUBLIC_REPO_TOKEN`.

### ✅ P08 · 👤 Licença AGPL-3.0 nos dois repositórios

_Feito: 2026-11-30_

1. `LICENSE` presente no repositório privado e no `smollspenda-app`.

### ✅ P09 · 🤝 Histórico limpo como novo main

_Feito: 2026-11-30_

1. `main` substituído pelo histórico limpo (o antigo ficou em `main-old`). Verificado: 124 commits, um só autor (endereço privado), sem linhas de assistente, sem dados pessoais nos ficheiros; a única exceção era a edição feita no site, corrigida no P03.

### ✅ P10 · 🛠 Compilação corrigida (sem APK desde a v0.48)

_Feito: 2026-11-30_

1. Causa: um segundo `npm i --no-save` removia o TypeScript antes dos testes de interface. As duas ferramentas passam a instalar-se num só passo e as verificações encontram o TypeScript em qualquer instalação.
2. Cada envio passa a ser seguido da verificação do resultado da compilação.

### ✅ P11 · 🛠 Releases marcadas como pré-lançamento (beta) enquanto abaixo da v1.0

_Feito: 2026-11-30_

1. Nos dois repositórios. A app lê a lista de releases, por isso as instalações abaixo da v1.0 continuam a ver os pré-lançamentos; a partir da v1.0 só as estáveis.

### ✅ P12 · 👤 Atualizar o telemóvel a partir da v0.40.3 e testar o relay de sugestões

_Feito: 2026-11-30_

1. Na app: **Configurações → Cópias → Exportar Cópia** e guarda o ficheiro fora do telemóvel.
2. Instala o APK novo por cima do atual (mesma chave de assinatura, os dados ficam). Verificado aqui: mesmo esquema de dados (12), tudo intacto.
3. Se o Android recusar a atualização (chave diferente): desinstala, instala e **Restaurar Cópia** com esse ficheiro.
4. **Ajuda e Sugestões** → envia uma sugestão com mais de 15 letras: deve chegar ao teu e-mail em cerca de um minuto (assunto `[SmollSpenda]`).

### ✅ P13 · 👤 Página do repositório público: About e README

_Feito: 2026-11-30_

1. `smollspenda-app` → **About** (⚙): descrição `SmollSpenda: family app for responsible shopping, less food waste, budget planning and savings, with shared lists, pantry and meal planning. Private, encrypted, offline-first. Android + PWA in 9 languages.`
2. Tópicos: `family-finance budgeting savings shopping-list pantry meal-planning food-waste privacy offline-first end-to-end-encryption android pwa multilingual`.
3. Confirma que o README não mostra e-mail e liga a licença e o Ko-fi.
4. As ligações para o download devem apontar para `/releases`, não `/releases/latest`: o «latest» do GitHub ignora os pré-lançamentos e mostraria a v0.47.0.

### ✅ P14 · 👤 Apagar o ramo main-old (depois do P12)

_Feito: 2026-11-30_

1. Guarda o histórico antigo (com os endereços pessoais). Quando o APK novo estiver instalado e a funcionar: repositório privado → **Branches** → apaga `main-old`.

### ✅ P15 · 🤝 Verificação final antes de abrir aos beta testers

_Feito: 2026-12-06_

1. Verificado a 6 dez 2026: todos os commits do main nos dois repositórios usam o endereço privado do GitHub e não têm linhas de assistente. O que sobra (etiquetas e ramos antigos fora do main) é o P16.

### ✅ P16 · 👤 Apagar as etiquetas e ramos antigos fora do main no repositório privado

_Feito: 2026-12-07_

1. As etiquetas v0.38 a v0.47.0 ainda apontam para o histórico antigo (13 commits com linhas de assistente, 3 com o e-mail pessoal); a v0.67.0 e a v0.67.1 apontam para um commit refeito (linhas de assistente). Os ramos wip/cash-places e wip/ux-simplification já estão integrados. Os ramos wip/cdn-pins, wip/qr-join e wip/web-link (v0.76 a v0.78) também ficam para apagar depois de integrado.
2. Apagar remove essas etiquetas e os três ramos; o main, o repositório público e as releases dele não mudam. Não se pode desfazer.
3. Tentado a 7 dez 2026: o git push e a API do GitHub recusaram o apagar a partir da sessão de desenvolvimento, por isso tem de ser corrido na tua conta.
4. No terminal do teu Codespace do `smollspenda` (ou noutro clone com sessão iniciada como tu), corre: `git push origin --delete v0.38 v0.39 v0.40 v0.40.1 v0.40.2 v0.40.3 v0.41.0 v0.42.0 v0.43.0 v0.44.0 v0.45.0 v0.46.0 v0.46.1 v0.47.0 v0.67.0 v0.67.1 wip/cash-places wip/ux-simplification wip/cdn-pins wip/qr-join wip/web-link`
5. Confirma com `git ls-remote --heads --tags origin`: só deve ficar `refs/heads/main` e as etiquetas recentes (v0.51.0 em diante). Depois marca este ponto.
6. Feito a 7 dez 2026 pelo dono; verificado a partir da sessão de desenvolvimento: só fica refs/heads/main e nenhuma das etiquetas antigas.

### ✅ D07 · 🤝 A sincronização com o Nextcloud no telemóvel falha com "Failed to fetch" apesar de o teste de ligação ter passado (a v0.52.0 já indica o servidor; descobrir a causa real)

_Feito: 2026-12-07_

1. Abrir Definições, Sincronização e Aparelhos: ler a mensagem na linha do Nextcloud (agora diz que servidor não respondeu)
2. Ver se o endereço só funciona na Wi-Fi de casa, se é https com certificado válido e se a app é o APK (não a versão no navegador)
3. Enviar o relatório de diagnóstico (Destinations e Recent events) se continuar a falhar
4. Marcado como resolvido pelo dono a 7 dez 2026.
5. Causa real encontrada e corrigida na v0.80.0: na app Android, o HTTP nativo do Capacitor falha numa resposta 304 (Não Modificado), por isso cada sincronização em que os ficheiros não tinham mudado falhava como "sem resposta"; o teste de ligação passava porque não envia ETag. Os ficheiros sem alterações passam a ser detetados com HEAD.

## Antes da v1.0 — 1/15

### ⬜ V06 · 👤 Verificação de programador Android (necessária para instalar fora da Google Play) (A: antes de a fase acabar)

1. O Google passou a exigir que as apps instaladas em telemóveis certificados estejam registadas por um programador verificado: começou a 30 set 2026 no Brasil, Indonésia, Singapura e Tailândia e chega ao resto do mundo a partir de 2027. Apps não registadas só se instalam por ADB ou por um «fluxo avançado» mais lento.
2. Opção grátis já: **Android Developer Console** → conta de distribuição limitada (conta Google com verificação em 2 passos e perfil de pagamentos, sem documento de identificação): até 20 aparelhos autorizados, chega para a família e uma beta fechada.
3. Antes da distribuição pública: conta completa (taxa única de 25 USD e verificação de identidade) e registar o pacote `app.smollspenda.family` com a chave de assinatura.

Fontes: <https://android-developers.googleblog.com/2026/03/android-developer-verification-rolling-out-to-all-developers.html>

### ⬜ V01 · 👤 Testar num Android a sério (e num tablet, se tiveres) (A: antes de a fase acabar)

1. Primeiro arranque: idioma e moeda detetados; o assistente.
2. Passa pelos 9 idiomas e abre Início, Listas, Despensa, Finanças e Ajuda: procura texto cortado ou na língua errada.
3. Cria uma despesa, uma lista, um produto na despensa e um lembrete com «Alerta no Início»; fecha e volta a abrir.
4. Dois telemóveis: convite, código de segurança, código de boas-vindas; depois «Este Telemóvel Substitui o Meu Telemóvel Perdido».
5. Modo sem ligação: nada sai do telemóvel.
6. Tablet: o ecrã usa uma coluna centrada e mosaicos em várias colunas.
7. QR (dois telemóveis lado a lado): nos dois telemóveis Configurações › Ligar um Aparelho: o novo mostra o código, o teu lê-o (Ler o Código do Aparelho Novo), confirma que o número é igual, escolhe Outro Aparelho Meu e deixa o novo ler as boas-vindas. Permite a câmara quando o Android pedir. Depois experimenta Importar › Mostrar QR para o Leitor com o Leitor de Talões.
8. Web ligada ao telemóvel: num computador em casa abre a versão online › Usar Com o Telemóvel; no telemóvel Definições › Ligar a um Computador; cria um lançamento no computador e confirma que aparece no telemóvel (e sincroniza).
9. Se algo falhar: **Configurações → Dados → exportar o registo de erros** e envia-mo.

### ⬜ V11 · 👤 Ensaio de recuperação (A: antes de a fase acabar)

1. Num telemóvel de teste: restaurar a partir de uma cópia (Tudo e Escolher o Que Restaurar), do cofre e do pacote de recuperação da família.
2. Telemóvel perdido: o de um administrador (cofre + «Invalidar o Telemóvel Perdido») e o de um membro («Substituir o Telemóvel de …»).
3. Depois de substituir um telemóvel: muda a palavra-passe da pasta partilhada no fornecedor e dá a nova à casa (o telemóvel perdido ainda sabe a antiga).

### ⬜ V10 · 👤 Beta fechada: 2 ou 3 famílias reais durante 2 a 4 semanas (A: antes de a fase acabar)

1. Inclui um telemóvel modesto. No fim, pede o registo de erros (Configurações → Dados).

### ⬜ V12 · 🤝 Congelar o modelo de dados (A: antes de a fase acabar)

1. Depois da v1.0 cada mudança no que se guarda precisa de um passo de migração. O desenvolvimento prepara um resumo de uma página dos dados guardados; tu aprovas.

### ⬜ V02 · 👤 Google Drive: registar a app e evitar avisos de segurança (grátis) (A: antes de a fase acabar)

1. console.cloud.google.com → novo projeto **SmollSpenda** → **APIs e serviços → Biblioteca → Google Drive API → Ativar**.
2. **Google Auth Platform → Branding**: nome SmollSpenda, e-mail de suporte, logótipo opcional. **Audience**: Externo.
3. **Data Access**: junta só `https://www.googleapis.com/auth/drive.appdata`. É um âmbito **não sensível** (a app só vê a sua pasta escondida), por isso o Google **não mostra o ecrã de “app não verificada”** nem exige **avaliação de segurança**.
4. **Clients → Criar cliente**: tipo **Android**, pacote `app.smollspenda.family`, SHA-1 `AD:A0:53:76:D3:1A:27:E1:6E:10:79:68:75:97:34:7B:70:D4:CB:53` (lido do APK publicado; não precisas da keystore nem da palavra-passe). Depois **Definições avançadas → Ativar esquema de URI personalizado** (nos clientes Android novos vem desligado). Para a versão web, um segundo cliente do tipo **Aplicação Web** com o endereço do site.
5. **Audience → Publicar app** (de Teste para Em produção). Em Teste só até 100 utilizadores de teste e cada sessão expira ao fim de 7 dias; em produção qualquer pessoa usa.
6. Opcional e grátis: **verificação da marca** para o ecrã de consentimento mostrar o nome e o logótipo. Precisa de página inicial e política de privacidade num domínio que proves ser teu no Google Search Console (um site do GitHub Pages pode servir; um domínio próprio serve sempre). Ver V08.
7. Envia os IDs dos clientes (não são segredos): o desenvolvimento põe-nos no `www/config.js` e testa no telemóvel.
8. Progresso (dono, 8–11 dez 2026): Branding preenchido (página inicial, privacidade, termos, e-mail de suporte), utilizador de teste adicionado, cliente Android criado. Falta: enviar o ID do cliente Android, o cliente web mais tarde e depois Publicar a app.

Fontes: <https://developers.google.com/workspace/drive/api/guides/api-specific-auth> · <https://support.google.com/cloud/answer/15549945> · <https://support.google.com/cloud/answer/7454865> · <https://developers.googleblog.com/improving-user-safety-in-oauth-flows-through-new-oauth-custom-uri-scheme-restrictions/>

### ⬜ D10 · 🛠 Google Drive no Android: a Google já não aceita redirecionamentos com esquema de URI próprio em clientes OAuth Android, que é como a app entra hoje (app.smollspenda.family://oauth); precisa da API de autorização Android (Google Identity Services) com um plugin nativo, ou de um redirecionamento https por App Link; até lá usar OneDrive, Dropbox, Nextcloud ou S3 no Android (A: antes de a fase acabar)

1. Contorno ativo desde a v0.80.2: o cliente Android tem «Ativar esquema de URI personalizado» ligado, por isso o início de sessão pelo navegador funciona. O Google pode retirar essa opção; a solução duradoura é a API de autorização Android (Google Identity Services) com um plugin nativo.

### ✅ V03 · 👤 OneDrive: registar a app (contas Microsoft pessoais)

_Feito: 2026-12-12_

1. entra.microsoft.com → **Registos de aplicações → Novo registo**, nome SmollSpenda, tipo de conta **Só contas Microsoft pessoais** (a app só usa estas).
2. Redirecionamento: plataforma **Móvel e ambiente de trabalho** com `app.smollspenda.family://oauth`; para a versão web, plataforma **Aplicação de página única** com o endereço do site.
3. **Permissões de API → Microsoft Graph → Delegadas**: `Files.ReadWrite.AppFolder` e `offline_access` (só a pasta da própria app).
4. Copia o **ID da aplicação (cliente)** e envia-mo (vai para `ms.id`).
5. Verificação: a **verificação do editor** da Microsoft (selo azul) é grátis mas exige uma conta empresarial no Microsoft AI Cloud Partner Program e uma conta escolar ou profissional; apps registadas com conta pessoal não a podem ter. As contas pessoais usam a app na mesma: o ecrã de consentimento mostra o nome e que o editor não está verificado, sem bloquear. Serve para a beta e para a v1.

Fontes: <https://learn.microsoft.com/entra/identity-platform/publisher-verification-overview>

### ⬜ V04 · 👤 Dropbox: registar a app (aprovação de produção grátis mais tarde) (A: antes de a fase acabar)

1. dropbox.com/developers/apps → **Create app** → Scoped access → **App folder** → nome SmollSpenda.
2. **Permissions**: `files.content.read` e `files.content.write`. **Settings → Redirect URIs**: os mesmos dois endereços. **Branding**: junta um ícone.
3. Copia a **App key** e envia-ma (vai para `dropbox.id`).
4. Uma app nova fica em desenvolvimento: até 500 utilizadores ligados, chega para a beta. Quando 50 utilizadores a ligarem, tens duas semanas para carregar em **Apply for production** (revisão grátis: regras de marca, permissões mínimas).

Fontes: <https://docs.dropboxapi.com/dropbox-api/docs/developer-resources/developer-guide>

### ⬜ V05 · 🛠 Pôr os IDs das nuvens na app e testar cada início de sessão no telemóvel (A: antes de a fase acabar)

1. Depois do V02–V04. Se o Google recusar o endereço de regresso, passar à forma com uma barra `app.smollspenda.family:/oauth` só para o Google.
2. Google (v0.80.2): ID do cliente Android no www/config.js; a app regressa por app.smollspenda.family:/oauth2redirect (uma barra, a forma que o Google exige para um esquema próprio) e o filtro de intents do Android passa a aceitar só o esquema. Falta confirmar no telemóvel: Configurações › Sincronização e Aparelhos › Destinos de Sincronização › Google Drive (o teu Gmail tem de ser utilizador de teste).

### ⬜ V08 · 🤝 Página inicial e política de privacidade (para a verificação da marca da Google e lojas) (B: logo a seguir)

1. Feito (v0.78.4): a Política de Privacidade e os Termos de Utilização estão no site (`privacy.html`, `terms.html`) nos 9 idiomas, a cobrir Google Drive, OneDrive, Dropbox, Nextcloud/WebDAV, S3 e os fornecedores de IA; com ligação nas Definições e na página inicial. Texto em `tools/legal_text*.py`, gerado com `python3 tools/gen_legal.py`.
2. Tu verificas o domínio no Google Search Console e juntas-o em **Branding → Domínios autorizados**. O Google pode não aceitar um endereço `github.io` como domínio autorizado (pertence ao GitHub), por isso um domínio teu (V07) é o caminho limpo.

### ⬜ V07 · 👤 Marca e domínio (B: logo a seguir)

1. Pesquisa `smollspenda` e nomes parecidos: EUIPO (UE), INPI (Portugal), WIPO Global Brand Database; classes 9, 36 e 42.
2. Domínio: `smollspenda.app`, `.com`, `.pt` num registador; liga a renovação automática.
3. Se existir algo parecido na mesma área, fala primeiro com um advogado de propriedade intelectual.

### ⬜ V09 · 👤 Revisão das traduções por falantes nativos (B: logo a seguir)

1. Uma pessoa por idioma; prioridade IT, UK, RU, NL, depois EN, ES, FR, DE. Envia-lhes `docs/TUTORIAL.<idioma>.md` e a app na língua delas.
2. Pede só: frases que soam a tradução, termos financeiros errados, receitas ou produtos que não se usam no país.
3. Junta «texto atual → texto sugerido» e envia-mo.

### ⬜ V13 · 👤 Lojas (opcional): Google Play ou F-Droid (C: quando der jeito)

1. Ambas precisam de política de privacidade (V08) e capturas de ecrã (já geradas em 9 idiomas). A Google Play também resolve o V06.

### ⬜ V14 · 👤 ✋ Decidir sobre iPhone para a v1 (C: quando der jeito)

1. A compilação iOS existe mas nunca foi testada num iPhone. Marca para deixar o iPhone fora da v1 (a versão web funciona no iPhone); deixa uma nota se o quiseres incluir.
