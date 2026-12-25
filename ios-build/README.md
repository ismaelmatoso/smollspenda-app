# iPhone and iPad build

What is needed to pack the online version of SmollSpenda as an app for iPhone and iPad (iOS/iPadOS 16 or later), with [Capacitor](https://capacitorjs.com).

- **Actions → Build iOS (Unsigned IPA) → Run workflow** makes the `.ipa`. It is unsigned: each person signs it with their own Apple ID when installing it (Sideloadly, iloader or SideStore).
- `ios-src/`: the Swift files, icon, opening picture and permission texts that go on top of Capacitor's template. `scripts/`: puts them in place.
- This folder is copied from the development repository by `tools/ios_public.cjs`; changes made here are replaced at the next version. Licence: AGPL-3.0, as the rest.
