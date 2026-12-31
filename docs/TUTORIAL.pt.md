# SmollSpenda – Tutorial e Ajuda

Gerado automaticamente a partir da secção Ajuda da app (`FAQ`). Atualiza-se em cada versão: qualquer funcionalidade nova entra aqui e na Ajuda.

## Movimentos

**Como lanço um gasto?**
Em Mov., carrega em Gasto, preenche dia, descrição, valor e rubrica. O resto (dividir, como paguei, crédito…) está em botões opcionais por baixo.

**Para que servem os botões opcionais?**
Cada um abre uma secção só quando precisas: dividir por rubricas, forma de pagamento, artigos da despensa, etiquetas, crédito, compra conjunta, IRS, garantia, veículo e talão.

**Como encontro uma rubrica depressa?**
Ao registar uma despesa, começa a escrever no campo de pesquisa junto à rubrica: a lista salta para a primeira rubrica que corresponde, sem acentos nem maiúsculas.

## Rubricas

**Porque não vejo todas as rubricas?**
As rubricas ligam-se sozinhas quando recebem valores e desligam-se quando ficam a zero. As desligadas estão no fim do seletor, em “Outras rubricas”. Em Configurações podes forçar ligada ou desligada e editar a explicação.

**Posso criar rubricas minhas?**
Sim, em Configurações → Rubricas → Criar rubrica própria. Dá-lhe grupo, nome e uma explicação.

## Talões

**Como leio um talão?**
Usa Ler talão com foto ou PDF, ou cola o texto. Confirma rubricas e artigos antes de guardar: nada se guarda enquanto um artigo não tiver rubrica, e a app leva-te até ele. No Laboratório de talões vês a loja, o dia, como foi pago e o total, e um só Guardar cria o movimento e ensina a app. Para pagamentos divididos, quantidades da despensa ou etiquetas, toca em Mais Detalhes: a leitura passa para o formulário do movimento e guarda-se lá.

**Porque falhou um talão?**
Experimenta um PDF em vez de foto, ou cola o texto. Se a soma das linhas não bate com o total, corrige no Laboratório e toca em Guardar.

**O Leitor de Talões e a app podem usar códigos QR?**
Sim, nos dois sentidos. Em Importar: Mostrar QR para o Leitor põe a chave de uso único e as tuas rubricas num só código; no Leitor, «Ler QR da App» abre uma captura de ecrã ou fotografia dele (nada para escrever). No regresso, com o Leitor num computador: «Mostrar QR Para a App» mostra os talões cifrados em códigos que mudam sozinhos; na app, Ler o QR do Leitor com a câmara. Os ficheiros e o copiar-colar continuam a funcionar; os avisos de lançamentos que já estão nos Movimentos precisam do ficheiro de contexto.

**Como a app sugere a rubrica de cada artigo?**
Primeiro pelo que já sabe da despensa e do que corrigiste. Se não conhece o artigo, usa palavras comuns (arroz, porco, banana, detergente…). O que ficar duvidoso entra dividido como sugestão: confirma e corrige, e a app aprende.

**Como funciona a leitura de talões em cada nível de IA?**
PDF com texto: lê-se sem IA, no próprio telemóvel, com as regras de cada loja. Foto: precisa de IA que leia imagens. OldSchool: só PDF com texto ou texto colado. IA Lite: a tua conta grátis (ex.: Gemini) ou, dentro do claude.ai, a tua conta Claude. IA+: qualquer conta, paga ou grátis. A casa pode limitar o nível em “O que o SmollSpenda Permite”.

## Créditos e cartões

**O que é uma etiqueta de crédito?**
Um crédito não é rubrica: é uma etiqueta num gasto. A prestação fica na rubrica do bem e os juros em Juros & Encargos.

**Onde indico TAN, TAEG ou 0 % de juros?**
No crédito (Planeamentos → Créditos) e nos cartões e plataformas de crédito (Contas → Crédito e cartões temporários).

**O que é o saldo de um cartão de loja?**
É o que acumulas nas compras. Pode ser perene ou ter validade; a app avisa antes de caducar.

**Como Entram as Compras com Saldo de Cartão**
 _(na app há um esquema)_

## Despensa

**Como funcionam os mínimos?**
Cada produto tem um stock mínimo. Quando fica abaixo, aparece nos alertas e sugere-se na lista de compras.

**De que validades me avisa a app?**
Só das que escreves à mão, a partir de 3 dias antes. Um produto sem validade escrita fica sem data e sem alerta. Se quiseres que a app calcule as outras, abre Configurações › Aspeto e Avisos › Validades da Despensa e liga «Estimar as Outras»; aparecem com ≈. Os alertas para essas são uma segunda opção, no mesmo sítio.

**Posso usar onças, libras e fl oz em vez de gramas e mililitros?**
Sim. Escolhe o sistema no assistente ou em Configurações › Idioma: Métrico (gr, kg, ml, cl, L), Imperial dos EUA (oz, lb, fl oz, cup, gal), Imperial do Reino Unido (oz, lb, fl oz, pt, gal; o fl oz e o galão britânicos são diferentes dos americanos) ou Misto (mostra em métrico e deixa escrever nos dois). A escolha é de cada telemóvel: a app guarda sempre em gr, ml ou unidades e converte ao mostrar e ao escrever, por isso duas pessoas da mesma casa podem ver em sistemas diferentes sem mudar nada aos dados. Produtos contados à unidade continuam à unidade; podes dizer quanto pesa ou leva cada unidade (Cada unidade ≈) para as receitas usarem.

**Como funciona o Contar por Foto?**
Na Despensa, toca em Contar por Foto (BETA). Escolhe Conferir Stock (acerta só o que aparece nas fotos) ou Dar Entrada (soma). Tira uma foto por prateleira, de frente, com os rótulos para ti e até cerca de 15 artigos. A IA recebe a lista dos teus produtos, primeiro aponta cada objeto e depois conta; tu revês tudo (as dúvidas aparecem a amarelo, os desconhecidos a azul) e só ao tocar em Aplicar o stock muda, com Desfazer. Sem IA na app, usa o Leitor de Talões no claude.ai. É uma ferramenta em teste: confere sempre as contagens.

**A app aprende? Como passo isso para outra IA?**
A IA não é treinada: a app guarda as tuas correções. Ao escrever um lançamento, propõe a rubrica mais usada para esse nome (calculada do histórico); uma linha de talão ou um rótulo de foto que ligaste a um produto fica no Caderno de Leitura e é reconhecido sozinho; as palavras dos talões que corriges passam à frente das de origem. Na próxima leitura, a app aplica isto antes da IA e manda-lhe só os exemplos que interessam. Em Configurações › Caderno de Leitura vês e apagas o que foi aprendido, e Exportar Skill gera um SKILL.md (Agent Skills) para usares no Claude ou noutras IAs.

**Criei produtos a mais ou registei uma entrada por engano. Como corrijo sem «consumir»?**
Na Despensa, abre o produto (⋯). Na Atividade, o ✕ de cada linha apaga essa entrada, compra ou consumo como se nunca tivesse existido. Em Produto e Formas de Compra, «Juntar a» passa tudo para outro produto e «Apagar Produto» tira-o com as suas linhas. Se o mesmo nome aparece várias vezes, o cartão Produtos Repetidos junta-os de uma vez. Há sempre Desfazer no topo da Despensa.

## Listas

**Como partilho uma lista?**
Em Configurações → Outras Casas e Partilhas → Partilhar com outra casa. Podes dar só leitura ou também marcar e acrescentar, com código e prazo.

**O que acontece ao riscar um artigo da lista?**
Riscar marca como comprado e o artigo desce para o fim da secção. O stock entra na Despensa quando lançares o talão (os artigos do talão riscam a lista sozinhos); sem talão, usa “→ Despensa” nos que dizem “Vai para a Despensa”. “Limpar Comprados” tira da lista tudo o que está riscado, com Desfazer durante uns segundos.

**Como mudo, crio ou ordeno as secções da lista?**
Cada secção tem um ícone e um número com o que falta comprar; tocar no título dobra ou abre a secção. O ✎ muda o nome e o ícone (“Repor Original” volta ao de origem). “＋ Nova Secção”, no fim da lista ou ao escolher a secção de um artigo, cria outra. “↕ Ordenar Secções” põe-nas pela ordem dos corredores da tua loja. As mudanças valem para toda a casa, nas listas e na Despensa; os adultos da casa podem fazê-las. Ao escrever um artigo, a app sugere a secção pelo nome (da Despensa ou de compras anteriores); toca no botão da secção para escolher outra.

**Enganei-me num artigo ou apaguei-o sem querer. E agora?**
Toca no nome do artigo: abre uma janela para mudar o nome, a quantidade, a secção e se vai para a Despensa. O ✕ apaga, mas aparece logo “Desfazer” no topo da lista durante uns segundos; o mesmo depois de “Limpar Comprados”.

**O que é a estrela ★ nos itens da lista?**
Marca um item como imprescindível. Enquanto não estiver comprado, aparece nos alertas, em vermelho, para quem tem acesso às listas.

**Que artigos são imprescindíveis por defeito?**
Os essenciais do dia a dia (água, leite, pão, ovos, arroz, massa, azeite, papel higiénico, fraldas, detergentes, higiene, medicamentos, café, manteiga…) já vêm com ★ sem ser preciso marcar. Toca na ★ para desligar ou ligar noutro artigo. Enquanto faltarem por comprar, geram um alerta.

**Como funcionam as várias listas de compras?**
O ecrã Listas abre sempre a última lista que usaste neste telemóvel. Para mudar de lista, toca no nome dela no topo (com ▾); “+ Lista” cria outra e o botão ⋯ muda o nome, mostra o tipo ou apaga a lista. A seta de voltar fecha primeiro a janela aberta e depois leva-te ao menu principal.

**Que tipos de lista existem?**
Compras (as que contam para avisos e despensa), Futuro (ideias para mais tarde), Checklist (tarefas ou a levar numa viagem: nunca mexe na despensa nem nos avisos) e Doação (marcar um item da despensa retira-o do stock sem contar como desperdício; o que ainda tens de comprar fica só marcado).

## Dízimo

**Como se calcula o dízimo?**
Sobre as receitas marcadas como “conta para o dízimo”. Reembolsos, juros e acertos não contam.

