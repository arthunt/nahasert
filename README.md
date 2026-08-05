# Nahasert

Nahaserti veebilehe lähtekood.

## Kohalik arendus

```bash
npm install
npm run dev
```

Tootmisbuildi kontroll:

```bash
npm run build
```

## Avaldamine

Repo on ette valmistatud Verceli Git-integratsiooniks:

- pärast GitHub Appi repoõiguse aktiveerimist käivitab iga push `main`-harusse
  tootmisbuildi ja avaldamise;
- teiste harude ning pull request'ide push'id loovad seejärel eelvaate;
- buildikäsk on `npm run build` ja väljundkaust `dist`.

Praegune tootmisaadress on <https://nahasert.vercel.app>.

Verceli tasuta Hobby-plaan on lubatud ainult isiklikuks ja mitteäriliseks
kasutuseks. Ärilise veebilehe korral tuleb kasutada sobivat tasulist plaani või
teist majutusteenust.
