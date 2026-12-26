# Atualizar a Casa sem perder dados

## Resumo

| A tua versão | Versão nova | O que fazer |
|---|---|---|
| anterior à v0.32 | qualquer | **Backup e restauro** (o modelo de dados mudou na v0.32; o restauro converte). |
| v0.32 até à v1.0 | mais recente | **Sobrepor** (pré-lançamento: um backup antes é boa ideia). |
| v1.x | v1.y (y maior) | **Sobrepor.** Garantido. |
| v1.x | v2.x (versão principal seguinte) | **Sobrepor com conversão**: a app converte os dados e guarda antes uma cópia de segurança. |
| qualquer | salto de várias versões principais, ou voltar atrás | **Backup e restauro** (mais seguro). |

“Sobrepor” é instalar a versão nova por cima da antiga (no Android, o mesmo APK assinado com a mesma chave; os dados ficam no telemóvel).
“Cópia e restauro” é *Configurações → Cópias e Recuperação → Os Teus Dados Estão Protegidos? → Exportar Cópia (JSON)*, instalar a versão nova e *Restaurar uma Cópia → De um Ficheiro de Cópia*.

A app mostra esta tabela em *Configurações → Dados → Notas de Compatibilidade* e, ao escolher um ficheiro novo em
*Atualizar a App Manualmente*, diz-te qual dos dois caminhos serve para a tua versão.

## Como a app converte dados antigos

* Os dados têm uma versão (`SCHEMA`, guardada como `sch`). Backups exportados trazem-na (`schema`).
* **Sempre que a arquitetura dos dados muda**, o código acrescenta um passo em `MIGS` (`src/base.html`): `{to:N+1, nota, up(S)}`, que converte da versão N para a N+1. Os passos correm **em sequência**, sobre uma **cópia**, e nunca se salta um (falta de um passo é erro, não palpite).
* Antes de converter, a cópia original fica guardada (`smollspenda4:pre<N>`). Se um passo falhar, ficam os dados como estavam, o erro vai para o registo e aparece um alerta: nada se perde em silêncio.
* **Backup mais recente do que a app** (ou dados de uma versão mais recente): a app recusa-se a misturá-los e a gravá-los (só leitura), até atualizares.
* O mesmo caminho serve para repor backups antigos e para dados que chegam por sincronização.

### Regra para quem desenvolve
Mudou a forma dos dados? (1) sobe `SCHEMA`; (2) escreve o passo em `MIGS`; (3) acrescenta o teste em `tests/t_migrate.mjs`; (4) atualiza a tabela acima e `UPGMIN` (`src/modules/upgrade-compat.js`) se a versão mais antiga que se pode sobrepor mudou.
A partir da v1.0 isto é obrigatório em cada versão.

## Sincronização entre versões
`sch` não é sincronizado (é local). Membros com versões diferentes continuam a trocar listas e movimentos; antes de uma mudança de arquitetura, atualizem todos os telemóveis da casa.

**v0.51:** os convites mudaram de formato (`SMOLL2`, `REQ2`, `WEL2`): o telemóvel que convida e o que entra têm de estar os dois na v0.51 ou superior; um convite antigo é recusado com mensagem. A substituição de um telemóvel escreve um tipo novo de entrada (`swap`) na lista de membros: atualiza todos os telemóveis da casa antes de a usar, senão os mais antigos deixam de sincronizar a lista de membros até serem atualizados. O esquema de dados continua 12.

**v0.99 (esquema de dados 13):** as contas e os mealheiros têm números fixos. A app converte sozinha e guarda uma cópia. Atualizem todos os telemóveis da casa no mesmo dia e não criem mealheiros até estarem todos: um telemóvel ainda numa versão anterior mostra os movimentos dos mealheiros novos sem o nome, e o dinheiro passado entre dois como um simples levantamento, até ser atualizado. Nada se perde nem é alterado por isso.

## Caminhos de atualização verificados
`node tools/upgrade_check.cjs <www/index.html antigo>` cria dados numa versão antiga, abre o mesmo perfil do navegador com a versão atual e depois restaura o backup da versão antiga numa instalação limpa. Verificado: v0.40.3 → v0.50.0 (mesmo esquema de dados 12): todos os lançamentos, artigos de listas, produtos, pessoas e definições mantidos, todos os ecrãs abrem, os lançamentos abrem para edição, nenhum erro registado; o backup antigo restaura-se pelo novo fluxo de Restauro. v0.98.1 → v0.99.0 (esquema 12 → 13): uma casa com histórico importado, correções, um plano de poupança, pagamentos divididos e um mealheiro arquivado mantém todos os saldos, totais do mês, plano e dízimo, no mesmo telemóvel e a partir de uma cópia.
**Sobrepor só funciona se o APK novo estiver assinado com a mesma chave do instalado.** Um APK "de teste" (compilado sem os segredos de assinatura) usa uma chave de depuração descartável: o Android recusa com "Aplicação não instalada". Nesse caso: exporta um backup, guarda uma cópia fora do telemóvel (cloud ou computador), desinstala, instala a versão nova e restaura o ficheiro.
