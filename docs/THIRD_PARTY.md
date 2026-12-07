# Third-party artwork

🌐 **English** · [Português](THIRD_PARTY.pt.md)

## Phosphor Icons

The pictures on the Home cards (`src/modules/home-art.js`, duotone weight) come from [Phosphor Icons](https://phosphoricons.com) by Helena Zhang and Tobias Fried, used under the MIT License:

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

The paths are used unchanged; colour, depth, glow and the Kawaii bubble are applied by the app's CSS. The button icons (`src/modules/ui-icons.js`) are the app's own drawings.

## QR libraries (shipped inside the app, `www/vendor`)

Used to show and read QR codes (joining a household in person, the Receipt Reader, authenticator, shared lists). Taken unchanged from npm; `tools/build.py` refuses to build if a byte differs (SHA-256 in `VENDOR`). The Receipt Reader page loads the same files from jsDelivr with a pinned `integrity` hash.

- **jsQR 1.4.0** by Cosmo Wolfe — QR decoder, Apache License 2.0. Full text: [`www/vendor/jsQR.LICENSE.txt`](../www/vendor/jsQR.LICENSE.txt).
- **qrcode-generator 1.4.4** by Kazuhiko Arase — QR encoder, MIT License (notice kept at the top of `www/vendor/qrcode.js`): Copyright (c) 2009 Kazuhiko Arase. "QR Code" is a registered trademark of DENSO WAVE INCORPORATED.
