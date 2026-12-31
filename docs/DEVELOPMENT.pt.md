# Guia técnico e histórico de versões

Esta pasta embrulha a app web (`www/index.html`) numa app Android instalável, com:
- HTTP nativo (sem restrições CORS) para falar com o teu Nextcloud (WebDAV);
- identidade própria, cofre de recuperação offline, convites e corrente de membros assinada (`native/`);
- atualizações dentro da app a partir de uma Release no GitHub (sem loja);
- receção de sugestões por um Google Apps Script teu (`relay/Code.gs`).

Filosofia: cada família gere os seus dados, chaves, cópias e custos. Só o código da app é central.

## O que está testado e o que não está
Testado aqui (Node): cifra, cofre, corrente de membros e papéis, convites, cópias assinadas contra um servidor WebDAV simulado (93 testes: `npm test`), e o painel no navegador.
**Não testado:** a compilação do APK, o plugin Java do instalador, o armazenamento seguro e o HTTP nativo num Android real. O primeiro build pode pedir pequenos ajustes.

## Passo a passo (sem Android Studio, tudo no GitHub)
1. Cria um repositório no GitHub e carrega esta pasta. Para as atualizações dentro da app, as Releases têm de ser públicas (repositório público, ou um repositório público só para as Releases): a app lê-as sem conta. Os teus dados nunca vão para lá.
2. Edita `www/config.js`: põe `repo: "o-teu-utilizador/o-teu-repositorio"`.
3. Cria a chave de assinatura (uma só vez, guarda-a bem: sem ela não consegues atualizar a app):
   `keytool -genkeypair -v -keystore smollspenda.jks -alias smollspenda -keyalg RSA -keysize 4096 -validity 36500`
   Depois: `base64 -w0 smollspenda.jks` (Linux/macOS) e copia o resultado.
4. No GitHub: Settings › Secrets and variables › Actions › New secret, com: `KEYSTORE_B64`, `KEYSTORE_PASS`, `KEY_ALIAS` (`smollspenda`), `KEY_PASS`.
5. Muda o ficheiro `VERSION` (ex.: `v0.32`) e faz push para o `main`: o GitHub compila e publica sozinho (ou Actions › Compilar e publicar APK › Run workflow). Não é preciso criar etiquetas à mão.
6. Em Releases aparece `smollspenda-<versão>.apk` e o respetivo `.sha256`. Instala o APK no telemóvel (autorizar “instalar apps desconhecidas”).
7. Nas versões seguintes basta mudar o `VERSION`: a app avisa e atualiza por dentro (como o PipePipe). O Android só aceita se o APK vier assinado com a mesma chave.

## Sugestões por email (gratuito, na tua conta Google)
Segue as instruções no topo de `relay/Code.gs` e põe o URL `/exec` em `www/config.js` (`relay`). O teu email só existe nesse script; tem limites por hora e por dia, deteção de duplicados e campo isca.

## Nextcloud
Cria uma pasta (ex.: `SmollSpenda`) e uma palavra-passe de aplicação (Definições › Segurança). Na app: Configurações › Dados, cópias e sincronização.

## Recuperação 100 % autónoma
- Ao criar a casa, a app dá uma **chave de recuperação** e um **ficheiro de cofre** (identidade + chave da casa, cifrados). Guarda-os em sítios diferentes.
- Telemóvel novo: Configurações › Recuperar com o cofre › ficheiro + chave. Depois “Repor cópia” traz os dados do Nextcloud.
- O cartão do cofre (`nvVaultUI`) mostra o cofre que existe: o ficheiro sai sempre com o conteúdo de hoje e a **mesma** chave; dá para testar uma chave (`CN.vault.test`); uma chave nova é uma escolha à parte, que pergunta primeiro. Restaurar com um cofre mantém a chave dele em uso. Teste: `t_vault.cjs`.
- Se perderes o cofre, o administrador pode trocar a tua chave na corrente (o que assinaste antes continua válido).
- Se perderes a chave da **casa** e todos os cofres, os dados cifrados não se recuperam. É a contrapartida de ninguém, além de vocês, os poder ler.

## Papéis
Administrador, gestor, membro, júnior, só leitura. A corrente de membros é assinada e encadeada: qualquer cópia ou alteração é verificada contra o papel que o autor tinha **nesse momento**.
Sem servidor, estas regras são aplicadas pela própria app (protegem contra enganos e contra cópias adulteradas, não contra quem recompile a app).

## Estado da sincronização
Feita: cópia cifrada e assinada por utilizador, corrente de membros partilhada, convites, restauro e fusão em tempo real entre telemóveis, respeitando os papéis (ver v0.21).

## Estrutura
- `src/` **código-fonte único da interface**: `base.html` (estrutura e funções centrais) e `modules/nome.js` (uma funcionalidade por ficheiro, nomes em inglês; a ordem está em `ORDER`, em `tools/build.py`, e importa, porque uma função declarada mais tarde substitui a anterior). `empty-data.json` são os dados de uma casa nova.
- `tools/build.py` junta tudo e gera `www/index.html` (e atualiza `www/sw.js` e `package.json` com a versão). **Nunca se edita `www/index.html` à mão.** Recusa código com erros de sintaxe e, quando há playwright, abre a app a sério (`tools/boot_check.cjs`) e falha se der erros ao arrancar. O GitHub verifica que `www/` corresponde a `src/` e corre os testes de interface antes de compilar o APK.
- `tools/gen_tutorial.js` gera `docs/TUTORIAL.md` a partir da Ajuda da app (corre-se depois de mexer na Ajuda).
- `native/` módulos nativos (cifra, cofre, corrente, WebDAV, cópias, atualizações), também incluídos pela construção e testados em `tests/`.
- `android-src/` plugin Java do instalador · `scripts/` ajustes pós `cap add` · `.github/workflows/` compilação e publicação.

```
python3 tools/build.py        # gera www/ (verifica sintaxe e arranque)
npm test                      # testes da camada nativa
npm run test:ui               # interface: anos, bissextos, mudança de ano, erros, combustível, desempenho, volta por todos os idiomas e moedas, dados de arranque por país, palavras-chave multilingues, injeção de HTML (precisa de playwright)
```
Dados pessoais (histórico do Excel, NIFs, protótipo com os teus dados) ficam **fora** do repositório: `python3 tools/build.py --pessoal PASTA --saida ficheiro.html` junta uma pasta tua (`dados.json`, `seed*.js`) ao protótipo.

## Versões
Uma só fonte: o ficheiro `VERSION`, no formato `v0.MINOR` ou `v0.MINOR.PATCH` (rumo à `v1.0`). Dele saem o texto “Versão instalada”, o nome do cache offline, o título do protótipo, a versão do `package.json`, o APK (versionName e versionCode) e a etiqueta da Release.
- **Cada push para `main` sobe a versão** (garantido pelo `.githooks/pre-push`, ativar com `git config core.hooksPath .githooks`, e pelo workflow *Version Guard*). O APK e o checksum chamam-se `smollspenda-<versão>.apk` e as notas da Release listam os commits desde a versão anterior.
- **Sobe o MINOR** (`v0.31` → `v0.32`): funcionalidade nova ou mudança de comportamento que se vê, ou qualquer mudança no formato dos dados ou na sincronização.
- **Sobe o PATCH** (`v0.31` → `v0.31.1`): correções, textos, desempenho, limpeza interna, compilação. Nada de novo para quem usa e totalmente compatível.
- O `versionCode` do Android é `MAJOR×1 000 000 + MINOR×1 000 + PATCH`, por isso cresce sempre. Etiquetas antigas `vNN` leem-se como `v0.NN`.

## iOS (iPhone/iPad)
**Em pausa desde a v0.99.3 (28/12/2026):** o fluxo está desligado no repositório público e não faz parte dos lançamentos. Para retomar: `gh workflow enable ios.yml -R ismaelmatoso/smollspenda-app`. Os aparelhos com a app iOS ficam na v0.99.3, a última com `.ipa`.

A compilação corre no repositório **público**, onde as máquinas macOS são grátis: `node tools/ios_public.cjs <clone do smollspenda-app> --workflow`, commit, push e depois Actions → Build iOS → Run workflow (a origem do fluxo é o `ios-src/build.yml`). Empacota a versão online (ramo `gh-pages`), por isso publica primeiro a versão. Gera `smollspenda-vX.Y.Z.ipa` **sem assinatura**: o iloader, o SideStore ou o Sideloadly assinam-no com o Apple ID da pessoa (um gratuito dura 7 dias; o SideStore renova-o no aparelho). Com `simulator` também abre a app num iPad simulado, confirma que as chaves sobrevivem a um reinício e deixa uma imagem. Com `publish` junta o ficheiro à versão pública. iPadOS/iOS 16 ou mais recente.
- O `scripts/prepare-ios.mjs` põe os nossos ficheiros no modelo do Capacitor: `ios-src/App.swift` (esconde o conteúdo na lista de apps), `CapacitorView.swift` (plugin `ScreenGuard`), ícone e imagem de abertura (`tools/gen_icons.cjs`), textos das permissões (`ios-src/permissions.json`, 9 idiomas, colocados pelo `scripts/ios-strings.mjs`).
- Atualizações: a app procura a versão mais recente que tenha um `.ipa` e entrega-a ao SideStore (`sidestore://install?url=`). Nunca publicar um `.sha256` do `.ipa`: os telemóveis até à v0.97.1 usam o primeiro `.sha256` da versão como sendo o do APK.

## Versão online (PWA)
`www/` é um site estático (manifest + service worker). Alojar em GitHub Pages, Cloudflare Pages ou no teu servidor, **sempre em HTTPS** (a criptografia do navegador exige-o). Para guardar cópias no Nextcloud a partir do navegador, o servidor Nextcloud tem de permitir CORS para o endereço da app; na app Android/iOS isso não é preciso.

## v0.21 – o que mudou
- **Fusão em tempo real (Fase 2):** cada membro publica um registo de operações cifrado e assinado (`smollspenda-<casa>-<membro>.ops` mais segmentos `-<n>.opd` só com o que é novo, ver SYNC_MODEL.pt.md); todos o fundem respeitando os papéis (`native/merge-ops.js`, testes em `tests/t_m2.mjs`). Sem rede, guarda localmente e envia depois.
- **Cópia local duradoura:** localStorage + espelho em IndexedDB + pedido de armazenamento persistente; se o navegador apagar o localStorage, recupera do espelho.
- **Destinos:** Nextcloud/WebDAV (partilhado), Google Drive e OneDrive (pasta privada da conta, OAuth PKCE; precisam de `google.id` / `ms.id` em `www/config.js`).
- **Autenticador (TOTP)** opcional para ações de administração.
- **Sem GitHub para os utilizadores:** só quem distribui precisa de GitHub (ou outro alojamento); a família instala um ficheiro ou abre um endereço.
- **Versão online:** `.github/workflows/pages.yml` publica `www/` em GitHub Pages.

