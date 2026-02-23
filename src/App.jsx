import { useState, useEffect } from "react";

/* ─── DESIGN TOKENS ─────────────────────────────────────────── */
const C = {
  lavDeep:   "#7C5CBF",
  lavMid:    "#A889D9",
  lavSoft:   "#C9B8E8",
  lavLight:  "#E4D9F5",
  lavPale:   "#F3EEF9",
  yellow:    "#FFFDE8",
  yellowMid: "#FFF5B0",
  white:     "#FFFFFF",
  inkDeep:   "#2D1B4E",
  inkMid:    "#5A4478",
  inkLight:  "#9B86C2",
  border:    "#D9CCF0",
  shadow:    "rgba(124,92,191,0.13)",
};

// BTS "What Is Your Love Song" album cover
const ALBUM_IMG = "https://tse2.mm.bing.net/th/id/OIP.XeGKVo_wqojgsDDF1ofvOgEsDI?pid=Api&P=0&h=180";
const ALBUM_FALLBACK = "https://i.pinimg.com/736x/73/1b/bf/731bbfc9464a77c807cead12e5abe7cd.jpg";

/* ─── GLOBAL CSS ─────────────────────────────────────────────── */
const G = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=DM+Sans:wght@300;400;500;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'DM Sans', sans-serif; background: ${C.lavPale}; color: ${C.inkDeep}; -webkit-font-smoothing: antialiased; }

.nav {
  position: sticky; top: 0; z-index: 200; height: 68px;
  background: rgba(243,238,249,0.88); backdrop-filter: blur(18px);
  border-bottom: 1px solid ${C.border};
  display: flex; align-items: center; justify-content: space-between; padding: 0 28px;
}
.nav-logo { font-family: 'Cormorant Garamond', serif; font-size: 1.9rem; font-weight: 700; letter-spacing: 0.28em; color: ${C.inkDeep}; }
.nav-back { background: none; border: 1.5px solid ${C.lavSoft}; border-radius: 50px; padding: 7px 18px; font-family: 'DM Sans', sans-serif; font-size: 0.82rem; font-weight: 500; color: ${C.lavDeep}; cursor: pointer; transition: background .2s, border-color .2s; }
.nav-back:hover { background: ${C.lavLight}; border-color: ${C.lavMid}; }

.page { min-height: 100vh; background: linear-gradient(155deg, ${C.lavPale} 0%, ${C.lavLight}55 45%, ${C.yellow} 100%); }
.inner { max-width: 480px; margin: 0 auto; padding: 40px 24px 64px; }

