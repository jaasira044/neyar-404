import { useState } from 'react'

const stars = [
  [30, 20, 0], [70, 52, 1.2], [110, 14, 0.6], [150, 40, 1.8], [190, 12, 0.3],
  [235, 34, 1.5], [270, 18, 0.9], [300, 60, 0.2], [360, 24, 1.1], [385, 70, 1.7],
  [50, 90, 0.8], [95, 75, 1.4], [320, 98, 0.5], [20, 60, 2], [255, 62, 0.7],
]

const doors = [
  ['/ghost', '/ghost'],
  ['/hom', '/hom (a typo)'],
  ['/maaran', '/maaran'],
  ['/a/b/c', '/a/b/c'],
]

const css = `
.home{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;
  padding:28px 16px 48px;text-align:center;color:#f1e6d6;
  font-family:"Iowan Old Style",Georgia,"Noto Serif Tamil",serif;
  background:radial-gradient(ellipse 90% 50% at 50% 0,#33191e,#12090c 70%);transition:background .6s}
.home.dark{background:radial-gradient(ellipse 90% 50% at 50% 0,#1a0d10,#0a0507 70%)}
.home *{box-sizing:border-box}
.scene{width:min(100%,520px);height:auto}
.tw{animation:tw 3s ease-in-out infinite}
@keyframes tw{0%,100%{opacity:.25}50%{opacity:1}}
.win{fill:#2a2418;transition:fill .5s,filter .5s}
.lit .win{fill:#ffd37a;filter:drop-shadow(0 0 10px #ffb84d)}
.eye{fill:#2a3a26;transition:fill .5s,filter .5s}
.lit .eye{fill:#9dff7a;filter:drop-shadow(0 0 6px #9dff7a)}
.home h1{font-size:clamp(3.2rem,15vw,5.6rem);line-height:1;margin:6px 0 4px;letter-spacing:-.03em;color:#f1e6d6}
.home h1 i{color:#ff5c61;font-style:normal}
.line{font-size:1.15rem;margin:0 0 18px;max-width:30em;color:#f1e6d6}
.cta{display:inline-block;text-decoration:none;font-weight:700;border:2px solid #9dff7a;color:#9dff7a;
  padding:12px 22px;border-radius:6px;min-height:44px}
.cta:hover{background:#9dff7a;color:#12090c}
.toggle{margin-top:16px;background:transparent;color:#f1e6d6;border:1px solid #cdbfae;border-radius:6px;
  padding:8px 14px;cursor:pointer;min-height:40px;font:inherit}
.doors{margin-top:30px}
.doors h2{font-size:1rem;font-weight:400;color:#cdbfae;margin:0 0 10px}
.doors ul{list-style:none;padding:0;margin:0;display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.doors a{display:inline-block;padding:8px 14px;border:1px dashed #ff5c61;border-radius:6px;color:#f1e6d6;
  text-decoration:none;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.95rem}
.doors a:hover{background:#ff5c6133}
.home :focus-visible{outline:3px solid #9dff7a;outline-offset:3px}
.foot{margin-top:34px;color:#cdbfae;font-size:.9rem}
@media (prefers-reduced-motion:reduce){.tw{animation:none}.win,.eye,.home{transition:none}}
`

export default function App() {
  const [lit, setLit] = useState(true)

  return (
    <>
      <style>{css}</style>
      <main className={'home ' + (lit ? 'lit' : 'dark')}>
        <svg
          className="scene"
          viewBox="0 0 400 220"
          role="img"
          aria-label="A small house by the sea at night, with a radio glowing in the window"
        >
          {stars.map(([x, y, d], i) => (
            <circle key={i} className="tw" cx={x} cy={y} r="1.3" fill="#f1e6d6" style={{ animationDelay: d + 's' }} />
          ))}
          <circle cx="335" cy="44" r="16" fill="#f1e6d6" opacity={lit ? 0.9 : 0.55} />
          <rect x="0" y="172" width="400" height="48" fill="#0c1a1c" />
          <path d="M20 190h60M120 200h80M240 188h70M310 204h60" stroke="#9dff7a" strokeOpacity=".25" strokeWidth="2" strokeLinecap="round" />
          <rect x="238" y="82" width="12" height="24" fill="#2a1519" />
          <polygon points="116,124 200,72 284,124" fill="#2a1519" />
          <rect x="132" y="122" width="136" height="58" fill="#3a1f24" />
          <rect className="win" x="148" y="132" width="48" height="36" rx="2" />
          <path d="M172 132v36M148 150h48" stroke="#12090c" strokeWidth="2" />
          <rect x="156" y="146" width="26" height="18" rx="2" fill="#2a1519" />
          <circle className="eye" cx="164" cy="155" r="3.4" />
          <circle cx="175" cy="155" r="3.4" fill="#cdbfae" />
          <rect x="222" y="138" width="28" height="42" fill="#12090c" />
          <rect x="0" y="180" width="400" height="6" fill="#1b0f12" />
        </svg>

        <h1>
          Veedu<i>.</i>
        </h1>
        <p className="line">
          {lit
            ? 'Somebody left the porch light on. The radio in the window is still tuned to a station that went off air.'
            : 'It is dark. The radio is still humming in the window, quietly.'}
        </p>

        <a className="cta" href="/ghost">
          Knock on a door that isn&apos;t there
        </a>
        <button className="toggle" type="button" aria-pressed={lit} onClick={() => setLit(!lit)}>
          {lit ? 'Turn off the porch light' : 'Turn on the porch light'}
        </button>

        <nav className="doors" aria-label="Pages that do not exist">
          <h2>Every wrong address gets a different letter:</h2>
          <ul>
            {doors.map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <p className="foot">Neyar Viruppam · a 404 that reads you a letter</p>
      </main>
    </>
  )
}
