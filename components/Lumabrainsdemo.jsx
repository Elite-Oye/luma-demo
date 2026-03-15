import { useState, useEffect, useRef } from "react";

const G = {
  bg: "#0A0E1A", bg2: "#111827", card: "#151C2F", card2: "#1A2340",
  surface: "#0F1525", accent: "#7B2FF7", cyan: "#00D4FF", white: "#FFFFFF",
  text2: "#8B8FA3", muted: "#5A5F73", border: "#1E2235", border2: "#2A2F45",
  success: "#00E68A", warning: "#FFB800", error: "#FF4D6A",
  grad: "linear-gradient(135deg, #7B2FF7, #00D4FF)",
  glow: "0 0 30px rgba(123,47,247,0.25)",
  glowStrong: "0 0 50px rgba(123,47,247,0.4)",
};

function Icon({ name, size = 20, color = "currentColor" }) {
  const s = { width: size, height: size, display: "inline-block", verticalAlign: "middle" };
  const icons = {
    zap: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    wallet: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a1 1 0 0 0 0 4h4v-4Z"/></svg>,
    arrow: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
    users: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    coins: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/></svg>,
    shield: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>,
    brain: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M12 5v13"/></svg>,
    vote: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 12 2 2 4-4"/><path d="M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z"/><path d="M22 19H2"/></svg>,
    store: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/></svg>,
    grad: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16c0 1 2.5 3 6 3s6-2 6-3v-3.5"/></svg>,
    code: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
    gift: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/></svg>,
    trending: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>,
    msg: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>,
    star: <svg style={s} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    globe: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>,
    check: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    heart: <svg style={s} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>,
    menu: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>,
    x: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>,
    trophy: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 22V8a6 6 0 0 0 0-6h4a6 6 0 0 0 0 6v14"/></svg>,
    sparkle: <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.287 1.288L3 12l5.8 1.9a2 2 0 0 1 1.288 1.287L12 21l1.9-5.8a2 2 0 0 1 1.287-1.288L21 12l-5.8-1.9a2 2 0 0 1-1.288-1.287Z"/></svg>,
  };
  return icons[name] || null;
}

function AnimateIn({ children, delay = 0, style = {} }) {
  const [vis, setVis] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.15 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      ...style, opacity: vis ? 1 : 0, transform: vis ? "translateY(0)" : "translateY(30px)",
      transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}s`
    }}>{children}</div>
  );
}

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Space+Mono:wght@400;700&display=swap');
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family:'Outfit',sans-serif; background:${G.bg}; color:${G.white}; overflow-x:hidden; }
  ::-webkit-scrollbar { width:5px; } ::-webkit-scrollbar-track { background:${G.bg}; }
  ::-webkit-scrollbar-thumb { background:${G.accent}; border-radius:3px; }
  @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.5} }
  @keyframes glow { 0%,100%{box-shadow:0 0 20px rgba(123,47,247,.3)} 50%{box-shadow:0 0 50px rgba(123,47,247,.6)} }
  @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
  @keyframes borderGlow { 0%,100%{border-color:rgba(123,47,247,.3)} 50%{border-color:rgba(0,212,255,.5)} }
  @keyframes spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }
  .grad-text { background:${G.grad}; -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }
`;