**O que é uma Oferta Avulsa?**
As pequenas ofertas dos outros domingos (≈2 €). Não abatem no dízimo nem são arredondamento.

**O que entra no dízimo e o que não entra?**
 _(na app há um esquema)_

**Recebi uma oferta em dinheiro direto para um mealheiro. E o dízimo?**
O mealheiro só fica com o que sobra depois do dízimo. Se a receita conta para o dízimo (oferta, gorjeta, venda), a parte do dízimo, por exemplo 10%, fica no fluxo da conta até a entregares, e o mealheiro recebe o resto. O formulário mostra a divisão assim que escolhes o mealheiro. As ofertas do abono dos filhos são retidas da mesma forma. Se a receita não conta para o dízimo, ou o dízimo está oculto, o mealheiro fica com tudo. O total nunca muda, só o sítio onde está. Na receita escolhes de onde sai: «Conta» (o mealheiro recebe tudo, como um mealheiro físico) ou «Mealheiro». Nas Configurações do dízimo fixas o habitual.

**Como configuro o dízimo?**
Em Configurações, no cartão “Dízimo”: escolhe a percentagem (10, 11, 15, 20 % ou outro valor), o arredondamento (nenhum, à décima mais próxima, de 0,50 em 0,50 ou de 1 € em 1 € por excesso) e o domingo/dia habitual da entrega. Podes entregar o dízimo em partes, em dias diferentes: o que falta continua em dívida. “Esconder Dízimo” remove todas as referências na app, depois de um aviso; podes voltar a mostrá-lo sempre que quiseres sem perder dados. As mudanças contam daí em diante: o que já entregaste fica como estava, e uma receita só deve dízimo a partir do dia em que entra. Numa receita recebida num mealheiro ou frasco escolhes de onde sai o dízimo. Dinheiro vivo num frasco: a app propõe a conta, a não ser que o dízimo seja o valor certo de uma nota.

## Casa e pessoas

**Que papéis existem?**
Administrador (tudo), Gestor (tudo menos papéis, o que cada um vê e apagar a casa; os administradores são avisados do que ele muda nos registos deles e podem desfazer), Membro (vê e acrescenta), Júnior (só o que não é sensível, com a opção de acrescentar itens) e Só leitura.

**O que acontece quando dois telemóveis mexem no mesmo gasto?**
A app junta as alterações. Gastos diferentes intercalam-se por data e hora; um gasto que parece repetido gera um aviso a ambos e decide quem tem mais privilégios.

**O que pode fazer um gestor? E como sei o que ele mudou?**
Quase tudo o que um administrador faz: lança, edita e apaga movimentos (também os criados por outros), gere a despensa, o stock, as listas, os planos e as refeições, e abre todas as secções das Configurações. Só não mexe nos privilégios da pirâmide (papéis, o que cada pessoa vê, quem vê as finanças, quem usa a app) e não apaga a casa para todos. O que um gestor muda no que um administrador criou chega aos administradores: um alerta no Início, uma notificação (com os avisos ligados) e Configurações › Segurança › Alterações do Gestor, onde cada mudança se desfaz ou se mantém.

## Dados

**Como faço uma cópia de segurança?**
Em Configurações → Cópias e Recuperação: Fazer Cópia Agora guarda um ficheiro assinado e, se houver destinos, envia para eles. Antes de restaurar, a app confirma que o ficheiro é da mesma casa.

**Os meus dados saem do telemóvel?**
Só vão para o destino que escolheres (o teu servidor ou a tua nuvem). A IA só é chamada se a ligares, com as tuas contas.

**Porque é que as lojas, produtos e receitas de exemplo mudam com o idioma?**
No primeiro arranque a app cria dados de exemplo do país do teu idioma (Portugal, EUA, Espanha, França, Alemanha, Itália, Ucrânia, Rússia ou Países Baixos): lojas, produtos da despensa com embalagens locais, lista de compras e receitas. São só exemplos: edita ou apaga à vontade. Mudar de idioma depois não reescreve os teus dados, mas as sugestões de receitas passam a ser do novo país.

**O que acontece quando algo corre mal?**
A app nunca falha em silêncio: avisa no fundo do ecrã e regista o erro em Ajuda → Erros Registados. Se escreveres um valor que não é número, volta ao último valor aceite. Se um ecrã der erro, volta ao Início; se a última alteração impedir a app de abrir, é desfeita. Se os dados do dispositivo estiverem danificados, restaura a cópia automática do dia (são guardadas 3) e guarda o original à parte.

**Como passo os meus dados para outro telemóvel ou para a app instalada?**
Em Configurações → Cópias e Recuperação, “Exportar Cópia (JSON)” guarda tudo (com o histórico do Excel). No outro aparelho, Restaurar uma Cópia › De um Ficheiro de Cópia com esse ficheiro: na app instalada fica em Documentos/SmollSpenda e podes partilhá-lo. Depois liga os dois em Ligar um Aparelho para sincronizarem.

## Entradas & Saídas

**Porque é que os lançamentos mais à frente estão escondidos?**
No mês atual, os lançamentos com data depois de hoje (recorrentes já lançados, por exemplo) ficam num botão por cima da lista, para veres logo o de hoje e dos dias anteriores sem descer. Toca no botão para os abrir ou fechar. Os totais do mês continuam a contá-los. A barra do mês e o botão Novo ficam sempre no topo. Pesquisar, filtrar por etiqueta ou escolher Por Rever mostra tudo.

**Como duplico um movimento?**
Abre o movimento, carrega em «Duplicar» (junto ao apagar) e escolhe a data. É criado um movimento igual nessa data, com a mesma rubrica, divisão, forma de pagamento, etiquetas e artigos da despensa; o original não muda. O conta-quilómetros e o pedido de revisão não são copiados.

## Contas e Cartões

**O que mostra Contas & Cartões?**
Onde está o teu dinheiro: o saldo do banco, os mealheiros, o dinheiro em casa e as dívidas. Cartões que guardam valor: saldos de cartões de loja, cartões-presente e cartões de crédito.

**O que é o dinheiro fora do banco e o «Aproximado»?**
Não entra na comparação com o banco, por isso a futura ligação ao banco não cria diferenças. “Aproximado” = não é preciso contar ao cêntimo; acerta-se quando se abrir o envelope (botão Contar).

**Como funciona o dinheiro físico em casa?**
Opcional. Se quiseres que o saldo real inclua o dinheiro que tens em mão, acrescenta um local (carteira, envelope, cofre…) e conta-o. O primeiro local (★) é o predefinido: levantamentos e pagamentos em dinheiro vão para lá, a não ser que escolhas outro. Esse dinheiro já é teu: não se soma à conta bancária. O campo de cada local mostra o que lá está agora; escreve a tua contagem para corrigir. Os dólares contam 1 para 1 até indicares o câmbio; as outras moedas entram no total quando o indicares. Para mudar a ordem, carrega em «↕ Ordenar»: o primeiro na moeda da casa fica com a ★.

**Recebi dinheiro em mão (uma gorjeta, uma prenda). Como registo?**
Em Novo Lançamento escolhe Receita, escreve o valor e em «Recebido em» escolhe a carteira. O dinheiro conta logo nela e não é procurado no extrato do banco. Da próxima vez que escreveres a mesma descrição, a app já propõe a carteira. Se contaste a carteira nesse mesmo dia, a app pergunta se esse dinheiro já estava na contagem.

**Como vejo só o que paguei ou recebi de uma certa forma?**
Em Movimentos, por baixo da pesquisa, escolhe em «Método» o banco, uma carteira, um mealheiro ou um cartão. Aparece a lista e, por cima, quanto entrou, quanto saiu e a diferença nesse mês. O que foi pago em dinheiro tem uma etiqueta de outra cor com o nome da carteira; «(por defeito)» quer dizer que esse movimento não dizia qual: abre-o e escolhe a certa. Em Contas & Cartões, «Ver Movimentos» em cada local do dinheiro leva-te à mesma lista.

**Como registo um levantamento de dinheiro?**
Só se acompanhares o dinheiro em mão. Em Novo Lançamento escolhe Transferência: em «De» a Conta Bancária, em «Para» a tua carteira (ou outro local). Não é despesa: o dinheiro só passa do banco para a mão, por isso os orçamentos e os totais do mês não mudam. A mesma lista serve para o resto: depositar, passar de um mealheiro para a carteira ou entre duas carteiras. Ao importar o extrato, as linhas de levantamento são propostas como levantamento. Desde a última contagem, a app estima cada local: contagem + levantamentos − o que pagaste em dinheiro a partir dele (em Como Paguei, escolhe Dinheiro ou o local). Se não registas o que pagas em dinheiro, lança simplesmente o levantamento como despesa.

**Que extratos bancários posso importar?**
Os de qualquer banco que exporte os movimentos em CSV, XLS ou XLSX (no site ou na app do banco, procura «exportar movimentos»). Em Contas & Cartões › Auditoria do Extrato, a app procura pelo nome as colunas de data, descrição e montante (ou débito e crédito), em 9 línguas, e percebe se a data começa pelo dia ou pelo mês. Movimentos já lançados ficam ligados sozinhos; só pergunta o que é duvidoso ou novo. Levantamentos e depósitos de dinheiro são reconhecidos. É opcional: podes lançar tudo à mão. Também lê o extrato em PDF e confirma cada linha pelo saldo.

**Como giro os mealheiros (mudar o nome, arquivar, apagar)?**
→ Contas & Cartões › Banco e Dinheiro — cada mealheiro tem um ⋯: aí mudas o nome, onde está o dinheiro (banco, envelope em casa, carteira, outro) e se o valor é aproximado, acertas o valor contado, arquivas ou reativas, crias um plano, dizes de quem é e passas dinheiro para outro. Um mealheiro arquivado deixa de aparecer ao lançar transferências, mas o histórico fica. Não há «apagar» porque os lançamentos antigos apontam para ele; arquivar dá o mesmo resultado sem estragar nada. Os arquivados ficam no fim; em ⋯ sobes ou desces cada um com as setas, ou tocas em «Maior Saldo Primeiro».

