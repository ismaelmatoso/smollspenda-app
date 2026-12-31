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

## Antes da v1.0 — 28/40

### ⬜ V06 · 👤 Verificação de programador Android: decidir antes de dar a app a qualquer pessoa (não é urgente para a família) (B: logo a seguir)

1. **Corrigido a 25 dez 2026.** O arranque de janeiro de 2027 abrange sete **lojas** de apps (Google Play, a loja da Oppo e outras). Um APK descarregado do GitHub só é afetado quando a Google alargar a todas as formas de instalar, nos meses seguintes, sem data para Portugal ou Espanha.
2. A conta grátis (distribuição limitada) em princípio não serve: a ajuda da Google diz que só aceita nomes de pacote nunca vistos no Android, e `app.smollspenda.family` já está em telemóveis. Mudar o nome seria uma app nova e passar os dados de todas as casas.
3. Quando chegar, cada telemóvel da família autoriza a app uma vez (Opções de programador → permitir apps de programadores não verificados, reiniciar, esperar 24 horas, escolher «indefinidamente»).
4. Antes de uma v1 pública: conta completa (25 USD uma vez, com documento de identificação), para as outras pessoas não precisarem de nada disso.

Fontes: <https://developer.android.com/blog/posts/android-developer-verification-2027> · <https://developer.android.com/developer-verification/guides>

### ✅ V01 · 👤 Testar em telemóveis a sério: o que falta

_Feito: 2026-12-30_

1. Feito por ti e visto nos relatórios: primeiro arranque, movimentos, listas e despensa em três telemóveis, entrada por QR, versão web ligada ao telemóvel.
2. v0.98.1 nos três telemóveis: abre, desbloqueia com o **dedo errado várias vezes e depois o padrão**, vê se está tudo lá e sincroniza.
3. Escreve uma despesa **enquanto** o «Sincronizar Agora» está a correr: tem de ficar.
4. Passa uma vez pelos 9 idiomas (Início, Listas, Despensa, Finanças, Ajuda): procura texto cortado ou na língua errada.
5. Modo Offline ligado: escreve algo, nada sai; desliga e vê chegar ao outro telemóvel.
6. Tablet, se tiveres.
7. Se algo falhar: Ajuda › Erros Registados › copia o relatório e envia-mo.

### ⬜ V11 · 👤 Ensaio de recuperação (A: antes de a fase acabar)

1. Num telemóvel de teste: restaurar a partir de uma cópia (Tudo e Escolher o Que Restaurar), do cofre e do pacote de recuperação da família.
2. Telemóvel perdido: o de um administrador (cofre + «Invalidar o Telemóvel Perdido») e o de um membro («Substituir o Telemóvel de …»).
3. Depois de substituir um telemóvel: muda a palavra-passe da pasta partilhada no fornecedor e dá a nova à casa (o telemóvel perdido ainda sabe a antiga).

### ⬜ V10 · 👤 Beta fechada: 2 ou 3 famílias reais durante 2 a 4 semanas (A: antes de a fase acabar)

1. Inclui um telemóvel modesto. No fim, pede o registo de erros (Configurações → Dados).

### ✅ V12 · 👤 ✋ Aprovar congelar o modelo de dados

_Feito: 2026-12-30_

1. Preparado: uma página com tudo o que a app guarda, `docs/DATA_MODEL.pt.md`.
2. Decidido a 25 dez 2026: as contas e os mealheiros passam a ter números fixos (v0.99.0). Com a v0.99.0 a funcionar nos três telemóveis, marca este ponto para aprovar congelar o modelo de dados.

### ✅ V02 · 👤 Google Drive: publicar a app (um botão)

_Feito: 2026-12-30_

1. Feito: projeto, Branding, permissão do Drive, cliente Android e o início de sessão a funcionar nos teus telemóveis.
2. **Audience → Publicar app** (de Teste para Em produção). Enquanto está em Teste, só entram as pessoas que puseste na lista e **cada sessão expira ao fim de 7 dias**.
3. Opcional e grátis: verificação da marca, para o ecrã mostrar o nome e o logótipo e deixar de dizer «não verificada». Precisa de um domínio teu (V07).

