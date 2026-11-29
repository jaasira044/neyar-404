# Neyar Viruppam: a 404 that reads you a letter

A custom 404 page for the haX.baby 404 Hackathon. World: **Haunted, "The Last Transmission"**.

Neyar Viruppam ("listeners' requests") was a radio show where people wrote in to ask for songs. The station has gone off air, but its last letters are still in the receiver. Every broken URL on this site is the return address of one of them.

- Live site: https://magenta-arithmetic-18d0f6.netlify.app
- Missing pages to try: https://magenta-arithmetic-18d0f6.netlify.app/ghost and https://magenta-arithmetic-18d0f6.netlify.app/a/b/c

## What happens on the page

1. The top of the page says plainly that the address does not exist, with **Go home** and **Go back** buttons. The interaction is optional.
2. A receiver shows a letter buried in static. Turn the dial (drag it, or use the arrow keys) to **40.4 MHz** and the static clears, the letter becomes readable, a ship bell rings (if sound is on) and the last request types itself out. The Home button lights up.
3. **Every broken URL gets a different letter.** The path is hashed to pick the sender, town and song, so `/ghost` and `/a/b/c` do not read the same.
4. If the URL looks like a typo of a known route (for example `/hom`), the page asks "Did you mean Home?".
5. After the signal locks, three records appear. Pick the song the sender asked for and a short tune plays (if sound is on). A wrong record just says to try another.
6. Extras: **Tune for me** (skips the dial), **Save the letter** (downloads a PNG card), a secret postmark stamp (click it three times), and English / Tamil / Hindi.

## How the real HTTP 404 works

The home page is a Vite + React app. The 404 page is deliberately **not** a React route. It is a plain static file, `public/404.html`, which Vite copies to `dist/404.html`.

Netlify serves `404.html` with a real **404 status** for any unknown path, including nested ones, as long as there is no catch-all redirect rule. This project has none.

### Verify

```
curl -I https://magenta-arithmetic-18d0f6.netlify.app/ghost
curl -I https://magenta-arithmetic-18d0f6.netlify.app/a/b/c
```

Both print `HTTP/1.1 404 Not Found`.

Note: `npm run dev` uses Vite's SPA fallback and returns 200 for unknown paths. That is a Vite dev-server behaviour. Verify on the deployed site.

## Run locally

```
npm install
npm run dev        # home page
npm run build      # outputs dist/ including dist/404.html
```

## Repository layout

- `public/404.html`: the whole 404 experience (HTML, CSS and JS in one file, no dependencies)
- `src/`: the Vite + React home page
- `KNOWN` in `404.html`: list of real routes used for the "Did you mean" suggestion

## Accessibility and performance

- Plain-language explanation and Home / Back are visible without touching the dial.
- The dial is a native `<input type="range">`, so it works with keyboard and screen readers.
- `prefers-reduced-motion`: static stops animating and the typewriter shows the full text at once.
- Sound is **off by default**, with a visible on/off button. All audio is generated live with WebAudio; there are no audio files.
- Layout target: 360px wide. One file of about 20 KB, no external fonts or images.

## Credits

- Page design, code and copy: JAASIRA MI
- Tools: React and Vite (template), system fonts only
- Audio: generated in the browser with WebAudio, no third-party audio
- The 1620 date in the secret message refers to the founding of Dansborg Fort in Tharangambadi (Tranquebar)
- The letters, names and song titles are invented

## AI disclosure

Claude (Anthropic) was used to brainstorm the concept, write and revise `public/404.html`, and draft this README and the submission text.