**Como é lido o saldo do cartão de loja num talão?**
O saldo que usaste (por exemplo «Desconto Cartão Utilizado») entra como forma de pagamento: o total continua a ser o das compras. O saldo que ganhaste nessa compra fica guardado no cartão. O que já tinhas no cartão não conta. No Laboratório de Talões vês e corriges os dois valores antes de criar o movimento. Se o talão repetir o saldo ganho, conta só o valor mais alto, nunca a soma; e o saldo só fica disponível no dia que o talão indicar.

**E se eu adicionar o mesmo talão outra vez?**
A app reconhece-o pelo código fiscal do talão (ou pela data, hora e total). Não cria um segundo movimento: ao guardar, junta ao primeiro só o que lhe faltava, como o saldo de cartão, as categorias ou os artigos da despensa. O que já lá estava não é substituído. Para um movimento escrito à mão que pareça o mesmo, carrega em «Completar o Movimento Existente».

**Como confiro o mês com o extrato do banco?**
Em Contas & Cartões abre «Auditoria do Extrato» e escolhe o ficheiro do banco. A app mostra a diferença nesses dias e um cartão por cada ponto que a explica: o que falta registar, valores mal escritos, repetidos, ou o que afinal foi pago em dinheiro. Resolves cada um com um toque e podes sempre Desfazer. Quando não sobrar nenhum, carrega em «Marcar como Verificado». O que ainda não saiu do banco fica à espera do próximo extrato. O ficheiro não é guardado: se fechares a app a meio, escolhe-o outra vez e continuas onde estavas. Se um movimento que já tens aparecer como em falta, carrega em «Procurar na App» e marca-o, ou marca as partes em que o dividiste: a app aprende o nome para os próximos extratos. Uma compra lançada até 15 dias antes do início do extrato e só cobrada agora (comum online e no estrangeiro) também é encontrada: com o nome parecido fica ligada, só com o valor a app pergunta. Se o banco só deixa exportar poucos dias, escolhe vários ficheiros de uma vez ou usa «Juntar Outro Ficheiro»: cada movimento repetido conta uma só vez, e a app avisa se ficarem dias sem nenhum ficheiro.

**Como registo um giftcard com validade?**
Em Contas → Giftcards e Validade → “Novo Giftcard”: loja, valor, data limite e quem ofereceu. O saldo entra no cartão dessa loja e a validade aparece na Agenda e nos avisos.

**Uma pessoa pode ter dois mealheiros, um na conta e outro em casa?**
Sim. Em Contas & Cartões › Banco e Dinheiro, cria um mealheiro para cada sítio. No ⋯ de cada um, escolhe onde está o dinheiro e, em «De quem é», a mesma pessoa: aparecem juntos, com o total. Para levar dinheiro de um para o outro, carrega em «Passar Dinheiro» no ⋯ do mealheiro de onde sai, escreve o valor e guarda. É um só movimento e não conta como despesa.

## Alertas e Revisão

**Para que serve Rever Mês a Mês?**
Enquanto um mês não está revisto, as rubricas usam os totais do Excel. Ao marcá-lo como revisto, passam a vir só das linhas: substitui, não soma, por isso nada fica duplicado.

**O que faz o contador ⚠ no canto superior?**
Mostra quantos alertas tens. Ao tocar, abre Revisão e Alertas: saldos a expirar, despensa abaixo do mínimo, pedidos de revisão e itens imprescindíveis por comprar. Cada alerta pode ser ocultado por algum tempo. Toca num alerta para abrir o que ele indica (o movimento, a lista, o produto…).

**Como peço a alguém para rever um lançamento?**
No lançamento, abre “Mais” e escolhe “Pedir Revisão”, escreve o que não sabes (por exemplo “não sei a rubrica”). Quem tem acesso às finanças vê o pedido nos alertas e em Revisão, abre-o, corrige e marca “Resolvido”.

## Compras e Dívidas

**Para que serve Contratos & Prazos?**
Acompanha o valor, a fidelização e a renovação. Avisa quando o preço sobe ou o prazo se aproxima. Também podes criá-las ao registar um gasto (Mais → Garantia). Despesas grandes que chegam de vez em quando (Natal, férias, seguros): quanto reservar por mês para não apanhar o orçamento de surpresa. Cria um plano de poupança com um clique.

**Comprei algo para outra pessoa. Como fica registado?**
No lançamento, liga “Compra conjunta ou feita para outra pessoa”, escreve quem é e carrega em “Total da 1ª Pessoa”. Na tua conta sai o valor todo, mas nas rubricas fica só a tua parte (zero, se for tudo dela). A dívida aparece em “Devem-nos”.

**Já me pagaram o que deviam. Como registo?**
Em Novo Lançamento escolhe Reembolso e, em «Quem devolve», a pessoa. Em «Recebido em» diz se entrou no banco, numa carteira ou num mealheiro. O ✓ em «Devem-nos» abre esse mesmo ecrã já preenchido. Se lançaste o reembolso sem dizer quem era, a app pergunta em «Devem-nos» se foi esse o pagamento.

**E se me pagarem só uma parte, ou a mais?**
Parte: o resto fica em aberto até receberes ou carregares em “Assumir o Resto”, que o passa para custo teu na rubrica da compra. A mais: aparece “a favor”, abate na próxima compra dessa pessoa, ou carregas em “Devolver”.

## Transportes

**Como acompanho o combustível (preço, consumo e previsão)?**
Ao lançar um abastecimento, abre “Mais → ⛽ Combustível” e indica os litros (num talão lido, a app preenche-os sozinha). Se indicares também os km do conta-quilómetros, a app calcula o consumo em L/100 km. Em Contratos & Prazos → Veículos vês o preço por litro de cada abastecimento, a média, o consumo, o custo por 100 km e, a partir de 3 meses de dados, a previsão do gasto mensal. Com vários veículos, escolhe o veículo em cada abastecimento.

## Finanças & Impostos

**Como funcionam os anos? A app continua depois de 2026?**
Sim, sem limite: cada mês novo aparece sozinho, também na mudança de ano, e os seletores de mês estão agrupados por ano. Nada do que lançaste muda de sítio.

**Que médias mostra a app e como comparo anos?**
Em Finanças: “Média 12 Meses” usa os últimos 12 meses com dados (ignora meses vazios); “Média de 2027” usa só os meses do ano corrente; anos anteriores têm a sua média. Em “Comparar”, “2027 vs 12 Meses” e “2027 vs 2026” (mesmos meses) mostram, por rubrica, quanto passaste a gastar a mais (barra vermelha, à direita) ou a menos (verde, à esquerda): útil para ver o efeito de impostos, retenções de IRS, preços e salários no início do ano. A “Evolução Mensal” mostra os gastos mês a mês, com o ano corrente em destaque.

**O IRS mostra que ano?**
As faturas com NIF são agrupadas por ano fiscal. Até junho a app mostra primeiro o ano anterior (o da entrega da declaração); podes escolher outro ano no seletor.

## Sugestões

**Posso apagar as minhas sugestões?**
Sim. Em Ajuda e Sugestões, cada sugestão tem Apagar e, com duas ou mais, há Apagar Todas as Sugestões; o primeiro toque só pergunta, o segundo apaga. São apagadas só deste telemóvel (as sugestões nunca são sincronizadas). Um e-mail já enviado fica na caixa para onde foi, e apagar não devolve o limite de 3 por hora.

## Sincronização

**O que sincroniza a conta de um adolescente ou criança?**
Tudo o que faz fica guardado no telemóvel dela e é sincronizado como o de qualquer membro. Com o papel Listas (o habitual para crianças e adolescentes), vê as listas partilhadas e pode acrescentar e marcar artigos e produtos; novas listas, despesas e definições da casa são recusadas: aparece um aviso e a alteração é desfeita nesse telemóvel. Com o papel Membro também cria listas e regista as suas despesas, que os adultos veem. As definições da casa só os adultos as mudam. Aspeto, idioma, país e moeda ficam em cada telemóvel.

**A sincronização gasta muitos dados ou bateria?**
Pouco. Cada sincronização envia só um pequeno ficheiro com o que mudou desde a anterior (uma entrada, um movimento, uma definição); o registo completo só é reescrito de vez em quando, para arrumar, e de preferência em Wi-Fi. Ao verificar, só se descarrega o que é novo: se nada mudou, não se descarrega nada. Entre duas sincronizações automáticas há pelo menos 2 minutos (10 com dados móveis) e, se os destinos estiverem todos à espera depois de uma falha, nada corre. Em Configurações › Sincronização › «Com Dados Móveis» escolhes Só Envios Pequenos (por defeito), Tudo, Como em Wi-Fi, ou Esperar pelo Wi-Fi. A verificação só corre com a app aberta e online e espaça-se quando não há novidades. «Sincronizar Agora» lê sempre tudo.

**Vejo movimentos ou produtos repetidos. Como os removo?**
Em Configurações › Sincronização, toca em “Remover Repetidos”. A app mostra os grupos de itens iguais; desmarca o que for repetido de propósito e confirma. Fica uma cópia de cada e as outras saem em todos os aparelhos na próxima sincronização. “Repor os Removidos” desfaz.

**Posso guardar em mais do que um sítio e escolher a ordem?**
Sim. Em Configurações → Sincronização e Aparelhos → Sincronização → Destinos de Sincronização, cada posição (1.º, 2.º…) tem uma lista onde escolhes o tipo; ao escolher abre-se a configuração, com “Guardar” e “Testar”. Usa as setas para mudar a ordem. A app grava em todos, um a seguir ao outro.

**O que acontece se um destino estiver em baixo?**
A app não pára: grava nos outros, regista que aquele ficou pendente e tenta de novo sozinha (por defeito aos 2 min, depois 4, 8… até ao teto que escolheres). Quando ele volta, recebe tudo o que lhe faltava. Se nenhum responder, vês um aviso e os dados ficam seguros no telemóvel.

**Quando recebo alertas de sincronização?**
Se houver dados atualizados por enviar há mais de 1 hora, aparece no ecrã principal “Sem sincronizar desde…” com a data e hora da última sincronização. Se um destino ficar inacessível mais de 24 horas, recebes um aviso próprio. Tocar em “Tentar Agora” força uma nova tentativa.

