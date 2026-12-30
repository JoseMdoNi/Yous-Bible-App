<p align="center">
  <img src="docs/images/cover.png" alt="YOUS Bible App" width="100%">
</p>

<p align="center"><a href="README.md">English</a> · <b>Italiano</b></p>

<p align="center">
  <a href="https://bibleapp.yousmilano.com"><img src="https://img.shields.io/badge/Online-bibleapp.yousmilano.com-D9F21C?style=for-the-badge&labelColor=0B0D10" alt="bibleapp.yousmilano.com"></a>
</p>
<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-0B0D10" alt="Next.js 16">
  <img src="https://img.shields.io/badge/TypeScript-3178C6" alt="TypeScript">
  <img src="https://img.shields.io/badge/Supabase-Postgres-3ECF8E" alt="Supabase Postgres">
  <img src="https://img.shields.io/badge/Tailwind-4-06B6D4" alt="Tailwind 4">
  <img src="https://img.shields.io/badge/PWA-iPhone_%2B_Android-FF2E88" alt="PWA">
</p>

# YOUS Bible App

L'app con cui i giovani di **YOUS Milano**, una chiesa di Milano, leggono la Bibbia ogni giorno insieme al proprio gruppo. Si sceglie un piano, si legge, ci si scambia un pensiero e si riempie un passaporto di timbri. È online e usata da persone vere.

> Questa è la **vetrina** del progetto: immagini, scelte tecniche e qualche estratto di codice. Il codice completo è privato, perché l'app è in uso.

## Il mio ruolo

Ho ideato il progetto e l'ho guidato dalla prima idea alla pubblicazione: regole del prodotto, direzione grafica, contenuti, prove, lancio e miglioramenti dopo il lancio.

## Come si vede

| Oggi | La lettura del giorno | La Bibbia |
|:---:|:---:|:---:|
| <img src="docs/images/oggi.jpg" alt="Pagina Oggi" width="250"> | <img src="docs/images/giorno.jpg" alt="Lettura del giorno con i commenti" width="250"> | <img src="docs/images/bibbia.jpg" alt="Lettore della Bibbia" width="250"> |
| **Il passaporto** | **I piani** | **Il pannello** |
| <img src="docs/images/passaporto.jpg" alt="Passaporto con i timbri" width="250"> | <img src="docs/images/piani.jpg" alt="Piani in corso" width="250"> | <img src="docs/images/pannello.jpg" alt="Pannello dei leader" width="250"> |

Su computer:

<img src="docs/images/lettore.jpg" alt="Lettore su computer con la panoramica del libro" width="100%">

<sub>Persone e gruppi nelle immagini sono inventati. Testo biblico: Riveduta 1927.</sub>

## Cosa sa fare

| | |
|---|---|
| **Piani di lettura** | Con tutto il gruppo, in due o da soli |
| **Bibbia intera** | In italiano e in inglese, con confronto tra versioni, note, sottolineature e testo originale |
| **Studio** | Panoramica di ogni libro e schema dei capitoli |
| **Commenti** | Pensieri e risposte sotto la lettura, con segnalazioni e moderazione |
| **Passaporto** | Un timbro per ogni piano finito e 100 obiettivi |
| **Notifiche** | Promemoria all'ora scelta, mai di notte |
| **Pannello** | Persone, gruppi e report, con permessi diversi per leader, supervisori e admin |

## Com'è fatta

```mermaid
flowchart LR
  A["Telefono o computer<br/>PWA"] --> B["Next.js<br/>server su Vercel"]
  B --> C[("Postgres<br/>Supabase")]
  C --> D["Permessi riga per riga"]
  B --> E["Notifiche push"]
```

- **Permessi nel database.** Ogni tabella ha regole riga per riga: anche se una pagina sbagliasse, il database non darebbe i dati di un altro.
- **Dati al minimo.** Niente email per entrare. Note e sottolineature le vede solo chi le scrive, nemmeno l'admin.
- **Se qualcosa si ferma.** Quando il database non risponde, l'app smette di aspettare dopo 8 secondi e mostra "Riprova" senza far uscire nessuno.
- **Prove automatiche.** Più di 400 controlli sulle regole del database e più di 100 test sul codice.
- **Niente store.** Si apre dal browser e si aggiunge alla schermata Home.

## Estratti di codice

| File | Cosa mostra |
|---|---|
| [`verse-marks.sql`](code/verse-marks.sql) | Tabella delle note personali con i suoi permessi |
| [`verse-marks.test.sql`](code/verse-marks.test.sql) | Le prove che nessun altro possa leggerle |
| [`timeout.ts`](code/timeout.ts) | Tempo massimo per ogni richiesta |
| [`in-blocks.ts`](code/in-blocks.ts) | Lettura a blocchi oltre il limite di 1000 righe |
| [`in-blocks.test.ts`](code/in-blocks.test.ts) | I test del file qui sopra |

Sono estratti da leggere: da soli non fanno partire l'app.

## Diritti

Tutti i diritti riservati: si può guardare, non riutilizzare. Vedi [LICENSE](LICENSE).
Nome e logo YOUS appartengono a YOUS Milano.
