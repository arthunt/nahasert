# Nahasert

Taavi Pallase auto sadulsepatöökoja staatiline, mobiilne ja
otsingumootorisõbralik veebileht.

- Avalik domeen: <https://www.nahasert.ee>
- Tehnoloogia: semantiline HTML, TypeScript, CSS ja Vite
- Tootmisbranch: `main`
- Buildikäsk: `npm run build`
- Väljundkaust: `dist`

## Kohalik arendus

```bash
npm install
npm run dev
```

Täielik buildi ja sisufaktide kontroll:

```bash
npm run verify
```

Kontroll kinnitab muu hulgas, et buildis on õige telefon, e-post,
käibemaksuga tunnihind, juriidilised andmed, canonical ja `AutoRepair`
struktureeritud andmed.

## Sisu põhimõtted

- Taavi räägib veebis esimeses isikus.
- Stock- ega AI-fotosid ei kasutata päris töö tõendina.
- Tööfotod avaldatakse ainult kliendi nõusolekul.
- Teenuselehed lisatakse alles siis, kui vastava teenuse kohta on piisavalt
  päris sisu ja vähemalt üks korralik juhtum.
- Turvapadjasüsteemi diagnostikat ega veakoodide lugemist Nahasert ei paku.

## Avaldamine

Repo on ühendatud Verceli projektiga. Tootmine peab alati tulema
`origin/main`-ist; harud ja pull request'id on eelvaateks.

Verceli tasuta Hobby-plaani tingimused lubavad ainult isiklikku ja
mitteärilist kasutust. Praegune Verceli lahendus on ajutine valideerimisetapp;
enne ärilise veebilehe püsivat kasutust tuleb valida nõuetele vastav plaan või
viia staatiline build teisele majutusplatvormile.