**Que tipos de destino posso usar e quais são seguros?**
Nextcloud/ownCloud, pCloud, Koofr, Hetzner Storage Box, NAS (Synology/QNAP), o teu VPS ou servidor (WebDAV com HTTPS), S3 compatível (Backblaze B2, Cloudflare R2, MinIO, AWS…), Google Drive, OneDrive e Dropbox. Tudo o que sai do telemóvel vai cifrado com a chave da casa, por isso o fornecedor não lê os teus dados. Só se aceitam endereços https:// (http:// só na rede local). Usa um utilizador ou chave só para a Casa.

**Como ligo o pCloud?**
Escolhe pCloud numa posição, a região (Europa ou EUA, a da tua conta), a pasta (cria-a antes no pCloud), o email e a palavra-passe da conta, toca em Guardar e depois em Testar. Se tiveres verificação em dois passos, o pCloud pede para confirmares o início de sessão por email.

**Como uso o meu VPS ou servidor como destino?**
Escolhe VPS / Servidor Próprio (WebDAV com HTTPS: Caddy, nginx, Apache, rclone serve webdav) ou S3 Compatível (MinIO). Indica endereço, pasta, utilizador e palavra-passe (ou chave), guarda e testa. O SFTP/SSH não é suportado: as apps não o conseguem usar sem um servidor intermédio.

**Liguei o OneDrive (ou o Google Drive) num telemóvel. Tenho de o ligar nos outros?**
Não. Na sincronização seguinte, os outros telemóveis da casa recebem a ligação cifrada e passam a usar esse destino sozinhos; um telemóvel que entre depois recebe-a no código de boas-vindas. A app só pede acesso à sua própria pasta privada nessa conta, onde estão os ficheiros cifrados que todos já partilham. Para não partilhar, desliga «Partilhar com os Outros Telemóveis da Casa» no destino, em Configurações › Sincronização. Se alguém sair da casa, revoga o acesso da app na tua conta e volta a ligar: os restantes recebem a nova ligação. Cada casa escolhe: «Uma para Toda a Casa» (por defeito) ou «Cada Telemóvel com a Sua» (cada um inicia sessão na própria conta e nada viaja); só um administrador muda esta escolha. O administrador não vê a caixa de partilha: usa esta escolha.

**Porque diz que os relógios dos aparelhos diferem, se estão em fusos diferentes?**
O fuso horário não conta: a app compara o instante real (o mesmo em todo o mundo), por isso um telemóvel em Espanha e outro em Portugal estão de acordo se cada um tiver o seu fuso certo. O aviso só aparece quando o instante de um aparelho está errado, e uma diferença de exatamente 1 hora quase sempre é o fuso horário mal escolhido ou a hora posta à mão. Nos dois aparelhos, em Definições › Data e hora, liga «Data e hora automáticas» e «Fuso horário automático», e mostra um código novo.

**Como adiciono um aparelho ou uma pessoa com um código QR?**
Com os dois aparelhos lado a lado, nos dois o mesmo sítio: Configurações › Ligar um Aparelho. O aparelho novo (telemóvel, tablet ou a versão online) mostra o seu código; o do administrador ou gestor abre a câmara, lê-o, confirma que o número é o mesmo nos dois ecrãs e escolhe quem é (Outro Aparelho Meu, Uma Pessoa da Casa ou Substitui um Telemóvel); depois o aparelho novo lê o código de boas-vindas (pode mudar sozinho, em várias partes). O aparelho novo recebe a chave da casa, a lista de membros e os locais de sincronização, e a sincronização começa sozinha. São precisos dois códigos porque um só, com a chave da casa, deixaria ler os teus dados a quem o fotografasse. Para quem está longe: Outras Formas › A Pessoa Está Longe: Enviar Convite. Quando o código tem várias partes, muda mais ou menos a cada segundo: toca nele para o parar e usa ‹ e › para mostrar a parte que o outro aparelho diz que falta.

**O que faz «Outro Aparelho Meu»?**
Junta um tablet, um segundo telemóvel ou a versão online como sendo tu: o que registar conta como teu, com o teu papel (um administrador que não é o dono dá-lhe gestor; um gestor dá-lhe membro). O teu início de sessão no Google Drive, OneDrive ou Dropbox não viaja; a app lembra-te de iniciar sessão no aparelho novo se os usares. O aparelho novo fica também com o teu idioma, tema, ícone e tamanho do texto, salta os Primeiros Passos e, se usas bloqueio, propõe ligá-lo lá com um toque (nunca sozinho).

**O telemóvel diz que não consegue ler as chaves da casa. O que faço?**
Acontece quando o Android invalida o cofre de chaves do telemóvel (por exemplo, depois de mudar o bloqueio do ecrã ou de restaurar o telemóvel). Em Configurações › Sincronização, toca primeiro em “Tentar de Novo”. Se continuar, “Voltar a Juntar Este Telemóvel” apaga só as chaves ilegíveis; depois um administrador mostra o código QR em “Ligar um Aparelho” e o telemóvel volta a entrar. Os dados no telemóvel e na nuvem não se perdem.

**Juntei uma pessoa da casa e ela não vê os movimentos. Porquê?**
Por duas razões possíveis. Logo a seguir a entrar, o telemóvel dela só recebe as chaves da casa quando o telemóvel de um adulto sincroniza uma vez (o Início dela diz «À espera das chaves da casa» e tenta de novo sozinho). Depois, o que vê depende do papel: administradores e gestores veem todas as finanças; membros veem as suas e as de quem está abaixo. Desde a v0.89 não é preciso esperar pelo telemóvel de quem lançou: qualquer telemóvel com acesso passa as alterações a quem tem direito a elas. Para mudar o que ela vê, em Configurações › Sincronização, na lista de pessoas, escolhe Gestor ou Administrador ao lado do nome dela; ou, em «Quem Vê as Finanças», escolhe «Partilhadas», e os membros também passam a ver todas as finanças, também as antigas.

**Posso guardar ou restaurar só uma parte dos dados?**
Sim. Em Configurações › Cópias e Recuperação, “Cópia por Secção” exporta as secções que escolheres (listas, despensa, despesas, contas, planos, refeições, agenda, veículos, pessoas…) num só ficheiro, ou um ficheiro por secção. Para restaurar, escolhe qualquer ficheiro de cópia ou de secção: o administrador pode restaurar Tudo ou marcar só as secções de que precisa; o gestor restaura as secções da casa; quem tem o papel Listas não restaura. Se o ficheiro tiver vários membros, podes trazer só os lançamentos dos que marcares (nada é apagado). Papéis, permissões, ligações de partilha e aprovações nunca são restaurados a partir de um ficheiro. Um ficheiro de outra casa, ou restaurar numa casa sincronizada, pede a tua confirmação, e podes abri-lo como casa separada. Antes de cada restauro fica uma cópia de segurança.

**Como estão os meus dados protegidos contra perdas?**
Cada alteração é guardada primeiro no telemóvel, por isso nada depende da rede. Um ficheiro danificado é recuperado das cópias diárias (3) ou da cópia feita antes de cada atualização. A sincronização só junta, nunca substitui, e «Desfazer a Última Fusão» anula a última; com dois ou mais destinos, cada um guarda a casa completa. Além disso, a app Android grava uma vez por dia um ficheiro de cópia verificado (7 ficheiros rotativos em Documentos/SmollSpenda/auto, que se mantêm mesmo que desinstales a app), e Configurações → Dados mostra o que está protegido e avisa quando não está. Para estares a salvo da perda do telemóvel, mantém a sincronização ligada ou copia esses ficheiros para outro sítio de vez em quando. Se alguém apagar ou estragar os ficheiros da casa no destino, os telemóveis voltam a pô-los lá e a app avisa-te.

**A mesma pessoa aparece duas vezes. O que faço?**
Um administrador abre Configurações → Casa e Pessoas → Pessoas da Casa. Por cima da lista aparece a pergunta se são a mesma pessoa: «É a Mesma: Juntar» deixa um só registo, com as restrições dos dois, e os dois telemóveis passam a registar como essa pessoa. Se forem mesmo duas pessoas com o mesmo nome, «São Pessoas Diferentes» e a app não volta a perguntar.

**Como uso a app 100 % offline?**
Em Configurações → Sincronização e Aparelhos → Sincronização → Modo Offline liga o modo (até desligares, ou por 1 hora, 1 dia ou 1 semana). A sincronização, as contas ligadas, a IA online e os leitores descarregados ficam desligados. Escolhes se a app pode avisar de versões novas, atualizar-se sozinha ou ficar mesmo muda. As cópias e a troca por ficheiro continuam a funcionar.

**Como junto os dados de vários telemóveis sem internet?**
Em Modo Offline → Troca de Dados por Ficheiro: cada um toca em “Criar Ficheiro de Troca”, passa o ficheiro aos outros (cabo, cartão, mensagem) e todos tocam em “Fundir Agora”. Vai tudo cifrado e as permissões continuam a valer.

**Posso usar a app num computador com os dados do meu telemóvel?**
Sim, como o antigo WhatsApp Web e sem servidor. No computador, abre a versão online: Usar Com o Telemóvel. No telemóvel: Configurações › Ligar um Aparelho › Outras Formas › Ligar a um Computador › Ler o Código do Computador; depois aproxima o código do telemóvel da câmara do computador (ou cola o texto dele). A app completa abre no computador com os dados do telemóvel; o que mudares fica guardado no telemóvel e é sincronizado a partir dele (ou só fica lá, se o telemóvel estiver só offline). Os dois têm de estar na mesma rede e a app aberta no telemóvel com o ecrã ligado; enquanto estiverem ligados, o telemóvel mostra um ecrã de ligação para ninguém editar dos dois lados. A sessão termina após 20 minutos sem uso, ao fim de 12 horas ou quando um dos lados a termina; para voltar, um código novo.

## Segurança

**Onde mais posso usar códigos QR?**
Autenticador: em Configurações › Segurança, Usar Autenticador › Mostrar em QR, e a tua app autenticadora junta a conta ao ler o código. Lista partilhada com outra casa: o convite e cada atualização têm Mostrar em QR, e o outro telemóvel usa Ler QR em vez de copiar e colar. Um código de boas-vindas de um convite à distância também pode ser mostrado em QR e lido pela câmara.

