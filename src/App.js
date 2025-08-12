import React, { useEffect, useMemo, useRef, useState } from "react";

export default function App() {
  // ——— personalize ———
  const SUHU = "Suhani";
  const START_ISO = "2025-02-14T00:07:00-05:00"; // 02/14/2025, EST
  const HERO_LINE = "6 months of us";
  const SECRET_CODE = "0814";
  const MEMORIES = [
    "Remember how Veera would always threaten me under your name",
    "Remember how scared you were talking to my mom for the first time",
    "Remember our very first movie night and how nice it felt",
    "Remember the first time we kissed",
    "Remember our first time sleeping in each others arms",
    "Remember our first date at Tim Hortons",
    "Remember that sad halifax goodbye :(",
    "Remember the first time I talked to Hitu and Tanay",
    "Remember when we were both home alone for that weekend ;)",
    "Remember every time we kissed each other over the phone :)"

  ];
  // Add image paths like "/img1.jpg" etc. Leave empty if none yet.
  const PHOTOS = []; // e.g., ["/img1.jpg","/img2.jpg","/img3.jpg"]
  // ————————————————

  const [started, setStarted] = useState(false);
  const [code, setCode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [confettiBurst, setConfettiBurst] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  // Days together (updates live)
  const daysTogether = useMemo(() => {
    const start = new Date(START_ISO);
    const now = new Date();
    const diff = now.getTime() - start.getTime();
    return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  }, [START_ISO, started]); // recalc on start to force first render

  // Simple confetti burst using emoji particles
  const burstRef = useRef(null);
  const doConfetti = () => {
    if (!burstRef.current) return;
    const container = burstRef.current;
    const EMOJIS = ["💙", "✨", "🤍", "💫"];
    for (let i = 0; i < 36; i++) {
      const el = document.createElement("span");
      el.className = "xo-confetti";
      el.textContent = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
      el.style.left = Math.random() * 100 + "%";
      el.style.top = "50%";
      el.style.fontSize = 16 + Math.random() * 16 + "px";
      el.style.setProperty("--dx", (Math.random() - 0.5) * 200 + "px");
      el.style.setProperty("--dy", (-80 - Math.random() * 180) + "px");
      el.style.setProperty("--rt", (Math.random() * 360) + "deg");
      container.appendChild(el);
      setTimeout(() => el.remove(), 1400);
    }
    setConfettiBurst(true);
    setTimeout(() => setConfettiBurst(false), 1200);
  };

  const handleBegin = () => {
    setStarted(true);
    doConfetti();
  };

  const handleCodeSubmit = (e) => {
    e.preventDefault();
    if (code.trim() === SECRET_CODE) {
      setUnlocked(true);
      setShowLetter(true);
      setCode("");
      doConfetti();
    } else {
      // micro shake on wrong code
      const input = document.querySelector(".secret-input");
      if (input) {
        input.classList.add("shake");
        setTimeout(() => input.classList.remove("shake"), 400);
      }
      setCode("");
    }
  };

  // Basic image carousel state (only renders if PHOTOS provided)
  const [idx, setIdx] = useState(0);
  const next = () => setIdx((i) => (i + 1) % PHOTOS.length);
  const prev = () => setIdx((i) => (i - 1 + PHOTOS.length) % PHOTOS.length);
  useEffect(() => {
    if (!started || PHOTOS.length === 0) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % PHOTOS.length), 4000);
    return () => clearInterval(t);
  }, [started, PHOTOS.length]);

  return (
    <div className="xo-root">
      <style>{CSS}</style>

      {/* floating hearts */}
      <Hearts started={started} />

      {/* intro overlay */}
      {!started && (
        <div className="intro-overlay">
          <div className="intro-card">
            <h1>Happy 6 Months, {SUHU} 💙</h1>
            <p>Tap to begin</p>
            <button className="btn-primary" onClick={handleBegin}>
              Begin
            </button>
          </div>
          <div className={`confetti-layer ${confettiBurst ? "burst" : ""}`} ref={burstRef} />
        </div>
      )}

      {/* header */}
      <header className={`xo-header ${started ? "enter" : ""}`}>
        <div className="brand">August 14, 2025</div>
        <div className="spacer" />
      </header>

      {/* hero */}
      <section className={`hero ${started ? "enter" : ""}`}>
        <h1 className="type">{HERO_LINE}</h1>
        <p className="sub">
          We’ve been “us” for <strong>{daysTogether}</strong> days
        </p>
      </section>

      {/* photos (optional) */}
      {PHOTOS.length > 0 && (
        <section className="gallery">
          <div className="frame">
            <img src={PHOTOS[idx]} alt={`memory ${idx + 1}`} />
          </div>
          <div className="gallery-controls">
            <button className="btn-ghost" onClick={prev}>Prev</button>
            <div className="dots">
              {PHOTOS.map((_, i) => (
                <span key={i} className={`dot ${i === idx ? "active" : ""}`} />
              ))}
            </div>
            <button className="btn-ghost" onClick={next}>Next</button>
          </div>
        </section>
      )}

      {/* memories grid */}
      <section className="memories">
        <h2 style={{ textAlign: 'center' }}>My 10 favorite moments ♡</h2>
        <div className="grid">
          {MEMORIES.map((m, i) => (
            <div className="card" key={i}>
              <p>{m}</p>
            </div>
          ))}
        </div>
      </section>

      {/* secret code */}
      <section className="secret">
        <h2>Secret unlock</h2>
        <form onSubmit={handleCodeSubmit} className="secret-form">
          <input
            className="secret-input"
            placeholder="Type 0814"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            inputMode="numeric"
            maxLength={4}
          />
          <button className="btn-primary" type="submit">
            Unlock
          </button>
        </form>
        {unlocked ? (
          <p className="hint ok">Unlocked! Open your letter below 💙</p>
        ) : (
          <p className="hint">Hint: a special date (MMDD)</p>
        )}
        <button
          className="btn-outline"
          disabled={!unlocked}
          onClick={() => setShowLetter(true)}
          aria-disabled={!unlocked}
        >
          Read the letter
        </button>
      </section>

      {/* letter modal */}
      {showLetter && (
        <div className="modal-backdrop" onClick={() => setShowLetter(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
  <h3>For {SUHU} 💌</h3>
  <p>
    Happy 6 months, my love. I love you so incredibly much, baby, you mean so much to me.
  </p>
  <p>
    AHHHHHHH I'm at the damn range right now and I hate it but I LOVE YOU AND I FOREVER WILL AND FOR ANOTHER 6 MONTHS AND THEN FOR ANOTHER 6 MONTHS AND THEN FOR ANOTHER 6 YEARS AND THEN FOR ANOTHER 6 LIFETIMES AND THEN UNTIL THE DAMN UNIVERSE ENDS BECAUSE WE ARE ONE, YOU AND ME, FOREVER AND EVER AND AHHH BECAUSE I LOVE YOU SO MUCH AND YOU LOVE ME SO MUCH AND YOU'RE PERFECT FOR ME AND YOU MAKE ME SO HAPPY AHHHH {"<3"}
  </p>
  <button className="btn-primary" onClick={() => setShowLetter(false)}>
    Close
  </button>
</div>
        </div>
      )}

      {/* footer */}
      <footer className="xo-footer">
        <span>02.14.2025 → 08.14.2025 • 6 months</span>
        <span className="dotsep">•</span>
        <span>made by me, for you</span>
      </footer>

      {/* hidden confetti layer for non-intro bursts */}
      <div className={`confetti-layer ${confettiBurst ? "burst" : ""}`} ref={burstRef} />
    </div>
  );
}

/* floating hearts overlay component */
function Hearts({ started }) {
  const count = 14;
  const nodes = Array.from({ length: count });
  return (
    <div className={`hearts ${started ? "enter" : ""}`}>
      {nodes.map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 6;
        const dur = 10 + Math.random() * 10;
        const scale = 0.6 + Math.random() * 1.2;
        return (
          <span
            key={i}
            className="heart"
            style={{
              left: `${left}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${dur}s`,
              transform: `scale(${scale})`,
            }}
          >
            💙
          </span>
        );
      })}
    </div>
  );
}

