# Caipirinha

Finished phone web app that teaches Brazilian Portuguese by ear. Read README.md for what is where. Make small edits to the files that exist. Don't rebuild it, add a framework, add libraries or add a build step.

## Always
- After any change in `docs/`, run `node tools/stamp.mjs` before committing. Without it, phones keep the old version, and a lesson whose MP3 changed won't load.
- Test through a local server (`python -m http.server 8000 -d docs`), never by opening the file.
- Keep all paths relative. The app also runs in a subfolder on GitHub Pages.
- Don't push or deploy unless asked.

## Look
- Black Helvetica on grey e-paper (`#D6D6D1`). The logo is the only colour.
- Finished and known lessons, quizzes and words are grey, but still open.
- The player shows only the Portuguese. When the teacher repeats the student's answer, the same line lights again. It is never written twice.

## Levels
- `LEVELS` in `index.html` says where A1, A2 and B1 end. A level is reached when every lesson up to there is done or known, and B1+ when every song is learned too. Each one adds a logo in the top bar (`cups`).

## Data
- `lessons.json`: one lesson per line, and keep it that way because the stamp script needs it. `a` and `b` are a word's start and end in seconds in that lesson's MP3. If an MP3 changes length, update `dur` by hand.
- `track-NN.json`: `pauses` are [prompt start, pause start, pause end]. In `lines`, `w` is the words, and each entry of `at` is one time the line is heard: [first word index, [[start, end] for each word]].
- Lessons 111 to 144 have `bonus`. They're the song lessons, and don't count in the course's totals.
- `songs.json`: one song per line, and keep it that way. `after` is the lesson after which to learn it, `n` its lessons, `why`, `about` and `hear` the texts (`*word*` is bold). `words` are the words its lessons don't teach, as [Portuguese, English, start, end] in `audio/words-ID.mp3`. `wb` and `wv` are the size and mark of that file, set by the stamp script.
- Never put song lyrics in the app: no lines, no verses, no translations of them. Teach words in new sentences and link to the lyrics.
- `verbs.json`: one conjugation card per line. `t` is the tense, `n` the lesson that teaches it, `cols` the verbs with five forms each (eu, tu, você, nós, vocês), `ex` an example with its clip.
- `quiz.json`: the first option is right. `prompt` and `answer` are clips in seconds.
- `tests.json`: `r` lists the right options, `t` is the lesson, `n` a note, `h` a clip as [lesson, start, end].
- `intake.json`: 154 questions in lesson order, 7 for every 5 lessons. 5 of 7 right passes a set. It stops after two failed sets in a row, or one with 2 or fewer right.
- MP3s are 48 kbps, mono, constant bitrate. A variable bitrate makes the word timings drift.
- Progress is in localStorage under `caipirinha-1`. Don't rename it or change its shape, or people lose their progress. The code on My spot starts with `caipirinha1` and is read by `readCode` in `index.html`.