**O que faço se me esquecer do PIN ou a biometria avariar?**
Na biometria, o Android aceita também o PIN ou padrão do telemóvel, por isso não precisas de outro. Ao ligar o bloqueio, a app mostra um código de recuperação (uma só vez): guarda-o fora do telemóvel. No ecrã de bloqueio, «Não Consigo Desbloquear» aceita esse código (ou o código do autenticador, o PIN de administração ou um código de reserva) e desliga o bloqueio sem apagar nada. Podes criar um código novo em Configurações › Bloqueio da App. Só se não tiveres nenhum é que resta apagar os dados deste telemóvel: a app diz-te antes se há cópia para os repor.

**Quem consegue abrir as minhas cópias de segurança?**
Com uma palavra-passe das cópias, só tu. Define-a em Configurações › Cópias e Recuperação › Os Teus Dados Estão Protegidos?. A app cifra as cópias novas e também as antigas que estão em Documentos/SmollSpenda. Neste telemóvel abrem sem perguntar nada; noutro, pedem a palavra-passe ou a chave de recuperação do cofre. Se perderes as duas, ninguém as consegue abrir. Cada telemóvel tem a sua. O ficheiro CSV para o Excel fica sempre legível.

**Preciso de criar um Cofre de Recuperação novo de cada vez?**
Não. Crias uma vez e guardas a chave. Depois, «Guardar Ficheiro do Cofre» dá-te o ficheiro atualizado, que abre com a mesma chave, e «Testar a Minha Chave» diz-te se a que tens escrita está certa. O conteúdo do ficheiro parece sempre diferente porque é cifrado de novo de cada vez. «Trocar a Chave» só é preciso se a perdeste ou se alguém a viu: a anterior deixa de servir para os cofres novos, mas um ficheiro antigo continua a abrir com a chave que tinha.

**Como desbloqueio a app? E se restaurar uma cópia?**
Biometria ou PIN, só neste telemóvel. Ao restaurar uma cópia ou pacote, o bloqueio recomeça, para ninguém ficar fora da própria app. O PIN do autenticador (administrador) é outra coisa: confirma ações sensíveis.

**Perdi o telemóvel. O que faço?**
Em Configurações → «Perdi um Telemóvel». Se o perdido foi o teu (e és administrador): restaura a identidade no telemóvel novo com o cofre e a chave de recuperação e carrega em «Invalidar o Telemóvel Perdido». Se foi de outro membro: remove-o já (as chaves rodam) e, quando tiver telemóvel novo, convida-o e ao aprovar escolhe «Substituir o Telemóvel de …»: mantém o histórico. Se foi o do proprietário e não há cofre, usa a chave de sucessão do herdeiro. Não precisa de nuvem: os passos vão no registo assinado da casa e chegam aos outros telemóveis na próxima sincronização ou ficheiro de troca.

**Como é que alguém entra na casa, e porque é seguro?**
1) Um administrador (ou um gestor, para papéis abaixo) gera um convite em Configurações → Ligar um Aparelho → Outras Formas → A Pessoa Está Longe: Enviar Convite: um código e uma palavra-passe, para enviar por dois canais diferentes. É válido 48 horas e para uma só pessoa, e não contém a chave da casa. 2) No telemóvel novo, cola os dois: a app mostra um pedido e um código de segurança. 3) O administrador cola o pedido, pede à pessoa que leia o código de segurança por chamada ou em pessoa, confirma que coincide e escolhe o papel, ou «Substituir o Telemóvel de …» se substitui um telemóvel perdido. 4) O administrador envia de volta o código de boas-vindas: só aquele telemóvel o consegue abrir. Quem intercetar o código e a palavra-passe não obtém nada legível nem consegue entrar sem o administrador confirmar o código de segurança. O código de boas-vindas também dá acesso à pasta da casa: o convite, por si só, nunca dá.

**Posso usar a app em dois telemóveis ou num tablet com a mesma conta?**
Sim, com o mesmo papel e sem conflitos: cada aparelho teu junta o que os outros escreveram antes de enviar. O mais simples: nos dois, Configurações › Ligar um Aparelho; o novo mostra o código, o que já usas lê-o e escolhe Outro Aparelho Meu. Sem o outro aparelho por perto: no que já usas, Enviar o Cofre para o Meu Email (em Cópias e Recuperação); no novo, Cópias e Recuperação › Restaurar uma Cópia › Recuperar com o Cofre, com a tua chave de recuperação. Não uses “Substitui um Telemóvel” para isto: esse desliga o telemóvel antigo.

**Como ligo a IA (talões, treinador de poupança, receitas)?**
Configurações → Funções Inteligentes → Adicionar Conta. Escolhe o serviço (o Google Gemini é grátis e o mais fácil), toca em Abrir a Página das Chaves, cria lá uma chave, volta e toca em Colar, depois em Testar e Guardar. A app só guarda a conta se o serviço responder, e diz o que corrigir se não responder. Nome, modelo e endereço vêm preenchidos (as Opções Avançadas são só para quem sabe).

**Tenho várias contas de IA. Qual responde, e se falhar?**
Em Configurações, Funções Inteligentes, a ordem de As Tuas Contas de IA é a prioridade (▲▼ para mudar). Em Quem Faz Cada Tarefa podes pôr uma conta em primeiro numa ferramenta, por exemplo o Gemini nas receitas; as outras seguem a ordem global. Se uma conta falhar (limite, rede, chave, resposta ilegível) responde a seguinte sozinha, e o resultado diz quem respondeu. Cada resultado da IA tem Pedir a Outro Modelo: depois de confirmares, o modelo seguinte substitui as sugestões atuais; se nenhum responder, ficam as atuais.

**A minha subscrição Claude (Pro ou Max) serve para a IA da app?**
Diretamente não: a subscrição cobre só o claude.ai, e uma chave de API para outra app é faturada à parte, por utilização. De graça, usa uma chave do Google Gemini (Configurações → Funções Inteligentes → Adicionar Conta). Para usar a tua subscrição Claude, lê os talões no Leitor de Talões (claude.ai) e importa-os: Movimentos → Novo Movimento → Importar.

**A IA deu erro ou o Colar não funciona. O que faço?**
Sobrecarregado (503): a app já tenta uma segunda vez; espera um minuto e tenta de novo. Limite grátis atingido: espera uns minutos ou junta outra conta. Chave recusada: copia-a outra vez, sem espaços. Modelo desconhecido: em Opções Avançadas esvazia o campo Modelo. Se o Colar estiver bloqueado, mantém premido o campo da chave e escolhe Colar; não é preciso nenhuma permissão.

**Como leio talões com a minha subscrição Claude?**
Movimentos → Novo Movimento → Importar. Toca em Nova Chave e Guardar Ficheiro de Contexto. No Leitor de Talões (um artefacto no claude.ai, código na pasta tools do projeto) escreve a chave, carrega o ficheiro de contexto, envia os talões, revê-os e exporta. De volta à app, toca em Escolher Ficheiro e importa: os movimentos aparecem já divididos por rubricas. A chave serve uma vez e é esquecida depois da importação; o leitor esquece tudo depois de exportar. Se um talão precisar de acerto, toca em Corrigir Talão: abre no formulário normal, corriges linhas, categorias ou total e, ao guardar, volta à lista. Diferenças de cêntimos entram sozinhas como uma linha de Ajuste.

**Como o Leitor de Talões preenche a Despensa?**
Cada linha de comida, bebida, higiene ou limpeza vem marcada como Despensa, com unidades e quantidade ou peso. No leitor podes marcar ou desmarcar a caixa Despensa e corrigir os números. Artigos vendidos ao peso mas que são peças (hambúrgueres, douradas, salsichas) contam em unidades e guardam o peso aproximado de cada uma. Ao importar, os artigos entram na Despensa juntamente com o movimento. Contas de água, luz, gás ou internet mostram só o total, sem Despensa.

**Como o Leitor de Talões evita duplicados?**
Há dois avisos. Na app, ao importar, cada talão é comparado com os teus movimentos (mesmo valor, até 3 dias de diferença, nome parecido): podes Completar o Movimento Existente (o teu lançamento rápido fica como base e recebe a divisão por rubricas e os artigos da Despensa), Adicionar Na Mesma ou Ignorar. No leitor, se guardares o Contexto com Últimos Movimentos, o talão é comparado logo ao ser lido. O contexto normal não leva movimentos, para quem prefere mais sigilo. E ao lançar um movimento à mão, a app avisa se já existir um igual. O contexto normal leva só rubricas, tema e língua. O contexto com movimentos leva também data, valor e nome das despesas dos últimos 60 dias (cifrado), para o leitor avisar se um talão já está nos Movimentos. Escolhe o nível de sigilo que preferires; a app avisa sempre na importação.

**Como escondo os valores no Início, por exemplo para mostrar a app a alguém?**
Toca no olho no topo do Início: os cartões fecham, ficam só os pontos (vermelho para urgente, amarelo para avisos) e os valores dos mosaicos passam a pontos. Para voltar a mostrar toca no olho; se a app tem bloqueio (PIN ou biometria) pede-o primeiro, e se não tem abre logo. Os cartões já começam recolhidos: toca num título para o abrir. Em Configurações, Segurança e Acesso há um Modo Discreto que também oculta os valores no resto da app enquanto o olho estiver fechado. Isto fica só neste telemóvel.

**O que acontece às chaves quando alguém é removido?**
Ao remover um membro, o administrador roda as chaves da casa (uma «época» nova): só os membros ativos recebem a chave nova. Quem foi removido continua a ler o que já tinha, mas não lê nada novo. Se a pessoa estiver sem sincronizar há semanas, apanha todas as épocas de uma vez quando voltar.

**Posso rodar as chaves sem remover ninguém?**
Sim. Em Configurações → «Rodar as Chaves da Casa» (só administrador). Usa se suspeitas que uma chave vazou. Convém ter dois administradores e um herdeiro designado, para a casa não depender de um único telemóvel.

**Quem é o proprietário da casa e o que isso significa?**
O proprietário é quem criou a casa. É o único que cria, despromove ou remove administradores, entrega a propriedade ou apaga a casa na nuvem. Nenhum administrador que ele promova o consegue remover, despromover ou trocar-lhe a chave, e ninguém se promove a si próprio. Um administrador só deixa de o ser se houver outro já sincronizado.

