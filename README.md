# Caipirinha

A phone web app for learning Brazilian Portuguese (São Paulo) by ear. It's for English speakers.

- 110 audio lessons of about 8 minutes, with each Portuguese word lighting up as it's spoken. The lesson stops when it's your turn, with a button to skip to the answer
- 23 songs, each with its place in the course: 34 lessons that teach their words in new sentences, what the song is about, what to listen for, and every new word with sound. The lyrics themselves aren't in the app; each song links to them
- 1,597 key words, each with its own sound clip, plus word flashcards
- Levels marked in the lesson list (estimates): A1 after Lesson 40, A2 after 70, B1 after 110, and B1+ after all the songs. Each one adds a caipirinha at the top of the app
- 45 conjugation cards for 19 tenses: AR, ER and IR verbs, and the irregular ones
- 137 quizzes in the course, and 34 more for the songs: 10 questions per lesson, a 20-question review every 5 lessons, a 50-question test every 25, and a final test
- An intake quiz of up to 154 questions that finds your level and greys out what you know
- Lessons can be saved to the phone and played offline
- My spot on Home: set your lesson and quiz by hand, or copy everything to another phone as a code

It's plain HTML, CSS and JavaScript, with nothing to install or build. The whole app is in `docs/`, about 435 MB, nearly all of it audio.

## Put it online

**Netlify:** choose Add new project, then import this repo from GitHub. `netlify.toml` has the settings, so leave the build fields as they are.

**GitHub Pages:** go to Settings > Pages, choose Deploy from a branch, then `main` and `/docs`. On a free GitHub account the repo has to be public.

On an iPhone, open the address in Safari, tap Share, then Add to Home Screen. Save lessons from that icon, so they stay with the app.

## Try it on your computer

```
python -m http.server 8000 -d docs
```

Then open http://localhost:8000. Opening `index.html` by double-clicking won't work, because the lessons can't load that way.

## Change something

| To change | Edit |
|---|---|
| Lesson titles, key words, patterns | `docs/data/lessons.json` |
| Lesson quizzes (the first option is the right one) | `docs/data/quiz.json` |
| Reviews and tests (`r` lists the right options, counting from 0) | `docs/data/tests.json` |
| Intake quiz (keep 7 questions for every 5 lessons, in lesson order) | `docs/data/intake.json` |
| Conjugation cards | `docs/data/verbs.json` |
| Songs: when to learn them, the texts, their words | `docs/data/songs.json` |
| Word timings and pauses | `docs/data/track-NN.json` |
| Recordings | `docs/audio/track-NN.mp3`, and `words-NAME.mp3` for the extra words of a song |
| Look and behaviour | `docs/index.html` |

Then run `node tools/stamp.mjs` and commit. It updates the marks that tell phones there's a new version. Netlify also runs it on every deploy. GitHub Pages doesn't, so run it yourself first.

## Good to know

- Progress is kept in each person's browser, and stays there when the app is updated at the same address. There are no accounts and no tracking.
- The app asks search engines not to list it.
- The voices are computer-generated, and no native speaker has checked the Portuguese yet.
- There's no license file, so nobody else has permission to reuse this.
