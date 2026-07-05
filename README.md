# Strum Machine

A local metronome for practicing guitar strumming patterns. Shows up and down strums in sync with the beat — inspired by [JustinGuitar's Strumming Machine](https://www.justinguitar.com), with extra features for customization.

## Features

- **Visual strum grid** — editable pattern with beat labels
- **Up / Down / Mute / Rest** — click any cell to cycle strum types
- **Live indicator** — animated arrow shows the current strum direction
- **Time signatures** — 4/4, 3/4, and 6/8 with dedicated presets
- **Subdivisions** — 8th or 16th notes
- **Presets** — Old Faithful, waltz, jig, reggae, funk 16ths, and more
- **Metronome** — accent on downbeats, optional 2-bar count-in
- **Guitar playback** — synthesized acoustic or electric chords (Em, G, C, Am, D, and more)
- **Tap tempo** — set BPM by tapping
- **Share link** — copy a URL that restores pattern, tempo, chord, and settings
- **Tempo trainer** — auto speed-up from a start BPM to a target over N bars
- **Save patterns** — stored in your browser (localStorage)
- **Keyboard** — `Space` play/pause, `↑`/`↓` adjust BPM

## Run locally

Open `index.html` in any modern browser, or serve the folder:

```bash
npx serve .
```

Then open the URL shown (usually http://localhost:3000).

No build step or dependencies required.

**Note:** Muted strum sounds use WAV samples from [SpeedY on Freesound](https://freesound.org/people/SpeedY/) (`assets/`). Check their license on Freesound before redistributing.

## Share URL format

Query parameters encode the full state:

| Param | Meaning |
|-------|---------|
| `p`   | Pattern string (`D`, `U`, `M`, `.`) |
| `t`   | Time signature (`4/4`, `3/4`, `6/8`) |
| `s`   | Subdivision (`eighth`, `sixteenth`) |
| `b`   | BPM |
| `c`   | Chord (e.g. `Em`) |
| `g`   | Guitar type (`acoustic`, `electric`) |
| `m`   | Sound mode (`both`, `guitar`, `clicks`) |

## Pattern notation

| Symbol | Meaning        |
|--------|----------------|
| D      | Down strum     |
| U      | Up strum       |
| ×      | Muted strum    |
| ·      | Rest (no strum)|
