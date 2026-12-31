# Trabalhar no SmollSpenda com eficiência

Prioridades, por esta ordem: **qualidade, depois esforço (ler menos), depois tempo**. Esperar mais por um teste é aceitável; voltar a ler o código todo para perceber em que ponto está, não.

## Para quem é a app

Muitos pedidos vêm da realidade de uma família, mas a SmollSpenda é para qualquer casa, em todas as línguas e países que suporta, e em qualquer nível de detalhe e de à-vontade com tecnologia:
- **Níveis:** quem só regista entradas e saídas (e talvez mealheiros) nunca tem de dizer como pagou, onde está o dinheiro físico ou o que é uma coluna de extrato. As ferramentas de detalhe (locais do dinheiro, formas de pagamento, impostos, dízimo, extratos) são opcionais: desligadas, escondidas ou reduzidas a um botão até a pessoa as usar, e até lá não guardam nada.
- **Culturas:** nada de nomes de bancos, lojas, impostos ou reguladores de um país nos textos das outras línguas; a moeda vem da casa (`CUR`, `CEM`), nunca um € fixo; datas, números, formatos de extrato e textos cobrem as 9 línguas e 20 regiões. Ferramentas de um país ligam-se por defeito pela região (ex.: `irsOn()`).
- Quando uma mudança parece presa a uma família ou a um país, generaliza-se, ou condiciona-se à região ou ao uso, antes de publicar.

## Em que ponto está (um ecrã)

```
node tools/roadmap.cjs --brief
```

Versão, o que está por fazer para o dono e para o desenvolvimento, e todas as etiquetas `TODO(área)` / `FIXME(área)` no código. Cada sessão começa aqui, em vez de ler código.

- `docs/roadmap.json` é a fonte única da checklist do dono (`docs/PUBLIC_BETA_CHECKLIST*.md`) e do backlog de desenvolvimento (`docs/TODO*.md`). Edita o JSON e corre `node tools/roadmap.cjs`; o `npm test` falha se os ficheiros gerados estiverem desatualizados.
- Tudo o que precisa do dono (contas, chaves, lojas, decisões) é um ponto com `who: owner` — nunca escondido num relatório. Um ponto com `kind: ok` é uma autorização: quando é marcado, o desenvolvimento age.
- Deixar algo por acabar no código: uma linha `TODO(área): o quê` (ou `FIXME(área): o quê` quando hoje está errado). O índice apanha-a.

## Encontrar código sem o ler

- `grep -n "function nome\|nome=" src/base.html src/modules/*.js` e depois ler só essas linhas (`sed -n 'A,Bp'`).
- Os registos de hooks em `src/base.html` (`ALH`, `RH`, `SYU`, `SYH`…) são os pontos de extensão; `tests/t_overrides.cjs` falha se um módulo reatribuir ou voltar a declarar uma função.
- Dados que sincronizam: `tests/sync_keys.json` (cada chave tem uma classe). Secções de restauro: `src/modules/section-backup.js` (`SBD`).

## Alterar

| Tarefa | Ferramenta |
|---|---|
| Textos em 9 idiomas | um ficheiro JSON → `python3 tools/i18n_add.py ficheiro.json` (plurais `.few`/`.many` só em uk e ru) |
| Compilar | `python3 tools/build.py` (uma vez por lote; nunca durante os testes de interface) |
| Ajuda e tutorial | a entrada da FAQ vai com a funcionalidade; `node tools/gen_tutorial.js` |
| Nomes de ecrãs e botões (SmollSpeak) | depois de compilar algo que os junte ou mude: `node tools/speak.cjs --since v0.NN` ([SMOLLSPEAK.pt.md](SMOLLSPEAK.pt.md)) |
| Capturas de ecrã | `node tools/shots.cjs` (`LANGX=<idioma>` para um só idioma) |
| Atualizar a partir de uma instalação antiga | `node tools/upgrade_check.cjs <www/index.html antigo>` |

Uma funcionalidade só está pronta quando: funciona nos 9 idiomas (maiúsculas nas etiquetas), FAQ/tutorial atualizados, um teste que falharia sem ela, documentação que a refere atualizada, nenhum `catch` silencioso novo.

## Testar

1. O teste do que mudou (segundos).
2. `npm test` (camada nativa e verificações de código, cerca de um minuto).
3. `npm run test:ui` uma vez no fim de cada lote (cerca de 5 minutos); cobertura (`node tools/coverage_all.cjs`) antes de uma versão.
4. Mudanças sensíveis (chaves, membros, sincronização): uma segunda revisão independente com scripts de prova antes de publicar.

## Lotes grandes: pontos de controlo

Um pedido com muitas partes é dividido em blocos, para que ficar sem tokens nunca perca trabalho.

1. Trabalhar num ramo `wip/<nome>` (os workflows só reagem a `main` e a tags, por isso nada é compilado nem publicado a partir dele).
2. Manter `docs/WIP.md` nesse ramo: objetivo, blocos feitos, blocos pendentes, próximo passo, como retomar (modelo abaixo).
3. Depois de cada bloco: testes verdes, commit, enviar o ramo, marcar o bloco em `docs/WIP.md`. Sem subir versão, sem APK.
4. Uma sessão nova começa por ler `docs/WIP.md` (`git fetch && git checkout wip/<nome>`) e continua no próximo passo.
5. No fim: integrar no `main`, apagar `docs/WIP.md` e o ramo, subir o `VERSION` uma vez, correr os testes completos, enviar uma só vez. Um pedido, uma versão.

```
# WIP: <nome>
Objetivo: <o que o dono pediu, numa linha>
- [x] 1. <bloco> (commit abc123)
- [ ] 2. <bloco>
Próximo passo: <exatamente o que fazer primeiro>
Retomar: git fetch && git checkout wip/<nome>; node tools/roadmap.cjs --brief
```

`docs/WIP.md` nunca existe no `main`.

## Publicar

1. Subir o `VERSION` (em cada envio; minor para funcionalidades, patch para correções), compilar, commit.
2. Enviar e depois **verificar a compilação**: `gh run list -R ismaelmatoso/smollspenda -L 3`. Um envio só está acabado quando o workflow do APK está verde e a release existe. (A v0.48–v0.50 não geraram APK porque ninguém olhou.)
3. Nunca enviar por engano o histórico reescrito por cima do `main`: trabalhar num clone novo do `main`.