/* HOME */
.home { min-height: 100vh; background: linear-gradient(155deg, ${C.lavPale} 0%, ${C.lavLight}60 40%, ${C.yellow} 100%); display: flex; flex-direction: column; align-items: center; position: relative; overflow: hidden; }
.home::before { content:''; position:absolute; top:-120px; right:-120px; width:420px; height:420px; border-radius:50%; background: radial-gradient(circle, ${C.lavSoft}44 0%, transparent 70%); pointer-events:none; }
.home::after { content:''; position:absolute; bottom:-80px; left:-80px; width:320px; height:320px; border-radius:50%; background: radial-gradient(circle, ${C.yellowMid}88 0%, transparent 70%); pointer-events:none; }
.home-header { width:100%; padding:28px 36px; display:flex; justify-content:center; }
.home-logo { font-family:'Cormorant Garamond',serif; font-size:2rem; font-weight:700; letter-spacing:0.3em; color:${C.inkDeep}; }
.home-hero { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:32px 28px; position:relative; z-index:1; }
.pill-badge { display:inline-flex; align-items:center; gap:8px; background:${C.lavSoft}55; border:1px solid ${C.lavMid}66; border-radius:50px; padding:7px 18px; font-size:0.76rem; font-weight:600; letter-spacing:0.14em; color:${C.lavDeep}; text-transform:uppercase; margin-bottom:28px; backdrop-filter:blur(6px); }
.pill-dot { width:6px; height:6px; border-radius:50%; background:${C.lavDeep}; animation: blink 2s infinite; }
@keyframes blink { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(1.35)} }
.home-title { font-family:'Cormorant Garamond',serif; font-size: clamp(3.2rem,9vw,6rem); font-weight:300; line-height:1.08; letter-spacing:-0.02em; color:${C.inkDeep}; margin-bottom:14px; }
.home-title em { font-style:italic; color:${C.lavDeep}; font-weight:600; }
.home-sub { font-size:1.05rem; color:${C.inkLight}; font-weight:300; max-width:400px; line-height:1.75; margin-bottom:52px; }
.cta-btn { position:relative; background:linear-gradient(135deg,${C.lavDeep} 0%,${C.lavMid} 100%); color:#fff; border:none; border-radius:60px; padding:20px 60px; font-family:'DM Sans',sans-serif; font-size:0.95rem; font-weight:700; letter-spacing:0.2em; text-transform:uppercase; cursor:pointer; transition:transform .3s,box-shadow .3s; box-shadow:0 8px 32px ${C.lavDeep}44; overflow:hidden; }
.cta-btn::after { content:''; position:absolute; inset:0; background:linear-gradient(135deg,rgba(255,255,255,0.18) 0%,transparent 55%); }
.cta-btn:hover { transform:translateY(-4px); box-shadow:0 18px 48px ${C.lavDeep}55; }
.deco-row { display:flex; gap:10px; align-items:center; margin-top:44px; opacity:.35; }
.deco-c { width:9px;height:9px;border-radius:50%;background:${C.lavDeep}; }
.deco-l { width:36px;height:9px;border-radius:5px;background:${C.lavDeep}; }

/* ARMY PAGE */
.army-inner { max-width:480px;margin:0 auto;padding:40px 24px 64px; }
.album-card { background:white; border-radius:22px; overflow:hidden; box-shadow:0 6px 36px ${C.shadow}; margin-bottom:24px; cursor:pointer; transition:transform .3s,box-shadow .3s; position:relative; }
.album-card:hover { transform:translateY(-5px); box-shadow:0 18px 52px ${C.lavDeep}28; }
.album-img-wrap { width:100%; aspect-ratio:4/3; position:relative; background:linear-gradient(135deg,#d0ccc8,#b0aca8); overflow:hidden; }
.album-img-wrap img { width:100%;height:100%;object-fit:cover; filter:saturate(0.8) brightness(0.95); }
.album-overlay-badge { position:absolute; right:5%; bottom:22%; background:#4A2D8F; color:white; font-family:'DM Sans',sans-serif; font-weight:900; font-size:1.3rem; line-height:1.15; padding:12px 18px; transform:rotate(-4deg); box-shadow:0 4px 20px rgba(0,0,0,0.5), 0 0 0 2px rgba(255,255,255,0.15); text-align:right; z-index:2; letter-spacing:0.04em; }
.album-overlay-badge2 { position:absolute; left:4%; bottom:6%; background:#6B3FA0; color:white; font-family:'DM Sans',sans-serif; font-weight:900; font-size:1.55rem; padding:12px 20px; transform:rotate(-2deg); box-shadow:0 4px 20px rgba(0,0,0,0.5), 0 0 0 2px rgba(255,255,255,0.15); z-index:2; letter-spacing:0.04em; }
.tap-chip { position:absolute; top:12px; right:12px; background:rgba(255,255,255,0.92); border-radius:50px; padding:5px 13px; font-size:0.73rem; font-weight:600; color:${C.lavDeep}; z-index:3; box-shadow:0 2px 8px ${C.shadow}; }
.action-row { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:28px; }
.act-btn { background:rgba(255,255,255,0.92); border:1.5px solid ${C.border}; border-radius:16px; padding:18px; font-family:'DM Sans',sans-serif; font-weight:700; font-size:0.88rem; letter-spacing:0.12em; text-transform:uppercase; cursor:pointer; color:${C.inkDeep}; box-shadow:0 2px 10px ${C.shadow}; transition:all .2s; }
.act-btn:hover { background:${C.lavLight}; border-color:${C.lavMid}; transform:translateY(-2px); box-shadow:0 8px 22px ${C.lavDeep}22; }
.countdown-wrap { text-align:center; }
.cd-bts { font-family:'Cormorant Garamond',serif; font-size:2.2rem; font-weight:700; letter-spacing:0.18em; color:${C.inkDeep}; margin-bottom:14px; }
.cd-units { display:flex; justify-content:center; gap:24px; }
.cd-unit { text-align:center; }
.cd-num { font-family:'Cormorant Garamond',serif; font-size:2.6rem; font-weight:700; color:${C.inkDeep}; line-height:1; }
.cd-lbl { font-size:0.72rem; color:${C.inkLight}; letter-spacing:.1em; margin-top:3px; }

/* PRE-ORDER */
.preorder-title { font-family:'DM Sans',sans-serif; font-weight:700; font-size:0.88rem; letter-spacing:0.2em; text-transform:uppercase; text-align:center; color:${C.inkDeep}; margin-bottom:28px; }
.store-link { width:100%; background:rgba(255,255,255,0.95); border:1.5px solid ${C.border}; border-radius:16px; padding:18px 22px; display:flex; align-items:center; gap:16px; margin-bottom:12px; cursor:pointer; transition:all .22s; text-decoration:none; font-family:'DM Sans',sans-serif; font-size:0.95rem; font-weight:500; color:${C.inkDeep}; box-shadow:0 2px 10px ${C.shadow}; }
.store-link:hover { border-color:${C.lavMid}; transform:translateY(-3px); box-shadow:0 10px 28px ${C.lavDeep}25; background:${C.lavPale}; }
.store-icon { width:42px;height:42px; border-radius:10px; display:flex;align-items:center;justify-content:center; font-weight:800; font-size:0.85rem; flex-shrink:0; }

/* COMPLETE FORM */
.lav-input { width:100%; background:${C.lavPale}; border:1.5px solid ${C.border}; border-radius:10px; padding:13px 16px; font-family:'DM Sans',sans-serif; font-size:0.88rem; color:${C.inkDeep}; margin-bottom:10px; outline:none; transition:border-color .2s,background .2s; }
.lav-input:focus { border-color:${C.lavMid}; background:white; }
.lav-input::placeholder { color:${C.inkLight}; }
.lav-select { width:100%; background:${C.lavPale}; border:1.5px solid ${C.border}; border-radius:10px; padding:13px 16px; font-family:'DM Sans',sans-serif; font-size:0.88rem; color:${C.inkDeep}; margin-bottom:10px; outline:none; appearance:none; cursor:pointer; transition:border-color .2s; }
.lav-select:focus { border-color:${C.lavMid}; }
.cf-box { background:white; border-radius:22px; padding:32px 24px; box-shadow:0 6px 36px ${C.shadow}; border:1.5px solid ${C.border}; }
.cf-title { font-family:'DM Sans',sans-serif; font-weight:700; font-size:0.9rem; letter-spacing:0.18em; text-transform:uppercase; color:${C.inkDeep}; text-align:center; margin-bottom:24px; }
.chk-row { display:flex; align-items:flex-start; gap:12px; margin-bottom:12px; }
.chk-box { width:18px;height:18px;flex-shrink:0; margin-top:2px; border:2px solid ${C.lavMid}; border-radius:4px; background:white; cursor:pointer; display:flex;align-items:center;justify-content:center; transition:all .18s; }
.chk-box.on { background:${C.lavDeep}; border-color:${C.lavDeep}; }
.chk-box.on::after { content:'✓'; color:white; font-size:11px; font-weight:800; }
.chk-text { font-size:0.78rem; color:${C.inkMid}; line-height:1.55; }
.chk-text a { color:${C.lavDeep}; text-decoration:underline; }
.umg-text { font-size:0.68rem; color:${C.inkLight}; line-height:1.55; text-align:center; margin:14px 0; }
.umg-text a { color:${C.lavMid}; text-decoration:underline; }
.submit-btn { width:100%; background:linear-gradient(135deg,${C.lavDeep} 0%,${C.lavMid} 100%); color:white; border:none; border-radius:50px; padding:15px; font-family:'DM Sans',sans-serif; font-weight:700; font-size:0.88rem; letter-spacing:0.14em; text-transform:uppercase; cursor:pointer; box-shadow:0 6px 22px ${C.lavDeep}44; transition:transform .2s,box-shadow .2s; }
.submit-btn:hover { transform:translateY(-2px); box-shadow:0 12px 32px ${C.lavDeep}55; }
.legal-note { font-size:0.68rem; color:${C.inkLight}; text-align:center; line-height:1.6; margin-top:28px; }
.legal-note a { color:${C.lavMid}; text-decoration:underline; }

/* THANK YOU */
.ty-mailing-badge { display:inline-flex; align-items:center; gap:10px; background:white; border:1.5px solid ${C.border}; border-radius:50px; padding:10px 20px; font-size:0.84rem; font-weight:500; color:${C.inkDeep}; margin-bottom:28px; box-shadow:0 2px 12px ${C.shadow}; }
.ty-check { width:22px;height:22px;border-radius:50%; background:${C.lavDeep}; color:white; display:flex;align-items:center;justify-content:center; font-size:12px; font-weight:800; flex-shrink:0; }
.ty-heading { font-family:'DM Sans',sans-serif; font-weight:700; font-size:1rem; letter-spacing:0.2em; text-transform:uppercase; color:${C.inkDeep}; margin-bottom:6px; }
.ty-sub { font-size:0.78rem; color:${C.inkLight}; letter-spacing:.08em; text-transform:uppercase; margin-bottom:28px; }
.ty-card { background:white; border-radius:22px; padding:48px 32px; text-align:center; box-shadow:0 8px 40px ${C.lavDeep}22; margin-bottom:24px; border:1.5px solid ${C.border}; }
.ty-name { font-family:'DM Sans',sans-serif; font-size:1.4rem; font-weight:800; color:${C.inkDeep}; text-transform:uppercase; letter-spacing:.04em; margin-bottom:8px; }
.ty-love-tag { display:inline-block; background:${C.lavDeep}; color:white; font-family:'DM Sans',sans-serif; font-weight:800; font-size:1.05rem; padding:10px 22px; letter-spacing:.06em; text-transform:uppercase; margin-bottom:8px; }
.ty-song { font-family:'DM Sans',sans-serif; font-size:1.25rem; font-weight:600; color:${C.inkMid}; text-transform:uppercase; margin-bottom:4px; }
.ty-artist { font-family:'DM Sans',sans-serif; font-size:0.95rem; font-weight:400; color:${C.inkLight}; text-transform:uppercase; margin-bottom:20px; letter-spacing:.08em; }
.ty-bts-text { font-family:'Cormorant Garamond',serif; font-size:2rem; font-weight:700; letter-spacing:.25em; color:${C.inkDeep}; margin-bottom:20px; }
.ty-logo-mark { display:flex; justify-content:center; gap:6px; align-items:center; }
.ty-dot { width:11px;height:11px;border-radius:50%;background:${C.lavDeep}; }
.ty-bar-wrap { display:flex; flex-direction:column; gap:3px; }
.ty-bar { width:22px;height:4px;border-radius:2px;background:${C.lavMid}; }
.ty-sq { width:20px;height:11px;border-radius:3px;background:${C.lavSoft}; }
.dl-hint { font-size:0.76rem; color:${C.inkLight}; letter-spacing:.08em; text-transform:uppercase; margin-bottom:32px; }
.home-btn { background:linear-gradient(135deg,${C.lavDeep} 0%,${C.lavMid} 100%); color:white; border:none; border-radius:60px; padding:17px 52px; font-family:'DM Sans',sans-serif; font-size:0.88rem; font-weight:700; letter-spacing:0.18em; text-transform:uppercase; cursor:pointer; box-shadow:0 6px 28px ${C.lavDeep}44; transition:transform .3s,box-shadow .3s; }
.home-btn:hover { transform:translateY(-3px); box-shadow:0 14px 40px ${C.lavDeep}55; }

@media(max-width:480px){
  .inner,.army-inner { padding-left:16px; padding-right:16px; }
  .home-hero { padding:28px 18px; }
  .home-title { font-size:3rem; }
}
`;

/* ─── COUNTDOWN HOOK ─────────────────────────────────────────── */
function useCountdown() {
  const target = new Date();
  target.setDate(target.getDate() + 25);
  target.setHours(target.getHours() + 10);
  const calc = () => {
    const diff = Math.max(0, target - Date.now());
    return { d: Math.floor(diff/864e5), h: Math.floor((diff%864e5)/36e5), m: Math.floor((diff%36e5)/6e4), s: Math.floor((diff%6e4)/1e3) };
  };
  const [t, setT] = useState(calc);
  useEffect(() => { const i = setInterval(() => setT(calc()), 1000); return () => clearInterval(i); }, []);
  return t;
}

/* ─── SHARED NAV ─────────────────────────────────────────────── */
function Nav({ onBack }) {
  return (
    <nav className="nav">
      {onBack ? <button className="nav-back" onClick={onBack}>← Back</button> : <div style={{ width: 80 }} />}
      <div className="nav-logo">BTS</div>
      <div style={{ width: 80 }} />
    </nav>
  );
}

/* ─── HOME ───────────────────────────────────────────────────── */
function HomePage({ onEnter }) {
  return (
    <div className="home">
      <div className="home-header"><div className="home-logo">BTS</div></div>
      <div className="home-hero">
        <div className="pill-badge"><div className="pill-dot" />Welcome, ARMY</div>
        <h1 className="home-title">What Is Your<br /><em>Love Song?</em></h1>
        <p className="home-sub">The world is full of love songs. Share yours with BTS and become part of something beautiful.</p>
        <button className="cta-btn" onClick={onEnter}>I AM ARMY</button>
        <div className="deco-row">
          <div className="deco-c" /><div className="deco-l" /><div className="deco-c" /><div className="deco-l" /><div className="deco-c" />
        </div>
      </div>
    </div>
  );
}

/* ─── ARMY PAGE ──────────────────────────────────────────────── */
function ARMYPage({ onBack, onAlbum, onTour, onImage }) {
  const t = useCountdown();
  const pad = n => String(n).padStart(2, "0");
  return (
    <div className="page">
      <Nav onBack={onBack} />
      <div className="army-inner">
        <div className="album-card" onClick={onImage}>
          <div className="album-img-wrap">
            <img src={ALBUM_IMG} alt="BTS What Is Your Love Song" onError={e => { e.target.src = ALBUM_FALLBACK; }} />
            <div className="album-overlay-badge">WHAT IS<br />YOUR</div>
            <div className="album-overlay-badge2">LOVE SONG?</div>
          </div>
          <div className="tap-chip">Tap to participate ✦</div>
        </div>
        <div className="action-row">
          <button className="act-btn" onClick={onAlbum}>ALBUM</button>
          <button className="act-btn" onClick={onTour}>TOUR</button>
        </div>
        <div className="countdown-wrap">
          <div className="cd-bts">BTS</div>
          <div className="cd-units">
            {[["d",t.d],["h",t.h],["m",t.m],["s",t.s]].map(([l,v]) => (
              <div className="cd-unit" key={l}>
                <div className="cd-num">{pad(v)}</div>
                <div className="cd-lbl">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── PRE-ORDER PAGE ─────────────────────────────────────────── */
function PreOrderPage({ onBack }) {
  return (
    <div className="page">
      <Nav onBack={onBack} />
      <div className="inner">
        <div style={{ background:"white", borderRadius:20, overflow:"hidden", boxShadow:`0 6px 36px ${C.shadow}`, marginBottom:28 }}>
          <div style={{ width:"100%", aspectRatio:"4/3", position:"relative", overflow:"hidden", background:"linear-gradient(135deg,#ccc,#aaa)" }}>
            <img src={ALBUM_IMG} alt="BTS" onError={e => { e.target.src = ALBUM_FALLBACK; }}
              style={{ width:"100%", height:"100%", objectFit:"cover", filter:"saturate(0.8) brightness(0.95)" }} />
            <div style={{ position:"absolute", right:"5%", top:"30%", background:"#4A2D8F", color:"white", fontFamily:"'DM Sans',sans-serif", fontWeight:900, fontSize:"1.2rem", padding:"11px 16px", transform:"rotate(-4deg)", boxShadow:"0 4px 20px rgba(0,0,0,0.5), 0 0 0 2px rgba(255,255,255,0.15)", textAlign:"right" }}>WHAT IS<br />YOUR</div>
            <div style={{ position:"absolute", left:"4%", bottom:"6%", background:"#6B3FA0", color:"white", fontFamily:"'DM Sans',sans-serif", fontWeight:900, fontSize:"1.4rem", padding:"11px 18px", transform:"rotate(-2deg)", boxShadow:"0 4px 20px rgba(0,0,0,0.5), 0 0 0 2px rgba(255,255,255,0.15)" }}>LOVE SONG?</div>
          </div>
        </div>
        <div className="preorder-title">Pre-Order Now</div>
        {[
          { href:"https://store.bts.com", label:"BTS Official Music Store", icon:<span style={{ fontFamily:"'Cormorant Garamond',serif", fontWeight:800, fontSize:"0.9rem", letterSpacing:"0.08em" }}>BTS</span>, bg:C.inkDeep, color:"white" },
          { href:"https://weverseshop.io", label:"Weverse Shop", icon:<span style={{ color:C.lavDeep, fontWeight:900, fontFamily:"serif", fontSize:"1.4rem" }}>w</span>, bg:C.lavLight, color:C.inkDeep },
          { href:"https://target.com", label:"Target", icon:<span style={{ fontSize:"1.3rem" }}>🎯</span>, bg:C.lavSoft, color:C.inkDeep },
        ].map(s => (
          <a key={s.href} href={s.href} target="_blank" rel="noreferrer" className="store-link">
            <div className="store-icon" style={{ background:s.bg, color:s.color }}>{s.icon}</div>
            {s.label}
          </a>
        ))}
      </div>
    </div>
  );
}

/* ─── LOVE-SONG FORM (lavender gradient — matches Image 2 in lavender) ── */
function LoveSongPage({ onBack, onContinue }) {
  const [name, setName] = useState("");
  const [artist, setArtist] = useState("");
  const [song, setSong] = useState("");

  return (
    <div style={{ minHeight:"100vh", background:`linear-gradient(160deg, ${C.lavDeep} 0%, ${C.lavMid} 55%, ${C.lavSoft} 100%)` }}>
      {/* Nav */}
      <nav style={{ padding:"18px 28px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <button onClick={onBack} style={{ background:"rgba(255,255,255,0.18)", border:"1.5px solid rgba(255,255,255,0.4)", borderRadius:50, padding:"8px 20px", color:"white", fontFamily:"'DM Sans',sans-serif", fontWeight:500, fontSize:"0.82rem", cursor:"pointer" }}>← Back</button>
        <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.9rem", fontWeight:700, letterSpacing:"0.3em", color:"white" }}>BTS</div>
        <div style={{ width:80 }} />
      </nav>

      <div style={{ maxWidth:520, margin:"0 auto", padding:"0 24px 56px" }}>
        {/* Large hero stamp text — matching Image 2 layout in lavender */}
        <div style={{ textAlign:"center", marginBottom:24 }}>
          <div style={{ display:"inline-block", background:"rgba(255,255,255,0.16)", border:"2px solid rgba(255,255,255,0.32)", color:"white", fontFamily:"'Cormorant Garamond',serif", fontWeight:700, fontSize:"clamp(2.4rem,8vw,4rem)", lineHeight:1.1, padding:"16px 30px", transform:"rotate(-3deg)", marginBottom:8, boxShadow:"4px 4px 24px rgba(0,0,0,0.18)" }}>WHAT IS</div>
          <br />
          <div style={{ display:"inline-block", background:"rgba(255,255,255,0.16)", border:"2px solid rgba(255,255,255,0.28)", color:"white", fontFamily:"'Cormorant Garamond',serif", fontWeight:700, fontSize:"clamp(2.4rem,8vw,4rem)", lineHeight:1.1, padding:"16px 30px", transform:"rotate(-1deg)", marginBottom:8, boxShadow:"4px 4px 24px rgba(0,0,0,0.14)" }}>YOUR</div>
          <br />
          <div style={{ display:"inline-block", background:"rgba(0,0,0,0.28)", color:"white", fontFamily:"'Cormorant Garamond',serif", fontWeight:700, fontSize:"clamp(2rem,7vw,3.4rem)", padding:"14px 30px", boxShadow:"4px 4px 24px rgba(0,0,0,0.22)" }}>LOVE SONG?</div>
        </div>

        {/* Album image with lavender stamps */}
        <div style={{ borderRadius:18, overflow:"hidden", boxShadow:"0 12px 48px rgba(0,0,0,0.28)", marginBottom:24, position:"relative" }}>
          <img src={ALBUM_IMG} alt="BTS What Is Your Love Song" onError={e => { e.target.src = ALBUM_FALLBACK; }}
            style={{ width:"100%", display:"block", filter:"saturate(0.85) brightness(0.9)" }} />
          <div style={{ position:"absolute", right:"5%", top:"25%", background:"#4A2D8F", color:"white", fontFamily:"'DM Sans',sans-serif", fontWeight:900, fontSize:"1.1rem", padding:"10px 14px", transform:"rotate(-4deg)", lineHeight:1.2, boxShadow:"0 4px 20px rgba(0,0,0,0.5), 0 0 0 2px rgba(255,255,255,0.15)", textAlign:"right" }}>WHAT IS<br />YOUR</div>
          <div style={{ position:"absolute", left:"5%", bottom:"8%", background:"#6B3FA0", color:"white", fontFamily:"'DM Sans',sans-serif", fontWeight:900, fontSize:"1.25rem", padding:"10px 16px", transform:"rotate(-2deg)", boxShadow:"0 4px 20px rgba(0,0,0,0.5), 0 0 0 2px rgba(255,255,255,0.15)" }}>LOVE SONG?</div>
        </div>

        {/* Frosted form box */}
        <div style={{ background:"rgba(44,18,78,0.5)", borderRadius:20, padding:"28px 24px", backdropFilter:"blur(20px)", border:"1.5px solid rgba(255,255,255,0.2)", boxShadow:"0 8px 40px rgba(0,0,0,0.18)" }}>
          <div style={{ fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:"0.8rem", letterSpacing:"0.18em", color:"white", textAlign:"center", marginBottom:4, textTransform:"uppercase" }}>Share Your Love Song With BTS</div>
          <div style={{ fontSize:"0.73rem", color:"rgba(255,255,255,0.68)", textAlign:"center", marginBottom:20 }}>
            Check out the <a href="#" style={{ color:"white", textDecoration:"underline" }}>Submission Guidelines</a> before beginning.
          </div>
          {[
            { ph:"Your Name", val:name, set:setName },
            { ph:"Artist (ex: BTS)", val:artist, set:setArtist },
            { ph:"Love Song (ex: Spring Day)", val:song, set:setSong },
          ].map(({ ph, val, set }) => (
            <input key={ph} placeholder={ph} value={val} onChange={e => set(e.target.value)}
              style={{ width:"100%", background:"rgba(0,0,0,0.22)", border:"1px solid rgba(255,255,255,0.15)", borderRadius:10, padding:"13px 16px", color:"white", fontFamily:"'DM Sans',sans-serif", fontSize:"0.88rem", marginBottom:10, outline:"none" }} />
          ))}
          <button onClick={() => name && artist && song && onContinue({ name, artist, song })}
            style={{ width:"100%", marginTop:8, background:"rgba(255,255,255,0.16)", border:"1.5px solid rgba(255,255,255,0.42)", borderRadius:50, padding:"14px", color:"white", fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:"0.88rem", letterSpacing:"0.15em", textTransform:"uppercase", cursor:"pointer" }}>
            Continue →
          </button>
        </div>

        <p style={{ fontSize:"0.68rem", color:"rgba(255,255,255,0.45)", textAlign:"center", marginTop:20, lineHeight:1.6 }}>
          No purchase required. Void where prohibited. Open to individuals age of majority or older in their country of residence.
        </p>
      </div>
    </div>
  );
}

/* ─── COMPLETE FORM ──────────────────────────────────────────── */
function CompleteFormPage({ onBack, onSubmit }) {
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [checks, setChecks] = useState([false, false, false]);
  const toggle = i => setChecks(c => c.map((v, x) => x === i ? !v : v));

  return (
    <div className="page">
      <Nav onBack={onBack} />
      <div className="inner">
        <div className="cf-box">
          <div className="cf-title">Complete The Form Below</div>
          <input className="lav-input" placeholder="First Name" value={first} onChange={e => setFirst(e.target.value)} />
          <input className="lav-input" placeholder="Last Name" value={last} onChange={e => setLast(e.target.value)} />
          <input className="lav-input" placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
          <select className="lav-select" value={country} onChange={e => setCountry(e.target.value)}>
            <option value="">Country ▾</option>
            {["United States","South Korea","India","United Kingdom","Japan","Brazil","Australia","Canada","Other"].map(c => <option key={c}>{c}</option>)}
          </select>
          {[
            <><a href="#" style={{color:C.lavDeep}}>Official Campaign T&amp;C's</a> and <a href="#" style={{color:C.lavDeep}}>Submission Guidelines</a> — I confirm I am eligible and agree</>,
            <>I agree Administrator may contact me solely in regard to my submission, if needed</>,
            <>Yes, I'd like to receive emails from BTS</>,
          ].map((lbl, i) => (
            <div className="chk-row" key={i}>
              <div className={`chk-box${checks[i] ? " on" : ""}`} onClick={() => toggle(i)} />
              <div className="chk-text">{lbl}</div>
            </div>
          ))}
          <div className="umg-text">
            Emails will be sent by or on behalf of Universal Music Group · 2220 Colorado Avenue, Santa Monica, CA 90404.
            You may withdraw your consent at any time. <a href="#">Privacy Policy</a> / <a href="#">Do Not Sell My Personal Information</a>
          </div>
          <button className="submit-btn" onClick={() => first && last && email && country && checks[0] && onSubmit()}>Submit</button>
        </div>
        <div className="legal-note">
          No purchase required. Void where prohibited. Open to individuals age of majority or older in their country of residence.
          Individuals under the age of majority may participate with parent or legal guardian written permission.
          <br /><br />
          <a href="#">Official Promotion T&amp;C</a> / <a href="#">Submission Guidelines</a>
        </div>
      </div>
    </div>
  );
}

/* ─── THANK YOU ──────────────────────────────────────────────── */
function ThankYouPage({ loveSong, onHome }) {
  return (
    <div className="page">
      <Nav />
      <div className="inner" style={{ textAlign:"center" }}>
        <div className="ty-mailing-badge">
          <div className="ty-check">✓</div>
          Thanks for joining mailing list!
        </div>
        <div className="ty-heading">Thank You For Participating!</div>
        <div className="ty-sub">Long press to download your creation below to share</div>
        <div className="ty-card">
          <div className="ty-name">{(loveSong?.name || "Your").toUpperCase()}'S</div>
          <div className="ty-love-tag">LOVE SONG IS</div>
          <div className="ty-song">{(loveSong?.song || "Your Love Song").toUpperCase()}</div>
          <div className="ty-artist">{(loveSong?.artist || "BTS").toUpperCase()}</div>
          <div className="ty-bts-text">BTS</div>
          <div className="ty-logo-mark">
            <div className="ty-dot" />
            <div className="ty-bar-wrap"><div className="ty-bar" /><div className="ty-bar" /><div className="ty-bar" /></div>
            <div className="ty-sq" />
          </div>
        </div>
        <div className="dl-hint">Long press the card above to save &amp; share</div>
        <button className="home-btn" onClick={onHome}>Return Home</button>
      </div>
    </div>
  );
}

/* ─── ROOT ───────────────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState("home");
  const [loveSong, setLoveSong] = useState(null);
  const go = p => setPage(p);
  return (
    <>
      <style>{G}</style>
      {page === "home" && <HomePage onEnter={() => go("army")} />}
      {page === "army" && <ARMYPage onBack={() => go("home")} onAlbum={() => go("preorder")} onTour={() => window.open("https://ibighit.com/en/bts/tour/","_blank")} onImage={() => go("lovesong")} />}
      {page === "preorder" && <PreOrderPage onBack={() => go("army")} />}
      {page === "lovesong" && <LoveSongPage onBack={() => go("army")} onContinue={data => { setLoveSong(data); go("completeform"); }} />}
      {page === "completeform" && <CompleteFormPage onBack={() => go("lovesong")} onSubmit={() => go("thankyou")} />}
      {page === "thankyou" && <ThankYouPage loveSong={loveSong} onHome={() => { setLoveSong(null); go("home"); }} />}
    </>
  );
}