**E se o proprietário perder o telemóvel ou já não puder agir?**
1) Com o cofre e a chave de recuperação, restaura-se a identidade num telemóvel novo («Perdi um Telemóvel»). 2) Se o proprietário designou um herdeiro (um administrador) e guardou a chave de sucessão, o herdeiro escreve essa chave e passa a proprietário; depois remove o antigo e roda as chaves. 3) Sem nada disto, os administradores continuam a gerir a casa, mas ninguém cria ou remove administradores: um administrador sai da casa mantendo os dados, cria uma casa nova e convida todos.

**Posso entregar a casa a outra pessoa?**
Sim. Em Configurações → «Propriedade da Casa» → «Entregar a Propriedade», a um administrador que já sincronizou. Continuas administrador, mas passas a ser um administrador comum.

**Sou obrigado a usar bloqueio ou código?**
Não. O bloqueio da app (biometria ou PIN) e o código para ações de administração são opcionais, para toda a gente, administrador incluído. Sem eles, a app avisa dos riscos (quem pegar no telemóvel desbloqueado vê e altera tudo) e deixa-te continuar por tua conta e risco. Podes ativar qualquer um a qualquer momento em Configurações.

**A ligação entre o computador e o telemóvel é segura?**
É uma ligação direta e cifrada de ponta a ponta (WebRTC com DTLS); cada lado só aceita o certificado cuja impressão digital veio nos códigos, e os dois ecrãs mostram o mesmo código de verificação. Nada passa por um servidor e nada é gravado no computador. O computador nunca recebe a chave da casa, as palavras-passe da nuvem nem a identidade, por isso não pode aprovar membros nem mudar a sincronização. Limites: quem estiver ao computador durante a sessão vê o que o teu papel vê, por isso termina a sessão quando saíres; e a página vem do endereço da versão online, por isso usa o oficial. Enquanto estiver ligado, o bloqueio da app no telemóvel fica em pausa (o telemóvel só mostra o ecrã de ligação, com «Terminar Sessão») e a app bloqueia assim que a sessão termina, de qualquer lado e por qualquer motivo.

**Como mostro as minhas finanças a alguém sem lhe dar acesso à casa?**
Com uma Visita Só Leitura: Configurações › Outras Casas e Partilhas. Escolhe as áreas, se queres esconder valores ou descrições e por quantos dias abre. A app cria um ficheiro cifrado e uma palavra-passe: envia o ficheiro e diz a palavra-passe por outro caminho. A outra pessoa abre-o na app ou na versão online, sem instalar nada, e não consegue mudar nada. O que não partilhares nem sequer vai no ficheiro. É uma fotografia do dia: não se atualiza e, depois de enviada, não se pode recolher.

## Notificações

**Que avisos a app pode dar com ela fechada?**
Prazos de contratos, garantias, veículos e validades da despensa; as refeições planeadas do dia; e, se escolheres um Dia de Compras, um lembrete com o que está nas listas e o que falta repor. Liga em Configurações › Avisos com a App Fechada, no botão 🔔 de um plano de refeições ou no ⋯ de uma lista de compras. Cada telemóvel escolhe os seus, e por defeito o ecrã bloqueado não mostra detalhes. Só no telemóvel (Android), não na versão online.

## Poupança

**O SmollSpenda dá aconselhamento financeiro?**
Não. O SmollSpenda não é consultor financeiro, de investimentos, fiscal, contabilista nem advogado. A Saúde Orçamental, a Poupança Possível, as sugestões e os conselhos da IA são cálculos automáticos e informativos, feitos só com o que registas: podem estar errados ou incompletos e não conhecem toda a tua situação. Tu decides o que fazer; para decisões importantes (créditos, investimentos, impostos, contratos), fala com um profissional qualificado. Os Termos de Utilização explicam isto em detalhe.

**Já tenho uma poupança. Como a ligo a um plano com alvo?**
Em Contas & Cartões, no mealheiro, carrega em “Criar Plano”. O plano abre já ligado a essa conta: indicas o alvo e o prazo (o valor mensal é opcional). O que já lá está conta logo para o alvo.

**Posso parar um plano sem perder o que juntei?**
Sim: “Interromper” pára a transferência mensal, mas a conta e o valor ficam como estão. “Retomar” continua a partir do valor atual, sem contar os meses parados como atraso. “Cancelar Plano” é que fecha o plano e pergunta para onde vai o dinheiro.

**Como sugere a app onde poupar, sem IA?**
Em Poupança (ecrã inicial → cartão 💡) a app usa só contas feitas no teu telemóvel, sobre os últimos 12 meses completos: rubricas que subiram (face ao mesmo período do ano passado ou à média anterior), tetos para as maiores despesas flexíveis, contratos que vale a pena comparar (energia, comunicações, seguros, banco), assinaturas e duplicados, posto de combustível mais barato, desperdício da despensa, objetivo de alimentação e trocas de proteína. Cada medida mostra a poupança estimada por mês e por ano.

**O que são rubricas essenciais, flexíveis e protegidas?**
A app classifica cada rubrica por palavras e podes corrigir em Poupança → Essencial, Flexível ou Protegida. Só as flexíveis recebem sugestões de corte; as essenciais (renda, água, luz, saúde, supermercado…) só recebem sugestões de comparação de preço ou fornecedor; as protegidas (dízimos, ofertas, missões) nunca são tocadas. Só guardamos as tuas correções.

**Como funciona a troca de proteína?**
Com os artigos dos talões (a app lê-os ou colas o texto) calcula quanto gastas por mês em carne vermelha, porco, aves, charcutaria, peixe, conservas, ovos e leguminosas e quanto custa 100 g de proteína de cada. Propõe trocar uma parte (25 %, ou 35 % se escolheres “Poupar Mais”) por uma fonte mais barata com a mesma proteína e mostra quilos e euros. Pode pôr os artigos na lista de Compras. Respeita a tua prioridade alimentar e as dietas ativas. Sem talões lidos, usa preços de referência aproximados, assinalados como “ref.”.

**Como defino objetivos e vejo o resultado das medidas?**
Em Poupança → Objetivos defines quanto queres poupar por mês e/ou o orçamento de alimentação, e a prioridade alimentar (equilibrar, poupar mais ou comer mais saudável). Ao tocar em “Vou Aplicar” (ou “Definir Teto”) a app guarda a média desse mês e, nos meses seguintes, mostra quanto realmente poupas em Medidas Aplicadas.

**Como uso a IA para conselhos de poupança e o que lhe é enviado?**
É opcional e começa desligada. Um administrador ativa-a em Configurações → Inteligência Artificial → O que o SmollSpenda Permite (Conselheiro de Poupança), a pessoa precisa das permissões “Usar IA” e “Movimentos e finanças”, e o dispositivo precisa de uma conta de IA (nível Lite ou IA+). Escolhes o rigor (Básico, Detalhado, Máximo só em IA+) e podes ver exatamente o que será enviado antes de pedir: só números agregados e nomes de rubricas, assinaturas e artigos, nunca nomes de pessoas, NIF, IBAN ou notas. A IA pode pedir mais dados: respondes e a resposta entra na análise seguinte.

**Que dados tornam as sugestões melhores?**
Mais meses de movimentos (com 12, compara com o mesmo período do ano passado), talões do supermercado com os artigos lidos, litros nos abastecimentos, assinaturas acompanhadas em Contratos, um objetivo definido e as rubricas bem classificadas. A secção “Para Sugestões Mais Completas” diz o que falta em cada momento.

## Planos

**Os planos de dieta são aconselhamento médico ou de nutrição?**
Não. Os planos de refeições e de dieta juntam receitas da biblioteca da app conforme as datas, as pessoas e o objetivo que escolhes; não conhecem a tua saúde nem fazem contas de calorias ou nutrientes por pessoa. São sugestões gerais e automáticas, não aconselhamento médico, de nutrição ou dietético. Com doença, alergias ou intolerâncias, gravidez, crianças e adolescentes, ou objetivos de peso, fala com um médico ou nutricionista antes de seguir um plano.

**Para que serve a Agenda?**
A Agenda é o calendário de refeições da casa: mostra, dia a dia e por refeição (pequeno-almoço, almoço, lanche, jantar), o que está planeado cozinhar, de 7 dias atrás a 21 à frente. Alimenta-se de planos de refeições, de planos de dieta e de receitas agendadas à mão na Despensa. Ao agendar, os ingredientes em falta vão para a lista Compras; “Cozinhei” dá baixa na despensa.

**Como funciona a Agenda Geral?**
Mostra num só calendário refeições, contratos, garantias, veículos, créditos, saldos de cartão a expirar, contas fixas e os teus lembretes. Navegas por mês e por ano (« ‹ › »), filtras por tipo e tocas num dia para ver só o que lá está. Só as refeições e os lembretes ficam guardados; o resto calcula-se na hora a partir dos dados que já tens, por isso não ocupa espaço. _(na app há um esquema)_

**Como exporto a agenda para o calendário do telemóvel?**
Na Agenda, em “Exportar e Sincronizar com Calendários”: escolhe os tipos e descarrega um .ics único ou um por tipo, e abre-o com Google, Outlook ou Apple Calendar. Com pasta da casa podes publicar os calendários e deixar atualizar sozinhos. Os ficheiros não são cifrados, por isso saem com títulos genéricos, a não ser que atives os detalhes.

**Um lembrete da família pode aparecer nos alertas do Início?**
Sim. Em Planeamentos → Agenda, toca em Lembrete (uma consulta médica, um dia de compras, uma promoção…), escolhe a data, opcionalmente a hora e a repetição, e em «Alerta no Início» com quantos dias de antecedência deve aparecer (no próprio dia, 1, 2, 3, 7, 14 ou 30 dias). A partir daí e até ao dia aparece nos alertas do Início, com ✕ para o ocultar durante algum tempo; cada pessoa pode desligar os alertas de Lembretes nas suas definições de alertas. Os lembretes sincronizam com a casa como os outros registos e, com as notificações ligadas, o telemóvel avisa-te no mesmo dia que escolheste.