## v0.22 – pirâmide, histórico e recuperação mútua
- **Visibilidade em pirâmide:** cada operação é cifrada com uma chave do nível do autor (ou do dono da entrada, se for mais baixo). Listas e dispensa: todos. Definições e estrutura (pessoas, contas, orçamentos): adultos (membro+). Movimentos e correções: só quem os fez e papéis acima. O administrador pode escolher “finanças partilhadas”.
- **Chaves por nível** (`native/keyring.js`): aleatórias, entregues a cada membro por ECDH P-256 + HKDF com a chave da sua identidade; rodam sozinhas quando alguém é despromovido ou removido.
- **Histórico** dos últimos 7–90 dias com autor; cada um só vê o que o seu nível permite. Operações mais antigas são **compactadas** (mesmo resultado, registo menor).
- **Recuperação mútua:** cada telemóvel guarda cópia cifrada de tudo (ficheiros de todos os membros, cofres, chaves). Com o “pacote de recuperação da família” de qualquer membro e a tua chave de recuperação, recuperas tudo, sem rede. O cofre é re-exportado e publicado sozinho.
- **Vários dispositivos por membro** (dois telemóveis, um tablet): repostos com o cofre partilham uma identidade e um registo (`<casa>-<utilizador>.ops`). Antes de o escrever, cada dispositivo junta o que os outros escreveram, pelo id de cada operação, no início do ciclo e outra vez dentro da escrita condicional (uma escrita pelo meio nunca é apagada); se parte ainda não se lê (faltam chaves de nível) ou o ficheiro está ilegível, esse dispositivo não o reescreve. Teste: `tests/t_devices.mjs`.
- **Identificadores únicos** por membro (tempo × 1000 + posição na corrente): duas pessoas nunca criam o mesmo número.
- **Duplicados entre membros** detetados (mesmo valor, ±1 dia, nome parecido) com escolha “apagar um / são diferentes”; edições simultâneas com escolha.
- **Proteção de ações de administração:** autenticador, PIN, ou os dois, com códigos de reserva.
- **Dados pessoais fora do código:** a app (www) já não leva o histórico do Excel nem NIFs; vêm do backup do protótipo (importar) e passam a sincronizar como dados cifrados.
- **Segurança/energia:** Content-Security-Policy; a cópia antiga por utilizador (cifrada só com a chave da casa) foi desligada; a corrente só é reverificada quando muda.
- Repositório privado: as atualizações dentro da app precisam de Releases públicas (ver guia). Pages e iOS ficaram manuais.

## v0.23 – listas entre casas, bloqueio, avisos, dinheiro físico
- **Histórico em pirâmide mais fechado:** quem está abaixo de um membro não vê o que ele fez (nem o verbo, nem o objeto, nem o valor), só um **código da ação** (`A-XXXX`) com o autor. Aplicado no motor (`native/merge-ops.js`), não só no ecrã.
- **Partilha de uma lista com outra casa** (avós, amigos…): só a lista passa, com chave própria aleatória que vai no convite (`smollspenda-invite.…`). Duas vias: texto/ficheiro cifrado (`smollspenda-list.…`, por WhatsApp ou e-mail, sem servidor) ou, opcionalmente, uma pasta Nextcloud comum que sincroniza sozinha. Fusão por item (última alteração ganha; apagar propaga por marca de remoção).
- **Bloqueio da app:** biometria (impressão digital/rosto, ou o PIN ou padrão do telemóvel: `DeviceUnlockPlugin.java`) e/ou PIN. É deste telemóvel: fora das cópias e da sincronização, e reposto ao restaurar. Bloqueio de interface, não cifra dados em repouso.
- **Avisos com a app fechada:** notificações locais (`@capacitor/local-notifications`) para contratos, garantias, veículos e validades; texto genérico por omissão (ecrã bloqueado). Sem servidor; itens novos de outros membros só chegam com a app aberta.
- **Dinheiro físico e saldo real:** onde está o numerário (carteiras, envelopes, mealheiros, USD com taxa própria). Saldo real = banco + numerário + a receber este mês, comparado com a linha d’água.
- **Pessoas:** os marcadores “Eu/Esposa” são adotados pelo membro que entra (sem duplicados).
- **Compilação sem etiquetas:** alterar `VERSION` no ramo `main` compila o APK e (com os 4 segredos) publica a Release.
- `tests/receipts/`: talões reais de teste (R01–R04) com a verdade de referência (`expected.json`).

## v0.26 – repor e apagar dados
- **Repor e Apagar Dados** (Configurações): por secções. Do telemóvel (todos os papéis): Aparência, Bloqueio e Avisos, IA. Da casa (gestor e administrador): Listas, Despensa, Gastos, Contas e Créditos, Planos e Agenda, Veículos e Contratos. Só o administrador: Pessoas, Apagar Tudo Neste Telemóvel e **Apagar a Casa Para Todos**.
- **Salvaguardas:** caixa de confirmação, palavra a escrever (APAGAR, ou o nome da casa no purge), autenticador/PIN se ativos, biometria se o bloqueio a usa. Cada aviso diz o que não volta e onde ainda pode existir. As secções da casa têm “Desfazer” durante 10 minutos (só em memória).
- **Papéis:** a UI esconde o que não é permitido e as funções recusam mesmo se chamadas diretamente; numa casa sincronizada o motor de fusão continua a recusar apagar o que o papel não permite.
- **Purge remoto** (`CN.m2.purge`): só o administrador (verificado na corrente de membros) apaga do destino registos, cofres, chaves e lista de membros, e deixa uma marca assinada (`smollspenda-<casa>.purged`). Os outros telemóveis reconhecem a marca (assinatura de um administrador), param de sincronizar e escolhem apagar ou manter a cópia local.
- **Identificadores:** movimentos, listas, itens e pessoas usam números únicos e crescentes, nunca reutilizados; rubricas arquivam-se, não se apagam. As etiquetas são texto livre sem renomear/apagar, por isso não há “casas” a reutilizar.

## v0.27 – etiquetas com código, purge forçado, cópias e recuperação
- **Etiquetas:** os lançamentos guardam um código curto (`g1`…`g19` de origem; `n1a`, `n2a`… criadas por pessoas, com a letra do membro). Os códigos nunca se reutilizam: apagar arquiva. O registo `S.tgr` sincroniza (nomes iguais em todos os telemóveis). Configurações → Etiquetas: renomear, criar e apagar (gestor e administrador). Dados antigos migram sozinhos.
- **Purge em dois níveis:** Normal (cada membro decide) e Forçado (cada telemóvel apaga sozinho, sem avisar, ao sincronizar; marca assinada com `f`). Listas partilhadas que a casa criou recebem um aviso selado com a chave da lista (`gone`), a casa de destino deixa de sincronizar ou remove a lista.
- **Secções independentes:** Planos de Poupança, Refeições, Planos de Dieta e Agenda, Etiquetas Personalizadas, além das anteriores. Local e casa separados no ecrã.
- **Dados e Cópias:** cópias em ficheiro, cópias automáticas, cópias nos destinos e cópia por secção num só grupo.
- **Ajuda e tutorial:** novas perguntas com esquemas; `docs/TUTORIAL.md` é gerado a partir da Ajuda (`gen_tut.js`) em cada versão.
- Corrigido: `tests/t_cloud.mjs` usava um caminho absoluto e falhava no GitHub Actions.

## v0.28 – Agenda Geral, giftcards e calendários
- **Agenda Geral** (Planos → Agenda): calendário por mês e por ano (« ‹ › », seletores de mês e ano, Hoje), filtros por tipo com cores e ícones, e a lista só do dia escolhido. Tipos: refeições, contratos, garantias, veículos, créditos, saldos e giftcards, contas fixas e lembretes.
- **Poupança de espaço:** só se guardam as refeições planeadas e os lembretes. Contratos, garantias, veículos, créditos, saldos e contas fixas calculam-se na hora a partir dos dados existentes. Refeições: id legível `AAMMDD`+refeição+letra do membro (ex. `261121aa`); a lista de pessoas deixa de se copiar por refeição (vem do plano, ou de todos). Lembretes: `S.lb`, id `AAMMDD`+letra.
- **Giftcards e validade:** Contas → Giftcards e Validade. Aparecem na Agenda e nos avisos.
- **Calendários:** exportação `.ics` única ou por tipo (genérico por defeito; detalhes opcionais), publicação opcional na pasta da casa (atualiza ao sincronizar, a cada 6 h). Os ficheiros não são cifrados. Ligação direta a Google/Outlook e ao calendário do Android: por fazer.

## v0.29 – pedir revisão, alertas clicáveis, artigos essenciais
- Em cada lançamento, "Mais → 🚩 Pedir Revisão" deixa uma nota; quem tem acesso às finanças vê-a em Revisão & Alertas e marca "Resolvido".
- O ⚠ do topo abre diretamente Revisão & Alertas.
- ★ nos artigos da lista de compras cria um alerta enquanto faltar.
- Rubricas sugeridas por palavras-chave nos talões (sem IA).

## v0.30 – dívidas parciais, planos de poupança, limpeza
- Compras feitas para outra pessoa: "Total da 1ª Pessoa"; pagamento parcial, "Assumir o Resto", excesso a favor e "Devolver".
- Planos de poupança: "Criar Plano" a partir de um mealheiro existente (alvo sem valor mensal) e "Interromper"/"Retomar" sem perder o acumulado.
- Artigos imprescindíveis por catálogo (nada guardado); ⚠ só aparece com alertas que a pessoa pode ver.
- Auditoria: lançamentos novos guardam só o que existe (sem campos vazios); removido código sem uso; workflows com actions v5.

## v0.32 – anos sem fim, comparações, combustível e erros nunca em silêncio
- Meses contados desde Jan/26 sem limite de anos: o modelo cresce sozinho (também na mudança de ano com a app aberta), seletores agrupados por ano, datas e rótulos com o ano certo (2100 aparece com 4 dígitos), anos bissextos, dias impossíveis corrigidos (31/02 → 28/02).
- Finanças: “Média 12 Meses” (últimos 12 meses com dados), “Média do Ano”, médias de anos anteriores, “Ano vs 12 Meses” e “Ano vs Ano Anterior (mesmos meses)” com barras divergentes por rubrica, e “Evolução Mensal”. IRS por ano fiscal; provisões, orçamentos, extrato bancário e datas dos talões funcionam em qualquer ano.
- Combustível: litros e km por abastecimento (lidos dos talões, com ou sem IA), preço por litro, consumo L/100 km, custo por 100 km e previsão mensal.
- Erros: avisos no ecrã e registo em Ajuda → Erros Registados; valores que não são número voltam ao último aceite; ecrã com erro volta ao Início; alteração que impede a app de abrir é desfeita; dados danificados repõem a cópia automática (tirada só depois de um arranque bom); tipos errados passam a valores seguros sem mudar índices.
- Correções: exportar funciona na app instalada (Documentos/SmollSpenda + partilhar); a cópia leva o histórico base original (antes trazia rubricas acrescentadas e duplicava-as ao importar; cópias antigas são limpas ao importar); editar um lançamento já não perde a identidade nem campos que o formulário não mostra (ex.: devolução de dívida).

## v0.33 – Conselheiro de poupança

`src/modules/savings-coach.js`. Tudo o que não precisa de IA corre no telemóvel sobre os últimos 12 meses completos: rubricas que subiram (face ao mesmo período do ano passado quando há dados), tetos para as maiores despesas flexíveis, contratos a comparar, assinaturas e duplicados, posto de combustível mais barato, desperdício da dispensa, objetivo de alimentação e trocas de proteína (custo por 100 g de proteína a partir dos talões). Cada rubrica é essencial, flexível ou protegida (só se guardam as exceções). "Vou Aplicar" guarda a média e mede a poupança real nos meses seguintes.
A IA é opcional: desligada por defeito, exige a política da casa (Configurações → IA), as permissões `ia` e `fin` e uma conta no dispositivo. Mostra-se o que será enviado, há 3 níveis de rigor (o máximo só em IA+) e a IA pode pedir mais dados.
Os talões guardam agora, por fonte de proteína, o gasto e (se a linha tem peso) euros e gramas: `pq`. Testes: `tests/ui_smoke.cjs` (66 verificações).

## v0.34 – hierarquia de destinos, modo offline, migrações e assistente