/* ——— CSS (embedded) ——— */
const CSS = `
:root{
  --bg:#070a0f;
  --panel:#0c1220;
  --ink:#e8f3ff;
  --muted:#a7c8ff;
  --accent:#6bb6ff;   /* light blue */
  --glow:#6bb6ff;
  --ring: 0 0 0 2px rgba(107,182,255,.25), 0 0 24px rgba(107,182,255,.25);
}

*{box-sizing:border-box}
html,body,#root{height:100%}
body{margin:0;background:radial-gradient(1200px 600px at 10% -10%, rgba(107,182,255,.08), transparent 60%),
                  radial-gradient(1200px 600px at 90% 110%, rgba(107,182,255,.08), transparent 60%), var(--bg);
     color:var(--ink); font-family: ui-sans-serif, system-ui, Segoe UI, Roboto, Helvetica, Arial;}

/* neon grain */
.xo-root:before{
  content:""; position:fixed; inset:0;
  background:
    radial-gradient(circle at 50% -20%, rgba(107,182,255,.18), transparent 40%),
    radial-gradient(circle at 80% 120%, rgba(107,182,255,.12), transparent 40%);
  pointer-events:none;
  filter: blur(30px);
}

/* header */
.xo-header{position:sticky; top:0; display:flex; align-items:center; gap:12px; padding:16px 20px; backdrop-filter: blur(6px);
  background:linear-gradient(180deg, rgba(6,10,18,.75), rgba(6,10,18,.35));
  border-bottom:1px solid rgba(107,182,255,.12); opacity:0; transform: translateY(-8px); transition:.6s ease;}
.xo-header.enter{opacity:1; transform: translateY(0);}
.brand{font-weight:900; letter-spacing:.2em; color:var(--accent); text-shadow:0 0 16px rgba(107,182,255,.4);}
.spacer{flex:1}
.btn-ghost,.btn-primary,.btn-outline{
  border-radius:999px; padding:10px 16px; font-weight:600; letter-spacing:.02em; cursor:pointer;
  background:transparent; color:var(--ink); border:1px solid rgba(107,182,255,.35);
  transition: transform .15s ease, box-shadow .2s ease, background .2s ease, border-color .2s ease;
}
.btn-ghost:hover{transform:translateY(-1px); box-shadow:var(--ring); border-color:rgba(107,182,255,.6);}
.btn-primary{background:linear-gradient(180deg, rgba(107,182,255,.25), rgba(107,182,255,.12)); border-color:rgba(107,182,255,.6);}
.btn-primary:hover{box-shadow:var(--ring); background:linear-gradient(180deg, rgba(107,182,255,.35), rgba(107,182,255,.18));}
.btn-primary.small{padding:8px 14px; font-size:.95rem}
.btn-outline{border-color:rgba(107,182,255,.5);}
.btn-outline[disabled], .btn-outline[aria-disabled="true"]{opacity:.5; cursor:not-allowed}

/* intro overlay */
.intro-overlay{position:fixed; inset:0; display:grid; place-items:center; background:linear-gradient(180deg, rgba(7,10,15,1), rgba(7,10,15,.9)); z-index:50;}
.intro-card{background:rgba(12,18,32,.7); border:1px solid rgba(107,182,255,.25); padding:28px 26px; border-radius:24px; box-shadow: var(--ring); text-align:center; width:min(520px, 92vw);}
.intro-card h1{margin:0 0 6px; font-size:1.8rem;}
.intro-card p{margin:0 0 18px; color:var(--muted);}

/* hero */
.hero{display:grid; place-items:center; text-align:center; padding:60px 20px 24px; gap:12px; opacity:0; transform: translateY(8px); transition:.8s ease;}
.hero.enter{opacity:1; transform: translateY(0);}
.type{font: 900 48px/1.05 ui-sans-serif, system-ui; letter-spacing:.02em; margin:0; width:ch; max-width: 18ch; overflow:hidden; white-space:nowrap; border-right:2px solid rgba(232,243,255,.55);
  animation: typing 3.2s steps(24,end), caret 750ms steps(1) infinite;}
.sub{color:var(--muted); margin:0 0 10px;}
@keyframes typing { from { width: 0 } to { width: 18ch } }
@keyframes caret { 50% { border-color: transparent } }

/* gallery */
.gallery{display:grid; place-items:center; gap:14px; padding: 10px 20px 32px;}
.frame{width:min(880px, 94vw); aspect-ratio:16/9; border-radius:20px; overflow:hidden; border:1px solid rgba(107,182,255,.25);
  box-shadow:0 10px 40px rgba(0,0,0,.4), 0 0 30px rgba(107,182,255,.12) inset; background: #0b1222;}
.frame img{width:100%; height:100%; object-fit:cover; display:block; filter:contrast(1.05) saturate(1.05);}
.gallery-controls{display:flex; align-items:center; gap:12px;}
.dots{display:flex; gap:8px;}
.dot{width:8px; height:8px; border-radius:999px; background:rgba(107,182,255,.35); box-shadow:0 0 12px rgba(107,182,255,.25);}
.dot.active{background:var(--accent);}

/* memories */
.memories{padding: 16px 20px 36px;}
.memories h2{margin:0 0 14px; color: var(--muted); font-weight:700; letter-spacing:.03em;}
.grid{display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:14px;}
.card{position:relative; padding:16px 16px 18px; background:linear-gradient(180deg, rgba(15,24,45,.6), rgba(10,16,30,.65));
  border:1px solid rgba(107,182,255,.22); border-radius:18px; min-height:100px; transition: transform .15s ease, box-shadow .2s ease, border-color .2s ease;}
.card:hover{transform: translateY(-2px); box-shadow: var(--ring); border-color: rgba(107,182,255,.55);}
.card p{margin:6px 0 0; color: var(--ink);}
.badge{position:absolute; top:10px; right:12px; background: rgba(107,182,255,.18); color:var(--accent); border:1px solid rgba(107,182,255,.45);
  font-weight:800; width:28px; height:28px; display:grid; place-items:center; border-radius:8px; font-size:.9rem}

/* secret section */
.secret{padding: 6px 20px 48px; display:grid; place-items:center; text-align:center; gap:12px;}
.secret-form{display:flex; gap:10px; align-items:center; justify-content:center;}
.secret-input{padding:10px 12px; border-radius:12px; border:1px solid rgba(107,182,255,.35); background:#0a1220; color:var(--ink);
  outline:none; box-shadow:none; min-width:120px; text-align:center; font-weight:700; letter-spacing:.2em;}
.secret-input:focus{box-shadow: var(--ring); border-color: rgba(107,182,255,.7);}
.hint{margin:0; color: var(--muted)}
.hint.ok{color:#a8ffd6}
.shake{animation: shake .35s ease}
@keyframes shake{ 0%,100%{transform:translateX(0)} 25%{transform:translateX(-6px)} 75%{transform:translateX(6px)} }

/* modal */
.modal-backdrop{position:fixed; inset:0; background:rgba(0,0,0,.5); display:grid; place-items:center; z-index:60; backdrop-filter: blur(4px);}
.modal{background: #0c1426; border:1px solid rgba(107,182,255,.3); box-shadow: var(--ring); border-radius:18px; padding:20px; width:min(720px, 92vw); line-height:1.6}
.modal h3{margin:0 0 6px}
.modal p{margin:8px 0}

/* hearts layer */
.hearts{position:fixed; inset:0; overflow:hidden; pointer-events:none; opacity:0; transition:.8s ease;}
.hearts.enter{opacity:.6}
.heart{position:absolute; bottom:-10%; animation: rise linear infinite; filter: drop-shadow(0 0 12px rgba(107,182,255,.35));}
@keyframes rise{ from{ transform: translateY(0) } to{ transform: translateY(-120vh) } }

/* confetti */
.confetti-layer{position:fixed; inset:0; pointer-events:none; overflow:hidden; z-index:55;}
.xo-confetti{position:absolute; transform: translate(-50%,-50%); animation: confetti 1.2s ease forwards; will-change: transform, opacity;}
@keyframes confetti{
  0%{opacity:0; transform: translate(-50%,-50%) scale(.8) rotate(0deg)}
  10%{opacity:1}
  100%{opacity:0; transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) rotate(var(--rt)) scale(1.1)}
}

/* footer */
.xo-footer{display:flex; gap:10px; justify-content:center; align-items:center; color:var(--muted); padding:26px 16px 40px; opacity:.85;}
.dotsep{opacity:.5}

/* accessibility tweaks */
button:focus-visible, .secret-input:focus-visible{outline:2px solid var(--accent); outline-offset:2px;}
`;
// ——— end CSS ———
