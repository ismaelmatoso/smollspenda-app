# Arte de terceiros

🌐 [English](THIRD_PARTY.md) · **Português**

## Phosphor Icons

As imagens dos cartões do Início (`src/modules/home-art.js`, peso duotone) vêm do [Phosphor Icons](https://phosphoricons.com), de Helena Zhang e Tobias Fried, usadas ao abrigo da Licença MIT (texto original em inglês):

```
MIT License

Copyright (c) 2020 Phosphor Icons

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

Os traçados são usados sem alterações; a cor, a profundidade, o brilho e a bolha do Kawaii são aplicados pelo CSS da app. Os ícones dos botões (`src/modules/ui-icons.js`) são desenhos próprios da app.

## Bibliotecas de QR (dentro da app, `www/vendor`)

Servem para mostrar e ler códigos QR (entrar numa casa em pessoa, Leitor de Talões, autenticador, listas partilhadas). Copiadas do npm sem alterações; o `tools/build.py` recusa compilar se um byte mudar (SHA-256 em `VENDOR`). A página do Leitor de Talões carrega os mesmos ficheiros do jsDelivr com um hash `integrity` fixo.

- **jsQR 1.4.0**, de Cosmo Wolfe — descodificador de QR, Apache License 2.0. Texto completo: [`www/vendor/jsQR.LICENSE.txt`](../www/vendor/jsQR.LICENSE.txt).
- **qrcode-generator 1.4.4**, de Kazuhiko Arase — gerador de QR, licença MIT (aviso mantido no topo de `www/vendor/qrcode.js`): Copyright (c) 2009 Kazuhiko Arase. "QR Code" é marca registada da DENSO WAVE INCORPORATED.