* **Destinos múltiplos** (`native/multi.js`, `src/modules/sync.js`): ordem escolhida pelo utilizador; grava em todos, lê a cópia mais recente (por `ts` nos registos), repara cópias em falta ou atrasadas; limite de tempo por chamada; destino em falha fica pendente (`S.nv.ds`) e repete a 2, 4, 8… min até ao teto escolhido; `M2.run` ganhou `env.force` para reenviar tudo a um destino que voltou.
* **Alertas**: mais de 1 h com dados por enviar → “Sem sincronizar desde…” no ecrã principal; destino inacessível mais de 24 h → alerta; nenhum destino responde → aviso.
* **Modo offline** (`offline-mode.js`): `fetch` global filtrado; temporário ou permanente; política de versões (nada / avisar / sozinha); rede local opcional; atualização manual por ficheiro (`CN.upd.installFile`); troca de dados por ficheiro entre membros.
* **Migrações** (`base.html`: `SCHEMA`, `MIGS`, `schUp`; `upgrade-compat.js`): dados com versão, passos em sequência sobre cópia, cópia de segurança e reversão, dados mais recentes ficam só de leitura, backups convertidos ao repor. Ver `docs/UPGRADING.md`.
* **Assistente de primeira configuração** e tutorial básico (`first-run-wizard.js`).
* CI: job de interface fixado em `ubuntu-24.04` (o Playwright 1.52 não suporta o Ubuntu 26.04).
* README novo com imagens (`tools/shots.cjs`), logótipo e conceitos em `docs/assets/`.

## v0.35 – destinos escolhidos por lista