Fontes: <https://developers.google.com/workspace/drive/api/guides/api-specific-auth> · <https://support.google.com/cloud/answer/15549945> · <https://support.google.com/cloud/answer/7454865> · <https://developers.googleblog.com/improving-user-safety-in-oauth-flows-through-new-oauth-custom-uri-scheme-restrictions/>

### ✅ V03 · 👤 OneDrive: registar a app (contas Microsoft pessoais)

_Feito: 2026-12-12_

1. entra.microsoft.com → **Registos de aplicações → Novo registo**, nome SmollSpenda, tipo de conta **Só contas Microsoft pessoais** (a app só usa estas).
2. Redirecionamento: plataforma **Móvel e ambiente de trabalho** com `app.smollspenda.family://oauth`; para a versão web, plataforma **Aplicação de página única** com o endereço do site.
3. **Permissões de API → Microsoft Graph → Delegadas**: `Files.ReadWrite.AppFolder` e `offline_access` (só a pasta da própria app).
4. Copia o **ID da aplicação (cliente)** e envia-mo (vai para `ms.id`).
5. Verificação: a **verificação do editor** da Microsoft (selo azul) é grátis mas exige uma conta empresarial no Microsoft AI Cloud Partner Program e uma conta escolar ou profissional; apps registadas com conta pessoal não a podem ter. As contas pessoais usam a app na mesma: o ecrã de consentimento mostra o nome e que o editor não está verificado, sem bloquear. Serve para a beta e para a v1.

Fontes: <https://learn.microsoft.com/entra/identity-platform/publisher-verification-overview>

### ⬜ V04 · 👤 Dropbox: registar a app (opcional: só se quiseres o Dropbox na v1) (C: quando der jeito)

1. dropbox.com/developers/apps → **Create app** → Scoped access → **App folder** → nome SmollSpenda.
2. **Permissions**: `files.content.read` e `files.content.write`. **Settings → Redirect URIs**: os mesmos dois endereços. **Branding**: junta um ícone.
3. Copia a **App key** e envia-ma (vai para `dropbox.id`).
4. Uma app nova fica em desenvolvimento: até 500 utilizadores ligados, chega para a beta. Quando 50 utilizadores a ligarem, tens duas semanas para carregar em **Apply for production** (revisão grátis: regras de marca, permissões mínimas).

Fontes: <https://docs.dropboxapi.com/dropbox-api/docs/developer-resources/developer-guide>

### ✅ V05 · 🛠 IDs das nuvens na app: Google Drive e OneDrive

_Feito: 2026-12-25_

1. Google Drive e OneDrive: IDs na app, início de sessão em uso nos telemóveis do dono desde 21 dez 2026 e partilhado com os outros telemóveis da casa (v0.92). O Dropbox entra quando o V04 estiver feito.

### ✅ V08 · 🤝 Página inicial e política de privacidade (para a verificação da marca da Google e lojas)

_Feito: 2026-12-30_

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

### ⬜ V14 · 👤 iPhone e iPad na v1: testar no iPad do dono (em pausa desde 28/12/2026, a pedido do dono) (B: logo a seguir)

1. Decidido a 25 dez 2026: o iPhone e o iPad entram, com o iPad do dono como aparelho de teste.
2. Pronto e compilado (25 dez 2026, no repositório público). Num iPad simulado com iPadOS 27 abre, mantém as chaves da casa depois de reiniciar, grava ficheiros e responde ao desbloqueio.
3. Falta: instalar no iPad 9 do dono (iPadOS 27.2.1) com o Sideloadly e fazer o cartão de testes. O SideStore fica em espera: a app de que precisa saiu da App Store em dezembro de 2026.
4. Para pessoas fora da família: conta de programador da Apple (99 USD por ano) e TestFlight ou App Store; sem ela, cada pessoa assina a app com o seu Apple ID.