export default function LumaBrainsDemo() {
  const [page, setPage] = useState("home");
  const [wallet, setWallet] = useState(null);
  const [walletModal, setWalletModal] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [voted, setVoted] = useState({});
  const [tasks, setTasks] = useState({ 1: true, 2: true, 3: false, 4: false, 5: false, 6: false });

  const connect = (name) => {
    setWallet({ address: "0x7B2F...F7E4", balance: "12,450.75", provider: name });
    setWalletModal(false);
    setPage("dashboard");
  };

  const navItems = wallet
    ? [{ id: "dashboard", l: "Dashboard" }, { id: "airdrop", l: "Airdrop" }, { id: "dao", l: "DAO" }, { id: "market", l: "MarketSquare" }, { id: "edu", l: "Education" }, { id: "social", l: "Social" }]
    : [{ id: "home", l: "Home" }, { id: "eco", l: "Ecosystem" }, { id: "token", l: "Token" }];

  const sideItems = [
    { id: "dashboard", icon: "zap", l: "Dashboard" }, { id: "airdrop", icon: "gift", l: "Airdrop" },
    { id: "dao", icon: "vote", l: "DAO" }, { id: "market", icon: "store", l: "MarketSquare" },
    { id: "edu", icon: "grad", l: "Education" }, { id: "social", icon: "msg", l: "Social Feed" },
  ];

  const Navbar = () => (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, height: 70, background: "rgba(10,14,26,0.92)", backdropFilter: "blur(20px)", borderBottom: `1px solid ${G.border}`, zIndex: 1000, display: "flex", alignItems: "center", padding: "0 24px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => { setPage("home"); }}>
        <div style={{ width: 38, height: 38, background: G.grad, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", animation: "glow 3s ease infinite" }}><Icon name="zap" size={20} color="#fff" /></div>
        <span style={{ fontSize: "1.3rem", fontWeight: 800, letterSpacing: 1 }}>LUMA<span className="grad-text">BRAINS</span></span>
      </div>
      <div style={{ flex: 1, display: "flex", justifyContent: "center", gap: 6 }} className="nav-links-desktop">
        {navItems.map(n => (
          <button key={n.id} onClick={() => setPage(n.id)} style={{ padding: "8px 16px", borderRadius: 50, background: page === n.id ? "rgba(123,47,247,.15)" : "transparent", color: page === n.id ? G.white : G.text2, border: "none", fontSize: ".88rem", fontWeight: 500, cursor: "pointer", fontFamily: "Outfit", transition: "all .2s" }}>{n.l}</button>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {wallet ? (
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 14px 6px 6px", background: G.card, border: `1px solid ${G.border}`, borderRadius: 50 }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: G.grad, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="users" size={14} color="#fff" /></div>
            <span style={{ fontSize: ".82rem", fontFamily: "Space Mono", color: G.text2 }}>{wallet.address}</span>
          </div>
        ) : (
          <button onClick={() => setWalletModal(true)} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 24px", background: G.grad, color: "#fff", border: "none", borderRadius: 50, fontWeight: 600, fontSize: ".88rem", cursor: "pointer", fontFamily: "Outfit", boxShadow: G.glow, transition: "all .3s" }}>
            <Icon name="wallet" size={17} color="#fff" /> Connect Wallet
          </button>
        )}
        <button onClick={() => setMobileMenu(!mobileMenu)} className="mobile-menu-btn" style={{ display: "none", width: 40, height: 40, borderRadius: 10, background: G.card, border: `1px solid ${G.border}`, color: G.white, cursor: "pointer", alignItems: "center", justifyContent: "center" }}>
          <Icon name={mobileMenu ? "x" : "menu"} size={20} />
        </button>
      </div>
      <style>{`
        @media(max-width:900px){.nav-links-desktop{display:none!important}.mobile-menu-btn{display:flex!important}}
      `}</style>
      {mobileMenu && (
        <div style={{ position: "fixed", inset: 0, top: 70, background: "rgba(10,14,26,.98)", backdropFilter: "blur(20px)", zIndex: 999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12 }}>
          {navItems.map(n => (
            <button key={n.id} onClick={() => { setPage(n.id); setMobileMenu(false); }} style={{ padding: "14px 32px", borderRadius: 50, background: page === n.id ? "rgba(123,47,247,.15)" : "transparent", color: G.white, border: "none", fontSize: "1.1rem", fontWeight: 500, cursor: "pointer", fontFamily: "Outfit", width: "80%" }}>{n.l}</button>
          ))}
          {!wallet && <button onClick={() => { setWalletModal(true); setMobileMenu(false); }} style={{ padding: "14px 32px", background: G.grad, color: "#fff", border: "none", borderRadius: 50, fontWeight: 600, fontSize: "1rem", cursor: "pointer", fontFamily: "Outfit", width: "80%" }}>Connect Wallet</button>}
        </div>
      )}
    </nav>
  );

  const Sidebar = () => (
    <aside style={{ position: "fixed", top: 70, left: 0, bottom: 0, width: 240, background: G.bg2, borderRight: `1px solid ${G.border}`, padding: "20px 12px", display: "flex", flexDirection: "column", gap: 4, zIndex: 900 }} className="sidebar-desktop">
      {sideItems.map(s => (
        <button key={s.id} onClick={() => setPage(s.id)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 10, background: page === s.id ? "rgba(123,47,247,.15)" : "transparent", color: page === s.id ? G.white : G.text2, border: "none", fontSize: ".88rem", fontWeight: 500, cursor: "pointer", fontFamily: "Outfit", textAlign: "left", width: "100%", transition: "all .2s", position: "relative" }}>
          {page === s.id && <div style={{ position: "absolute", left: -6, width: 3, height: 20, background: G.grad, borderRadius: "0 3px 3px 0" }} />}
          <Icon name={s.icon} size={19} /> {s.l}
        </button>
      ))}
      <style>{`@media(max-width:1024px){.sidebar-desktop{display:none!important}}`}</style>
    </aside>
  );

  const WalletModal = () => (
    <div onClick={() => setWalletModal(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.7)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2000, padding: 20 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: G.bg2, border: `1px solid ${G.border}`, borderRadius: 24, padding: 40, width: "100%", maxWidth: 420, position: "relative", boxShadow: `${G.glow}, 0 8px 32px rgba(0,0,0,.4)`, animation: "scaleIn .3s ease" }}>
        <button onClick={() => setWalletModal(false)} style={{ position: "absolute", top: 16, right: 16, width: 34, height: 34, borderRadius: "50%", background: G.card, border: `1px solid ${G.border}`, color: G.text2, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="x" size={18} /></button>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ width: 60, height: 60, margin: "0 auto 14px", background: G.grad, borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", animation: "float 3s ease infinite" }}><Icon name="zap" size={26} color="#fff" /></div>
          <h2 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: 6 }}>Connect Your Wallet</h2>
          <p style={{ color: G.text2, fontSize: ".88rem" }}>Choose a wallet to join LUMA BRAINS</p>
        </div>
        {[{ id: "metamask", n: "MetaMask", d: "Browser extension", e: "🦊", c: "#F6851B" }, { id: "walletconnect", n: "WalletConnect", d: "Scan with mobile", e: "🔗", c: "#3B99FC" }, { id: "trust", n: "Trust Wallet", d: "Mobile wallet", e: "🛡️", c: "#0500FF" }].map(w => (
          <button key={w.id} onClick={() => connect(w.n)} style={{ display: "flex", alignItems: "center", gap: 14, padding: 16, background: G.card, border: `1px solid ${G.border}`, borderRadius: 14, width: "100%", marginBottom: 10, cursor: "pointer", color: G.white, fontFamily: "Outfit", transition: "all .3s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = G.accent; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = G.border; e.currentTarget.style.transform = "translateY(0)"; }}>
            <div style={{ width: 46, height: 46, borderRadius: 10, background: `${w.c}20`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem" }}>{w.e}</div>
            <div style={{ flex: 1, textAlign: "left" }}><div style={{ fontWeight: 600 }}>{w.n}</div><div style={{ fontSize: ".78rem", color: G.text2 }}>{w.d}</div></div>
            <Icon name="arrow" size={16} color={G.muted} />
          </button>
        ))}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, color: G.muted, fontSize: ".78rem", marginTop: 14 }}><Icon name="shield" size={13} color={G.muted} /> Secure & encrypted connection</div>
      </div>
      <style>{`@keyframes scaleIn{from{transform:scale(.85);opacity:0}to{transform:scale(1);opacity:1}}`}</style>
    </div>
  );

  const Hero = () => (
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden", paddingTop: 70 }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "rgba(123,47,247,.15)", filter: "blur(100px)", top: -100, right: -100, animation: "float 8s ease infinite" }} />
        <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "rgba(0,212,255,.1)", filter: "blur(100px)", bottom: -100, left: -100, animation: "float 10s ease infinite reverse" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(123,47,247,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(123,47,247,.03) 1px,transparent 1px)", backgroundSize: "60px 60px" }} />
      </div>
      <div style={{ textAlign: "center", maxWidth: 800, padding: "0 24px", position: "relative", zIndex: 1 }}>
        <AnimateIn>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 20px", background: "rgba(123,47,247,.1)", border: "1px solid rgba(123,47,247,.2)", borderRadius: 50, fontSize: ".84rem", fontWeight: 500, color: G.cyan, marginBottom: 28, animation: "borderGlow 4s ease infinite" }}><Icon name="sparkle" size={14} color={G.cyan} /> The Future of Decentralized Intelligence</div>
        </AnimateIn>
        <AnimateIn delay={0.15}>
          <h1 style={{ fontSize: "clamp(2.2rem,5.5vw,4rem)", fontWeight: 900, lineHeight: 1.1, marginBottom: 24, letterSpacing: -1 }}>Welcome to<br /><span className="grad-text">LUMA BRAINS</span><br />Protocol</h1>
        </AnimateIn>
        <AnimateIn delay={0.3}>
          <p style={{ fontSize: "clamp(.95rem,2vw,1.15rem)", color: G.text2, lineHeight: 1.7, maxWidth: 580, margin: "0 auto 36px" }}>A decentralized intelligence protocol powering community growth, education, and economic freedom in the Web3 ecosystem.</p>
        </AnimateIn>
        <AnimateIn delay={0.45}>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", marginBottom: 60 }}>
            <button onClick={() => setWalletModal(true)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "16px 32px", background: G.grad, color: "#fff", border: "none", borderRadius: 50, fontSize: "1rem", fontWeight: 600, cursor: "pointer", fontFamily: "Outfit", boxShadow: G.glow, transition: "all .3s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = G.glowStrong; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = G.glow; }}>
              <Icon name="wallet" size={20} color="#fff" /> Connect Wallet
            </button>
            <button style={{ display: "flex", alignItems: "center", gap: 10, padding: "16px 32px", background: "rgba(255,255,255,.05)", color: G.white, border: `1px solid ${G.border2}`, borderRadius: 50, fontSize: "1rem", fontWeight: 600, cursor: "pointer", fontFamily: "Outfit", transition: "all .3s" }}>Learn More <Icon name="arrow" size={17} /></button>
          </div>
        </AnimateIn>
        <AnimateIn delay={0.6}>
          <div style={{ display: "flex", justifyContent: "center", gap: 48, flexWrap: "wrap" }}>
            {[{ i: "users", v: "12,450+", l: "Members" }, { i: "coins", v: "$2.4M", l: "TVL" }, { i: "shield", v: "99.9%", l: "Uptime" }].map(s => (
              <div key={s.l} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <Icon name={s.i} size={18} color={G.accent} />
                <span style={{ fontSize: "1.4rem", fontWeight: 800, fontFamily: "Space Mono" }}>{s.v}</span>
                <span style={{ fontSize: ".8rem", color: G.text2 }}>{s.l}</span>
              </div>
            ))}
          </div>
        </AnimateIn>
      </div>
    </section>
  );

  const Ecosystem = () => {
    const items = [
      { i: "brain", t: "Social Intelligence", d: "Connect, share knowledge, and build your Web3 reputation.", c: G.accent },
      { i: "coins", t: "Token Economy", d: "Earn $LB tokens through participation and contributions.", c: G.cyan },
      { i: "vote", t: "DAO Governance", d: "Shape the protocol through decentralized voting.", c: G.success },
      { i: "store", t: "MarketSquare", d: "Trade services and products in the P2P marketplace.", c: G.warning },
      { i: "grad", t: "Education Hub", d: "Learn Web3, crypto, NFTs through curated courses.", c: G.error },
      { i: "code", t: "Developer Portal", d: "Build on LUMA BRAINS with APIs and SDKs.", c: G.accent },
    ];
    return (
      <section style={{ padding: "100px 24px", maxWidth: 1200, margin: "0 auto" }}>
        <AnimateIn><div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 16px", background: "rgba(123,47,247,.1)", border: "1px solid rgba(123,47,247,.2)", borderRadius: 50, fontSize: ".8rem", fontWeight: 600, color: G.cyan, marginBottom: 16 }}><Icon name="zap" size={13} color={G.cyan} /> Ecosystem</div>
          <h2 style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", fontWeight: 800, marginBottom: 16 }}>The LUMA BRAINS <span className="grad-text">Ecosystem</span></h2>
          <p style={{ color: G.text2, maxWidth: 520, margin: "0 auto" }}>A complete decentralized protocol for Web3 success.</p>
        </div></AnimateIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 24 }}>
          {items.map((item, idx) => (
            <AnimateIn key={item.t} delay={idx * 0.1}>
              <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 20, padding: 32, position: "relative", overflow: "hidden", cursor: "pointer", transition: "all .3s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(123,47,247,.3)"; e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = G.glow; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = G.border; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ position: "absolute", top: -50, right: -50, width: 150, height: 150, borderRadius: "50%", background: `${item.c}10`, filter: "blur(60px)" }} />
                <div style={{ width: 56, height: 56, borderRadius: 14, background: `${item.c}18`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}><Icon name={item.i} size={26} color={item.c} /></div>
                <h3 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: 8 }}>{item.t}</h3>
                <p style={{ fontSize: ".88rem", color: G.text2, lineHeight: 1.6 }}>{item.d}</p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </section>
    );
  };

  const TokenSection = () => (
    <section style={{ padding: "80px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <AnimateIn><div style={{ textAlign: "center", marginBottom: 50 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 16px", background: "rgba(123,47,247,.1)", border: "1px solid rgba(123,47,247,.2)", borderRadius: 50, fontSize: ".8rem", fontWeight: 600, color: G.cyan, marginBottom: 16 }}><Icon name="coins" size={13} color={G.cyan} /> Token</div>
        <h2 style={{ fontSize: "2.2rem", fontWeight: 800, marginBottom: 14 }}>The <span className="grad-text">$LB Token</span></h2>
      </div></AnimateIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 24 }}>
        <AnimateIn><div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 20, padding: 32 }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: 20 }}>Token Distribution</h3>
          {[{ l: "Community Rewards", v: "40%", c: G.accent }, { l: "Development", v: "20%", c: G.cyan }, { l: "Team & Advisors", v: "15%", c: G.success }, { l: "Liquidity Pool", v: "15%", c: G.warning }, { l: "Reserve", v: "10%", c: G.error }].map(b => (
            <div key={b.l} style={{ marginBottom: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".86rem", marginBottom: 5 }}><span style={{ color: G.text2 }}>{b.l}</span><span style={{ fontFamily: "Space Mono", fontWeight: 600, color: G.cyan }}>{b.v}</span></div>
              <div style={{ height: 7, background: G.surface, borderRadius: 4, overflow: "hidden" }}><div style={{ height: "100%", width: b.v, background: b.c, borderRadius: 4, transition: "width 1s" }} /></div>
            </div>
          ))}
        </div></AnimateIn>
        <AnimateIn delay={0.1}><div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 20, padding: 32 }}>
          <h3 style={{ fontSize: "1.1rem", fontWeight: 700, marginBottom: 20 }}>Token Utility</h3>
          {["Governance Voting", "Staking Rewards", "Marketplace Payments", "Premium Content Access", "Referral Bonuses", "Creator Monetization"].map(u => (
            <div key={u} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 16px", background: G.surface, border: `1px solid ${G.border}`, borderRadius: 10, marginBottom: 8, fontSize: ".88rem", color: G.text2, transition: "all .2s", cursor: "pointer" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = G.accent; e.currentTarget.style.color = G.white; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = G.border; e.currentTarget.style.color = G.text2; }}>
              <Icon name="zap" size={16} color={G.accent} /> {u}
            </div>
          ))}
        </div></AnimateIn>
      </div>
    </section>
  );

  const Dashboard = () => (
    <div style={{ padding: 32, maxWidth: 1100 }}>
      <AnimateIn><h1 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: 4 }}>Welcome back</h1><p style={{ color: G.text2, fontFamily: "Space Mono", fontSize: ".88rem", marginBottom: 28 }}>{wallet?.address}</p></AnimateIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 16, marginBottom: 28 }}>
        {[{ i: "wallet", l: "Token Balance", v: "12,450.75 $LB", ch: "+12.5%", c: G.accent }, { i: "users", l: "Referrals", v: "24", ch: "+3", c: G.cyan }, { i: "gift", l: "Rewards", v: "1,850 $LB", ch: "+250", c: G.success }, { i: "trending", l: "Reputation", v: "892", ch: "+15", c: G.warning }].map(s => (
          <AnimateIn key={s.l} delay={0.05}><div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 16, padding: 22, transition: "all .3s" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = G.glow; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: `${s.c}15`, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name={s.i} size={20} color={s.c} /></div>
              <span style={{ fontSize: ".78rem", fontWeight: 600, padding: "3px 10px", borderRadius: 50, background: "rgba(0,230,138,.1)", color: G.success, fontFamily: "Space Mono" }}>+{s.ch}</span>
            </div>
            <div style={{ fontSize: "1.6rem", fontWeight: 800, fontFamily: "Space Mono", marginBottom: 3 }}>{s.v}</div>
            <div style={{ fontSize: ".82rem", color: G.text2 }}>{s.l}</div>
          </div></AnimateIn>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 24 }}>
        <AnimateIn><div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 20, padding: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
            <div style={{ width: 44, height: 44, background: G.grad, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="coins" size={20} color="#fff" /></div>
            <div><div style={{ fontWeight: 600 }}>$LB Token Balance</div><div style={{ fontSize: ".78rem", color: G.text2 }}>LUMA BRAINS Token</div></div>
          </div>
          <div style={{ textAlign: "center", padding: "20px 0", borderTop: `1px solid ${G.border}`, borderBottom: `1px solid ${G.border}`, marginBottom: 18 }}>
            <div className="grad-text" style={{ fontSize: "2.4rem", fontWeight: 800, fontFamily: "Space Mono" }}>12,450.75</div>
            <div style={{ color: G.text2, fontSize: ".88rem" }}>≈ $1,245.07 USD</div>
          </div>
          <button style={{ width: "100%", padding: 14, background: G.grad, color: "#fff", border: "none", borderRadius: 10, fontWeight: 600, fontSize: ".95rem", cursor: "pointer", fontFamily: "Outfit", boxShadow: G.glow }}>Claim Rewards</button>
        </div></AnimateIn>
        <AnimateIn delay={0.1}><div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 20, padding: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18, color: G.cyan }}><Icon name="trending" size={18} /> <h3 style={{ fontSize: "1rem", color: G.white }}>Referral System</h3></div>
          <div style={{ padding: "10px 14px", background: G.surface, border: `1px solid ${G.border}`, borderRadius: 10, marginBottom: 16, fontFamily: "Space Mono", fontSize: ".82rem", color: G.text2 }}>https://lumabrains.io/ref/LB-X7K2M9</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            {[{ v: "24", l: "Invites" }, { v: "1,200", l: "Earned $LB" }, { v: "18", l: "Active" }].map(s => (
              <div key={s.l} style={{ textAlign: "center", padding: "14px 6px", background: G.surface, borderRadius: 10, border: `1px solid ${G.border}` }}>
                <div style={{ fontWeight: 700, fontFamily: "Space Mono", marginBottom: 3 }}>{s.v}</div>
                <div style={{ fontSize: ".7rem", color: G.text2 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div></AnimateIn>
      </div>
    </div>
  );

  const AirdropPage = () => {
    const completedCount = Object.values(tasks).filter(Boolean).length;
    const allTasks = [
      { id: 1, t: "Follow on Twitter/X", d: "Follow @LumaBrains", r: "+50 $LB" },
      { id: 2, t: "Join Telegram", d: "Join official group", r: "+50 $LB" },
      { id: 3, t: "Refer 3 Friends", d: "Share your link", r: "+200 $LB" },
      { id: 4, t: "Complete Web3 Basics", d: "Education Hub course", r: "+100 $LB" },
      { id: 5, t: "Share on Social", d: "Post about LUMA BRAINS", r: "+75 $LB" },
      { id: 6, t: "First DAO Vote", d: "Cast a vote", r: "+100 $LB" },
    ];
    return (
      <div style={{ padding: 32, maxWidth: 1100 }}>
        <AnimateIn><div style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 14px", background: "rgba(255,77,106,.1)", border: "1px solid rgba(255,77,106,.2)", borderRadius: 50, fontSize: ".78rem", fontWeight: 600, color: G.error, marginBottom: 12, animation: "pulse 2s ease infinite" }}>🔥 Active Campaign</div>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: 24 }}>$LB Token <span className="grad-text">Airdrop</span></h1></AnimateIn>
        <AnimateIn delay={0.1}><div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 20, padding: 24, marginBottom: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}><span style={{ fontWeight: 600 }}>Progress</span><span style={{ fontFamily: "Space Mono", color: G.text2 }}>{completedCount}/6</span></div>
          <div style={{ height: 12, background: G.surface, borderRadius: 6, overflow: "hidden", marginBottom: 10 }}>
            <div style={{ height: "100%", width: `${(completedCount/6)*100}%`, background: G.grad, borderRadius: 6, position: "relative" }}><div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg,transparent,rgba(255,255,255,.2),transparent)", animation: "shimmer 2s infinite" }} /></div>
          </div>
        </div></AnimateIn>
        {allTasks.map((task, idx) => (
          <AnimateIn key={task.id} delay={idx * 0.05}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 18px", background: G.card, border: `1px solid ${G.border}`, borderRadius: 14, marginBottom: 10, opacity: tasks[task.id] ? .6 : 1, transition: "all .3s" }}>
              <div style={{ color: tasks[task.id] ? G.success : G.muted }}><Icon name={tasks[task.id] ? "check" : "gift"} size={20} color={tasks[task.id] ? G.success : G.muted} /></div>
              <div style={{ flex: 1 }}><div style={{ fontWeight: 600, fontSize: ".92rem", textDecoration: tasks[task.id] ? "line-through" : "none" }}>{task.t}</div><div style={{ fontSize: ".78rem", color: G.text2 }}>{task.d}</div></div>
              <span style={{ padding: "5px 12px", background: "rgba(0,230,138,.1)", color: G.success, borderRadius: 50, fontSize: ".78rem", fontWeight: 600, fontFamily: "Space Mono" }}>{task.r}</span>
              {!tasks[task.id] && <button onClick={() => setTasks(p => ({ ...p, [task.id]: true }))} style={{ width: 34, height: 34, borderRadius: "50%", background: G.grad, border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="arrow" size={16} color="#fff" /></button>}
            </div>
          </AnimateIn>
        ))}
      </div>
    );
  };

  const DAOPage = () => {
    const proposals = [
      { t: "Community Treasury Allocation Q1 2025", d: "Allocate 500,000 $LB for dev grants and growth.", y: 8420, n: 2180, s: "active", tl: "2 days left" },
      { t: "Launch Staking Rewards Program", d: "Introduce staking with 8-15% APY.", y: 6100, n: 1400, s: "active", tl: "5 days left" },
      { t: "Increase Referral Rewards by 25%", d: "Boost referral amounts to accelerate growth.", y: 11200, n: 800, s: "closed", tl: "Ended" },
    ];
    return (
      <div style={{ padding: 32, maxWidth: 1100 }}>
        <AnimateIn><h1 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: 28 }}>DAO <span className="grad-text">Governance</span></h1></AnimateIn>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(340px,1fr))", gap: 20 }}>
          {proposals.map((p, idx) => {
            const total = p.y + p.n;
            const pct = total > 0 ? (p.y / total) * 100 : 0;
            return (
              <AnimateIn key={idx} delay={idx * 0.1}><div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 20, padding: 26, transition: "all .3s" }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = G.glow; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                  <span style={{ padding: "3px 12px", borderRadius: 50, fontSize: ".72rem", fontWeight: 600, textTransform: "uppercase", background: p.s === "active" ? "rgba(0,230,138,.1)" : "rgba(139,143,163,.1)", color: p.s === "active" ? G.success : G.text2 }}>{p.s}</span>
                  <span style={{ fontSize: ".78rem", color: G.muted }}>{p.tl}</span>
                </div>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: 8 }}>{p.t}</h3>
                <p style={{ fontSize: ".85rem", color: G.text2, lineHeight: 1.5, marginBottom: 16 }}>{p.d}</p>
                <div style={{ height: 7, background: "rgba(255,77,106,.2)", borderRadius: 4, overflow: "hidden", marginBottom: 8 }}><div style={{ height: "100%", width: `${pct}%`, background: G.grad, borderRadius: 4 }} /></div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".78rem", fontFamily: "Space Mono", marginBottom: 16 }}><span style={{ color: G.success }}>YES {p.y.toLocaleString()}</span><span style={{ color: G.error }}>NO {p.n.toLocaleString()}</span></div>
                {p.s === "active" && (
                  <div style={{ display: "flex", gap: 10 }}>
                    <button onClick={() => setVoted(v => ({ ...v, [idx]: "yes" }))} disabled={!!voted[idx]} style={{ flex: 1, padding: 11, borderRadius: 10, border: `1px solid ${voted[idx] === "yes" ? G.success : "rgba(0,230,138,.2)"}`, background: voted[idx] === "yes" ? G.success : "rgba(0,230,138,.1)", color: voted[idx] === "yes" ? G.bg : G.success, fontWeight: 600, fontSize: ".85rem", cursor: voted[idx] ? "default" : "pointer", fontFamily: "Outfit", opacity: voted[idx] && voted[idx] !== "yes" ? .5 : 1 }}>{voted[idx] === "yes" ? "✓ Voted Yes" : "Vote Yes"}</button>
                    <button onClick={() => setVoted(v => ({ ...v, [idx]: "no" }))} disabled={!!voted[idx]} style={{ flex: 1, padding: 11, borderRadius: 10, border: `1px solid ${voted[idx] === "no" ? G.error : "rgba(255,77,106,.2)"}`, background: voted[idx] === "no" ? G.error : "rgba(255,77,106,.1)", color: voted[idx] === "no" ? "#fff" : G.error, fontWeight: 600, fontSize: ".85rem", cursor: voted[idx] ? "default" : "pointer", fontFamily: "Outfit", opacity: voted[idx] && voted[idx] !== "no" ? .5 : 1 }}>{voted[idx] === "no" ? "✓ Voted No" : "Vote No"}</button>
                  </div>
                )}
              </div></AnimateIn>
            );
          })}
        </div>
      </div>
    );
  };

  const SocialPage = () => {
    const posts = [
      { a: "CryptoKing", c: "Just claimed my airdrop rewards! 500 $LB tokens. The ecosystem is growing fast 🚀", t: "2h ago", l: 42, cm: 8 },
      { a: "Web3Alice", c: "Completed the DeFi Deep Dive course. Content quality is amazing — highly recommend!", t: "4h ago", l: 28, cm: 5 },
      { a: "DeFiMax", c: "Referral rewards proposal passing with 93% approval! Real community governance.", t: "6h ago", l: 67, cm: 12 },
    ];
    return (
      <div style={{ padding: 32, maxWidth: 800 }}>
        <AnimateIn><h1 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: 24 }}>Social <span className="grad-text">Feed</span></h1></AnimateIn>
        <AnimateIn delay={0.1}><div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 20, padding: 20, marginBottom: 20 }}>
          <textarea placeholder="Share something with the community..." style={{ width: "100%", background: G.surface, border: `1px solid ${G.border}`, borderRadius: 10, padding: "12px 16px", color: G.white, fontFamily: "Outfit", fontSize: ".92rem", resize: "none", height: 80, outline: "none" }} />
          <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 10 }}><button style={{ padding: "8px 20px", background: G.grad, color: "#fff", border: "none", borderRadius: 50, fontWeight: 600, fontSize: ".85rem", cursor: "pointer", fontFamily: "Outfit" }}>Post</button></div>
        </div></AnimateIn>
        {posts.map((p, idx) => (
          <AnimateIn key={idx} delay={idx * 0.1}><div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 20, padding: 22, marginBottom: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div style={{ width: 42, height: 42, borderRadius: "50%", background: G.grad, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700 }}>{p.a.charAt(0)}</div>
              <div><div style={{ fontWeight: 600, fontSize: ".92rem" }}>{p.a}</div><div style={{ fontSize: ".75rem", color: G.muted }}>{p.t}</div></div>
            </div>
            <p style={{ fontSize: ".92rem", color: G.text2, lineHeight: 1.6, marginBottom: 14 }}>{p.c}</p>
            <div style={{ display: "flex", gap: 8, paddingTop: 12, borderTop: `1px solid ${G.border}` }}>
              <button style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", background: "none", border: "none", color: G.muted, borderRadius: 50, fontSize: ".82rem", cursor: "pointer", fontFamily: "Outfit" }}><Icon name="heart" size={16} color={G.muted} /> {p.l}</button>
              <button style={{ display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", background: "none", border: "none", color: G.muted, borderRadius: 50, fontSize: ".82rem", cursor: "pointer", fontFamily: "Outfit" }}><Icon name="msg" size={16} color={G.muted} /> {p.cm}</button>
            </div>
          </div></AnimateIn>
        ))}
      </div>
    );
  };

  const MarketPage = () => (
    <div style={{ padding: 32, maxWidth: 1100 }}>
      <AnimateIn><div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ width: 60, height: 60, margin: "0 auto 14px", background: G.grad, borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="store" size={26} color="#fff" /></div>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: 6 }}>Market<span className="grad-text">Square</span></h1>
        <p style={{ color: G.text2 }}>The economic engine of the ecosystem.</p>
      </div></AnimateIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20 }}>
        {[{ i: "coins", t: "P2P Trading", d: "Trade tokens directly with others.", s: true, c: G.accent }, { i: "grad", t: "Knowledge Market", d: "Buy and sell courses and tutorials.", s: false, c: G.cyan }, { i: "users", t: "Community Groups", d: "Join interest-based groups.", s: false, c: G.success }, { i: "star", t: "Creator Hub", d: "Monetize your content.", s: true, c: G.warning }].map((m, idx) => (
          <AnimateIn key={m.t} delay={idx * 0.08}><div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 20, padding: 28, textAlign: "center", opacity: m.s ? .65 : 1, transition: "all .3s" }}>
            <div style={{ width: 60, height: 60, borderRadius: 18, background: `${m.c}15`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}><Icon name={m.i} size={26} color={m.c} /></div>
            <h3 style={{ fontSize: "1.05rem", fontWeight: 700, marginBottom: 8 }}>{m.t}</h3>
            <p style={{ fontSize: ".85rem", color: G.text2, marginBottom: 16 }}>{m.d}</p>
            {m.s ? <span style={{ padding: "6px 16px", background: "rgba(139,143,163,.1)", borderRadius: 50, fontSize: ".8rem", color: G.text2 }}>🔒 Coming Soon</span> : <button style={{ padding: "8px 20px", background: G.grad, color: "#fff", border: "none", borderRadius: 50, fontWeight: 600, fontSize: ".85rem", cursor: "pointer", fontFamily: "Outfit" }}>Explore</button>}
          </div></AnimateIn>
        ))}
      </div>
    </div>
  );

  const EduPage = () => (
    <div style={{ padding: 32, maxWidth: 1100 }}>
      <AnimateIn><div style={{ textAlign: "center", marginBottom: 32 }}>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 800, marginBottom: 6 }}>Education <span className="grad-text">Hub</span></h1>
        <p style={{ color: G.text2 }}>Learn Web3 from basics to advanced.</p>
      </div></AnimateIn>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20 }}>
        {[{ t: "Web3 Fundamentals", cat: "WEB3", d: "45 min", ls: 8, lv: "Beginner", r: 4.8, bg: "linear-gradient(135deg,#7B2FF7,#4A1DB2)" }, { t: "Intro to Cryptocurrency", cat: "CRYPTO", d: "1h 20m", ls: 12, lv: "Beginner", r: 4.9, bg: "linear-gradient(135deg,#00D4FF,#0090B2)" }, { t: "NFT Creation Masterclass", cat: "NFT", d: "2h", ls: 15, lv: "Intermediate", r: 4.7, bg: "linear-gradient(135deg,#FF4D6A,#CC2244)" }, { t: "DeFi Deep Dive", cat: "DEFI", d: "1h 45m", ls: 10, lv: "Advanced", r: 4.6, bg: "linear-gradient(135deg,#00E68A,#00B36B)" }, { t: "Smart Contract Dev", cat: "WEB3", d: "2h 30m", ls: 18, lv: "Advanced", r: 4.9, bg: "linear-gradient(135deg,#7B2FF7,#00D4FF)" }, { t: "Blockchain Architecture", cat: "BLOCKCHAIN", d: "3h", ls: 20, lv: "Advanced", r: 4.8, bg: "linear-gradient(135deg,#FFB800,#CC9300)" }].map((c, idx) => (
          <AnimateIn key={c.t} delay={idx * 0.07}><div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 20, overflow: "hidden", transition: "all .3s" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = G.glow; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ height: 140, background: c.bg, display: "flex", alignItems: "flex-start", justifyContent: "flex-end", padding: 12 }}>
              <span style={{ padding: "3px 10px", background: "rgba(0,0,0,.5)", backdropFilter: "blur(8px)", borderRadius: 50, fontSize: ".72rem", fontWeight: 600, textTransform: "uppercase" }}>{c.lv}</span>
            </div>
            <div style={{ padding: 18 }}>
              <span style={{ fontSize: ".7rem", color: G.cyan, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>{c.cat}</span>
              <h4 style={{ fontSize: ".98rem", fontWeight: 700, margin: "6px 0 12px" }}>{c.t}</h4>
              <div style={{ display: "flex", gap: 12, fontSize: ".78rem", color: G.text2, marginBottom: 14 }}><span>{c.d}</span><span>{c.ls} lessons</span><span style={{ color: G.warning }}>⭐ {c.r}</span></div>
              <button style={{ width: "100%", padding: 10, background: "rgba(123,47,247,.1)", color: G.accent, border: "none", borderRadius: 10, fontWeight: 600, fontSize: ".85rem", cursor: "pointer", fontFamily: "Outfit" }}>Start Learning</button>
            </div>
          </div></AnimateIn>
        ))}
      </div>
    </div>
  );

  const CTA = () => (
    <section style={{ padding: "80px 24px", maxWidth: 1000, margin: "0 auto" }}>
      <AnimateIn><div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 24, padding: "60px 40px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -100, left: "50%", transform: "translateX(-50%)", width: 500, height: 300, background: "radial-gradient(ellipse,rgba(123,47,247,.15),transparent 70%)", pointerEvents: "none" }} />
        <h2 style={{ fontSize: "clamp(1.5rem,4vw,2.2rem)", fontWeight: 800, marginBottom: 14, position: "relative" }}>Ready to Join the <span className="grad-text">Revolution</span>?</h2>
        <p style={{ color: G.text2, marginBottom: 28, position: "relative" }}>Connect your wallet and become part of the LUMA BRAINS ecosystem.</p>
        <button onClick={() => setWalletModal(true)} style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "16px 36px", background: G.grad, color: "#fff", border: "none", borderRadius: 50, fontSize: "1rem", fontWeight: 600, cursor: "pointer", fontFamily: "Outfit", boxShadow: G.glow, position: "relative", transition: "all .3s" }}
          onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = G.glowStrong; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = G.glow; }}>
          <Icon name="users" size={20} color="#fff" /> Join Protocol
        </button>
        <div style={{ display: "flex", justifyContent: "center", gap: 32, marginTop: 40, flexWrap: "wrap", position: "relative" }}>
          {[{ v: "12,450+", l: "Members" }, { v: "$2.4M+", l: "TVL" }, { v: "150+", l: "Countries" }].map(s => (
            <div key={s.l}><div className="grad-text" style={{ fontSize: "1.6rem", fontWeight: 800, fontFamily: "Space Mono" }}>{s.v}</div><div style={{ fontSize: ".82rem", color: G.text2 }}>{s.l}</div></div>
          ))}
        </div>
      </div></AnimateIn>
    </section>
  );

  const Footer = () => (
    <footer style={{ background: G.bg2, borderTop: `1px solid ${G.border}`, padding: "40px 24px 20px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 32, height: 32, background: G.grad, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name="zap" size={16} color="#fff" /></div><span style={{ fontWeight: 800 }}>LUMA<span className="grad-text">BRAINS</span></span></div>
        <p style={{ fontSize: ".82rem", color: G.muted }}>© 2025 LUMA BRAINS Protocol. All rights reserved.</p>
      </div>
    </footer>
  );

  const showSidebar = wallet && !["home", "eco", "token"].includes(page);

  return (
    <div style={{ minHeight: "100vh", background: G.bg }}>
      <style>{css}</style>
      <Navbar />
      {walletModal && <WalletModal />}
      <div style={{ display: "flex", marginTop: 70 }}>
        {showSidebar && <Sidebar />}
        <main style={{ flex: 1, marginLeft: showSidebar ? 240 : 0, transition: "margin .3s", minHeight: "calc(100vh - 70px)" }} className={showSidebar ? "main-shifted" : ""}>
          {page === "home" && <><Hero /><Ecosystem /><TokenSection /><CTA /><Footer /></>}
          {page === "eco" && <Ecosystem />}
          {page === "token" && <TokenSection />}
          {page === "dashboard" && <Dashboard />}
          {page === "airdrop" && <AirdropPage />}
          {page === "dao" && <DAOPage />}
          {page === "market" && <MarketPage />}
          {page === "edu" && <EduPage />}
          {page === "social" && <SocialPage />}
        </main>
      </div>
      <style>{`@media(max-width:1024px){.main-shifted{margin-left:0!important}}`}</style>
    </div>
  );
}