* Cada posição da hierarquia é uma lista de tipos; ao escolher, abre-se o formulário com Guardar e Testar. Tipos: Nextcloud/ownCloud, pCloud, Koofr, Hetzner Storage Box, NAS, VPS/servidor próprio (WebDAV), S3 compatível (`native/s3.js`, SigV4 testado com os vetores da AWS), Google Drive, OneDrive e Dropbox (`native/cloud.js`, OAuth PKCE).
* Identificadores: `dav`, `google`, `ms`, `dropbox` (= tipo) e `s1`, `s2`… para os restantes (tipo em `S.nv.dty`, configuração em `smollspenda-dc-<id>` no armazenamento seguro).
* Só HTTPS (http:// apenas na rede local). SFTP/SSH não é suportado (não há forma de o fazer numa app sem servidor intermédio).
* Dropbox precisa de `dropbox:{id:'…'}` em `www/config.js` (app registada gratuitamente), como Google e Microsoft.

## Versões e nomes
- Versão única em `VERSION` (formato `v0.NN`, rumo à `v1.0`): é daí que vêm o APK, a etiqueta da publicação, o texto “Versão instalada”, o cache offline e o título do protótipo. As versões antigas `vNN` são lidas como `v0.NN`.
- Os módulos em `src/modules/` (nomes em inglês, ordem em `tools/build.py`) são partes da app, não versões.


## v0.36 · Ícone da App por Tema

- **Um ícone por tema.** Os ids dos ícones são os ids dos temas (`clean`, `kawaii-pink`, `kawaii-aqua`, `cyber`, `fantasy`); as cores ficam em `THEMES[id].i` (`[claro, escuro]` e, opcionalmente, o degradê do "s"). O desenho é vetorial (`icSvg` em `src/modules/app-icons.js`): um "s" e um ponto ouro `#F4B400`, com o degradê do fundo de claro para escuro. Base: `clean` (azul-ciano → azul real).
- **Escolha.** `AP.l` = `'a'` (acompanha o tema) ou o id de um tema. Em Configurações → Aparência: caixa "Mudar o Ícone com o Tema", lista "Ícone" (mix and match) e pré-visualização da app e do ecrã inicial. Valor inválido volta ao ícone base.
- **Versão clara e escura.** Cada ícone tem as cores claras em `THEMES[id].i` e as escuras em `THEMES[id].ie`; `AP.v` = `'a'` (automática: claro → clara; escuro e OLED → escura), `'c'` ou `'e'`. No Android há 10 aliases (`IconClean`, `IconCleanDark`…). Marca (SVG/PNG, claro e escuro) gerada por `tools/gen_brand.py` em `docs/assets/brand/`.
- **Onde se vê.** Cabeçalho da app, separador do navegador (favicon SVG) e, no Android, o ícone do ecrã inicial.
- **Android.** `IconSwitchPlugin.java` ativa um `activity-alias` por ícone (e desativa os outros, `DONT_KILL_APP`); `scripts/icons-manifest.mjs` (testado em `tests/t_icons.mjs`) acrescenta os aliases ao manifesto e `tools/gen_icons.cjs` gera os PNG (`android-src/res`, ícones adaptativos incluídos). Se a mudança falhar, o erro fica registado e a app avisa; o estado só é guardado quando o Android confirma.
- **Limites.** iPhone e PWA instalada: o ícone do ecrã inicial é fixo (o base); muda só dentro da app e no separador. Regenerar ícones: `python3 tools/build.py && node tools/gen_icons.cjs`.

## v0.36 · Nome SmollSpenda

* O nome visível da app passou a SmollSpenda (`APP` em `src/base.html`, título, assistente, biometria, notificações, pasta `Documentos/SmollSpenda/`, `capacitor.config.json`, manifesto, APK `smollspenda.apk`). “Casa” continua a ser o nome da **família/casa** dentro da app (Pessoas da Casa, Apagar a Casa…).
* **Renome interno (feito antes de haver instalações):** o nome de trabalho `casa` passou a `smollspenda` nas chaves de dados (`casa4` → `smollspenda4`, `casa-*` → `smollspenda-*`), nos nomes de ficheiros, no identificador Android (`app.smollspenda.family`), no esquema OAuth (`app.smollspenda.family://oauth`), no prefixo dos convites (`SMOLL1`) e no marcador dos backups (`app:'smollspenda'`). Ao arrancar, a app move chaves antigas `casa…` do navegador para os nomes novos; repor um backup antigo converte-as e ficheiros com `"app":"casa"` continuam a importar. A constante interna do agregado é agora `HOUSE`; o backup leva-o agora como `house:{id,n}`.
* **Esquemas de dados 11 e 12 (tudo em inglês):** `mig11` e `mig12` em `src/base.html` (entre os marcadores `MIG-BEGIN` / `MIG-END`, o único sítio onde os nomes antigos em português ficam de propósito) convertem dados antigos ao abrir, importar e restaurar, campo a campo, sem tocar no texto escrito pelas pessoas. Exemplos: `st.modo`→`st.mode`, `alvo`→`target`, `tipo`→`type`, `conta`→`account`; papéis `gestor/membro/leitura/listas`→`manager/member/viewer/lists`; estados (`ativo`→`active`, `planeado`→`planned`, `livre`→`free`…); tipos de crédito, veículo, movimento de dispensa e partilha (`loja`→`store`, `carro`→`car`, `compra`→`purchase`, `visita`→`visit`…); códigos de alertas e permissões (`dispensa`→`pantry`, `saldos`→`balances`…); coleções de topo `cred, ctr, orc, pes, prv, vei, gar, cx` → `credits, contracts, budgets, people, provisions, vehicles, warranties, cash`. Dados guardados antes de existir número de esquema contam como esquema 10. O registo assinado nunca é reescrito: `native/ledger.js` lê os papéis antigos (`LEGR`) ao verificar e o motor de fusão ainda aceita o tipo de operação `aprovar`.
* **Auditoria do extrato:** `statement-check.js` compara (`scRun`, lógica pura: os efeitos dos pontos somam sempre a diferença); `reconciliation.js` mostra (`bkEnts`: o que o banco devia mostrar, com prestações e faturas de cartão como intervalos; `bkRun`, `bkCard`, `bkAct`). As alterações passam pelo formulário do movimento (`bkForm`), com as mesmas verificações. Os movimentos até 15 dias antes do extrato podem corresponder a uma compra cobrada mais tarde, exceto se o dia deles já está num período conferido (`done`). Podem carregar-se várias exportações da mesma conta (`bkRead` por ficheiro; o `scMerge` fica com uma cópia de cada movimento repetido e avisa dos dias sem ficheiro). Os ficheiros nunca são guardados; `bki`, `bkl`, `bkw`, `bkc` guardam as decisões. Testes: `t_statement_check.mjs`, `t_statement_ui.cjs`.
* **Validades da despensa:** `xpLot`, `xpA`, `xpPut` em `base.html`; a estimativa calcula-se ao mostrar e nunca é guardada (`S.xa`). Teste: `t_expiry.cjs`.
* **Extratos em PDF:** `statement-pdf.js` (`pdRows`: a melhor cadeia de saldos pelas linhas, sem leitor por banco; `bkPdf`: palavras do pdf.js). Teste: `t_statement_pdf.mjs` (também aceita um ficheiro real). Primeiro as linhas simples (`pdStrict`), depois outras disposições (`pdLoose`: datas por extenso ou sem ano, uma data por cima de um grupo, valores noutra linha, colunas de débito e crédito). O tipo do ficheiro vem dos primeiros bytes (`isPdf`). Um ficheiro que não se percebe oferece uma amostra sem dados (`pdMask`: letras viram a, algarismos 9).
* **Transferências e reembolsos:** `forms.js` mostra a transferência como dois lados (`fmSides`, `fmSide`) com uma só lista de sítios (`fmPlaces`). Guarda-se como antes: `W` entre banco e dinheiro (`cl`, `cl2`), `T` com um mealheiro (`c`, `c2`); um `T` com `cl` tem dinheiro do outro lado em vez do banco. Um reembolso que salda uma dívida guarda-se como `R` com `dv` e mostra-se como reembolso (`tyOf`); `dvHint` encontra os lançados sem pessoa (`nd`: dito que não era o pagamento).
* **Juntar pessoas:** `people-merge.js` (`pplJoin`: o registo que fica guarda o outro telemóvel em `ud` e responde pelo outro número, `wa`; `nd`: ditas pessoas diferentes). Teste: `t_people_merge.cjs`.
* **Locais do dinheiro:** `cxDef` (por defeito: o primeiro na moeda da casa), `cxMv`/`cxEst` (estimativa desde a última contagem), `payIn(x)` (receita recebida em dinheiro), `fmIn` (a única escolha de onde se recebeu), `fmCn` (pergunta se o dinheiro estava na contagem desse dia), `bke` (o que o banco vê de um movimento). Nos Movimentos, `mvPay(x)` diz quanto de um movimento passou por cada método (filtro `pyf`, soma `mvPaySum`) e `cashTag` marca o dinheiro com o local. Teste: `t_cash_in.cjs`.
* **Esquema de dados 13 (números fixos):** `ctFix` e `mig13` em `src/base.html`. `acct(k)` encontra uma conta pelo número, `acctUse()` dá os mealheiros que a pessoa pode usar agora; nunca usar a posição em `S.ct`. O ecrã está em `src/modules/piggy-banks.js`.
* **Ficheiros de backup e de troca:** as chaves são agora `house`, `exported`, `data` (backup) e `files`, `from`, `when` (troca offline). Ficheiros com as chaves antigas (`casa`, `exportado`, `dados`, `ficheiros`) e os marcadores antigos (`app:"casa"`, `smollspenda-troca`) continuam a ser aceites. As chaves do navegador `smollspenda-aparencia`/`-erros` passaram a `smollspenda-appearance`/`-errors` no arranque; os temas antigos (`fantasia`, `kawaii-rosa`, `kawaii-agua`) e modos (`claro`, `escuro`) também são convertidos.
* **Nomes curtos que continuam abreviaturas (documentado, não são palavras portuguesas):** `ag` agenda, `ct` contas (accounts), `dt` dietas, `dz` dízimo (tithe), `pl` planos, `mp` plano de refeições, `sd` limiares de saúde, `tr` política do lixo, `bk` backup, `nv` cofre, `rec` recorrentes, `mem` membros, e os campos de uma letra dos lançamentos (`m` mês, `d` dia, `n` nome, `y` tipo, `a` valor, `r` rubrica). O texto dos prompts de IA e os dicionários de leitura de talões são conteúdo e não código, e ficam por idioma.
* Renomear o repositório no GitHub (Settings → General → Repository name) mantém histórico, Releases, segredos e redireciona o endereço antigo; depois mudar `repo` em `www/config.js`.

## v0.36 · Idiomas, Moeda e Dados por País
- 5 idiomas (pt, en, es, fr, de) e moeda (€ $ £ ¥); dicionários por chave, `TR`/`TRN`, deteção no assistente. Ver [`I18N.md`](I18N.md).
- Dados de arranque do país do idioma: lojas, dispensa com embalagens locais, lista de exemplo e receitas por país; cadeias de talões de 5 países.
- Palavras-chave de rubricas, essenciais e proteínas, e leitura local de talões, em en/es/fr/de (valores `$ £ ¥` e `1,234.56`).
- Auditoria: sem segredos no repositório, sem `eval`, CSP, HTTP em claro desligado no Android, `allowBackup` desligado; teste de injeção (`tests/t_xss.cjs`); etiquetas de acessibilidade em voltar, alertas e meses.

## v0.49: Regiões, Segurança dos Dados, Hooks
- **Regiões:** 20 (os 9 países dos idiomas + Reino Unido, Brasil, Angola, Canadá, Austrália, Suíça, Áustria, Bélgica, México, Argentina, Paraguai; 21 cadeias de talões acrescentadas na v0.50; moedas A$, CHF, MX$, AR$ e ₲ (sem decimais)). Lista `RGNL`, `RGNM` idioma → região por omissão, `RGST` cartões de lojas, `RGNC` moeda sugerida, `PAISN`/`CUIS`/`AIL()` país, cozinha e idioma de resposta nos pedidos à IA (todos os pedidos estão escritos em inglês), `RCP` receitas (7.º campo = região; só se acrescenta, o índice fica guardado), `CHS` cadeias de talões (dicas em inglês). Testes: `t_region.cjs`, `t_kw.cjs`.
- **Segurança dos dados** (`src/modules/data-safety.js`): cópia diária verificada fora da app (`Documents/SmollSpenda/auto`, 7 ficheiros rotativos), cartão de estado e alerta. Junto com as cópias locais, as cópias antes de migrar, a sincronização só por fusão e "Desfazer a Última Fusão", responde a "o que se perde se o telemóvel se perder hoje". Teste: `t_data_safety.cjs`.
- **Leituras de sincronização:** leituras condicionais (`ETag` / `If-None-Match`) em `dav.js`, `s3.js`, `cloud.js`, `merge-ops.js` e verificação adaptativa (`N2.idle`: x1, x2, x4, x6 enquanto nada muda). Teste: `t_condread.mjs`.
- **Um só módulo de sincronização:** `sync.js` tem agora tudo o que estava dividido com `sync-hierarchy.js`. `nvD`, `nv2Load`, `nv2Return`, `CNdirty`, `nvNewVault` têm uma só definição cada.
- **Registos de hooks** (`src/base.html`, junto a `ALH`): `ALH` alertas, `RH.pre/post` desenho, `SYU.pre/post` ecrã de sincronização, `APU.pre/post` ecrã de aparência, `SYH.pre/post` à volta de um ciclo de sincronização (uma função `pre` que devolve true cancela o ciclo), `CDH` depois de cada edição local, `PKH` antes de aplicar um pacote de recuperação, `SVH {pre,post}` à volta de guardar um movimento, `EDH` depois de abrir um movimento, `ATH` depois de aplicar o tema, `ATH` depois de aplicar o tema, `BKH` tratadores do botão voltar (devolvem true para o consumir), `REVU.pre` blocos extra do ecrã de revisão, `TPH {pre,post}` à volta da leitura de texto de talões. As falhas dentro de um hook ficam registadas, nunca em silêncio. Um módulo regista-se com `X.push(fn)`; nunca reatribui uma função de outro módulo. A ordem de `ORDER` em `tools/build.py` só decide a ordem dentro de cada registo.
- **Maiúsculas em todos os idiomas:** `tools/audit_case.cjs` desenha os ecrãs nos 9 idiomas e lista botões, etiquetas, títulos e opções com uma palavra sem maiúscula (artigos, preposições e elisões ficam de fora); `tools/fix_case.py` e `tools/fix_case_refs.py` aplicam a regra aos dicionários e aos textos de ajuda que citam uma etiqueta. Teste: `t_case.cjs`.
- **Verificações:** `tests/t_unused.cjs` (TypeScript `noUnusedLocals` sobre o bundle) e `tools/coverage_all.cjs` (cobertura V8 de toda a bateria de testes de interface através de `tools/cov_preload.cjs`; mínimo em `tools/coverage.floor`, agora 56 %).

## v0.50: Restauro, Mais Regiões, Grupos nas Definições
- **Restauro a partir de ficheiro** (`src/modules/section-backup.js`): uma só entrada (`sbPick`, também por trás de "Restaurar Backup") e uma só lista de escolhas. `SBD` = secções, `SBL` = chaves só do aparelho que nunca se leem (a mesma lista de `native/merge-ops.js`, verificada por `t_sync_keys.cjs`), `SBN` = material de permissões que nunca se restaura (membros, visibilidade, ligações de partilha, aprovações, marcas de configuração), `SBPROT` = campos de uma pessoa que se mantêm da cópia local (papel, visibilidade, acesso à app). O papel necessário para restaurar uma secção é o necessário para a apagar (níveis de `RSD`). "Tudo" é só para administradores; o filtro de membros acrescenta os lançamentos dos membros escolhidos (sem apagar, sem duplicar, por `uid` ou assinatura). Outra casa ou uma casa sincronizada pede a caixa de confirmação (`sbSynced()` pode ser substituída nos testes). Teste: `t_restore.cjs`.
- **Regiões:** Austrália, Suíça, Áustria, Bélgica, México, Argentina, Paraguai (42 receitas, 3 ingredientes novos: tortilha, mandioca, farinha de milho).
- **Predefinição dízimo/igreja:** as rubricas Missões e Dízimos & Ofertas só aparecem no seletor de rubricas enquanto o Dízimo estiver visível (`CHRC` em `base.html`).
- **Definições:** novo grupo "Sincronização e Aparelhos" (separado de Dados e Backups) e uma fila de botões de salto no topo.
- **Verificação de atualização:** `node tools/upgrade_check.cjs <www/index.html antigo>` cria dados numa versão antiga, abre o mesmo perfil do navegador com a versão atual e restaura o backup antigo numa instalação limpa.
- Removida: a compilação `--single` (um só HTML com CSP permissiva).

## v0.51: Convites Sem Chaves, Substituição de Telemóvel, Alertas de Lembretes, Tablets
- **Compilação corrigida:** desde a v0.48 não saía nenhum APK (um segundo `npm i --no-save` removia o TypeScript antes dos testes de interface). Agora há um só passo de instalação; `tools/req_ts.cjs` encontra o TypeScript em qualquer instalação e falha com a solução. As releases ficam como pré-lançamento abaixo da v1.0; a atualização lê a lista de releases (abaixo da v1.0 contam os pré-lançamentos, a partir da v1.0 só as estáveis).
- **Convites v2** (`native/backup.js`): sem chave da casa, acesso à pasta nem lista de membros no código; 48 h, uma pessoa, prova do pedido sobre a chave, o nome e a indicação «substitui»; código de segurança de 60 bits; código de boas-vindas embrulhado para o telemóvel novo. **`swap`** na lista de membros substitui o telemóvel de um membro. Revisão independente com scripts de prova; as correções estão cobertas por `tests/t_invite.mjs`, `tests/t_swap_safety.mjs` e `tests/t_invite_ui.cjs` (ver `docs/SECURITY.pt.md`).
- **Segurança da sincronização:** registos assinados por uma chave substituída só são aceites se coincidirem com o hash registado na substituição; um telemóvel nunca publica o seu registo enquanto não o conseguir ler por inteiro; as alterações a entradas de um membro cujo registo foi ignorado não são descartadas; as chaves de nível existentes chegam aos membros novos na mesma passagem; um ficheiro da lista de membros de uma época anterior que não leve à nossa lista nunca é sobrescrito.
- **Lembretes no Início:** «Alerta no Início» (no próprio dia, 1, 2, 3, 7, 14 ou 30 dias antes) com as mesmas regras de ocultar e por pessoa dos outros alertas; as notificações do telemóvel usam a mesma antecedência.
- **Tablets:** a partir de 700 px de largura, uma coluna centrada (≤ 980 px), mosaicos em tantas colunas quantas couberem, barra inferior maior (`tests/t_tablet.cjs`).
- **Fluxo de trabalho:** `docs/roadmap.json` → checklist e backlog (`tools/roadmap.cjs`, `--brief`, `--check`); `tools/i18n_add.py`; `docs/WORKFLOW.pt.md`. `tests/t_overrides.cjs` também falha com uma função declarada duas vezes (encontrou `alGo` declarada em dois módulos).
- Os nomes dos papéis na lista de membros (gestor, membro, só leitura) apareciam sem tradução no ecrã de membros; corrigido em todos os idiomas.

## v0.83: Uma Função, Um Sítio (Configurações)
- **Motor de fusão** (`MRG`, `stMerge` em `src/base.html`): painéis listados juntos aparecem como um só painel com um título; cada membro mantém os seus controlos sob um subtítulo `.sub`. Com `{pick:'<chave>'}` o painel é uma escolha: botões grandes e só o membro escolhido por baixo (`STPK`); um membro a meio de algo (um ficheiro escolhido, `#sbp`) abre sozinho. Os membros são encontrados pela chave do título ou por `@produtor`; um que falte fica de fora.
- **Ligar um Aparelho** (`lnkUI` em `identity-vault-updates.js`): um painel, com o mesmo nome e no mesmo sítio nos dois aparelhos. Sem casa mostra o código (Outras Formas: código de convite, criar, recuperar, computador); com casa, administradores e gestores têm a câmara e depois três escolhas (`nvApprovePick`: outro aparelho meu, uma pessoa com papel, um telemóvel substituído). `stGo(grupo)` abre as Configurações num grupo e no seu primeiro painel. O antigo «Convidar para a App» das Pessoas gerava um código que nada lia: removido.
- **Cópias e Recuperação:** um só grupo (era Este Telemóvel e Recuperação + Dados e Cópias). «Os Teus Dados Estão Protegidos?» junta o estado, Fazer Cópia Agora (ficheiro **e** destinos, `dsfNow`), a lista de verificação e o cofre; «Restaurar uma Cópia» é uma escolha (cópias automáticas, ficheiro de cópia, cofre, cópia de outro membro). Saíram «Cópia para os Destinos» e o seu botão de restauro (que só mostrava uma mensagem).
- **Apagar Dados:** uma escolha (este telemóvel / a casa / zona de perigo); `rsCopyFirst` guarda uma cópia (`snapPut` e, no Android, o ficheiro em Documentos) antes de apagar o que quer que seja.
- Os textos de ajuda com caminhos nas Configurações foram reescritos a partir das próprias etiquetas (nenhum caminho aponta para um painel que já não existe). Testes: `tests/t_settings_merge.cjs`, `tests/t_settings.cjs`.

## v0.84: Aparelhos Ligados, Afinados
- **Ligar a um Computador** (`web-link.js`): mensagens que chegam depois do fim da sessão são ignoradas (o erro "reading 'send' of null" ao voltar do segundo plano). O computador só recarrega a moldura quando o telemóvel envia uma base de rubricas diferente; os ecos normais não trazem base e atualizam os dados no lugar (a página recarregava sozinha). O telemóvel envia o aspeto (`AP`) e o idioma; a moldura mostra-os e guarda alterações só em memória.
- **Bloqueio durante a ligação:** `lkWL()` põe em pausa o bloqueio por segundo plano e por inatividade durante a sessão; `wlPhoneEnd` bloqueia a app quando a sessão termina, de qualquer lado e por qualquer motivo. O ecrã de ligação diz isso, escurece ao fim de um minuto sem toque e volta a pedir o ecrã ligado. De volta ao ecrã há um período de tolerância; se a ligação caiu fora do ecrã, a mensagem diz porquê. O computador avisa ao fim de 20 s sem resposta e espera até 2 min.
- **QR em várias partes:** 360 bytes por parte com correção L, cerca de uma parte por segundo, toque para pausar, ‹ › para andar; o leitor lê até 1024 px e diz que partes faltam. Teste: `tests/t_qr_frames.cjs`.
- **Outro Aparelho Meu:** fica na lista de membros com o nome de quem aprova (`nvMyN`). As boas-vindas levam `pf` (idioma, aspeto, Modo Simples, moeda, região e as definições do bloqueio, nunca o bloqueio em si): o aparelho novo aplica-as, reinicia uma vez se o idioma ou a moeda mudaram (depois da primeira sincronização) e o Início propõe o mesmo bloqueio com um toque (`jlkCard`). Todos os aparelhos que entram saltam os Primeiros Passos. O nome do aparelho novo começa vazio quando é só o "Eu" de origem, e é pedido antes de mostrar o código.

## v0.84.1: Reabrir Depois de Atualizar

O Android fecha a app enquanto ela se substitui, por isso depois de uma atualização dentro da app era preciso procurá-la e abri-la. O `ApkInstallerPlugin` deixa agora uma marca de tempo (`RelaunchReceiver.mark`) mesmo antes de o instalador começar; o `RelaunchReceiver` (declarado para `MY_PACKAGE_REPLACED` em `scripts/prepare-android.mjs`) só age se a marca tiver menos de 15 minutos, por isso uma instalação feita de outro lado nunca o ativa. Tenta abrir a app e publica sempre um aviso "toca para abrir", porque o Android 10+ pode recusar abrir um ecrã a partir do fundo; o `MainActivity.onStart` remove o aviso. Não dá para forçar mais: sem permissão de notificações fica o botão Abrir do próprio instalador.

## v0.84.2: De Volta ao Ecrã de Resultado do Sistema

O `USER_ACTION_NOT_REQUIRED` (v0.82.6) tirou também o ecrã "Concluído / Abrir" do instalador, e uma sessão falhada caía num intent que os gestores de ficheiros podiam responder. A sessão é agora normal (com ação do utilizador, como o Telegram ou o PipePipe) e o intent de reserva aponta direto ao instalador do sistema (`setPackage`), por isso não pode aparecer nenhuma lista "abrir com".

## v0.84.3: Só o Instalador Clássico do Sistema

A sessão de instalação da v0.82.6 nunca mostrou o ecrã "Concluído / Abrir" depois de uma auto-atualização, com ou sem `USER_ACTION_NOT_REQUIRED`. O código da sessão foi removido: a atualização usa `ACTION_INSTALL_PACKAGE`, apontado ao instalador do sistema (`setPackage`), que mostra o seu próprio ecrã de resultado. O `RelaunchReceiver` fica como extra.

**Nota v0.84.4:** o `setPackage` da v0.84.3 só é aplicado quando exatamente um instalador do sistema responde ao intent. No Xiaomi (HyperOS) e no Oppo (ColorOS) respondem vários, e forçar o primeiro não mostrava nada depois da atualização; com o intent intacto usa-se a escolha (memorizada) do próprio telemóvel, como antes da v0.82.6. O aviso de nova versão no Início passou para cima da barra do olho (`alUpd()` antes de `hmBar()`).

## v0.84.5: Mais Recente Primeiro Dentro do Dia

A lista de Movimentos ordenava só por dia, por isso os movimentos do mesmo dia ficavam pela ordem de entrada (o mais antigo primeiro). O `mov0` desempata agora com `movN` (o número de entrada por trás da chave `a<n>`, do maior para o menor); os recorrentes não têm número de entrada e ficam depois deles. Teste: `tests/t_mov_order.cjs`.

## v0.85: Secções das Compras, Usabilidade das Listas, Entrada de Aparelhos, Correções da Auditoria

- **Secções** (`src/modules/list-sections.js`): um só conjunto para listas e dispensa (`SECB`, 13 secções base pela ordem dos corredores, ícones Phosphor duotone em `SECI`, minificados com svgo). As mudanças da casa ficam em `S.lsec` (objeto chave–valor: uma entrada sincronizada por secção, só do que mudou: `n` nome, `ic` ícone, `o` posição, `x` criada por alguém, `h` removida). `lsec` está em `SHARED` (`native/merge-ops.js`), por isso os júniores leem-na no nível 0; o motor de fusão aceita mudanças de membros para cima (`kv`). As secções base mantêm o nome português em `item.c`/`product.cat`; as criadas são `"~" + chave`. Nomes desconhecidos (dados antigos, listas partilhadas por outra casa) aparecem com cabeçalho próprio. `tests/t_lists_sections.cjs`, `tests/t_lsec_sync.mjs`.
- **Ecrã Listas**: cabeçalhos dobram (por telemóvel), contadores, comprados no fim; a linha de acrescentar adivinha a secção (produto da dispensa, depois artigos anteriores pelo nome, contido ou primeira palavra) e o botão abre uma folha de secções; tocar num artigo abre a sua folha (nome, quantidade, secção, dispensa); ✕ e “Limpar Comprados” têm Desfazer (12 s); o menu da lista (⋯) tem renomear, tipo e apagar; a última lista volta a abrir (`smollspenda-lid`); a partilha abre por baixo do botão; Voltar fecha primeiro a folha (`lsBack`). Texto dentro de `[data-tc="0"]` nunca leva maiúsculas automáticas (dados do utilizador em botões).
- **Entrada de aparelhos**: `native/store.js` trata um método em falta do plugin como "não implementado" (nunca como leitura falhada); chaves ilegíveis dão Tentar de Novo / Voltar a Juntar (`nvKerrUI`, apaga só as entradas que falham a leitura); alerta no Início enquanto as chaves estão ilegíveis ou as chaves da casa não chegaram; o relatório de diagnóstico mostra o meu papel e os avisos da sincronização sem nomes; o telemóvel de uma pessoa nova recebe a proposta de bloqueio.
- **Auditoria 2026-12-17**: `tools/attrs.py` escapa no build cada `${..}` dentro de um atributo entre aspas (S1); lista de moedas/regiões nas definições herdadas (S2); códigos de `crypto.getRandomValues` (S3); Actions fixadas por SHA (S4); documentos de segurança (S5).

## v0.85.1: Uma Pessoa Nova Fica com Tudo à Primeira

- **Botões de papel** (`nvRoleBtns`): na aprovação em pessoa cada papel é um botão que diz o que essa pessoa vai ver, de acordo com a escolha «Quem Vê as Finanças» da casa; a dica diz que Administrador dá tudo igual ao teu telemóvel. O caminho do pedido colado mantém a lista, com as mesmas descrições.
- **Chaves logo**: aprovar uma pessoa ou mudar um papel sincroniza logo este telemóvel (`N2.leave`, sem a pausa entre sincronizações), porque é essa sincronização que embrulha as chaves de nível para ela (`CN.kr.maintain`).
- **Telemóvel à espera**: `CN.m2.run` devolve `nokeys` (um membro sem nenhuma chave de nível) e avisa `no.wait-keys`; o telemóvel tenta de novo a cada 20 s durante 10 minutos e o Início mostra o aviso.
- **Finanças partilhadas cobrem o passado**: a fusão lembra a visibilidade com que cada aparelho selou o seu registo (`M.vis`); quando «Quem Vê as Finanças» muda, o aparelho larga os níveis guardados das suas operações e reescreve a base uma vez (`why: visibility`). `tests/t_vis_share.mjs`.

## v0.86: Novo Visual em Finanças, Planeamentos, Poupança e Produto; Sem Aconselhamento Financeiro; Avisos de Refeições e Dia de Compras

- **Mosaicos** (`src/modules/tiles.js`): `tile(nome)` desenha um ícone Phosphor duotone (MIT) no mosaico das secções (`.sci`); `UIC` tem os ícones novos, `SECI` os das secções. Vazio no modo de ícones só texto, por isso cada chamada mantém o texto.
- **Finanças, vista de barras**: rubricas agrupadas pelo grupo (ícone de `GIC`, total do grupo), grupos e rubricas por valor (`finGrp`). A tarte não muda.
- **Planeamentos**: mosaicos nos separadores (`PLI`); o cartão do plano de refeições mostrava o progresso e a semana do plano (na v0.94.0 passou a mostrar as próximas refeições); a dieta mostra o cumprimento numa barra.
- **Poupança & Avaliação**: a Saúde Orçamental (`HEALTH()`, fórmula igual) no topo, como anel de 0 a 100 com os cinco fatores (`hlTop`); sugestões com mosaicos (`COT`, prazos de contratos com o calendário).
- **Produto da Despensa**: uma barra de ações (Usar, Quebra, Contar, Entrada: `pxForm`, `PXM`) com um só formulário, por isso Contar já não sai do ecrã a 390 px; histórico em linha do tempo com ícone por movimento.
- **Maiúsculas**: uma unidade logo a seguir a um número fica como está (`TCU`: "≈150 g"); o seletor de unidade do produto não é alterado (`data-tc="0"`).
- **Sem aconselhamento financeiro**: `faNote()` em Poupança & Avaliação e na Saúde Orçamental (Créditos), e no cartão Sobre; `faWz()` no ecrã inicial da versão online e no primeiro passo do assistente (ligações aos termos e à privacidade, com a âncora da língua); entrada nas FAQ; os Termos (9 línguas, `tools/legal_text*.py`) dizem que não se cria relação de aconselhamento nem fiduciária e que agir é decisão e risco de quem usa; os READMEs têm uma linha.
- **Avisos com a app fechada** (`ntEvX`): as refeições planeadas do dia (ligadas por defeito com os avisos, `nm` desliga-as) e um Dia de Compras por telemóvel (`sd`, dia da semana) com o que está nas listas e abaixo do mínimo. Entradas de um toque: 🔔 num plano de refeições (`ntAskB`) e o ⋯ de uma lista de compras (`ntSdSel`); só Android.
- `tests/t_restyle_086.cjs`.
- **v0.86.1**: o mesmo aviso duas vezes no mesmo dia aparece uma vez com ×2 (`ntPlan`); `tests/t_qr_ui.cjs` espera que o registo de membros assente depois da sincronização que a aprovação agora inicia.
- **v0.86.2**: os planos de refeições e de dieta têm o aviso de que não são aconselhamento médico nem de nutrição (`faDiet`), nas FAQ e nos Termos (9 línguas); na Despensa as quantidades podem ser escritas em kg, cl e L (`UX`, `uxM`, `uOpts`): o stock continua em un/g/ml, sem migração. O símbolo continua "g" (SI e rotulagem da UE; "gr" é o grão, cerca de 0,065 g).

## v0.87: Gestores Veem as Finanças; Unidades de Medida

- **Pirâmide, gestores**: já nada é selado acima do nível 3 (`tierOf` limita a 3, ou a 2 com as finanças Partilhadas), por isso os gestores leem o que os administradores registam; membros e abaixo ficam iguais. O marcador de visibilidade passou a `p3`, por isso uma casa que selou no nível 4 reescreve a base uma vez na sincronização seguinte de cada telemóvel e o passado também abre (`tests/t_vis_p3.mjs` reconstrói a regra antiga para provar a migração).
- **Unidades** (`src/modules/units.js`): o stock continua em un, g ou ml (sem migração, os mesmos números em todos os telemóveis). Cada aparelho escolhe Métrico, Imperial (EUA), Imperial (Reino Unido) ou Misto (`usys`, por defeito pela região; passo 1 do assistente, Configurações › Idioma, «Mostrar em» da Despensa). `uShow` escreve uma quantidade com a unidade que melhor se lê, `fsel`/`qin` oferecem as unidades do sistema ao escrever, `uTo`/`uFrom` convertem os campos de edição (formas, porção), `conv` aceita qualquer unidade escrita (`uNorm`: gr, lb, fl oz…) para receitas e talões. Fatores legais exatos (`UT`); a fl oz, a pint e o galão britânicos são diferentes dos americanos.
- Os gramas escrevem-se «gr» (`u.g`), exceto em inglês, onde «gr» é o grão.
- Um produto contado à unidade pode dizer quanto pesa ou leva cada uma (`p.w`, só guardado se preenchido); as receitas em g ou ml usam-no em vez da estimativa de 100 g.
- `tests/t_units.cjs`.
- **v0.87.1**: os gestores abrem as Configurações (`PRESET.manager` ganha `cfg`; um padrão antigo nunca alterado é atualizado em `nv2Bind`), limitadas às suas preferências e à sua sincronização (`SETM`, `syMine`); os painéis da casa toda e destrutivos (pessoas, rubricas, repor, restaurar cópias, cópias automáticas) ficam com os administradores. Quem não abre as Configurações tem `syMine` no topo da Ajuda, por isso Sincronizar Agora, Tentar de Novo e Voltar a Juntar estão sempre ao alcance. `tests/t_manager_cfg.cjs`.
- **v0.87.2**: `syUpd` (versão, Procurar Atualização, Atualizar Agora, Novidades) junta-se a `syMine`, por isso qualquer pessoa pode atualizar a app.

## v0.88: Contar por Foto (BETA) e o Caderno de Leitura

- **Contar por Foto** (`src/modules/photo-count.js`, botão na Despensa, BETA): fotos reduzidas a JPEG de 1600 px em memória (nunca guardadas), um pedido à IA por foto como tarefa de imagem `dispensa` (`IAT`), com os produtos da casa e os rótulos aprendidos e a instrução de listar cada objeto antes de contar (os modelos de visão contam bem grupos pequenos e melhoram quando enumeram primeiro e escolhem de um catálogo). As linhas ligam-se por id, rótulo aprendido (`S.alias['f:'+rótulo]`) ou nome, somam-se entre fotos, são revistas (dúvidas < 0,7 a amarelo, desconhecidos a azul: Criar / É Outro Produto / Ignorar) e só depois aplicadas: Conferir Stock põe a quantidade contada (acertos), Dar Entrada soma entradas; Desfazer retira exatamente o que entrou. Nada fora da conferência muda.
- **Caderno de Leitura** (Configurações, `nbCard`): as ligações linha de talão / rótulo de foto → produto (`S.alias`), com apagar; «Exportar Skill» escreve um `SKILL.md` Agent Skills (front matter `name`/`description`, o método, produtos, linhas e rótulos aprendidos, rubrica por nome, palavras de rubrica) via `nvFile`. Aprende por correção, não por treino: escolher outro produto ou criar um na conferência ensina o rótulo.
- **Leitor de Talões** (`tools/artifact/leitor.html`): separador Despensa por Foto (ver `tools/artifact/README.md`), resultado `k:'pc'` aberto por `pcFromReader`, também a partir de Movimentos › Importar; o ficheiro de contexto leva agora `pd` (produtos) e `nb` (rótulos), o QR leva `pd` quando cabe.
- `tests/t_photo_count.cjs`, `tests/t_reader_pantry.cjs`.
- **Sincronização auto-reparável** (`native/merge-ops.js`): a reescrita de visibilidade corre também quando alguma operação minha ainda está selada acima do limite (3 na pirâmide, 2 em partilhado), diga o marcador `M.vis` o que disser, para que um registo de administrador preso no nível 4 abra aos gestores na sincronização seguinte. O evento de sincronização regista `hidden N` e o gestor vê quantas alterações continuam fechadas e o que fazer (`sy.hidden-mgr`). `tests/t_vis_p3.mjs` cobre o caso preso.

## v0.88.1: Nomes das Pessoas, Quem Ainda Tem Alterações Fechadas, Alertas Que Abrem Aquilo de Que Falam

- **Nomes das pessoas** (`S.mnm`, de toda a casa, nível 0): a cadeia guarda o nome com que cada um entrou (`m.n0`); `mnBind` transforma `m.n` do registo verificado num getter que prefere `S.mnm[uid]`, para todos os ecrãs mostrarem o nome novo. ✎ ao lado de cada pessoa em Configurações › Sincronização (o administrador qualquer um, cada um o seu); o motor de junção recusa `mnm.<uid>` vindo de outra pessoa. Um aparelho juntado como «outro aparelho meu» antes da v0.84 ficou com um nome por defeito como «Yo»: muda-se aqui.
- **Quem tem alterações fechadas**: `CN.m2.run` devolve `hb` (pessoas cujo registo ainda tem operações que este aparelho não abre); o aviso do gestor diz os nomes.
- `tests/t_member_names.cjs`.
- **Cada alerta abre aquilo de que fala** (`alOpen`): a linha inteira é um botão. Um alerta pode trazer `op` (o seu caminho: `rqOpen` para um pedido de revisão, `alItem` abre a lista com a secção do artigo aberta, `alProd` o produto da dispensa, `alCards`, o cartão das dívidas `#dvh`, o das cópias `#dsfh`), ou `go`/`pt`/`ct`/`ag`/`hi`; senão o `ALGO` dá o ecrã (e o separador de planos ou contratos) do seu tipo, e os de sincronização vão a Configurações › Sincronização (ou à Ajuda para quem não tem Configurações). O `alHi` leva ao elemento, abre qualquer `<details>` à volta e marca-o (`.alhi`) durante 2,5 s, também depois de redesenhar. Âncoras: `data-ah="it<id>"` (artigos), `"pr<id>"` (dispensa), `"pl<id>"` (planos de poupança), `#hlc` (saúde orçamental), `#rqh`, `#dvh`, `#dsfh`. `tests/t_alert_open.cjs`.
- **v0.88.2**: a compilação da v0.88.1 parou no CI: o código da página tinha `<img src="${x.u}">` (pré-visualizações do Contar por Foto) e um navegador pediu-o à letra no primeiro arranque. As pré-visualizações recebem agora o endereço depois de desenhadas (`img[data-pu]`) e o `tests/t_pages.cjs` recusa qualquer `src="${` no código da página.

## v0.88.3: Linhas da Despensa, Nomes dos Talões Sem IA, Sincronização Uma de Cada Vez

- **Linhas da dispensa** (`src/modules/pantry-lines.js`): o ✕ de cada linha da Atividade apaga-a como se nunca tivesse existido: uma entrada manual (`S.pin`), a parte de dispensa de uma compra (`pt` do movimento, via `ptSet`: `S.adds` ou `S.ov`; o dinheiro fica) ou um consumo/quebra/acerto (`S.pmv`). «Juntar a» (`pdMergeCore`) passa entradas, compras, consumos e nomes aprendidos para outro produto da mesma unidade; o cartão Produtos Repetidos (`pdDups`, chave `nmK`: nome sem acentos, no singular) junta um grupo inteiro no produto com mais linhas; «Apagar Produto» leva também as linhas. Um só Desfazer (`PDU`, 15 min) repõe pin, pmv, prod, alias e as listas `pt` tocadas.
- **Produtos novos de um talão**: um por nome (`nmK`), dentro do talão e face à dispensa; quatro linhas do mesmo artigo novo já não dão quatro produtos.
- **Nomes dos talões sem IA** (`rcInterp` em `src/modules/receipts.js`): abreviaturas (`RCAB`), palavras de cadeia e embalagem retiradas (`RCDROP`), tamanho e packs em `qb`/`ub`, artigos a peso por «0,845 kg x» (`pv`), linhas que nunca vão à dispensa (`RCNOT`: sacos, tara, descontos, serviços, combustível…). Em talões de supermercado um artigo desconhecido passa a produto novo proposto com o nome limpo; os nomes aprendidos (`S.alias`) continuam a mandar.
- **Sincronização uma de cada vez**: o `nv2Sync` marca `N2.busy` antes do primeiro await; dois disparos no mesmo instante corriam duas vezes e bloqueavam-se (WebDAV 423).
- `tests/t_pantry_lines.cjs`.

## v0.89: Gestor com Quase Tudo, Administradores Avisados, Reencaminhamento

- **Direitos do gestor** (`src/modules/merge-engine.js`): o `delOk` deixa um gestor apagar tudo (sem aprovação); o `ddBlocked` deixa de enviar pedido de aprovação. Guardas recusam, vindos de quem não é administrador, `vis`, `p`/`ver`/`app` de outra pessoa (a própria entrada pode mudá-los: a app espelha ali a cadeia de membros) e mudar o nome de um administrador (`mnm`). Configurações: os gestores veem todas as secções (`dad`), com `syUI` em vez de `syMine`; lá dentro, papel, áreas e uso da app, «Quem Vê as Finanças», apagar todas as pessoas e apagar a casa para todos ficam com os administradores; os limites de IA da casa, as metas da saúde orçamental, as cópias automáticas, a secção de definições da «Cópia por Secção», as partilhas e apagar este telemóvel abrem-se aos gestores.
- **Os papéis chegam à junção**: o `CN.m2.run` chamava `SYN.merge(all,roles)`, e os papéis chegavam como segunda lista (inofensivo enquanto cada operação levava o seu papel); agora `SYN.merge(all,[],roles)`, de que precisam a auditoria, os nomes e o «decide» dos conflitos.
- **Administradores avisados** (`src/modules/manager-review.js`): `out.audit` (o que um gestor mudou no que um administrador criou, com `bf`/`af`), filtrado no `CN.m2.run` em `mgr` (janela do histórico; sem itens de listas nem stock da dispensa, exceto apagar um produto ou uma lista inteira; só nos telemóveis dos administradores). Guardado em `nv2().mgr`; alerta `mgr`, notificação do que é novo (`mgn`), cartão de revisão `#mgrv` (Configurações › Segurança, `smg`), Desfazer (`mgUndo1`: campos de volta onde o valor do gestor ainda lá está; registo apagado volta como novo; valores kv repostos) e Manter. Revisto: `S.mga` (nível de registos). O histórico de um gestor mostra as ações dos administradores (os membros continuam a ver um código).
- **Reencaminhamento** (`native/merge-ops.js`): o `sealOps` junta `csb` a cada parte (a assinatura do autor sobre `cs1|casa|autor|ts|canon(ops)`, cifrada com a chave da parte); uma reescrita da base (`content`) junta-o aos registos existentes. Depois da junção, cada telemóvel olha para as partes dos registos dos outros que abriu: quando o nível que a regra do autor dá agora (`want`, com o papel do autor quando escreveu) é mais baixo do que o da parte e existe alguém no meio, a parte vai para `smollspenda-<casa>-<membro>.rly` (`{v,by,ts,items:[{kid,ph,blob}],sig}`), a não ser que um telemóvel antes na ordem dos ids já a passe (ou, para uma parte sem `csb`, um administrador). Quem lê só aceita pacotes de partes fechadas para si (`ph` = hash de autor, chave e blob), com `cs` válido ou, sem ele, vindos de um administrador; os ficheiros de reencaminhamento confirmam-se com a chave atual de quem os passa. `hidden`/`hb` contam o que continua fechado depois disso. A purga e a reparação do `CN.multi` cobrem `.rly`.
- `tests/t_manager_rights.mjs`, `tests/t_manager_review.cjs`, `tests/t_relay.mjs`; `tests/t_manager_cfg.cjs` e `tests/t_restore.cjs` atualizados aos novos direitos.
- **v0.89.1**: o instalador abre-se a partir do ecrã da app (`getActivity()`, sem `NEW_TASK`), de que alguns Xiaomi e Oppo precisam ao primeiro toque; o `CN.upd.install` espera até 5 s que a página fique escondida (o instalador por cima), abre-o mais uma vez se não, e depois avisa (`nu.installer-not-shown`). O `tests/t_updater.mjs` cobre os três casos.

## v0.90: Um Só Botão Principal, Só Ícones a Sério

- **Regra de hierarquia dos botões**: em cada cartão ou grupo, `b on2` (cheio, o único que brilha) é o botão que conclui a tarefa; o resto é `b`. Uma escolha que fica selecionada (separador, filtro, tipo de gráfico, IA/Local) também é `on2` mas tem de levar `aria-pressed`: fica cheia sem o brilho, para nunca competir com a ação final. Alternativas com o mesmo peso (mostrar o meu código / ler o deles, ficheiro / colar) podem ser ambas `on2`.
- **Laboratório de Talões**: um só botão conclui, Guardar (`labSave()`): `labMiss()` diz o que falta (dia, resposta sobre a contagem do dinheiro, rubrica, total) e `lnGo()` vai até lá; `labForm()` põe a leitura corrigida no formulário do movimento e `sv()` guarda-a com as mesmas regras, sem o abrir. Uma pergunta do formulário (movimento repetido, valor alto) aparece no Laboratório (`R.f`). O teste e as correções registam-se uma vez, num gancho do guardar (`labLearn`), também quando a leitura se acaba no formulário (Mais Detalhes, `F.lab`). No formulário, um movimento que veio de um talão (`F.rcpt`) nunca se guarda com uma linha sem rubrica. `rcR()` trata a rubrica 0 num talão de várias linhas como «não sei». «Analisar» só aparece com texto colado e só é principal até haver resultado; com a IA ligada, foto e PDF partilham um botão.
- **Só Ícones** (`AP.ic='i'`, `icPass` em `ui-icons.js`): todo o botão com ícone mostra só o ícone (nome no `aria-label`, mostrado pela dica de manter premido que já existia em `busy-guard.js`). Mantêm o texto: botões `.on2`, escolhas `aria-pressed`, chaves marcadas com `~` na compilação (confirmações, etiquetas com `{marcadores}`) e botões do mesmo pai que mostrariam o mesmo ícone. Etiquetas desenhadas como botões (`label.b` de escolher ficheiro) e botões só com um distintivo `.tag`/`.bdg` também são tratados.
- **Cobertura**: o `tools/build.py icons_table` recolhe todo o `TR('…')` dentro de um botão (também `c?TR('a'):TR('b')`), usa a primeira palavra inglesa sem pontuação (`ICV`, cerca de 90 verbos), um símbolo inicial (`ICG`: `+ ✔ → ↻ 📷 🔒`…) ou uma escolha por chave (`ICX`). Etiquetas com marcadores encontram-se por padrão (`ICRX`); um `+`/`📄`/`📷` inicial fora da chave (`+ ${TR('cn.wallet')}`) é mapeado em tempo de execução (`ICGR`). Cerca de 30 ícones de traço novos (câmara, ficheiro, prancheta, ligação, qr, pessoa, juntar, dividir, sino, brilho, proibido, cardinal, play, moeda, frasco, sair, enviar, relógio, trocar, ordenar, arquivo, cozinhar, telemóvel, gráfico, etiqueta, tarte, cartão…).
- Testes: `t_lab.cjs` («Criar Movimento» é o único principal e regista o teste), `t_icons.cjs` (o principal mantém o texto, os separadores mantêm o nome, ações de linha só com ícone e com nome, manter premido mostra o nome sem tocar).

## v0.90.1: A Linha de Adicionar Guarda o que Foi Escrito

A linha de adicionar de uma lista é refeita em cada desenho do ecrã, por isso um redesenho (escolher a secção no botão, uma sincronização, a mudança de dia, o campo perder o foco) apagava o nome, a quantidade e a opção «Despensa». O `list-sections.js` guarda agora um rascunho (`LAD`, por lista) a cada escrita, repõe-no no `RH.post` e limpa-o no `ad()`. Mesmo padrão do `NPV` no formulário de produto novo. Teste: `t_lists_sections.cjs`.

## v0.90.2: O Nome da App Ocupa o Cabeçalho do Menu Principal

Em `home` o botão de voltar é `display:none` (só tinha `visibility:hidden`, mas continuava a ocupar a largura) e o `fitT()` começa o título a 30px e só encolhe até caber: o maior tamanho que não toca em nenhum botão, em todos os temas, tamanhos de letra e larguras (a 320 px no Cyber aparecia «Smoll.»). Teste: `t_header_name.cjs`.

## v0.90.3: O Título do Cabeçalho Reajusta-se Quando um Botão Aparece ou Desaparece

Um título ajustado enquanto o botão de sincronização estava visível («Configurações» → «Confi.») ficava abreviado depois, porque o `fitT()` só corria ao desenhar e ao redimensionar. Um `ResizeObserver` no `#t` volta agora a ajustar (um fotograma depois) sempre que a largura muda. Teste: `t_header_name.cjs`.

## v0.91.0: Auditoria de Layout (Línguas × Temas × Tamanhos de Letra), Letra do Sistema, Alertas com Destino Exato, Correção da Biometria

- **Auditoria**: um script percorre todos os ecrãs em 9 línguas × 5 temas × 5 tamanhos de letra × 3 larguras (320/360/412 px) e, clicando em cada botão visível, os formulários e folhas que abrem; assinala texto cortado, sobreposições, elementos fora do ecrã e scroll lateral. Corrigido: os títulos do cabeçalho passam a duas linhas antes de qualquer abreviatura (depois esconde o logótipo, depois aperta o espaçamento, só no fim abrevia); o menu de baixo encolhe as etiquetas até 8,5 px e depois quebra-as; nomes de listas, seletor de listas, botões «Preencher com» (ler / colar / laboratório), grelha de ações e campo do valor quebram em vez de serem cortados; a tabela de presença nas refeições cabe em 320 px; um botão cuja etiqueta é só um símbolo (＋) mostra só o ícone.
- **Tamanho da letra**: enquanto não escolhes um («Do Sistema», por defeito) segue o do telemóvel: `osFs()` mede o que a WebView já escalou (`p`, texto em px) e a escala rem do navegador (`r`); por defeito = Normal × `r` quando a WebView não escalou; um tamanho escolhido divide-se por `p`, ficando absoluto. Teste: `t_textsize_os.cjs`.
- **Alertas**: o alerta do código de recuperação abre Configurações → Bloqueio da App com o botão marcado e com foco (`#lkrkb`); os do modo offline e da primeira sincronização também têm destino `hi`. Teste: `t_alert_deeplink.cjs`.
- **Biometria**: `verifyIdentity` passa `maxAttempts: 99` (por defeito 1 fechava o diálogo ao primeiro dedo errado e, num bloqueio, enquanto o Android abria o ecrã de PIN/padrão, pelo que o padrão certo não ia a lado nenhum); um erro de bloqueio (código 2/4) é pedido mais uma vez. Teste: `t_lock_bio.cjs`.

## v0.91.1: Calendário Próprio com Botão «Hoje»

O diálogo de data do sistema não se pode alargar, por isso cada `input[type=date]` (toque, Enter ou Espaço) abre `src/modules/date-picker.js`: grelha do mês na ordem de semana da língua, seletores de mês e ano, Hoje / Limpar / Cancelar, respeita `min`/`max`, Escape e o botão Voltar fecham-no, e dispara os eventos `input`/`change` normais. `data-today="any"` (formulário de movimentos) deixa o Hoje sair do intervalo do mês; o formulário passa então para o mês atual. Teste: `t_datepicker.cjs`.

## v0.92.0: Ligações à Cloud Partilhadas com a Casa

`src/modules/oauth-share.js`. Uma ligação ao Google Drive / OneDrive / Dropbox feita num telemóvel chega aos outros: em cada sincronização (depois da cadeia de membros) o telemóvel lê `oas-e<época>.json` (selado com a chave da época atual, escrito em todos os destinos), aceita as entradas mais recentes e escreve as suas mais recentes. Entradas `{rt,at,c}` (token de renovação, hora do início de sessão, cliente da app) ou `{off:1,at}` (partilha desligada). Regras: ganha o `at` mais recente; um início de sessão feito neste telemóvel (sem `sh`) nunca é substituído; um token só é aceite para o mesmo client id; os recebidos passam-se como recebidos (ex.: para o ficheiro de uma nova época); só se partilham destinos ativos. Os tokens mantêm `at`/`sh` nas renovações (o OneDrive roda-os). O código de boas-vindas leva-os (`ds.oat`). Depois de uma remoção ou troca de telemóvel posterior ao início de sessão, quem partilhou recebe um alerta que abre o destino com «Revogar Acesso na Conta» (página da Google / Microsoft / Dropbox), «Voltar a Ligar» e «Ignorar Este Aviso». Interruptor por destino «Partilhar com os Outros Telemóveis da Casa» (ligado por defeito). Teste: `t_oauth_share.cjs`.

Escolha da casa (v0.92.0, a pedido de uma casa): um administrador escolhe «Uma para Toda a Casa» (por defeito) ou «Cada Telemóvel com a Sua»; a escolha é assinada com a chave do administrador (`oas-pol|casa|modo|at|by`), viaja no mesmo ficheiro e no código de boas-vindas, e só é aceite se quem assina for administrador ativo na cadeia de membros. Em «Cada Telemóvel com a Sua» nada viaja, as ligações recebidas são retiradas e o ficheiro fica vazio; cada conta tem então a sua pasta da app, sem conflitos, e a sincronização encontra-se no destino partilhado.

## v0.92.2: Correções Depois da v0.92.1

- **Alerta falso de «alguém saiu»**: `oasCut` contava entradas da cadeia com `ak` (marca de confirmação, posta em membros normais) e, para ligações feitas antes da v0.92 (sem `at`), todas as entradas desde o início da casa. Agora só conta remoções (`active:false`) ou chave substituída (`pub` diferente da entrada anterior), e só depois de `oas0[p]`, o momento em que a ligação deste telemóvel foi encontrada pela primeira vez no ficheiro da casa.
- **Título do cabeçalho cortado com «…»**: além do observador de tamanho, o título volta a ajustar-se quando uma letra web acaba de carregar (`loadingdone` de `document.fonts`) e é verificado de novo 0,7 s depois de cada ajuste (no máximo duas vezes por título e largura).

## v0.92.3: Pedido de Revisão Resolve ao Guardar

- Abrir um pedido de revisão pelo alerta ou pela Revisão (`rqOpen`) guarda a nota (`F.rq0`); guardar sem mexer na nota limpa o pedido e mostra um aviso. Alterar a nota mantém-no. O botão ✓ continua a funcionar.

## v0.92.4: Repetir num Lançamento Gravado, Pesquisa ao Escrever

- `recSync`: guardar com «Repetir» ligado marca o lançamento (`g11`) e cria uma só regra mensal (antes o lançamento não ficava marcado, parecia que nada acontecia e cada tentativa criava outra regra). Ao reabrir aparece ligado; cópias iguais são removidas ao guardar; desligar remove a regra. As regras dos planos de poupança não mudam.
- A pesquisa das Entradas & Saídas filtra enquanto se escreve (`mvFind` redesenha só `#mvl`), ignorando acentos. As pesquisas das Configurações e da Ajuda mantêm o teclado (`liveFind`).

## v0.92.5: Teclado a Piscar no Formulário

- O `render()` adia-se quando não foi pedido por um toque ou tecla (`!window.event`) e um campo do formulário aberto (`#ov`) tem o foco; corre no `focusout` (`_rp`). A sincronização e a verificação de membros deixam de substituir o campo em que se escreve.

## v0.92.6: Pedidos de Revisão Importados, Medição do Título

- Os lançamentos importados estão nos dados base (`T`), com as alterações em `S.ov`. Apagar um campo em `S.ov` fazia voltar o valor base: o `rqPut` passa a esvaziar a nota importada e guardar anula os campos removidos de um lançamento importado.
- O `tFits` compara larguras exatas (fracionárias): `scrollWidth`/`clientWidth` inteiros com 1 px de folga deixavam um excesso desenhar "…".

## v0.93.0: Duplicar um Movimento

- `dupAsk`/`dupAt` (forms): o formulário do movimento ganha «Duplicar»; o calendário da app pergunta só a data. O que está no ecrã é guardado como movimento novo pelo caminho normal (divisão, pagamento, etiquetas, artigos da dispensa, crédito: prestação seguinte). As validades avançam o mesmo número de dias; o conta-quilómetros e o pedido de revisão não são copiados.

## v0.93.1: Refeições e Lista de Compras

- `src/modules/meal-shopping.js`: todas as alterações às refeições marcadas passam por `mealTx(fn)`: calcula-se o que as refeições de hoje em diante ainda precisam (menos a dispensa) antes e depois, e só a diferença chega à lista de compras. Nunca mexer em `S.ag` (refeições planeadas) por fora.
- Os itens guardam à parte o que é dos planos: `i.m` (g/ml/un) e `i.mq` (o que a pessoa tinha escrito, só se houver). Uma quantidade mudada à mão, ou recebida de outra casa, passa a ser da pessoa (`lsOwn`). Itens anteriores a esta versão não têm `m`, por isso contam como da pessoa.
- `qPt`/`qAdd`/`qBase` leem e somam quantidades escritas; "550 gr" entra na dispensa como 550 g (antes contava 550 embalagens). Stock e necessidade comparam-se na unidade do produto (`conv`).
- `planMeals` parte da dispensa menos o que os outros planos vão gastar e salta quem já tem essa refeição. Um plano novo sobre dias com refeições pergunta uma vez (`mfClash`: manter ou substituir); substituir tira só as pessoas do plano novo (`mealOut`). A dieta volta a verificar conflitos se mudarem datas, refeições ou pessoas.
- `planBuy` (o "a comprar" da proposta) é o mesmo cálculo da aprovação. Terminar um plano e apagar uma refeição ou lembrete pedem confirmação.

## v0.94.0: Ecrãs de Refeições e Dieta

- `src/modules/meal-ui.js` desenha os planos de refeições e as dietas: um só formulário (`planForm`), uma só pergunta de conflito (`clashUI`: substituir todas, manter todas ou uma a uma; nada vem escolhido), uma proposta (`propUI`), um cartão (`planCard`) e uma folha inferior (`mshUI`: receita com o que há e o que falta na dispensa, restrições, dia livre). `generatePlan(kind, act)` substitui os antigos passos de verificar conflitos e gerar.
- Os handlers no HTML têm de ser texto literal (o build compila-os), por isso os botões de escolha passam pela tabela fechada `MPA`/`mpDo`.
- A Agenda usa quadrados com ícone (`CALI`; o emoji fica para o modo só texto e para os ficheiros de calendário) e a linha de uma refeição abre a mesma folha da receita. Uma refeição cozinhada ou respondida aparece como foi, sem troca.
- Os alertas de refeições abrem a refeição exata (`mealOpen`); os de dieta realçam o cartão da dieta. Planos e dietas gerados no mesmo dia ganham um número no nome mostrado (calculado, nada é guardado).
- As filas `.mpg.g3` e os separadores dos Planos guardam pelo menos a palavra mais comprida de cada botão (`min-width:min-content`), por isso nenhuma palavra é cortada com a maior letra num ecrã de 340 px.
- Testes: `t_meal_ui.cjs` (toques reais no fluxo todo) e `t_meal_list.cjs`.

## v0.95.0: Auditoria de 25 de Dezembro de 2026

- **Handlers**: `codehole` (tools/handlers.py) recusa também um `${..}` que seja uma instrução inteira (`onclick="${x.go}"`): chegava ao clique como texto e nada corria. Encontrou os botões do conselheiro de poupança e as escolhas de como atualizar. Passar uma chave e usar uma função (`coGap`, `updWay`).
- **Visita só leitura** (`src/modules/visit.js`): `visSnap` constrói a fotografia campo a campo (lista branca), `visSeal`/`visOpen` o ficheiro `smollspenda-visit.1.*`, `visMount` abre-o na mesma moldura só em memória da ligação ao computador (`WLI.vis`). O que for novo e deva ser visto por um visitante junta-se a `visSnap` de propósito; nada entra sozinho. `?visit=1` abre a caixa na versão online.
- **Cópias protegidas** (`src/modules/safe-copies.js`): toda a cópia passa por `cpyData` + `cpySeal`; toda a leitura por `sbText`. Nunca escrever dados da casa num ficheiro de outra forma.
- **Listas partilhadas entre casas**: `xlInv` cria um convite v2 (cifrado, 48 h); `netPub` valida o endereço da pasta; `xlJoin` é a única entrada.
- **Endereços**: `netOk` (https, ou este mesmo computador num navegador) para tudo o que a pessoa escreve.
- **Chaves de IA**: `IKS` no armazenamento seguro, lidas por `iaKLoad`; `IA.pv[].k` só existe em memória.
- **Proteção do ecrã**: `ScreenGuardPlugin.java` + `src/modules/screen-guard.js`.
- **Construção do APK**: tarefa `build` (sem segredos) e tarefa `publish` (não instala nada). `gh workflow run android.yml --ref <ramo>` compila um ramo sem publicar. As dependências só mudam pelo `package-lock.json`.
- **Campos e ícones** (`src/modules/field-fit.js`): um campo cujo texto não cabe perde a parte entre parênteses ou passa para uma linha própria; os emojis escritos pela app em separadores, botões e títulos passam aos ícones de linha de `ICP` (mapa `ICE`).
- As palavras-passe a meio sobrevivem a um redesenho com `pwKeep`; um movimento apagado volta com `mvUndo` como registo novo; `askFor(seletor, chave)` diz o que falta numa caixa vazia.
- Testes: `t_visit.cjs`, `t_safe_copies.cjs`, `t_audit_fixes.cjs`; `t_workflows.cjs` verifica a separação.

## v0.96.0: Configurações em dois níveis

- A entrada mostra um mosaico por grupo (`stTile`; descrições `st.d-<grupo>`); `STGV` guarda o grupo aberto. `stGroups(q)` constrói os painéis, `dad()` desenha o nível.
- **Nunca deslocar o ecrã à mão até um elemento das Configurações.** Indicar a linha com `alHi([...])` (abre o grupo através de `stFind`) ou o grupo com `stGo(grupo)`. Dar um `id` ao alvo; o seletor `#g-<grupo>` é o recurso.
- Um novo marcador de painel (`PM`) tem de constar de `STD`, senão vai parar a Avançado.
- A seta do cabeçalho e o gesto de voltar regressam aos mosaicos; reabrir as Configurações começa aí; a pesquisa procura em todos os grupos.

## v0.97.0: sincronização que nunca perde dados, Capacitor 8

- Novas opções de `CN.m2.run`: `flush` (o que sai está primeiro seguro no telemóvel), `lk` (a corrente de membros não se conseguiu ler: nada no destino é substituído), `keep` (coleções cuja ordem neste telemóvel se mantém), `moved(antes,depois,mv,pode)` (contas que mudaram de lugar). Novos resultados: `late`, `moved`, `recon`, `healed`, `replaced`.
- **`sySet` é a única forma de o resultado de uma sincronização substituir o `S`.** Grava, acompanha o formulário aberto e dá erro se não houver espaço, para o estado da sincronização ficar como estava.
- **Repor um estado antigo por código:** manter o `S.nv` quando foi a pessoa a escolher (sai como edição); pôr `S.nv.syt=-1` quando foi a app sozinha (ganham os dados da casa).
- Uma operação pode levar `al` (id eliminado -> o anterior dele), para a arrumação de um registo nunca transformar uma edição informada num conflito. Os identificadores novos levam o aparelho: `adds#123~ab1@uid`.
- Capacitor 8.6, versões com pelo menos duas semanas quando foram escolhidas (existe o 9; o 8 continua mantido). Java 21, Android 7 ou mais recente. O `targetSdkVersion` fica em 34 (`prepare-android.mjs`) e o `SystemBars` não mexe nas margens, por isso nenhum ecrã muda (roadmap D22).
- O `DeviceUnlockPlugin.java` ocupa o lugar do `@capgo/capacitor-native-biometric` no Android: a versão 8 deste já não aceita o PIN nem o padrão do telemóvel. O pacote fica só para o iPhone (`android.includePlugins`).
- v0.97.1 (até à v0.98.0): o `@capacitor/local-notifications` ficou exatamente na 8.2.1. A partir da 8.3 pede `SCHEDULE_EXACT_ALARM` e, sem essa autorização (o normal no Android 14), o `schedule()` abre a página Alarmes do sistema. O passo de assinatura agora para se o APK tiver uma permissão fora de uma lista fixa. Antes de subir um plugin, ler a diferença no código Android dele.
- `docs/DATA_MODEL.pt.md`: uma página com todas as chaves guardadas, verificada pelo `t_sync_keys`.
- Teste aleatório com outras sementes: `FROM=1000 N=300 STEPS=300 node tests/t_sync_fuzz.mjs`; só uma: `node tests/t_sync_fuzz.mjs 67`.

## v0.98.0: Capacitor 9, regras de ecrã novas do Android, iPad

- Capacitor 9.2, plugins 9, Playwright 1.66: o `npm audit` não aponta nada. Precisa do Node 24, Java 21 e Xcode 27. Android 8 ou mais recente (API 26), regras do Android 17 (alvo 37).
- **A app é desenhada por baixo das barras do sistema.** A página afasta-se delas com `env(safe-area-inset-*)` nos quatro lados (`t_safe_area`); em componentes web mais antigos é o Capacitor que afasta a janela. O `PhoneSystemPlugin.java` dá às barras a cor do tema (`psBars` em `phone-system.js`) e repete-a depois de o Capacitor as pintar.
- **O armazenamento seguro 9 passa tudo para um só ficheiro cifrado novo** na primeira utilização. O que não conseguir abrir fica para trás e seria lido como "não existe"; o `CN.store.get` pergunta ao `PhoneSystem.unmoved()` e trata-o como leitura falhada, por isso nunca se criam chaves de casa novas por engano.
- **Alarmes exatos:** a permissão é retirada do manifesto e os lembretes só pedem o minuto exato até ao Android 11 (`ntExact`). De outra forma o plugin abre a página Alarmes do sistema.
- **Rede de casa:** o `ACCESS_LOCAL_NETWORK` é pedido antes do primeiro contacto com um aparelho em casa (`lanAsk`: pedidos a um endereço local, o computador ligado ao telemóvel). Só a partir do Android 17.
- **Prova da atualização em emuladores:** `gh workflow run android.yml --ref <ramo> -f quick=true` compila, instala a versão publicada no Android 14 e 16, grava chaves, atualiza para a nova e confirma as chaves, lembretes, ficheiros, o ecrã que fica à frente e falhas. `-f from_run=<execução>` reaproveita um APK já compilado. As imagens ficam no registo (`PIC`, base64).
