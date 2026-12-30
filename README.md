<p align="center">
  <img src="docs/images/cover.png" alt="YOUS Bible App" width="100%">
</p>

<p align="center"><b>English</b> · <a href="README.it.md">Italiano</a></p>

<p align="center">
  <a href="https://bibleapp.yousmilano.com"><img src="https://img.shields.io/badge/Live-bibleapp.yousmilano.com-D9F21C?style=for-the-badge&labelColor=0B0D10" alt="bibleapp.yousmilano.com"></a>
</p>
<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-0B0D10" alt="Next.js 16">
  <img src="https://img.shields.io/badge/TypeScript-3178C6" alt="TypeScript">
  <img src="https://img.shields.io/badge/Supabase-Postgres-3ECF8E" alt="Supabase Postgres">
  <img src="https://img.shields.io/badge/Tailwind-4-06B6D4" alt="Tailwind 4">
  <img src="https://img.shields.io/badge/PWA-iPhone_%2B_Android-FF2E88" alt="PWA">
</p>

# YOUS Bible App

The app young people at **YOUS Milano**, a church in Milan, use to read the Bible every day with their small group. Pick a plan, read, share a thought and fill a passport with stamps. It is live and used by real people.

> This is the project **showcase**: screenshots, technical choices and a few code excerpts. The full source is private because the app is in use.

## My role

I conceived the project and led it from the first idea to launch: product rules, design direction, content, testing, release and improvements after launch.

## Screenshots

| Today | Daily reading | Bible reader |
|:---:|:---:|:---:|
| <img src="docs/images/oggi.jpg" alt="Today page" width="250"> | <img src="docs/images/giorno.jpg" alt="Daily reading with comments" width="250"> | <img src="docs/images/bibbia.jpg" alt="Bible reader" width="250"> |
| **Passport** | **Plans** | **Leader panel** |
| <img src="docs/images/passaporto.jpg" alt="Passport with stamps" width="250"> | <img src="docs/images/piani.jpg" alt="Current plans" width="250"> | <img src="docs/images/pannello.jpg" alt="Leader panel" width="250"> |

On desktop:

<img src="docs/images/lettore.jpg" alt="Desktop reader with the book overview" width="100%">

<sub>People and groups in the screenshots are made up. Bible text: Riveduta 1927. The app is available in Italian and English.</sub>

## Features

| | |
|---|---|
| **Reading plans** | With the whole group, in pairs or alone |
| **Full Bible** | Italian and English, side-by-side versions, notes, highlights and original languages |
| **Study** | An overview of every book and an outline of its chapters |
| **Comments** | Thoughts and replies under each reading, with reporting and moderation |
| **Passport** | One stamp per finished plan and 100 achievements |
| **Notifications** | Reminders at the time you choose, never at night |
| **Panel** | People, groups and reports, with separate permissions for leaders, supervisors and admins |

## How it works

```mermaid
flowchart LR
  A["Phone or computer<br/>PWA"] --> B["Next.js<br/>server on Vercel"]
  B --> C[("Postgres<br/>Supabase")]
  C --> D["Row level security"]
  B --> E["Push notifications"]
```

- **Permissions live in the database.** Every table has row level rules: even if a page got it wrong, the database would not hand over someone else's data.
- **Minimal data.** No email needed to sign in. Notes and highlights are visible only to their author, not even to admins.
- **Graceful failure.** If the database does not answer, the app stops waiting after 8 seconds and offers a retry without signing anyone out.
- **Automated checks.** Over 400 checks on database rules and over 100 code tests.
- **No app store.** It opens in the browser and can be added to the Home screen.

## Code excerpts

| File | What it shows |
|---|---|
| [`verse-marks.sql`](code/verse-marks.sql) | Personal notes table with its permissions |
| [`verse-marks.test.sql`](code/verse-marks.test.sql) | Tests proving nobody else can read them |
| [`timeout.ts`](code/timeout.ts) | A time limit on every request |
| [`in-blocks.ts`](code/in-blocks.ts) | Paged reads beyond the 1000-row limit |
| [`in-blocks.test.ts`](code/in-blocks.test.ts) | Tests for the file above |

They are here to be read: they do not run the app on their own. Comments are in Italian.

## Rights

All rights reserved: feel free to look, please do not reuse. See [LICENSE](LICENSE).
The YOUS name and logo belong to YOUS Milano.