**O que acontece à lista de compras quando planeio refeições?**
Ao aprovares um plano ou uma dieta, a app soma à lista só o que falta na despensa. Se já tinhas o produto na lista, a tua quantidade fica e a do plano é somada (2 kg + 550 gr = 2,55 kg). Se trocares, tirares ou deixares livre uma refeição, ou terminares o plano, sai da lista só a parte que era para ela. Se já houver refeições marcadas nesses dias, a app pergunta se queres mantê-las ou substituí-las.

**Como crio um plano de refeições?**
Em Planeamentos → Refeições, toca em “Novo Plano de Refeições”. Escolhe quando começa, a duração, as refeições, quem come e de onde vêm os ingredientes, e toca em “Ver Proposta”. Vês a proposta antes de nada ficar marcado; “Aprovar e Agendar” marca-a. Se já houver refeições nesses dias, podes “Substituir Todas”, “Manter Todas” ou “Escolher Uma a Uma”.

**Como crio um plano de dieta?**
Em Planeamentos → Dieta, toca em “Nova Dieta”. Escolhe o objetivo e o tipo de dieta, os dias e quem a segue; em “Alergias e Restrições” marcas alergias e intolerâncias. Vês a proposta e aprovas. Depois, no cartão da dieta, respondes “Seguiste?” e a app ajusta as refeições seguintes.

**Como troco uma receita?**
Toca na refeição, na proposta, no cartão do plano ou na Agenda. Abre a receita com os ingredientes que tens (✓) e os que faltam (○). Em “Trocar por Outra”, toca na receita que preferes; cada uma diz quantos ingredientes faltam. A lista de compras acompanha.

**O que faz o “Dia Livre” de uma dieta?**
Serve para aniversários, visitas ou jantar fora. No cartão da dieta toca em “Dia Livre”, escolhe o dia e o dia todo ou só uma refeição, e “Deixar Livre”. Essas refeições saem da dieta e da lista de compras. Para voltar atrás, toca no ✕ desse dia em “Dias Livres”.

## Configurações

**Onde está cada definição?**
As Configurações estão agrupadas pelo que quer fazer, com um bloco por grupo: toque num bloco para ver só as suas opções (a seta ← no topo, ou o gesto de voltar, regressa aos blocos; a pesquisa procura em todos); cada função tem um só sítio. Casa e Pessoas: a casa e o horário de refeições, pessoas, membros, propriedade, veículos, outras casas e partilhas. Aspeto e Avisos: idioma, tema, tamanho do texto e avisos. Categorias e Regras: rubricas, etiquetas, dízimo e IRS. Funções Inteligentes: IA e talões. Segurança e Acesso: bloqueio da app, confirmação de ações de administrador e quem vê as finanças. Sincronização e Aparelhos: Ligar um Aparelho (juntar um telemóvel, tablet ou computador) e Sincronização (destinos, modo offline e troca por ficheiro). Cópias e Recuperação: se os dados estão protegidos, Fazer Cópia Agora, Restaurar uma Cópia e Perdi um Telemóvel. Atualizações da App: versão e atualizações. Avançado: apagar dados.

## Gasto

**Como registo uma gorjeta?**
Numa despesa de restaurante, cabeleireiro ou barbeiro, bem-estar, oficina ou táxi, toca em Gorjeta e escreve o valor que deste (já incluído no total pago). Esse valor conta em Generosidade e o resto fica na rubrica da despesa.

## Apagar e Repor

**Posso apagar só uma parte dos dados?**
Sim. Em Configurações → Avançado → Repor e Apagar Dados escolhes onde (Só Neste Telemóvel (Local) ou Dados da Casa (Cada Secção Por Si)) e depois a secção (por exemplo só a Despensa ou só os Gastos). Antes de apagar, a app guarda uma cópia; cada secção mostra o que deixa de existir e onde ainda pode haver cópias.

**Qual a diferença entre apagar local e apagar a casa?**
Local mexe só neste telemóvel (útil se uma atualização correr mal). Os dados da casa apagam-se para todos os membros, dentro do que o papel de cada um permite. Só o administrador pode apagar a casa inteira. _(na app há um esquema)_

**O que é o apagamento forçado?**
Para emergências (telemóvel perdido, pessoa que saiu da casa). O administrador marca o destino e, quando cada telemóvel sincroniza, apaga tudo sozinho sem perguntar. Telemóveis desligados só apagam quando voltarem a ligar; cópias exportadas não são apagadas.

**Quem pode apagar o quê?**
Aparência, bloqueio e IA: toda a gente, só no seu telemóvel. Secções da casa: gestor e administrador. Papéis, o que cada pessoa vê, quem vê as finanças, quem usa a app e apagar a casa para todos: só o administrador. A app esconde o que o teu papel não permite e recusa-o mesmo assim.

## Etiquetas

**Como mudo o nome ou apago uma etiqueta?**
Em Configurações → Etiquetas (gestor e administrador). Mudar o nome altera-o em todos os lançamentos e membros. Apagar tira a etiqueta de todos os lançamentos; os códigos internos nunca se reutilizam.

## Listas Partilhadas

**O que acontece se a outra casa apagar a lista?**
Se a casa que criou a lista apagar tudo, a outra casa é avisada na próxima sincronização: no apagamento normal a lista fica só nela; no forçado é removida. Precisa de a pasta comum estar acessível.

## Diagnóstico

**Algo não funciona. Como envio os detalhes para resolver?**
Ao fundo desta Ajuda está o Diagnóstico. Toca em Copiar Relatório e cola-o numa mensagem, ou em Guardar Ficheiro para o enviar em anexo. O relatório tem a versão, o aparelho, o espaço usado, o estado do arranque e da sincronização e os últimos erros. Não leva palavras-passe, chaves, PIN, nomes, valores nem endereços, por isso podes partilhá-lo à vontade. Lê-o antes de enviar, se quiseres.

## Saldo Real

**Como se calcula o saldo real?**
Banco + dinheiro físico (o de outras moedas com o câmbio que indicares; sem ele, os dólares contam 1 para 1 e as restantes ficam de fora) + o que está para receber este mês. Os locais do dinheiro são opcionais e só servem para contar onde ele está. _(na app há um esquema)_

## Cópias e Recuperação

**Onde estão as cópias e a recuperação?**
Em Configurações → Cópias e Recuperação, tudo no mesmo sítio: o estado da proteção com Fazer Cópia Agora (ficheiro e destinos de uma vez), Restaurar uma Cópia (cópias automáticas, um ficheiro, o cofre ou a cópia de outro membro) e Perdi um Telemóvel. Apagar dados não apaga cópias já feitas.

## SmollSpeak

**O que é o SmollSpeak?**
É a linguagem da app: cada ecrã, cartão, botão e movimento tem um nome que não muda com a língua nem com a versão, por exemplo accounts/bank. Serve para dizer a outra pessoa, ou a uma IA, exatamente onde está uma coisa. Cola um desses nomes na pesquisa desta Ajuda e a app abre o sítio; também podes escrever as palavras, por exemplo «carteira». Exportar Skill cria um ficheiro que ensina estes nomes a uma IA (Claude ou outra compatível com Agent Skills). A skill não leva dados da casa. Depois de atualizares a app, exporta-a de novo para ela conhecer as novidades.

**As contas não batem certo: como envio os dados para serem analisados?**
Na Ajuda, em SmollSpeak, toca em Guardar Relatório e envia o ficheiro a quem o vai analisar, por exemplo com o extrato do banco. O relatório diz a versão da app e explica cada campo, por isso continua a perceber-se mais tarde. Leva pessoas, contas, cartões, regras e movimentos; ficam de fora chaves, PIN, palavras-passe, números de cartão, sincronização, crianças, refeições e saúde. Se quem o recebe não precisa dos nomes, marca «Trocar Nomes por Códigos» antes de guardar: valores e datas ficam. Só quem gere as configurações vê este botão.

**Enviaram-me um ficheiro de acertos: o que faz?**
Traz as correções que alguém, ou uma IA, preparou a partir do teu relatório. Na Ajuda, em SmollSpeak, toca em Abrir Ficheiro de Acertos. A app mostra cada correção com o que está agora e como vai ficar, e quanto mudam os saldos. Não mexe em nada até tocares no botão para as fazer, e é tudo ou nada: se uma já não servir, porque o movimento mudou depois do relatório, não se faz nenhuma. O mesmo ficheiro não entra duas vezes. Desfazer fica no mesmo sítio até aplicares outro ficheiro, no telemóvel onde o aplicaste. Só administradores e gestores que veem as finanças têm este botão.

## Atualizações

**Como atualizo a app sem ligar à internet?**
Descarrega o ficheiro novo (.apk) noutro sítio, passa-o para o telemóvel e escolhe-o em Configurações → Atualizações da App → Atualizar a App Manualmente. A app compara versões, diz-te se podes sobrepor ou se deves fazer uma cópia e restaurar, e abre o instalador do Android. Os teus dados ficam.

**Posso sobrepor uma atualização ou tenho de fazer uma cópia e restaurar?**
Em Configurações → Atualizações da App → Atualizar a App Manualmente, a app diz-te se o ficheiro serve. Em regra instala-se por cima; só quando a tua versão é muito antiga, ou ao saltar várias versões principais, é melhor copiar e restaurar. Em qualquer caso, a app converte sozinha os dados antigos para a nova arquitetura e guarda antes uma cópia de segurança.

## Começar

**Existe um assistente de primeira configuração?**
Sim. Numa instalação nova a app abre um assistente curto: língua e moeda, exemplos ou começar vazio, o teu nome e as outras pessoas da casa, onde ficam os dados (só no telemóvel, sincronizado ou 100 % offline), um primeiro passo e um tutorial básico. Podes saltar e revê-lo quando quiseres em Ajuda → Assistente de Configuração. Se a app fechar a meio, o assistente volta a abrir até o terminares ou saltares.

**O que é o cartão Primeiros Passos no Início?**
Depois do assistente de configuração, o Início mostra três passos: lançar um movimento, criar a lista de compras e juntar um contrato ou conta. Cada um abre o ecrã certo, fica marcado quando feito e o cartão desaparece quando os três estiverem concluídos. Ocultar remove-o mais cedo. No Modo Simples, o passo do contrato fica de fora.