### ✅ D24 · 🛠 Números fixos para contas e mealheiros, esquema de dados 13 (v0.99.0)

_Feito: 2026-12-25_

### ✅ U41 · 🛠 Mealheiros da mesma pessoa juntos, com o total, e dinheiro passado entre dois num só movimento (v0.99.0)

_Feito: 2026-12-25_

### ✅ U43 · 🛠 Receita recebida em dinheiro entra logo na carteira; locais do dinheiro pela ordem que cada casa quiser (v0.99.0)

_Feito: 2026-12-26_

### ✅ U45 · 🛠 O cofre de recuperação que já existe aparece, volta a guardar-se com a mesma chave e a chave pode ser testada (v0.99.0)

_Feito: 2026-12-26_

### ✅ U46 · 🛠 Movimentos filtrados pela forma como se pagou ou recebeu, com a soma; o dinheiro destaca-se com o local (v0.99.0)

_Feito: 2026-12-26_

### ✅ U47 · 🛠 A mesma pessoa em dois registos é detetada e junta num só; um segundo telemóvel já não entra como pessoa nova (v0.99.1)

_Feito: 2026-12-27_

### ✅ U48 · 🛠 Uma autorização de nuvem que acabou é dita e renova-se com um toque; pedidos de revisão mostrados uma só vez (v0.99.1)

_Feito: 2026-12-27_

### ✅ U49 · 🛠 Extrato do banco em PDF, de qualquer banco, com cada linha confirmada pelo saldo (v0.99.1)

_Feito: 2026-12-27_

### ✅ U50 · 🛠 A transferência é sempre De → Para, com os mesmos sítios dos dois lados, também de um mealheiro direto para a carteira (v0.99.3)

_Feito: 2026-12-27_

### ✅ U51 · 🛠 Um reembolso salda o que a pessoa deve, e os já lançados são reconhecidos e perguntados (v0.99.3)

_Feito: 2026-12-27_

### ✅ U52 · 🛠 Uma ligação para a casa ou uma por telemóvel: uma escolha única em vez de um botão e uma caixa (v0.99.3)

_Feito: 2026-12-27_

### ✅ U53 · 🛠 Despensa: só alertam as validades escritas à mão; as estimadas são opcionais (v0.100.0)

_Feito: 2026-12-28_

### ✅ U54 · 🛠 Sincronização: um campo retirado de um lançamento fica retirado em todos os telemóveis (v0.100.1)

_Feito: 2026-12-28_

### ✅ U55 · 🛠 Auditoria do extrato: mais formatos de PDF, ficheiros sem nome, e uma amostra sem dados quando um não é reconhecido (v0.100.2)

_Feito: 2026-12-28_

### ✅ U56 · 🛠 Auditoria do extrato: nomes abreviados ou com gralhas, datas da compra, uma transferência dividida em partes, escolher à mão, nomes aprendidos, talões reconhecidos (v0.100.3); procura a partir dos dois lados (v0.100.4)

_Feito: 2026-12-28_

1. `src/modules/statement-check.js`: um nome em comum vale mais do que o dia; quando só o valor bate certo a app pergunta, nunca assume.
2. O que a pessoa diz de uma linha fica em `S.bkl` e ensina os nomes para os próximos extratos.

### ✅ U44 · 🛠 Verificação do mês com o extrato: o que está confirmado, o que falta, o que foi mal escrito, e o que provavelmente explica a diferença (v0.100.0)

_Feito: 2026-12-28_

### ⬜ D25 · 🛠 Um telemóvel com uma versão de dados mais antiga do que a casa para de sincronizar sozinho e pede para atualizar (A: antes de a fase acabar)

### ✅ U57 · 🛠 Auditoria do extrato: confirmar lançamentos até 15 dias antes do início do extrato (cobranças atrasadas) (v0.100.5)

