# Musikskolan

Musikskolan låter barn i åk 1–6 spela trummor, piano och gitarr, mixa färdiga slingor och
bygga egna låtar direkt i webbläsaren. Den har också korta lektioner, notläsning och
gehörsträning. Allt ljud skapas i webbläsaren med Tone.js, och det behövs inget konto.

**Spela:** https://musiken.skolappar.org · En del av [Skolappar](https://www.skolappar.org) – pedagogiska appar av föräldrar · öppen källkod (MIT)

![Musikskolan](public/kort.png)

Körs fristående.

## Vad du kan göra

- **Trumrummet**: bygg ett beat i ett rutnät med 8 trumljud × 16 steg och tre tempon
  (lugn, normal, snabb). Beatet kan sparas.
- **Pianoparken**: spela Do–Do på ett färgkodat piano, spara melodin eller spela *Rytm Hero*.
- **Gitarrgläntan**: spela fritt på strängarna eller spela *Gitarr Hero*.
- **Mixerstudion**: välj en slinga per spår (trummor, bas, melodi, effekter), mixa volymen
  och spara mixen.
- **Låtbyggaren**: lägg ihop delar som intro, vers, refräng, brygga och slut (upp till 10),
  välj tempo, spela upp och spara.
- **Mitt Rum**: dina sparade låtar, stjärnor och märken.
- **Dagens lektion**: åtta korta lektioner, från höga och låga toner till hela skalan,
  med stjärnor och en räknare för dagar i rad.
- **Notskolan**: läs noter på notraderna i fyra nivåer.
- **Gehörslabbet**: högt eller lågt, samma eller olika, och gissa den hemliga tonen.

## Kom igång

```bash
npm install
npm run dev        # utvecklingsserver
npm run build      # produktionsbygge till dist/
npm run build:dev  # bygge i utvecklingsläge
npm run preview    # förhandsgranska bygget
npm run lint       # eslint
```

Docker-bygget använder Node 22.

## Docker

```bash
docker build -t musikskolan .
docker run --rm -p 8080:8080 musikskolan
```

Bygget serveras av nginx med `deploy/nginx.conf`.

## Integritet

- Inget konto, ingen inloggning, inga kakor och ingen analys.
- Inga anrop till externa servrar. Allt ljud syntetiseras lokalt med Tone.js.
- Typsnittet Fredoka följer med appen (`public/fonts/`). Nunito ligger också med som reserv.
- Det enda som sparas finns i `localStorage`:
  - `musicmaker-progress`: stjärnor, märken och sparade låtar
  - `musikskolan-lessons`: klara lektioner och antal dagar i rad

  Rensa webbläsardata så är det borta.

## Struktur

```
index.html                startskärm, metadata
src/
  App.tsx                 routes för alla rum
  pages/                  ett rum per sida (DrumRoom, PianoPark, GuitarGlade,
                          MixerStudio, SongBuilder, MyRoom, Lessons, NoteSchool, EarTraining)
  components/music/       piano, gitarr, trumpad, beatrutnät, rytmspel, mixerspår
  components/learn/       notrader, quizmotor och övningssida
  hooks/useAudio.ts       alla ljud via Tone.js
  hooks/useGameProgress.ts  stjärnor, märken, sparade låtar (localStorage)
  lib/quiz.ts             frågegenerator för lektioner, noter och gehör
  lib/lessons.ts          dagens lektioner och räknaren för dagar i rad
deploy/nginx.conf         nginx-konfiguration för containern
```

## Licens

MIT – se [LICENSE](LICENSE).

## Play it

**https://musikskolan.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/b0d6e9f0-7a41-4ac9-9e37-c98950be4c89

> Jamma i trumrummet, pianoparken eller mixerstudion – eller bygg en hel låt. Allt ljud skapas i webbläsaren, så Musikskolan fungerar utan nät, utan konto och utan spårning.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