**O que é o Modo Simples?**
Um modo opcional que deixa o Início e a barra de baixo só com Entradas e Saídas, Listas, Despensa e Finanças, mais os alertas, as Configurações e a Ajuda. Contas e Cartões, Dízimos, Contratos, Planeamentos e os cartões extra do Início ficam apenas arrumados, não apagados: os dados continuam a sincronizar, os formulários funcionam e um alerta ou ligação ainda os abre. Escolhe-se no assistente ou nas Configurações. Mostrar Tudo no Início desliga-o.

**Posso usar a SmollSpenda no navegador?**
Sim. A versão online está em ismaelmatoso.github.io/smollspenda-app e complementa a app do telemóvel: serve para experimentar, para enviar dados do computador para o servidor da casa ou para explicar a app a alguém. Na primeira visita escolhes o idioma (vem já o do navegador) e uma de três entradas: Primeira Vez (explicação curta), Modo Demo (família inventada para treinar) ou Já Uso a SmollSpenda. O idioma muda-se a qualquer momento no botão 🌐. Os dados ficam só nesse navegador, por isso guarda uma cópia de segurança (Configurações, Dados). Online não aparece o que precisa da app Android: bloqueio por impressão digital, alertas com a app fechada, atualizações, Modo Offline e ligação a Google Drive, OneDrive e Dropbox; a sincronização funciona com servidores WebDAV ou S3 que permitam o site (CORS). Também serve para abrir uma Visita Só Leitura que te enviaram.

**Posso experimentar a app sem os meus dados?**
Sim, na versão online: Modo Demo. Abre uma casa à parte com uma família inventada, meses de movimentos, contratos, um plano de poupança e planos de refeições e de dieta. Serve para treinar ou para explicar a app a alguém. Não sincroniza, não usa IA e a tua casa fica intacta. Repor Demo cria dados novos; Sair do Modo Demo volta à tua casa. Também está em Configurações, Versão Online.

## Palavras Usadas na App

**O que é um mealheiro?**
Um envelope dentro de uma conta para pôr dinheiro de parte para um objetivo, como férias ou impostos. O dinheiro fica na conta; o mealheiro só o marca como reservado, por isso nunca conta como receita nem despesa.

**O que é a linha d'água?**
O nível de onde o teu dinheiro parte: o que as contas tinham antes do primeiro movimento. A estimativa do que sobra é a linha d'água mais o fluxo desde então (receitas menos despesas). Os mealheiros e a linha d'água ficam fora das receitas e despesas.

**O que quer dizer Recorrentes por Lançar?**
Movimentos que se repetem todos os meses, como a renda, subscrições ou a transferência mensal de um plano. Todos os meses ficam à espera para ajustares o dia e o valor e depois os lançares como movimentos reais.

## Ecrã Ocupado e Dicas

**Porque é que o ecrã escurece e o que faz o ícone no topo?**
Quando uma ação demora (sincronizar, restaurar, ler um talão ou extrato), o ecrã escurece e mostra um indicador para bloquear toques por engano; volta ao normal sozinho no fim, ou ao fim de 45 s com um aviso. Um segundo toque no mesmo botão em menos de meio segundo é ignorado. Se mantiveres o dedo num botão, aparece o nome da função. O ícone no topo só aparece quando há algo a saber: ↻ a trabalhar, ⏸ destino em espera, ! falha; toca para abrir as definições de sincronização. Quando há versão nova, o alerta no Início tem o botão Atualizar Já; enquanto a atualização descarrega, o ecrã escurece e diz “A atualizar…” até abrir o instalador do Android. Toca no ícone para ver que destino falhou e porquê; abre depois os destinos de sincronização em Configurações.

## Aparência

**Como escolho a data de hoje rapidamente?**
Toca em qualquer campo de data: abre um calendário com o botão «Hoje». Tocas nele e a data fica a de hoje; «Limpar» esvazia o campo e «Cancelar» (ou o botão Voltar) fecha sem mudar nada. No formulário de movimentos, «Hoje» também muda para o mês atual.

**O tamanho da letra segue o do telemóvel?**
Sim, até escolheres outro. Em Configurações › Aparência › Tamanho do Texto, «Do Sistema» (a opção por defeito) acompanha o tamanho de letra definido no telemóvel; escolher um dos tamanhos fixa esse tamanho, seja qual for o do telemóvel. Para voltar a seguir o telemóvel, toca outra vez em «Do Sistema». Se um título for comprido, passa para duas linhas em vez de aparecer cortado.

**Posso ter só ícones ou só texto nos botões?**
Misto junta ícone e texto. Só Ícones esconde o texto onde o ícone chega para perceber (mantém o dedo no botão para ver o nome). Só Texto tira também os emojis à frente das palavras. O estilo dos ícones segue o tema. Sim. Em Configurações › Aparência › Ícones escolhe Só Texto, Misto ou Só Ícones. Em Só Ícones fica só o ícone; mantêm o texto o botão principal de cada ecrã (o que conclui a tarefa, mais vistoso), as confirmações, os separadores e filtros e os botões que mostram um valor; mantém o dedo em qualquer botão para ver o que faz. Cada tema tem o seu traço: Cyberpunk fino e com brilho, Kawaii grosso e redondo, Fantasia e Clean equilibrados. Os cartões do Início têm imagens próprias em cada tema (Clean clássico, Cyberpunk tecnológico com néon, Kawaii fofo numa bolha, Fantasia mágico); em Só Texto mantêm o emoji.

**Como mudo o ícone da app? Posso combinar temas e ícones?**
Em Configurações → Aparência, no fim da lista de temas, está “Ícone da App”. Liga “Mudar o Ícone com o Tema” para o ícone acompanhar o tema, ou desliga e escolhe um ícone qualquer na lista (mix and match: por exemplo o tema Cyberpunk com o ícone Base). Cada ícone tem versão clara e escura: em “Versão”, a Automática usa a clara no modo claro e a escura nos modos escuro e OLED (ou força uma delas). A pré-visualização mostra a app e o ecrã inicial. No Android o ícone do ecrã inicial muda mesmo; no iPhone e na versão web muda só dentro da app e no separador do navegador. É uma opção deste telemóvel. Cada ícone tem versão clara e escura: na Automática, o modo claro usa a clara e os modos escuro e OLED usam a escura. Podes combinar qualquer tema com qualquer ícone. No Android o ícone do ecrã inicial também muda (quando sais da app, para nunca fechar o ecrã aberto); no iPhone e na versão web muda só dentro da app e no separador do navegador. _(na app há um esquema)_

**Posso ler talões noutro idioma?**
Sim. A leitura local reconhece talões em português, inglês, espanhol, francês, alemão, italiano, neerlandês, ucraniano e russo, seja qual for o idioma da app. Noutro idioma (chinês, hindi, árabe, polaco, turco…) a app deteta-o pelo texto, avisa e deixa-te confirmar o idioma; com a IA ligada, ela lê o talão em qualquer idioma. Numa fotografia sem IA o texto não é lido: só PDF ou texto colado.

**Como ensino palavras de outro idioma?**
Ao ler um talão, escolhe a rubrica de uma linha: a app guarda a palavra mais característica dessa linha para o idioma do talão e reconhece-a da próxima vez. Em Configurações → Funções Inteligentes → Talões → «Palavras dos Talões» vês, juntas ou removes palavras por idioma. As tuas palavras passam à frente das de origem e são partilhadas com a casa.

**Em que idiomas está a app e como mudo?**
Português (Portugal), English (US), Español (España), Français, Deutsch, Italiano, Українська, Русский e Nederlands. Na primeira abertura a app usa o idioma do telemóvel; se não for um destes, usa inglês. Para mudar: Aparência → Idioma. A app recarrega e os dados mantêm-se. Os nomes que já guardaste (rubricas, listas, itens) não são traduzidos: são teus.

**O que acontece aos meus dados e planos se mudar de idioma?**
Nada se perde: só muda a língua do ecrã. O que escreveste (nomes de listas, produtos, planos, contas, notas) fica exatamente como o escreveste. Os nomes que a app traz de origem (rubricas, receitas, ingredientes, horários das refeições) e os textos que ela gera, como “Plano: Férias” nas transferências automáticas ou o nome por omissão de um plano de refeições ou de dieta, passam a aparecer na nova língua. Os lançamentos já registados são histórico e não se reescrevem. Valores, datas e moeda não mudam, só a forma de os mostrar. Em casa, cada pessoa pode usar a sua língua no seu telemóvel: ninguém altera nem traduz os dados da outra.

**Como mudo o país usado nas receitas e na IA?**
Em Configurações → Aparência → País. Por defeito segue o idioma (inglês → Estados Unidos, português → Portugal, etc.). Escolhe o país onde vives: a app recarrega e os teus dados não são tocados. Também podes voltar a “Automático”.

**Como mudo a moeda (€, $, £, ¥, ₴, ₽, R$, Kz, CA$, A$, CHF, MX$, AR$, ₲)?**
Em Aparência → Moeda (ou no assistente inicial). Muda só o símbolo e a formatação; os valores não são convertidos. A escolha é deste telemóvel.

**A aparência é igual para todos na casa?**
A aparência é deste dispositivo: cada pessoa da casa escolhe a sua. Aplica-se a todo o ecrã. Fica guardado só neste dispositivo. As cores com significado mantêm-se em todos os temas: verde entradas, vermelho gastos, azul para mealheiros, amarelo de mealheiros.

## Estado do Projeto

**🐞 Duas Rotações de Chave em Simultâneo**
Se dois administradores rodarem a chave da família exatamente ao mesmo tempo, a lista de membros pode ficar diferente entre telemóveis. É raro; faz uma rotação de cada vez e confirma a lista de membros depois.

**🐞 Aprovar Convites Só no Telemóvel de Origem**
Se esse telemóvel estiver desligado ou perdido, outro administrador ainda não consegue aprovar o pedido. Cria um novo convite a partir de outro telemóvel de administrador.

**🛠 Lembretes da Família para Quem Só Tem Listas**
Planeado: quem só usa as Listas passará a ver no Início os lembretes da família, mesmo sem a agenda.

**🛠 Canal de Atualizações Beta (Opcional)**
Planeado, depois da versão 1: receber versões de teste apenas se quiseres.

**🛠 Revisão das Traduções por Falantes Nativos**
Planeado: falantes nativos vão rever as 9 línguas antes da versão 1. Se encontrares um erro de tradução, diz-nos.