_Feito: 2026-12-29_

1. O período já vem das datas do próprio ficheiro; antes, um lançamento mais de 6 dias antes da primeira linha aparecia como em falta (`src/modules/statement-check.js`).
2. Ligar a linha do banco a um lançamento até 15 dias antes, ainda não fechado por uma verificação concluída (`bkc`) ou ainda em espera (`bkw`): mesmo valor e nome parecido liga (até 20 dias de distância, para não apanhar uma mensalidade); só o valor, pergunta (até 15).
3. Lançamentos anteriores sem par nunca são assinalados: o extrato anterior pode já os ter.

### ✅ U58 · 🛠 Auditoria do extrato: vários ficheiros de extrato de uma vez, cada movimento contado uma só vez (v0.101)

_Feito: 2026-12-29_

1. Os bancos limitam os dias de cada exportação. O `bkLoad` aceita vários ficheiros (ou junta um depois); o `scMerge` fica com uma cópia de cada movimento repetido e diz que dias nenhum ficheiro cobre.

### ✅ AL1 · 👤 ✋ Auditoria à lógica: corrigido na v0.104 (errado hoje, em uso normal)

_Feito: 2026-12-30_

1. **L01** «Diferença por Explicar» compara dias diferentes: lançamentos com data futura (deste mês ou do próximo), ou posteriores ao dia do saldo do banco, contam como diferença. Teste: renda de 400 € para dia 28 → diferença falsa de 400 €.
2. **L02** Talão do Continente (a tua fatura de 23/12): o saldo acumulado impresso duas vezes é somado (1,85 € passa a 3,70 €) e «SALDO NO CARTAO», quando aparece no meio do talão, entra como artigo de 1,85 €.
3. **L03** Recorrentes: aceita sem avisar uma 2.ª regra igual (é assim que nascem duas de 1300 €) e, ao lançar, não vê se o mesmo valor já lá está (extrato, ou regra com outro nome). Teste: 1300 € lançados duas vezes.
4. **L04** A mesma pessoa em dois telemóveis: a mesma regra, ou o mesmo lançamento, feito nos dois fica a dobrar sem aviso (o aviso só compara pessoas diferentes).
5. **L05** Importar talões: «Corrigir Talão» desliga a verificação de repetidos e a compra fica duas vezes.
6. **L06** Completar um movimento com um talão que difere uns cêntimos apaga o pagamento dividido: a parte paga em dinheiro passa toda para o banco.
7. **L08** Dízimo: corrigir o valor de um envelope já entregue não muda o que falta. Teste: envelope de 100 € corrigido para 60 € → continua a dizer 0 € em falta (deviam ser 40 €).

### ✅ AL2 · 👤 ✋ Auditoria à lógica: corrigido na v0.104 (acontece em situações específicas)

_Feito: 2026-12-30_

1. **L07** Recorrente paga com cartão de crédito: fica sempre no extrato do cartão do 1.º mês.
2. **L09** Arquivar um mealheiro (no banco) ainda com dinheiro cria uma diferença falsa do mesmo valor.
3. **L10** Dízimo: mudar a percentagem reabre meses já entregues; escondê-lo ou mudar «Contar a partir de» altera o saldo dos mealheiros. Precisa da tua decisão: a mudança vale só daí em diante?.
4. **L11** Dízimo: uma receita com data futura já conta como dízimo em falta. Precisa da tua decisão: só a partir do dia em que entra?.
5. **L12** Receita recorrente para um mealheiro físico: ao lançar, esquece de onde sai o dízimo e tira-o do mealheiro.
6. **L13** Dinheiro físico: o valor de «agora» já desconta movimentos com data futura.
7. **L14** Editar um movimento de outro mês e carregar em «Hoje» grava o dia de hoje no mês antigo. Teste: 5/11 → 15/11 em vez de 15/12.
8. **L15** O aviso de repetido não atravessa a mudança de mês (30/11 e 1/12 passam como compras diferentes).
9. **L16** Recorrentes reconhecidas pelo nome: duas diferentes com o mesmo nome escondem-se uma à outra; mudar o nome volta a propor o que já foi lançado.
10. **L18** Contar duas carteiras ao mesmo tempo em dois telemóveis: perde-se uma das contagens, sem aviso.
11. **L19** Criar rubricas próprias ao mesmo tempo em dois telemóveis: uma desaparece e os movimentos dela ficam com o nome da outra.
12. **L20** «cloud-share: conflito»: não toca em dinheiro nem movimentos, só no ficheiro que partilha a ligação à nuvem. Se dois telemóveis escrevem ao mesmo tempo, resolve-se na sincronização seguinte. Mas, se um destino não responder, a app assume que o ficheiro não existe e as cópias ficam diferentes para sempre.
13. **L22** Saldo de cartão conta como disponível antes do dia impresso no talão («Disp. a partir de 27/12/2026»).

### ✅ AL3 · 👤 ✋ Auditoria à lógica: corrigido na v0.104 (raro ou sem dano)

_Feito: 2026-12-30_

1. **L17** Apagar um recorrente lançado não o volta a propor nesse mês.
2. **L21** Compra conjunta paga quase toda com saldo de cartão dá «Saídas» negativas no mês.
3. **L23** Recorrente com valor negativo é lançada como dinheiro recebido.
4. **L24** Recorrente ou prestação de dia 31 fica com data 31 de fevereiro.
5. **L25** Saldo de cartão ganho e usado no mesmo dia depende da ordem em que escreveste.
6. **L26** A regra que trocava o movimento do extrato pelo escrito à mão deixou de funcionar; a app pergunta em vez de trocar (sem dano).

### ✅ SX1 · 🛠 SmollSpeak: nomes fixos para ecrãs, botões e dados da app, relatório exportável e skill para outros agentes

_Feito: 2026-12-31_

1. Cada elemento da app tem um nome fixo; o relatório diz a versão e o esquema, por isso lê também versões anteriores.
2. O relatório leva movimentos, contas, carteiras, cartões e regras; nunca chaves, PINs ou palavras-passe.

### ⬜ SX2 · 🛠 Ficheiro de acertos: importar correções sem duplicar nem repetir (A: antes de a fase acabar)

1. Mostra o que vai mudar antes de aplicar; aplica tudo ou nada; o mesmo ficheiro não entra duas vezes; dá para desfazer.
2. Os movimentos sem número permanente (criados por uma regra mensal, acertos) procuram-se por data, valor e nome; os valores antigos confirmam-se antes de mudar. O ficheiro diz a versão do SmollSpeak.

### ⬜ SX3 · 🤝 Auditoria do dinheiro: relatório da app contra os extratos de 2/11 a 31/12 (A: antes de a fase acabar)

1. O extrato de todo o período é um só ficheiro (132 linhas, saldos sem falhas); os outros dois são páginas dele. Falta o relatório da app.
2. Procura faltas, erros e gastos pagos em numerário; compras em Espanha podem sair do banco dias depois.

### ⬜ RC1 · 🛠 Talões: um só Guardar, que também aprende (A: antes de a fase acabar)

1. Depois da SX3. Laboratório de Talões: sai o «Guardar Correções e Aprender»; um só Guardar cria o movimento, regista o teste e aprende as rubricas (hoje: labOk, depois labMk abre o formulário, depois sv).
2. Nada se guarda enquanto um artigo não tiver rubrica: a app vai ao primeiro em falta. O mesmo no formulário do movimento quando veio de um talão.
3. Loja, data e como foi pago veem-se e mudam-se antes de Guardar, porque o formulário deixa de vir a seguir. Artigos da despensa e outros pormenores: «Mais Detalhes» leva a leitura para o formulário, que passa a ser o único Guardar.
4. Manter o aviso de talão repetido (número, data e total) e a aprendizagem quando só a rubrica mudou.
