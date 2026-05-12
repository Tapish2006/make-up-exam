import { useState, useEffect, useRef } from "react";

// ─── Data ────────────────────────────────────────────────────────────────────

const GENRE_COLORS = {
  Action: "#e63946", Comedy: "#f4a261", Drama: "#a8dadc",
  "Sci-Fi": "#457b9d", Thriller: "#9b59b6", Horror: "#bf616a",
  Romance: "#e91e8c", Biography: "#81b29a", Animation: "#f9c74f",
  Documentary: "#06d6a0", Fantasy: "#7b2d8b", Crime: "#e76f51",
};
const GENRES = Object.keys(GENRE_COLORS);

const INITIAL_MOVIES = [
  { id:1, title:"Oppenheimer", genre:"Biography", year:2023, rating:9.0, runtime:180, director:"Christopher Nolan", cast:["Cillian Murphy","Emily Blunt","Matt Damon"], watched:true, favorite:true, watchDate:"2023-07-25", reviews:[{id:1,author:"Alex",score:9,text:"A masterpiece of direction and storytelling. Nolan at his finest.",date:"2024-01-15",likes:12}], notes:"One of the best biographical films ever made.", tags:["epic","historical","must-watch"], streamingOn:"Peacock" },
  { id:2, title:"Dune: Part Two", genre:"Sci-Fi", year:2024, rating:8.8, runtime:166, director:"Denis Villeneuve", cast:["Timothée Chalamet","Zendaya","Rebecca Ferguson"], watched:true, favorite:false, watchDate:"2024-03-10", reviews:[{id:1,author:"Jamie",score:9,text:"Visually stunning, epic in every sense. Zendaya was incredible.",date:"2024-03-05",likes:8}], notes:"Must watch in IMAX.", tags:["sci-fi","epic","imax"], streamingOn:"Max" },
  { id:3, title:"The Batman", genre:"Action", year:2022, rating:8.2, runtime:176, director:"Matt Reeves", cast:["Robert Pattinson","Zoë Kravitz","Paul Dano"], watched:false, favorite:true, watchDate:null, reviews:[], notes:"Dark and atmospheric reboot.", tags:["superhero","dark","detective"], streamingOn:"Max" },
  { id:4, title:"Interstellar", genre:"Sci-Fi", year:2014, rating:9.3, runtime:169, director:"Christopher Nolan", cast:["Matthew McConaughey","Anne Hathaway","Jessica Chastain"], watched:true, favorite:true, watchDate:"2023-06-20", reviews:[{id:1,author:"Sam",score:10,text:"The third act was mind-bending. Cried twice.",date:"2023-06-20",likes:22},{id:2,author:"Taylor",score:9,text:"Hans Zimmer's score alone is worth watching for.",date:"2023-09-11",likes:15}], notes:"Watch with surround sound.", tags:["space","emotional","sci-fi"], streamingOn:"Paramount+" },
  { id:5, title:"Parasite", genre:"Thriller", year:2019, rating:9.1, runtime:132, director:"Bong Joon-ho", cast:["Song Kang-ho","Lee Sun-kyun","Cho Yeo-jeong"], watched:false, favorite:false, watchDate:null, reviews:[], notes:"", tags:["korean","dark-comedy","social-commentary"], streamingOn:"Mubi" },
  { id:6, title:"Everything Everywhere", genre:"Comedy", year:2022, rating:8.7, runtime:139, director:"Daniels", cast:["Michelle Yeoh","Ke Huy Quan","Jamie Lee Curtis"], watched:true, favorite:false, watchDate:"2023-12-01", reviews:[{id:1,author:"Jordan",score:8,text:"Absolutely wild and surprisingly emotional. A24 magic.",date:"2023-12-01",likes:6}], notes:"", tags:["multiverse","emotional","weird"], streamingOn:"Showtime" },
];

// ─── Themes ──────────────────────────────────────────────────────────────────
const THEME = {
  dark: {
    bg: "#07071a",
    surface: "rgba(255,255,255,0.04)",
    surfaceHover: "rgba(255,255,255,0.07)",
    border: "rgba(255,255,255,0.09)",
    borderHover: "rgba(255,255,255,0.18)",
    text: "#f0f0ff",
    textMuted: "#666",
    textDim: "#999",
    navBg: "rgba(7,7,26,0.92)",
    cardBg: "rgba(255,255,255,0.03)",
    inputBg: "rgba(255,255,255,0.06)",
    modalBg: "#0c0c22",
    scrollbar: "rgba(255,255,255,0.12)",
    glow: "rgba(230,57,70,0.15)",
  },
  light: {
    bg: "#f4f4fc",
    surface: "rgba(255,255,255,0.9)",
    surfaceHover: "rgba(255,255,255,1)",
    border: "rgba(0,0,0,0.09)",
    borderHover: "rgba(0,0,0,0.18)",
    text: "#111128",
    textMuted: "#888",
    textDim: "#666",
    navBg: "rgba(255,255,255,0.94)",
    cardBg: "rgba(255,255,255,0.92)",
    inputBg: "rgba(0,0,0,0.04)",
    modalBg: "#ffffff",
    scrollbar: "rgba(0,0,0,0.12)",
    glow: "rgba(230,57,70,0.08)",
  },
};

// ─── Icons ────────────────────────────────────────────────────────────────────
const Ic = ({ n, s = 18 }) => {
  const d = {
    home: <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />,
    film: <><rect x="2" y="2" width="20" height="20" rx="2" /><line x1="7" y1="2" x2="7" y2="22" /><line x1="17" y1="2" x2="17" y2="22" /><line x1="2" y1="12" x2="22" y2="12" /><line x1="2" y1="7" x2="7" y2="7" /><line x1="17" y1="7" x2="22" y2="7" /><line x1="17" y1="17" x2="22" y2="17" /><line x1="2" y1="17" x2="7" y2="17" /></>,
    heart: <path fill="currentColor" stroke="none" d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />,
    heartO: <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />,
    eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>,
    eyeOff: <><path d="M17.94 17.94A10 10 0 0112 20c-7 0-11-8-11-8a18 18 0 015.06-5.94M9.9 4.24A9 9 0 0112 4c7 0 11 8 11 8a18 18 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></>,
    trash: <><polyline points="3,6 5,6 21,6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" /></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>,
    star: <polygon fill="currentColor" stroke="none" points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />,
    search: <><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>,
    x: <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>,
    check: <polyline points="20,6 9,17 4,12" />,
    note: <><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14,2 14,8 20,8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>,
    chart: <><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></>,
    award: <><circle cx="12" cy="8" r="6" /><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" /></>,
    sun: <><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></>,
    moon: <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />,
    list: <><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></>,
    clock: <><circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" /></>,
    tag: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" /><line x1="7" y1="7" x2="7.01" y2="7" /></>,
    play: <polygon fill="currentColor" stroke="none" points="5,3 19,12 5,21" />,
    tv: <><rect x="2" y="7" width="20" height="15" rx="2" /><polyline points="17,2 12,7 7,2" /></>,
    share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" /></>,
    bell: <><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 01-3.46 0" /></>,
    filter: <><polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46" /></>,
    grid: <><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></>,
    trending: <><polyline points="23,6 13.5,15.5 8.5,10.5 1,18" /><polyline points="17,6 23,6 23,12" /></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></>,
    user: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></>,
    thumbup: <><path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14z" /><path d="M7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3" /></>,
    zap: <polygon fill="currentColor" stroke="none" points="13,2 3,14 12,14 11,22 21,10 12,10" />,
    sparkle: <><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" /></>,
  };
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {d[n]}
    </svg>
  );
};

// ─── Movie Poster Placeholder ─────────────────────────────────────────────────
const MoviePoster = ({ movie, width, height, style = {} }) => {
  const gc = GENRE_COLORS[movie.genre] || "#888";
  const initials = movie.title.split(" ").slice(0, 2).map(w => w[0]).join("").toUpperCase();
  return (
    <div style={{
      width, height, borderRadius: style.borderRadius || 0,
      background: `linear-gradient(135deg, ${gc}55 0%, ${gc}22 50%, #0a0a18 100%)`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      gap: 6, flexShrink: 0, overflow: "hidden", position: "relative", ...style
    }}>
      <div style={{ fontSize: typeof width === "number" && width < 50 ? 14 : 28, fontWeight: 800, color: gc, fontFamily: "'Playfair Display',Georgia,serif", letterSpacing: "-0.02em" }}>{initials}</div>
      {!(typeof width === "number" && width < 50) && (
        <div style={{ color: gc + "99", fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>{movie.year}</div>
      )}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "40%", background: `linear-gradient(0deg, ${gc}33, transparent)` }} />
    </div>
  );
};

// ─── Helpers ─────────────────────────────────────────────────────────────────
const StarPicker = ({ value, onChange, size = 22 }) => {
  const [hover, setHover] = useState(0);
  return (
    <div style={{ display: "flex", gap: 4 }}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} onClick={() => onChange(i)} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(0)}
          style={{ color: i <= (hover || value) ? "#f5c518" : "#333", cursor: "pointer", transition: "color 0.1s, transform 0.1s", transform: i <= (hover || value) ? "scale(1.15)" : "scale(1)", display: "inline-block" }}>
          <Ic n="star" s={size} />
        </span>
      ))}
    </div>
  );
};

const Stars = ({ value, size = 13 }) => (
  <span style={{ display: "inline-flex", gap: 2 }}>
    {[1, 2, 3, 4, 5].map(i => (
      <span key={i} style={{ color: i <= Math.round(value) ? "#f5c518" : "#2a2a3a" }}>
        <Ic n="star" s={size} />
      </span>
    ))}
  </span>
);

const GBadge = ({ g }) => {
  const c = GENRE_COLORS[g] || "#888";
  return <span style={{ background: c + "25", color: c, border: `1px solid ${c}40`, padding: "2px 9px", borderRadius: 20, fontSize: 10.5, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", flexShrink: 0 }}>{g}</span>;
};

const Toast = ({ msg, type = "success", onDone }) => {
  useEffect(() => { const t = setTimeout(onDone, 2800); return () => clearTimeout(t); }, []);
  const c = { success: "#4ecdc4", error: "#e63946", info: "#9b59b6", warning: "#f4a261" }[type];
  return (
    <div style={{ position: "fixed", bottom: 28, right: 28, zIndex: 999, background: "#12121e", border: `1px solid ${c}44`, borderLeft: `3px solid ${c}`, borderRadius: 12, padding: "12px 18px", color: c, fontSize: 13, fontWeight: 500, boxShadow: "0 8px 30px rgba(0,0,0,0.5)", display: "flex", alignItems: "center", gap: 8, animation: "slideUp 0.3s ease", maxWidth: 320 }}>
      <Ic n="check" s={13} />{msg}
    </div>
  );
};

// ─── Navbar ──────────────────────────────────────────────────────────────────
const Navbar = ({ page, setPage, dark, setDark, movies }) => {
  const t = dark ? THEME.dark : THEME.light;
  const links = [
    { id: "dashboard", label: "Home", icon: "home" },
    { id: "movies", label: "Movies", icon: "film" },
    { id: "favorites", label: "Favorites", icon: "heart" },
    { id: "watchlist", label: "Watchlist", icon: "clock" },
    { id: "stats", label: "Stats", icon: "chart" },
    { id: "discover", label: "Discover", icon: "sparkle" },
  ];
  const unwatched = movies.filter(m => !m.watched).length;

  return (
    <nav style={{ position: "sticky", top: 0, zIndex: 100, background: t.navBg, backdropFilter: "blur(24px)", borderBottom: `1px solid ${t.border}`, padding: "0 28px", height: 66, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 38, height: 38, borderRadius: 11, background: "linear-gradient(135deg,#e63946,#9b2226)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", boxShadow: "0 0 22px #e6394660" }}>
          <Ic n="play" s={16} />
        </div>
        <span style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 21, fontWeight: 700, color: t.text, letterSpacing: "-0.02em" }}>Movies</span>
      </div>
      <div style={{ display: "flex", gap: 3, alignItems: "center" }}>
        {links.map(l => (
          <button key={l.id} onClick={() => setPage(l.id)} style={{ background: page === l.id ? "rgba(230,57,70,0.13)" : "transparent", border: page === l.id ? "1px solid rgba(230,57,70,0.28)" : "1px solid transparent", color: page === l.id ? "#e63946" : t.textMuted, borderRadius: 10, padding: "7px 13px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit", fontSize: 13, fontWeight: 500, transition: "all 0.18s", position: "relative" }}>
            <Ic n={l.icon} s={13} />{l.label}
            {l.id === "watchlist" && unwatched > 0 && (
              <span style={{ position: "absolute", top: 3, right: 3, background: "#e63946", borderRadius: "50%", width: 16, height: 16, fontSize: 9, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>{unwatched}</span>
            )}
          </button>
        ))}
        <button onClick={() => setDark(d => !d)} style={{ marginLeft: 6, padding: "8px 10px", borderRadius: 10, cursor: "pointer", background: dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)", border: "1px solid transparent", color: t.textDim, transition: "all 0.2s" }}>
          <Ic n={dark ? "sun" : "moon"} s={15} />
        </button>
      </div>
    </nav>
  );
};

// ─── Hero Banner ─────────────────────────────────────────────────────────────
const HeroBanner = ({ movies, onOpen }) => {
  const [current, setCurrent] = useState(0);
  const featured = movies.filter(m => m.favorite || m.rating >= 9).slice(0, 5);
  if (!featured.length) return null;

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % featured.length), 5000);
    return () => clearInterval(t);
  }, [featured.length]);

  const movie = featured[current];
  const gc = GENRE_COLORS[movie.genre] || "#888";

  return (
    <div style={{ position: "relative", height: 420, borderRadius: 24, overflow: "hidden", marginBottom: 36, cursor: "pointer" }} onClick={() => onOpen(movie)}>
      {/* Gradient backdrop using genre color */}
      <div style={{ width: "100%", height: "100%", background: `linear-gradient(135deg, ${gc}44 0%, #000 60%, #07071a 100%)` }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.5) 50%, transparent 100%)" }} />
      {/* Decorative large initials */}
      <div style={{ position: "absolute", right: 60, top: "50%", transform: "translateY(-50%)", fontSize: 180, fontWeight: 900, color: gc + "18", fontFamily: "'Playfair Display',Georgia,serif", lineHeight: 1, userSelect: "none", pointerEvents: "none" }}>
        {movie.title.split(" ").slice(0, 2).map(w => w[0]).join("")}
      </div>
      <div style={{ position: "absolute", inset: 0, padding: "40px 48px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <span style={{ background: "#e63946", color: "#fff", fontSize: 10, fontWeight: 800, padding: "3px 10px", borderRadius: 20, letterSpacing: "0.08em" }}>FEATURED</span>
          <GBadge g={movie.genre} />
        </div>
        <h1 style={{ fontFamily: "'Playfair Display',Georgia,serif", color: "#fff", fontSize: 38, fontWeight: 800, margin: "0 0 8px", lineHeight: 1.1, textShadow: "0 2px 20px rgba(0,0,0,0.5)", maxWidth: 500 }}>{movie.title}</h1>
        <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 16, flexWrap: "wrap" }}>
          <span style={{ color: "#f5c518", fontWeight: 800, fontSize: 18 }}>★ {movie.rating}</span>
          <span style={{ color: "#aaa", fontSize: 14 }}>{movie.year}</span>
          {movie.runtime && <span style={{ color: "#aaa", fontSize: 14 }}>{movie.runtime}m</span>}
          {movie.director && <span style={{ color: "#ccc", fontSize: 14 }}>Dir. {movie.director}</span>}
        </div>
        {movie.cast && (
          <div style={{ color: "#bbb", fontSize: 13 }}>With: {movie.cast.slice(0, 3).join(", ")}</div>
        )}
        <div style={{ marginTop: 20, display: "flex", gap: 8 }}>
          <button style={{ padding: "10px 22px", borderRadius: 10, background: "linear-gradient(135deg,#e63946,#c1121f)", border: "none", color: "#fff", fontFamily: "inherit", fontSize: 13.5, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, boxShadow: "0 4px 18px rgba(230,57,70,0.45)" }}>
            <Ic n="play" s={14} /> Details
          </button>
          {movie.streamingOn && (
            <span style={{ padding: "10px 16px", borderRadius: 10, background: "rgba(255,255,255,0.12)", backdropFilter: "blur(8px)", color: "#fff", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 5 }}>
              <Ic n="tv" s={13} /> {movie.streamingOn}
            </span>
          )}
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 20, right: 24, display: "flex", gap: 6 }}>
        {featured.map((_, i) => (
          <button key={i} onClick={e => { e.stopPropagation(); setCurrent(i); }} style={{ width: i === current ? 24 : 8, height: 8, borderRadius: 4, background: i === current ? "#e63946" : "rgba(255,255,255,0.35)", border: "none", cursor: "pointer", transition: "all 0.3s", padding: 0 }} />
        ))}
      </div>
    </div>
  );
};

// ─── Movie Card ───────────────────────────────────────────────────────────────
const MovieCard = ({ movie, onDelete, onToggleWatch, onToggleFavorite, onOpen, theme }) => {
  const [mounted, setMounted] = useState(false);
  const t = theme;
  const gc = GENRE_COLORS[movie.genre] || "#888";

  useEffect(() => { const tm = setTimeout(() => setMounted(true), 60); return () => clearTimeout(tm); }, []);

  return (
    <div style={{ background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: 20, overflow: "hidden", display: "flex", flexDirection: "column", opacity: mounted ? 1 : 0, transform: mounted ? "translateY(0)" : "translateY(18px)", transition: "all 0.3s cubic-bezier(0.4,0,0.2,1)" }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = gc + "55"; e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = `0 20px 40px ${gc}18`; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
      {/* Poster Placeholder */}
      <div style={{ position: "relative", height: 210, overflow: "hidden", cursor: "pointer" }} onClick={() => onOpen(movie)}>
        <MoviePoster movie={movie} width="100%" height={210} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg,rgba(0,0,0,0.82) 0%,transparent 50%)" }} />
        <div style={{ position: "absolute", top: 8, left: 8 }}><GBadge g={movie.genre} /></div>
        <button onClick={e => { e.stopPropagation(); onToggleFavorite(movie.id); }} style={{ position: "absolute", top: 6, right: 6, background: "rgba(0,0,0,0.55)", border: "none", borderRadius: "50%", width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: movie.favorite ? "#e91e8c" : "rgba(255,255,255,0.55)", transition: "all 0.2s" }}>
          <Ic n={movie.favorite ? "heart" : "heartO"} s={15} />
        </button>
        {movie.watched && (
          <div style={{ position: "absolute", bottom: 8, left: 8, background: "rgba(78,205,196,0.2)", border: "1px solid #4ecdc455", borderRadius: 20, padding: "2px 8px", display: "flex", alignItems: "center", gap: 3 }}>
            <span style={{ color: "#4ecdc4" }}><Ic n="check" s={10} /></span>
            <span style={{ color: "#4ecdc4", fontSize: 10, fontWeight: 700 }}>WATCHED</span>
          </div>
        )}
        <div style={{ position: "absolute", bottom: 8, right: 8, background: "rgba(0,0,0,0.65)", borderRadius: 7, padding: "3px 8px", display: "flex", alignItems: "center", gap: 3 }}>
          <span style={{ color: "#f5c518" }}><Ic n="star" s={11} /></span>
          <span style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>{movie.rating}</span>
        </div>
        {movie.streamingOn && (
          <div style={{ position: "absolute", top: 38, left: 8, background: "rgba(0,0,0,0.65)", borderRadius: 6, padding: "2px 7px" }}>
            <span style={{ color: "#aaa", fontSize: 10 }}>{movie.streamingOn}</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: "13px 14px 13px", flex: 1, display: "flex", flexDirection: "column" }}>
        <h3 onClick={() => onOpen(movie)} style={{ color: t.text, fontSize: 15, fontWeight: 700, margin: "0 0 2px", fontFamily: "'Playfair Display',Georgia,serif", cursor: "pointer", lineHeight: 1.3 }}>{movie.title}</h3>
        <div style={{ display: "flex", gap: 8, alignItems: "center", color: t.textMuted, fontSize: 12, marginBottom: 6 }}>
          <span>{movie.year}</span>
          {movie.runtime && <><span>·</span><span>{movie.runtime}m</span></>}
          {movie.director && <><span>·</span><span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 90 }}>{movie.director}</span></>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
          <Stars value={Math.round(movie.rating / 2)} size={12} />
          {movie.reviews.length > 0 && <span style={{ color: t.textMuted, fontSize: 11.5 }}>· {movie.reviews.length} review{movie.reviews.length !== 1 ? "s" : ""}</span>}
        </div>
        {movie.tags && movie.tags.length > 0 && (
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 8 }}>
            {movie.tags.slice(0, 2).map(tag => (
              <span key={tag} style={{ background: "rgba(230,57,70,0.1)", color: "#e63946", fontSize: 10, padding: "1px 7px", borderRadius: 10, fontWeight: 600 }}>#{tag}</span>
            ))}
          </div>
        )}
        <div style={{ display: "flex", gap: 5, marginTop: "auto" }}>
          <button onClick={() => onToggleWatch(movie.id)} style={{ flex: 1, padding: "7px 0", borderRadius: 8, cursor: "pointer", background: movie.watched ? "rgba(244,162,97,0.1)" : "rgba(78,205,196,0.1)", border: `1px solid ${movie.watched ? "#f4a26128" : "#4ecdc428"}`, color: movie.watched ? "#f4a261" : "#4ecdc4", fontFamily: "inherit", fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 4, transition: "all 0.2s" }}>
            <Ic n={movie.watched ? "eyeOff" : "eye"} s={11} />{movie.watched ? "Unwatch" : "Watch"}
          </button>
          <button onClick={() => onOpen(movie)} style={{ padding: "7px 10px", borderRadius: 8, cursor: "pointer", background: "rgba(255,255,255,0.05)", border: `1px solid ${t.border}`, color: t.textMuted, display: "flex", alignItems: "center", transition: "all 0.2s" }} title="Details">
            <Ic n="note" s={12} />
          </button>
          <button onClick={() => onDelete(movie.id)} style={{ padding: "7px 10px", borderRadius: 8, cursor: "pointer", background: "rgba(230,57,70,0.08)", border: "1px solid rgba(230,57,70,0.2)", color: "#e63946", display: "flex", alignItems: "center", transition: "all 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(230,57,70,0.18)"}
            onMouseLeave={e => e.currentTarget.style.background = "rgba(230,57,70,0.08)"}>
            <Ic n="trash" s={12} />
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Detail Modal ─────────────────────────────────────────────────────────────
const DetailModal = ({ movie, onClose, onToggleWatch, onToggleFavorite, onAddReview, onDeleteReview, onSaveNotes, onLikeReview, dark }) => {
  const [tab, setTab] = useState("info");
  const [rf, setRf] = useState({ author: "", score: 5, text: "" });
  const [rerr, setRerr] = useState("");
  const [notes, setNotes] = useState(movie.notes || "");
  const [saved, setSaved] = useState(false);
  const gc = GENRE_COLORS[movie.genre] || "#888";
  const t = dark ? THEME.dark : THEME.light;
  const avgRev = movie.reviews.length ? (movie.reviews.reduce((s, r) => s + r.score, 0) / movie.reviews.length).toFixed(1) : null;

  const inp = { width: "100%", padding: "10px 13px", borderRadius: 9, boxSizing: "border-box", background: t.inputBg, border: `1px solid ${t.border}`, color: t.text, fontFamily: "inherit", fontSize: 13.5, outline: "none" };

  const submitReview = () => {
    if (!rf.author.trim()) { setRerr("Enter your name."); return; }
    if (!rf.text.trim()) { setRerr("Write something!"); return; }
    onAddReview(movie.id, { ...rf, id: Date.now(), date: new Date().toISOString().split("T")[0], likes: 0 });
    setRf({ author: "", score: 5, text: "" }); setRerr("");
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.88)", backdropFilter: "blur(14px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: t.modalBg, border: `1px solid ${t.border}`, borderRadius: 26, width: "100%", maxWidth: 840, maxHeight: "90vh", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 50px 100px rgba(0,0,0,0.7)", animation: "slideUp 0.3s ease" }}>
        {/* Hero */}
        <div style={{ position: "relative", height: 240, overflow: "hidden", flexShrink: 0 }}>
          <div style={{ width: "100%", height: "100%", background: `linear-gradient(135deg, ${gc}44 0%, #000 60%, ${t.modalBg} 100%)` }} />
          {/* Large decorative initials */}
          <div style={{ position: "absolute", right: 40, top: "50%", transform: "translateY(-50%)", fontSize: 160, fontWeight: 900, color: gc + "20", fontFamily: "'Playfair Display',Georgia,serif", lineHeight: 1, userSelect: "none" }}>
            {movie.title.split(" ").slice(0, 2).map(w => w[0]).join("")}
          </div>
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(0deg,${t.modalBg} 0%,transparent 60%)` }} />
          {/* Small poster placeholder */}
          <div style={{ position: "absolute", left: 28, bottom: -38 }}>
            <MoviePoster movie={movie} width={105} height={155} style={{ borderRadius: 13, border: "3px solid rgba(255,255,255,0.15)", boxShadow: "0 14px 32px rgba(0,0,0,0.6)" }} />
          </div>
          <button onClick={onClose} style={{ position: "absolute", top: 14, right: 14, background: "rgba(0,0,0,0.55)", border: `1px solid rgba(255,255,255,0.15)`, borderRadius: 9, color: "#aaa", cursor: "pointer", padding: "5px 7px" }}>
            <Ic n="x" s={16} />
          </button>
          <div style={{ position: "absolute", bottom: 24, left: 152, right: 28 }}>
            <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", color: "#fff", fontSize: 26, fontWeight: 700, margin: "0 0 8px" }}>{movie.title}</h2>
            <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
              <GBadge g={movie.genre} />
              <span style={{ color: "#999", fontSize: 13 }}>{movie.year}</span>
              {movie.runtime && <span style={{ color: "#888", fontSize: 13 }}>{movie.runtime} min</span>}
              <Stars value={Math.round(movie.rating / 2)} size={14} />
              <span style={{ color: "#f5c518", fontWeight: 700, fontSize: 13 }}>{movie.rating}/10</span>
              {avgRev && <span style={{ color: "#888", fontSize: 12 }}>· avg {avgRev}/5</span>}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: 8, padding: "22px 26px 0", flexShrink: 0, flexWrap: "wrap" }}>
          <button onClick={() => onToggleWatch(movie.id)} style={{ padding: "8px 16px", borderRadius: 9, cursor: "pointer", background: movie.watched ? "rgba(244,162,97,0.12)" : "rgba(78,205,196,0.12)", border: `1px solid ${movie.watched ? "#f4a26133" : "#4ecdc433"}`, color: movie.watched ? "#f4a261" : "#4ecdc4", fontFamily: "inherit", fontSize: 12.5, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
            <Ic n={movie.watched ? "eyeOff" : "check"} s={13} />{movie.watched ? "Mark Unwatched" : "Mark Watched"}
          </button>
          <button onClick={() => onToggleFavorite(movie.id)} style={{ padding: "8px 14px", borderRadius: 9, cursor: "pointer", background: movie.favorite ? "rgba(233,30,140,0.12)" : "rgba(255,255,255,0.05)", border: `1px solid ${movie.favorite ? "rgba(233,30,140,0.3)" : t.border}`, color: movie.favorite ? "#e91e8c" : t.textMuted, fontFamily: "inherit", fontSize: 12.5, display: "flex", alignItems: "center", gap: 6 }}>
            <Ic n={movie.favorite ? "heart" : "heartO"} s={13} />{movie.favorite ? "Favorited" : "Favorite"}
          </button>
          {movie.streamingOn && (
            <span style={{ padding: "8px 14px", borderRadius: 9, background: "rgba(255,255,255,0.05)", border: `1px solid ${t.border}`, color: t.textDim, fontSize: 12.5, display: "flex", alignItems: "center", gap: 5 }}>
              <Ic n="tv" s={12} /> {movie.streamingOn}
            </span>
          )}
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 0, padding: "16px 26px 0", borderBottom: `1px solid ${t.border}`, flexShrink: 0 }}>
          {["info", "cast", "reviews", "notes"].map(tb => (
            <button key={tb} onClick={() => setTab(tb)} style={{ padding: "8px 16px", borderRadius: "10px 10px 0 0", cursor: "pointer", background: tab === tb ? "rgba(230,57,70,0.1)" : "transparent", border: tab === tb ? `1px solid rgba(230,57,70,0.25)` : `1px solid transparent`, borderBottom: tab === tb ? `1px solid ${t.modalBg}` : `1px solid transparent`, color: tab === tb ? "#e63946" : t.textMuted, fontFamily: "inherit", fontSize: 13, fontWeight: tab === tb ? 600 : 400, textTransform: "capitalize", marginBottom: -1 }}>
              {tb}{tb === "reviews" ? ` (${movie.reviews.length})` : ""}
            </button>
          ))}
        </div>

        <div style={{ overflow: "auto", padding: "22px 26px 28px", flex: 1 }}>
          {tab === "info" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 12, marginBottom: 20 }}>
                {[{ label: "Genre", val: movie.genre }, { label: "Year", val: movie.year }, { label: "Rating", val: `${movie.rating}/10` }, { label: "Status", val: movie.watched ? "✓ Watched" : "⊙ Unwatched" }, movie.runtime && { label: "Runtime", val: `${movie.runtime} min` }, movie.director && { label: "Director", val: movie.director }, movie.streamingOn && { label: "Streaming", val: movie.streamingOn }, movie.watchDate && { label: "Watch Date", val: movie.watchDate }].filter(Boolean).map(d => (
                  <div key={d.label} style={{ background: t.surface, borderRadius: 11, padding: "12px 14px", border: `1px solid ${t.border}` }}>
                    <div style={{ color: t.textMuted, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 5 }}>{d.label}</div>
                    <div style={{ color: t.text, fontSize: 14, fontWeight: 600 }}>{d.val}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: t.surface, borderRadius: 14, padding: "20px", border: `1px solid ${t.border}`, display: "flex", alignItems: "center", gap: 22, marginBottom: 16 }}>
                <div style={{ fontSize: 56, fontWeight: 800, color: "#f5c518", fontFamily: "'Playfair Display',Georgia,serif" }}>{movie.rating}</div>
                <div>
                  <Stars value={Math.round(movie.rating / 2)} size={22} />
                  <div style={{ color: t.textMuted, fontSize: 12.5, marginTop: 6 }}>Rating out of 10</div>
                  {avgRev && <div style={{ color: t.textDim, fontSize: 12.5, marginTop: 4 }}>Community: <span style={{ color: "#f5c518", fontWeight: 700 }}>{avgRev}/5</span></div>}
                </div>
              </div>
              {movie.tags && (
                <div>
                  <div style={{ color: t.textMuted, fontSize: 12, marginBottom: 8 }}>Tags</div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {movie.tags.map(tag => (
                      <span key={tag} style={{ background: "rgba(230,57,70,0.1)", color: "#e63946", fontSize: 12, padding: "3px 10px", borderRadius: 12, fontWeight: 600 }}>#{tag}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === "cast" && (
            <div>
              {movie.director && (
                <div style={{ marginBottom: 20 }}>
                  <div style={{ color: t.textMuted, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>Director</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px", background: t.surface, borderRadius: 12, border: `1px solid ${t.border}` }}>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg,${gc}44,${gc}22)`, display: "flex", alignItems: "center", justifyContent: "center", color: gc, fontWeight: 800, fontSize: 18 }}>{movie.director[0]}</div>
                    <div>
                      <div style={{ color: t.text, fontWeight: 700, fontSize: 15 }}>{movie.director}</div>
                      <div style={{ color: t.textMuted, fontSize: 12 }}>Director</div>
                    </div>
                  </div>
                </div>
              )}
              {movie.cast && movie.cast.length > 0 && (
                <div>
                  <div style={{ color: t.textMuted, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>Cast</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {movie.cast.map((actor, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: t.surface, borderRadius: 12, border: `1px solid ${t.border}` }}>
                        <div style={{ width: 38, height: 38, borderRadius: "50%", background: `linear-gradient(135deg,${gc}33,${gc}11)`, display: "flex", alignItems: "center", justifyContent: "center", color: gc, fontWeight: 700, fontSize: 15 }}>{actor[0]}</div>
                        <div style={{ color: t.text, fontWeight: 600, fontSize: 14 }}>{actor}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {!movie.cast && !movie.director && (
                <div style={{ textAlign: "center", color: t.textMuted, padding: "40px 0" }}>No cast info available.</div>
              )}
            </div>
          )}

          {tab === "reviews" && (
            <div>
              <div style={{ background: t.surface, borderRadius: 14, padding: "18px", border: `1px solid ${t.border}`, marginBottom: 20 }}>
                <h4 style={{ color: t.text, margin: "0 0 14px", fontSize: 14, fontWeight: 600 }}>Write a Review</h4>
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 10, marginBottom: 10, alignItems: "center" }}>
                  <input style={inp} placeholder="Your name" value={rf.author} onChange={e => setRf({ ...rf, author: e.target.value })} />
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <StarPicker value={rf.score} onChange={v => setRf({ ...rf, score: v })} size={18} />
                    <span style={{ color: "#f5c518", fontSize: 13, fontWeight: 700, minWidth: 30 }}>{rf.score}/5</span>
                  </div>
                </div>
                <textarea style={{ ...inp, resize: "vertical", minHeight: 80, display: "block", marginBottom: rerr ? 6 : 10 }} placeholder="Share your thoughts..." value={rf.text} onChange={e => setRf({ ...rf, text: e.target.value })} />
                {rerr && <div style={{ color: "#e63946", fontSize: 12, marginBottom: 8 }}>{rerr}</div>}
                <button onClick={submitReview} style={{ padding: "9px 20px", borderRadius: 9, cursor: "pointer", background: "linear-gradient(135deg,#e63946,#c1121f)", border: "none", color: "#fff", fontFamily: "inherit", fontSize: 13, fontWeight: 600, boxShadow: "0 4px 14px rgba(230,57,70,0.35)" }}>Post Review</button>
              </div>
              {movie.reviews.length === 0 ? (
                <div style={{ textAlign: "center", color: t.textMuted, padding: "40px 0" }}>
                  <div style={{ fontSize: 32, marginBottom: 10 }}>📝</div>
                  <div>No reviews yet. Be the first!</div>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {movie.reviews.map(r => (
                    <div key={r.id} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 13, padding: "14px 16px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{ width: 36, height: 36, borderRadius: "50%", background: `linear-gradient(135deg,${gc}44,${gc}22)`, display: "flex", alignItems: "center", justifyContent: "center", color: gc, fontWeight: 700, fontSize: 14 }}>{r.author[0].toUpperCase()}</div>
                          <div>
                            <div style={{ color: t.text, fontWeight: 600, fontSize: 13.5 }}>{r.author}</div>
                            <div style={{ color: t.textMuted, fontSize: 11.5 }}>{r.date}</div>
                          </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <Stars value={r.score} size={13} />
                          <span style={{ color: "#f5c518", fontSize: 12.5, fontWeight: 700 }}>{r.score}/5</span>
                          <button onClick={() => onLikeReview(movie.id, r.id)} style={{ background: "transparent", border: "none", cursor: "pointer", color: "#888", padding: "3px 5px", borderRadius: 6, display: "flex", alignItems: "center", gap: 3, fontSize: 11 }}>
                            <Ic n="thumbup" s={12} />{r.likes || 0}
                          </button>
                          <button onClick={() => onDeleteReview(movie.id, r.id)} style={{ background: "transparent", border: "none", cursor: "pointer", color: "#444", padding: "3px 5px", borderRadius: 6 }}
                            onMouseEnter={e => e.currentTarget.style.color = "#e63946"} onMouseLeave={e => e.currentTarget.style.color = "#444"}>
                            <Ic n="trash" s={13} />
                          </button>
                        </div>
                      </div>
                      <p style={{ color: t.textDim, fontSize: 13.5, lineHeight: 1.65, margin: 0 }}>{r.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "notes" && (
            <div>
              <p style={{ color: t.textMuted, fontSize: 13, marginBottom: 12 }}>Personal notes — only visible to you.</p>
              <textarea style={{ ...inp, resize: "vertical", minHeight: 160, display: "block", width: "100%", marginBottom: 12, fontSize: 14, lineHeight: 1.65 }} placeholder="Add your thoughts, where to watch, who to watch with..." value={notes} onChange={e => { setNotes(e.target.value); setSaved(false); }} />
              <button onClick={() => { onSaveNotes(movie.id, notes); setSaved(true); }} style={{ padding: "9px 20px", borderRadius: 9, cursor: "pointer", background: saved ? "rgba(78,205,196,0.15)" : "linear-gradient(135deg,#e63946,#c1121f)", border: saved ? "1px solid #4ecdc444" : "none", color: saved ? "#4ecdc4" : "#fff", fontFamily: "inherit", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6 }}>
                <Ic n={saved ? "check" : "note"} s={13} />{saved ? "Saved!" : "Save Notes"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Add Movie Modal ──────────────────────────────────────────────────────────
const AddMovieModal = ({ onAdd, onClose, dark }) => {
  const [form, setForm] = useState({ title: "", genre: "Action", year: 2024, rating: 7.5, runtime: 120, director: "", cast: "", streamingOn: "", tags: "", watched: false, favorite: false });
  const [err, setErr] = useState("");
  const t = dark ? THEME.dark : THEME.light;

  const inp = { width: "100%", padding: "10px 13px", borderRadius: 9, boxSizing: "border-box", background: t.inputBg, border: `1px solid ${t.border}`, color: t.text, fontFamily: "inherit", fontSize: 14, outline: "none" };

  const submit = () => {
    if (!form.title.trim()) { setErr("Title is required."); return; }
    onAdd({
      ...form, id: Date.now(), year: +form.year, rating: +form.rating, runtime: +form.runtime,
      cast: form.cast ? form.cast.split(",").map(s => s.trim()).filter(Boolean) : [],
      tags: form.tags ? form.tags.split(",").map(s => s.trim().toLowerCase()).filter(Boolean) : [],
      reviews: [], notes: "", watchDate: form.watched ? new Date().toISOString().split("T")[0] : null,
    });
    onClose();
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.88)", backdropFilter: "blur(10px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ background: t.modalBg, border: `1px solid ${t.border}`, borderRadius: 24, padding: "30px", width: "100%", maxWidth: 520, boxShadow: "0 40px 80px rgba(0,0,0,0.7)", animation: "slideUp 0.3s ease", maxHeight: "90vh", overflowY: "auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", color: t.text, fontSize: 21, margin: 0 }}>Add New Movie</h2>
          <button onClick={onClose} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 8, color: t.textMuted, cursor: "pointer", padding: "6px 8px" }}><Ic n="x" s={15} /></button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
          <div>
            <label style={{ color: t.textMuted, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 5 }}>Movie Title *</label>
            <input style={inp} placeholder="e.g. Inception" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            {err && <div style={{ color: "#e63946", fontSize: 11.5, marginTop: 4 }}>{err}</div>}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div>
              <label style={{ color: t.textMuted, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 5 }}>Genre</label>
              <select style={{ ...inp, cursor: "pointer" }} value={form.genre} onChange={e => setForm({ ...form, genre: e.target.value })}>
                {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div>
              <label style={{ color: t.textMuted, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 5 }}>Year</label>
              <input style={inp} type="number" min="1900" max="2030" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div>
              <label style={{ color: t.textMuted, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 5 }}>Runtime (min)</label>
              <input style={inp} type="number" min="1" value={form.runtime} onChange={e => setForm({ ...form, runtime: e.target.value })} />
            </div>
            <div>
              <label style={{ color: t.textMuted, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 5 }}>Streaming On</label>
              <input style={inp} placeholder="Netflix, Max..." value={form.streamingOn} onChange={e => setForm({ ...form, streamingOn: e.target.value })} />
            </div>
          </div>
          <div>
            <label style={{ color: t.textMuted, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 5 }}>Director</label>
            <input style={inp} placeholder="e.g. Christopher Nolan" value={form.director} onChange={e => setForm({ ...form, director: e.target.value })} />
          </div>
          <div>
            <label style={{ color: t.textMuted, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 5 }}>Cast (comma separated)</label>
            <input style={inp} placeholder="Actor 1, Actor 2, Actor 3" value={form.cast} onChange={e => setForm({ ...form, cast: e.target.value })} />
          </div>
          <div>
            <label style={{ color: t.textMuted, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 5 }}>Tags (comma separated)</label>
            <input style={inp} placeholder="epic, emotional, must-watch" value={form.tags} onChange={e => setForm({ ...form, tags: e.target.value })} />
          </div>
          <div>
            <label style={{ color: t.textMuted, fontSize: 11.5, textTransform: "uppercase", letterSpacing: "0.07em", display: "block", marginBottom: 5 }}>Rating: <span style={{ color: "#f5c518", fontWeight: 700 }}>{(+form.rating).toFixed(1)}/10</span></label>
            <input type="range" min="1" max="10" step="0.1" value={form.rating} onChange={e => setForm({ ...form, rating: e.target.value })} style={{ width: "100%", cursor: "pointer" }} />
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            {[{ k: "watched", l: "Already Watched", c: "#4ecdc4" }, { k: "favorite", l: "Add to Favorites", c: "#e91e8c" }].map(o => (
              <label key={o.k} onClick={() => setForm({ ...form, [o.k]: !form[o.k] })} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                <div style={{ width: 18, height: 18, borderRadius: 5, border: `2px solid ${form[o.k] ? o.c : "#444"}`, background: form[o.k] ? o.c + "28" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s" }}>
                  {form[o.k] && <span style={{ color: o.c }}><Ic n="check" s={11} /></span>}
                </div>
                <span style={{ color: t.textDim, fontSize: 13 }}>{o.l}</span>
              </label>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
          <button onClick={onClose} style={{ flex: 1, padding: "11px", borderRadius: 10, cursor: "pointer", background: "transparent", border: `1px solid ${t.border}`, color: t.textMuted, fontFamily: "inherit", fontSize: 13.5, fontWeight: 600 }}>Cancel</button>
          <button onClick={submit} style={{ flex: 2, padding: "11px", borderRadius: 10, cursor: "pointer", background: "linear-gradient(135deg,#e63946,#c1121f)", border: "none", color: "#fff", fontFamily: "inherit", fontSize: 13.5, fontWeight: 600, boxShadow: "0 4px 18px rgba(230,57,70,0.4)" }}>Add Movie</button>
        </div>
      </div>
    </div>
  );
};

// ─── Dashboard ────────────────────────────────────────────────────────────────
const Dashboard = ({ movies, onOpen, dark }) => {
  const t = dark ? THEME.dark : THEME.light;
  const watched = movies.filter(m => m.watched).length;
  const favs = movies.filter(m => m.favorite).length;
  const totalRev = movies.reduce((s, m) => s + m.reviews.length, 0);
  const pct = movies.length ? Math.round(watched / movies.length * 100) : 0;
  const topRated = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const recentlyAdded = [...movies].reverse().slice(0, 4);
  const byGenre = movies.reduce((a, m) => { a[m.genre] = (a[m.genre] || 0) + 1; return a; }, {});
  const totalRuntime = movies.filter(m => m.watched && m.runtime).reduce((s, m) => s + m.runtime, 0);
  const hours = Math.floor(totalRuntime / 60);

  return (
    <div style={{ padding: "38px 0" }}>
      <HeroBanner movies={movies} onOpen={onOpen} />

      <h1 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 32, fontWeight: 700, color: t.text, margin: "0 0 4px" }}>Your Dashboard</h1>
      <p style={{ color: t.textMuted, marginBottom: 28, fontSize: 14.5 }}>Track, manage and celebrate your film journey</p>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 34 }}>
        {[
          { label: "Total Movies", value: movies.length, icon: "film", color: "#e63946", sub: "in library" },
          { label: "Watched", value: watched, icon: "eye", color: "#4ecdc4", sub: `${pct}% done` },
          { label: "Unwatched", value: movies.length - watched, icon: "clock", color: "#f4a261", sub: "to watch" },
          { label: "Favorites", value: favs, icon: "heart", color: "#e91e8c", sub: "loved" },
          { label: "Reviews", value: totalRev, icon: "award", color: "#9b59b6", sub: "written" },
          { label: "Hours Watched", value: `${hours}h`, icon: "trending", color: "#06d6a0", sub: "total runtime" },
        ].map(c => (
          <div key={c.label} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 18, padding: "20px", flex: "1 1 130px", position: "relative", overflow: "hidden", transition: "transform 0.2s, box-shadow 0.2s", cursor: "default" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 14px 36px ${c.color}1a`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ position: "absolute", top: -16, right: -16, width: 80, height: 80, borderRadius: "50%", background: c.color + "12" }} />
            <div style={{ width: 36, height: 36, borderRadius: 11, background: c.color + "20", display: "flex", alignItems: "center", justifyContent: "center", color: c.color, marginBottom: 10 }}><Ic n={c.icon} s={18} /></div>
            <div style={{ fontSize: 32, fontWeight: 800, color: t.text, lineHeight: 1, fontFamily: "'Playfair Display',Georgia,serif" }}>{c.value}</div>
            <div style={{ fontSize: 12, color: t.textMuted, marginTop: 4 }}>{c.label}</div>
            <div style={{ fontSize: 11.5, color: c.color, marginTop: 2 }}>{c.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ background: t.surface, borderRadius: 16, padding: "18px 22px", marginBottom: 34, border: `1px solid ${t.border}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <span style={{ color: t.text, fontSize: 14, fontWeight: 600 }}>Watch Progress</span>
          <span style={{ color: "#4ecdc4", fontWeight: 700, fontSize: 14 }}>{pct}%</span>
        </div>
        <div style={{ background: dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)", borderRadius: 99, height: 9, overflow: "hidden" }}>
          <div style={{ width: `${pct}%`, height: "100%", background: "linear-gradient(90deg,#e63946,#4ecdc4)", borderRadius: 99, transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)" }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
          <span style={{ color: t.textMuted, fontSize: 11.5 }}>{watched} watched</span>
          <span style={{ color: t.textMuted, fontSize: 11.5 }}>{movies.length - watched} remaining</span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div>
          <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 20, color: t.text, marginBottom: 14 }}>Top Rated</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {topRated.map((m, i) => (
              <div key={m.id} onClick={() => onOpen(m)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 13, cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = GENRE_COLORS[m.genre] + "55"; e.currentTarget.style.background = t.surfaceHover; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.background = t.surface; }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(245,197,24,0.12)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "#f5c518", fontWeight: 800, fontSize: 12 }}>#{i + 1}</span>
                </div>
                <MoviePoster movie={m} width={32} height={46} style={{ borderRadius: 6 }} />
                <div style={{ flex: 1, overflow: "hidden" }}>
                  <div style={{ color: t.text, fontWeight: 600, fontSize: 13.5, fontFamily: "'Playfair Display',Georgia,serif", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.title}</div>
                  <div style={{ color: t.textMuted, fontSize: 11.5 }}>{m.year}</div>
                </div>
                <span style={{ color: "#f5c518", fontWeight: 800, fontSize: 14 }}>{m.rating}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 20, color: t.text, marginBottom: 14 }}>Recently Added</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {recentlyAdded.map((m) => (
              <div key={m.id} onClick={() => onOpen(m)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 13, cursor: "pointer", transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = GENRE_COLORS[m.genre] + "55"; e.currentTarget.style.background = t.surfaceHover; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.background = t.surface; }}>
                <MoviePoster movie={m} width={32} height={46} style={{ borderRadius: 6 }} />
                <div style={{ flex: 1, overflow: "hidden" }}>
                  <div style={{ color: t.text, fontWeight: 600, fontSize: 13.5, fontFamily: "'Playfair Display',Georgia,serif", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.title}</div>
                  <GBadge g={m.genre} />
                </div>
                <span style={{ color: m.watched ? "#4ecdc4" : t.textMuted, fontSize: 12 }}>{m.watched ? "✓" : "○"}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 20, color: t.text, marginTop: 32, marginBottom: 14 }}>By Genre</h2>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {Object.entries(byGenre).sort((a, b) => b[1] - a[1]).map(([g, c]) => (
          <div key={g} style={{ background: t.surface, borderRadius: 10, padding: "9px 14px", border: `1px solid ${(GENRE_COLORS[g] || "#888")}28`, display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: GENRE_COLORS[g] || "#888" }} />
            <span style={{ color: t.textDim, fontSize: 13 }}>{g}</span>
            <span style={{ color: GENRE_COLORS[g] || "#888", fontWeight: 700, fontSize: 13 }}>{c}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── Movies Page ───────────────────────────────────────────────────────────────
const MoviesPage = ({ movies, onAdd, onDelete, onToggleWatch, onToggleFavorite, onOpen, dark }) => {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("title");
  const [layout, setLayout] = useState("grid");
  const t = dark ? THEME.dark : THEME.light;

  let filtered = movies.filter(m => {
    const ms = m.title.toLowerCase().includes(search.toLowerCase()) || (m.director || "").toLowerCase().includes(search.toLowerCase()) || (m.cast || []).some(c => c.toLowerCase().includes(search.toLowerCase())) || (m.tags || []).some(tag => tag.includes(search.toLowerCase()));
    const mg = genre === "All" || m.genre === genre;
    const mst = status === "All" || (status === "Watched" ? m.watched : !m.watched);
    return ms && mg && mst;
  });

  if (sort === "title") filtered.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
  else if (sort === "year") filtered.sort((a, b) => b.year - a.year);
  else if (sort === "reviews") filtered.sort((a, b) => b.reviews.length - a.reviews.length);
  else if (sort === "runtime") filtered.sort((a, b) => (b.runtime || 0) - (a.runtime || 0));

  const usedGenres = ["All", ...new Set(movies.map(m => m.genre))];
  const sel = { background: t.inputBg, border: `1px solid ${t.border}`, borderRadius: 10, padding: "8px 12px", color: t.text, fontFamily: "inherit", fontSize: 13, cursor: "pointer" };

  return (
    <div style={{ padding: "38px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 32, fontWeight: 700, color: t.text, margin: 0 }}>Movies</h1>
          <p style={{ color: t.textMuted, marginTop: 5, fontSize: 14 }}>{filtered.length} of {movies.length} movies</p>
        </div>
        <button onClick={() => setShowForm(true)} style={{ padding: "10px 20px", borderRadius: 11, cursor: "pointer", background: "linear-gradient(135deg,#e63946,#c1121f)", border: "none", color: "#fff", fontFamily: "inherit", fontSize: 13.5, fontWeight: 600, display: "flex", alignItems: "center", gap: 7, boxShadow: "0 4px 18px rgba(230,57,70,0.4)" }}>
          <Ic n="plus" s={15} /> Add Movie
        </button>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 22, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ flex: "1 1 200px", display: "flex", alignItems: "center", gap: 8, background: t.inputBg, border: `1px solid ${t.border}`, borderRadius: 10, padding: "8px 13px" }}>
          <span style={{ color: t.textMuted }}><Ic n="search" s={15} /></span>
          <input style={{ background: "transparent", border: "none", color: t.text, fontFamily: "inherit", fontSize: 13.5, flex: 1, outline: "none" }} placeholder="Search title, director, cast, tags..." value={search} onChange={e => setSearch(e.target.value)} />
          {search && <button onClick={() => setSearch("")} style={{ background: "none", border: "none", color: t.textMuted, cursor: "pointer", padding: 0 }}><Ic n="x" s={13} /></button>}
        </div>
        <select style={sel} value={genre} onChange={e => setGenre(e.target.value)}>
          {usedGenres.map(g => <option key={g} value={g}>{g}</option>)}
        </select>
        <select style={sel} value={status} onChange={e => setStatus(e.target.value)}>
          {["All", "Watched", "Unwatched"].map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select style={sel} value={sort} onChange={e => setSort(e.target.value)}>
          <option value="title">Sort: Title</option>
          <option value="rating">Sort: Rating</option>
          <option value="year">Sort: Year</option>
          <option value="reviews">Sort: Reviews</option>
          <option value="runtime">Sort: Runtime</option>
        </select>
        <div style={{ display: "flex", gap: 4 }}>
          {["grid", "list"].map(l => (
            <button key={l} onClick={() => setLayout(l)} style={{ padding: "7px 10px", borderRadius: 9, cursor: "pointer", background: layout === l ? "rgba(230,57,70,0.15)" : t.inputBg, border: layout === l ? "1px solid rgba(230,57,70,0.3)" : `1px solid ${t.border}`, color: layout === l ? "#e63946" : t.textMuted, display: "flex", alignItems: "center" }}>
              <Ic n={l === "grid" ? "grid" : "list"} s={14} />
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", color: t.textMuted, padding: "80px 0" }}>
          <div style={{ fontSize: 48, marginBottom: 14 }}>🎬</div>
          <div style={{ fontSize: 18, color: t.textDim }}>No movies found</div>
          <div style={{ fontSize: 13.5, color: t.textMuted, marginTop: 6 }}>Adjust filters or add a new movie</div>
        </div>
      ) : layout === "grid" ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 16 }}>
          {filtered.map(m => <MovieCard key={m.id} movie={m} onDelete={onDelete} onToggleWatch={onToggleWatch} onToggleFavorite={onToggleFavorite} onOpen={onOpen} theme={t} />)}
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {filtered.map(m => (
            <div key={m.id} onClick={() => onOpen(m)} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 16px", background: t.surface, border: `1px solid ${t.border}`, borderRadius: 14, cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = GENRE_COLORS[m.genre] + "55"; e.currentTarget.style.background = t.surfaceHover; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.background = t.surface; }}>
              <MoviePoster movie={m} width={42} height={60} style={{ borderRadius: 8 }} />
              <div style={{ flex: 1, overflow: "hidden" }}>
                <div style={{ color: t.text, fontWeight: 700, fontSize: 14.5, fontFamily: "'Playfair Display',Georgia,serif" }}>{m.title}</div>
                <div style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 3, flexWrap: "wrap" }}>
                  <GBadge g={m.genre} /><span style={{ color: t.textMuted, fontSize: 12 }}>{m.year}</span>
                  {m.director && <span style={{ color: t.textMuted, fontSize: 12 }}>· {m.director}</span>}
                  {m.runtime && <span style={{ color: t.textMuted, fontSize: 12 }}>· {m.runtime}m</span>}
                  <Stars value={Math.round(m.rating / 2)} size={12} />
                  <span style={{ color: "#f5c518", fontSize: 12, fontWeight: 700 }}>{m.rating}</span>
                </div>
                {m.tags && m.tags.length > 0 && (
                  <div style={{ display: "flex", gap: 4, marginTop: 4 }}>
                    {m.tags.slice(0, 3).map(tag => <span key={tag} style={{ background: "rgba(230,57,70,0.1)", color: "#e63946", fontSize: 10, padding: "1px 7px", borderRadius: 10, fontWeight: 600 }}>#{tag}</span>)}
                  </div>
                )}
              </div>
              <div style={{ display: "flex", gap: 5, flexShrink: 0 }}>
                <button onClick={e => { e.stopPropagation(); onToggleWatch(m.id); }} style={{ padding: "6px 10px", borderRadius: 8, cursor: "pointer", background: t.inputBg, border: `1px solid ${t.border}`, color: m.watched ? "#4ecdc4" : t.textMuted }}>
                  <Ic n={m.watched ? "check" : "eyeOff"} s={13} />
                </button>
                <button onClick={e => { e.stopPropagation(); onToggleFavorite(m.id); }} style={{ padding: "6px 10px", borderRadius: 8, cursor: "pointer", background: t.inputBg, border: `1px solid ${t.border}`, color: m.favorite ? "#e91e8c" : t.textMuted }}>
                  <Ic n={m.favorite ? "heart" : "heartO"} s={13} />
                </button>
                <button onClick={e => { e.stopPropagation(); onDelete(m.id); }} style={{ padding: "6px 10px", borderRadius: 8, cursor: "pointer", background: "rgba(230,57,70,0.08)", border: "1px solid rgba(230,57,70,0.2)", color: "#e63946" }}>
                  <Ic n="trash" s={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {showForm && <AddMovieModal onAdd={onAdd} onClose={() => setShowForm(false)} dark={dark} />}
    </div>
  );
};

// ─── Favorites ────────────────────────────────────────────────────────────────
const Favorites = ({ movies, onDelete, onToggleWatch, onToggleFavorite, onOpen, dark }) => {
  const t = dark ? THEME.dark : THEME.light;
  const favs = movies.filter(m => m.favorite);
  return (
    <div style={{ padding: "38px 0" }}>
      <h1 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 32, fontWeight: 700, color: t.text, margin: 0 }}>Favorites</h1>
      <p style={{ color: t.textMuted, marginTop: 5, marginBottom: 30, fontSize: 14 }}>
        <span style={{ color: "#e91e8c", fontWeight: 700 }}>{favs.length}</span> movies you love
      </p>
      {favs.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0" }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>💔</div>
          <div style={{ fontSize: 20, color: t.textDim, fontFamily: "'Playfair Display',Georgia,serif" }}>No favorites yet</div>
          <div style={{ fontSize: 14, color: t.textMuted, marginTop: 8 }}>Tap the ♥ on any movie</div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 16 }}>
          {favs.map(m => <MovieCard key={m.id} movie={m} onDelete={onDelete} onToggleWatch={onToggleWatch} onToggleFavorite={onToggleFavorite} onOpen={onOpen} theme={t} />)}
        </div>
      )}
    </div>
  );
};

// ─── Watchlist ────────────────────────────────────────────────────────────────
const Watchlist = ({ movies, onDelete, onToggleWatch, onToggleFavorite, onOpen, dark }) => {
  const t = dark ? THEME.dark : THEME.light;
  const unwatched = movies.filter(m => !m.watched);
  const byGenre = unwatched.reduce((a, m) => { a[m.genre] = (a[m.genre] || 0) + 1; return a; }, {});

  return (
    <div style={{ padding: "38px 0" }}>
      <h1 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 32, fontWeight: 700, color: t.text, margin: 0 }}>Watchlist</h1>
      <p style={{ color: t.textMuted, marginTop: 5, marginBottom: 28, fontSize: 14 }}>
        <span style={{ color: "#f4a261", fontWeight: 700 }}>{unwatched.length}</span> movies to watch
        {unwatched.reduce((s, m) => s + (m.runtime || 0), 0) > 0 && (
          <span style={{ color: t.textMuted }}> · {Math.round(unwatched.reduce((s, m) => s + (m.runtime || 0), 0) / 60)}h {unwatched.reduce((s, m) => s + (m.runtime || 0), 0) % 60}m total</span>
        )}
      </p>

      {unwatched.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 0" }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
          <div style={{ fontSize: 20, color: t.textDim, fontFamily: "'Playfair Display',Georgia,serif" }}>All caught up!</div>
          <div style={{ fontSize: 14, color: t.textMuted, marginTop: 8 }}>You've watched everything in your library</div>
        </div>
      ) : (
        <>
          {Object.keys(byGenre).length > 1 && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 22 }}>
              {Object.entries(byGenre).sort((a, b) => b[1] - a[1]).map(([g, c]) => (
                <div key={g} style={{ background: (GENRE_COLORS[g] || "#888") + "15", border: `1px solid ${(GENRE_COLORS[g] || "#888")}33`, borderRadius: 10, padding: "6px 14px", display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ color: GENRE_COLORS[g] || "#888", fontWeight: 700, fontSize: 13 }}>{g}</span>
                  <span style={{ color: t.textMuted, fontSize: 12 }}>×{c}</span>
                </div>
              ))}
            </div>
          )}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 16 }}>
            {unwatched.map(m => <MovieCard key={m.id} movie={m} onDelete={onDelete} onToggleWatch={onToggleWatch} onToggleFavorite={onToggleFavorite} onOpen={onOpen} theme={t} />)}
          </div>
        </>
      )}
    </div>
  );
};

// ─── Stats ────────────────────────────────────────────────────────────────────
const StatsPage = ({ movies, dark }) => {
  const t = dark ? THEME.dark : THEME.light;
  const byGenre = movies.reduce((a, m) => { a[m.genre] = (a[m.genre] || 0) + 1; return a; }, {});
  const allRev = movies.flatMap(m => m.reviews);
  const avgRating = movies.length ? (movies.reduce((s, m) => s + m.rating, 0) / movies.length).toFixed(2) : 0;
  const mostReviewed = [...movies].sort((a, b) => b.reviews.length - a.reviews.length)[0];
  const highestRated = [...movies].sort((a, b) => b.rating - a.rating)[0];
  const barMax = Math.max(...Object.values(byGenre), 1);
  const totalRuntime = movies.filter(m => m.runtime).reduce((s, m) => s + m.runtime, 0);
  const watchedRuntime = movies.filter(m => m.watched && m.runtime).reduce((s, m) => s + m.runtime, 0);
  const byYear = movies.reduce((a, m) => { a[m.year] = (a[m.year] || 0) + 1; return a; }, {});
  const directorCounts = movies.filter(m => m.director).reduce((a, m) => { a[m.director] = (a[m.director] || 0) + 1; return a; }, {});
  const topDirector = Object.entries(directorCounts).sort((a, b) => b[1] - a[1])[0];

  return (
    <div style={{ padding: "38px 0" }}>
      <h1 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 32, fontWeight: 700, color: t.text, margin: 0 }}>Statistics</h1>
      <p style={{ color: t.textMuted, marginBottom: 32, marginTop: 6, fontSize: 14.5 }}>Deep insights into your library</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 12, marginBottom: 32 }}>
        {[
          { label: "Avg Rating", val: avgRating, icon: "star", color: "#f5c518", sub: "out of 10" },
          { label: "Total Reviews", val: allRev.length, icon: "award", color: "#9b59b6", sub: "written" },
          { label: "Completion", val: `${movies.length ? Math.round(movies.filter(m => m.watched).length / movies.length * 100) : 0}%`, icon: "check", color: "#4ecdc4", sub: "watched" },
          { label: "Genres", val: Object.keys(byGenre).length, icon: "tag", color: "#e63946", sub: "unique" },
          { label: "Total Runtime", val: `${Math.floor(totalRuntime / 60)}h`, icon: "clock", color: "#f4a261", sub: `${totalRuntime % 60}m total` },
          { label: "Watched Runtime", val: `${Math.floor(watchedRuntime / 60)}h`, icon: "trending", color: "#06d6a0", sub: "hours consumed" },
        ].map(c => (
          <div key={c.label} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 16, padding: "18px 16px", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -14, right: -14, width: 70, height: 70, borderRadius: "50%", background: c.color + "12" }} />
            <div style={{ width: 34, height: 34, borderRadius: 10, background: c.color + "20", display: "flex", alignItems: "center", justifyContent: "center", color: c.color, marginBottom: 10 }}><Ic n={c.icon} s={17} /></div>
            <div style={{ fontSize: 28, fontWeight: 800, color: t.text, fontFamily: "'Playfair Display',Georgia,serif" }}>{c.val}</div>
            <div style={{ fontSize: 12, color: t.textMuted, marginTop: 4 }}>{c.label}</div>
            <div style={{ fontSize: 11, color: c.color, marginTop: 2 }}>{c.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 18, padding: "22px", marginBottom: 20 }}>
        <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", color: t.text, fontSize: 18, margin: "0 0 18px" }}>Movies by Genre</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {Object.entries(byGenre).sort((a, b) => b[1] - a[1]).map(([g, c]) => (
            <div key={g} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 80, color: t.textDim, fontSize: 12.5, textAlign: "right", flexShrink: 0 }}>{g}</div>
              <div style={{ flex: 1, height: 28, background: dark ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.06)", borderRadius: 6, overflow: "hidden" }}>
                <div style={{ width: `${(c / barMax) * 100}%`, height: "100%", background: `linear-gradient(90deg,${GENRE_COLORS[g] || "#888"}cc,${GENRE_COLORS[g] || "#888"}55)`, borderRadius: 6, display: "flex", alignItems: "center", paddingLeft: 8, transition: "width 0.8s cubic-bezier(0.4,0,0.2,1)" }}>
                  <span style={{ color: "#fff", fontSize: 11.5, fontWeight: 700 }}>{c}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 18, padding: "22px", marginBottom: 20 }}>
        <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", color: t.text, fontSize: 18, margin: "0 0 18px" }}>Rating Distribution</h2>
        <div style={{ display: "flex", gap: 5, alignItems: "flex-end", height: 100 }}>
          {Array.from({ length: 10 }, (_, i) => {
            const cnt = movies.filter(m => m.rating >= i + 1 && m.rating < i + 2).length;
            const h = movies.length ? Math.max(4, (cnt / movies.length) * 96) : 4;
            return (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <span style={{ color: t.textMuted, fontSize: 10 }}>{cnt || ""}</span>
                <div style={{ width: "100%", height: `${h}%`, minHeight: 4, background: cnt > 0 ? "linear-gradient(0deg,#e63946,#f4a261)" : dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)", borderRadius: "3px 3px 0 0" }} />
                <span style={{ color: t.textMuted, fontSize: 10 }}>{i + 1}</span>
              </div>
            );
          })}
        </div>
      </div>

      {Object.keys(byYear).length > 1 && (
        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 18, padding: "22px", marginBottom: 20 }}>
          <h2 style={{ fontFamily: "'Playfair Display',Georgia,serif", color: t.text, fontSize: 18, margin: "0 0 14px" }}>By Decade / Year</h2>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {Object.entries(byYear).sort((a, b) => a[0] - b[0]).map(([y, c]) => (
              <div key={y} style={{ background: "rgba(230,57,70,0.1)", border: "1px solid rgba(230,57,70,0.2)", borderRadius: 10, padding: "6px 14px", textAlign: "center" }}>
                <div style={{ color: "#e63946", fontWeight: 700, fontSize: 16 }}>{c}</div>
                <div style={{ color: t.textMuted, fontSize: 11 }}>{y}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 12 }}>
        {mostReviewed && mostReviewed.reviews.length > 0 && (
          <div style={{ background: "rgba(155,89,182,0.08)", border: "1px solid rgba(155,89,182,0.2)", borderRadius: 15, padding: "16px" }}>
            <div style={{ color: "#9b59b6", fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8, fontWeight: 700 }}>Most Reviewed</div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <MoviePoster movie={mostReviewed} width={38} height={56} style={{ borderRadius: 7 }} />
              <div>
                <div style={{ color: t.text, fontWeight: 700, fontSize: 14, fontFamily: "'Playfair Display',Georgia,serif" }}>{mostReviewed.title}</div>
                <div style={{ color: "#9b59b6", fontSize: 12, marginTop: 3 }}>{mostReviewed.reviews.length} reviews</div>
              </div>
            </div>
          </div>
        )}
        {highestRated && (
          <div style={{ background: "rgba(245,197,24,0.08)", border: "1px solid rgba(245,197,24,0.2)", borderRadius: 15, padding: "16px" }}>
            <div style={{ color: "#f5c518", fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8, fontWeight: 700 }}>Highest Rated</div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <MoviePoster movie={highestRated} width={38} height={56} style={{ borderRadius: 7 }} />
              <div>
                <div style={{ color: t.text, fontWeight: 700, fontSize: 14, fontFamily: "'Playfair Display',Georgia,serif" }}>{highestRated.title}</div>
                <div style={{ color: "#f5c518", fontSize: 12, fontWeight: 700, marginTop: 3 }}>★ {highestRated.rating}</div>
              </div>
            </div>
          </div>
        )}
        {topDirector && topDirector[1] > 1 && (
          <div style={{ background: "rgba(78,205,196,0.08)", border: "1px solid rgba(78,205,196,0.2)", borderRadius: 15, padding: "16px" }}>
            <div style={{ color: "#4ecdc4", fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 8, fontWeight: 700 }}>Fav Director</div>
            <div style={{ color: t.text, fontWeight: 700, fontSize: 16, fontFamily: "'Playfair Display',Georgia,serif" }}>{topDirector[0]}</div>
            <div style={{ color: "#4ecdc4", fontSize: 12, marginTop: 3 }}>{topDirector[1]} movies</div>
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Discover ─────────────────────────────────────────────────────────────────
const Discover = ({ movies, onOpen, dark }) => {
  const t = dark ? THEME.dark : THEME.light;
  const [selectedGenre, setSelectedGenre] = useState("All");

  const discoverMovies = [
    { id: "d1", title: "The Shawshank Redemption", genre: "Drama", year: 1994, rating: 9.3, runtime: 142, director: "Frank Darabont", cast: ["Tim Robbins", "Morgan Freeman"] },
    { id: "d2", title: "The Godfather", genre: "Crime", year: 1972, rating: 9.2, runtime: 175, director: "Francis Ford Coppola", cast: ["Marlon Brando", "Al Pacino"] },
    { id: "d3", title: "The Dark Knight", genre: "Action", year: 2008, rating: 9.0, runtime: 152, director: "Christopher Nolan", cast: ["Christian Bale", "Heath Ledger"] },
    { id: "d4", title: "Pulp Fiction", genre: "Crime", year: 1994, rating: 8.9, runtime: 154, director: "Quentin Tarantino", cast: ["John Travolta", "Uma Thurman"] },
  ];

  const inLib = (title) => movies.some(m => m.title === title);
  const filtered = selectedGenre === "All" ? discoverMovies : discoverMovies.filter(m => m.genre === selectedGenre);

  return (
    <div style={{ padding: "38px 0" }}>
      <h1 style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 32, fontWeight: 700, color: t.text, margin: 0 }}>Discover</h1>
      <p style={{ color: t.textMuted, marginTop: 5, marginBottom: 28, fontSize: 14.5 }}>Critically acclaimed films to add to your library</p>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 28 }}>
        {["All", "Drama", "Crime", "Action"].map(g => (
          <button key={g} onClick={() => setSelectedGenre(g)} style={{ padding: "7px 16px", borderRadius: 20, cursor: "pointer", background: selectedGenre === g ? (GENRE_COLORS[g] || "#e63946") + "22" : t.inputBg, border: `1px solid ${selectedGenre === g ? (GENRE_COLORS[g] || "#e63946") + "55" : t.border}`, color: selectedGenre === g ? (GENRE_COLORS[g] || "#e63946") : t.textMuted, fontFamily: "inherit", fontSize: 13, fontWeight: 600 }}>{g}</button>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 16 }}>
        {filtered.map(m => {
          const gc = GENRE_COLORS[m.genre] || "#888";
          const alreadyIn = inLib(m.title);
          return (
            <div key={m.id} style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: 20, overflow: "hidden", transition: "all 0.2s" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = gc + "55"; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 16px 36px ${gc}18`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ position: "relative", height: 200, overflow: "hidden" }}>
                <MoviePoster movie={m} width="100%" height={200} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg,rgba(0,0,0,0.8) 0%,transparent 50%)" }} />
                <div style={{ position: "absolute", top: 8, left: 8 }}><GBadge g={m.genre} /></div>
                <div style={{ position: "absolute", bottom: 8, right: 8, background: "rgba(0,0,0,0.7)", borderRadius: 7, padding: "3px 8px", display: "flex", alignItems: "center", gap: 3 }}>
                  <span style={{ color: "#f5c518" }}><Ic n="star" s={11} /></span>
                  <span style={{ color: "#fff", fontSize: 12, fontWeight: 700 }}>{m.rating}</span>
                </div>
                {alreadyIn && (
                  <div style={{ position: "absolute", top: 8, right: 8, background: "rgba(78,205,196,0.85)", borderRadius: 8, padding: "3px 8px" }}>
                    <span style={{ color: "#fff", fontSize: 10, fontWeight: 700 }}>IN LIBRARY</span>
                  </div>
                )}
              </div>
              <div style={{ padding: "14px" }}>
                <h3 style={{ color: t.text, fontSize: 15, fontWeight: 700, margin: "0 0 4px", fontFamily: "'Playfair Display',Georgia,serif" }}>{m.title}</h3>
                <div style={{ color: t.textMuted, fontSize: 12, marginBottom: 8 }}>{m.year} · {m.runtime}m · {m.director}</div>
                <div style={{ color: t.textDim, fontSize: 12, marginBottom: 12 }}>{m.cast.slice(0, 2).join(", ")}</div>
                {alreadyIn ? (
                  <div style={{ padding: "8px", borderRadius: 9, background: "rgba(78,205,196,0.1)", border: "1px solid #4ecdc433", color: "#4ecdc4", fontSize: 12, fontWeight: 600, textAlign: "center" }}>✓ Already in Library</div>
                ) : (
                  <div style={{ padding: "8px", borderRadius: 9, background: "rgba(230,57,70,0.1)", border: "1px solid rgba(230,57,70,0.2)", color: "#e63946", fontSize: 12, fontWeight: 600, textAlign: "center" }}>
                    Add to your library via Movies tab
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [movies, setMovies] = useState(INITIAL_MOVIES);
  const [page, setPage] = useState("dashboard");
  const [dark, setDark] = useState(true);
  const [toast, setToast] = useState(null);
  const [detail, setDetail] = useState(null);
  const t = dark ? THEME.dark : THEME.light;

  useEffect(() => {
    if (detail) { const u = movies.find(m => m.id === detail.id); if (u) setDetail(u); }
  }, [movies]);

  const notify = (msg, type = "success") => setToast({ msg, type });
  const addMovie = m => { setMovies(p => [m, ...p]); notify("Movie added to your vault! 🎬"); };
  const delMovie = id => { setMovies(p => p.filter(m => m.id !== id)); if (detail?.id === id) setDetail(null); notify("Movie removed.", "error"); };
  const togWatch = id => { setMovies(p => p.map(m => m.id === id ? { ...m, watched: !m.watched, watchDate: !m.watched ? new Date().toISOString().split("T")[0] : null } : m)); notify("Watch status updated."); };
  const togFav = id => { setMovies(p => p.map(m => m.id === id ? { ...m, favorite: !m.favorite } : m)); notify("Favorites updated. ♥"); };
  const addRev = (mid, rev) => { setMovies(p => p.map(m => m.id === mid ? { ...m, reviews: [...m.reviews, rev] } : m)); notify("Review posted! ⭐", "info"); };
  const delRev = (mid, rid) => { setMovies(p => p.map(m => m.id === mid ? { ...m, reviews: m.reviews.filter(r => r.id !== rid) } : m)); notify("Review deleted.", "error"); };
  const saveNotes = (mid, notes) => { setMovies(p => p.map(m => m.id === mid ? { ...m, notes } : m)); notify("Notes saved."); };
  const likeReview = (mid, rid) => { setMovies(p => p.map(m => m.id === mid ? { ...m, reviews: m.reviews.map(r => r.id === rid ? { ...r, likes: (r.likes || 0) + 1 } : r) } : m)); };

  const shared = { movies, onDelete: delMovie, onToggleWatch: togWatch, onToggleFavorite: togFav, onOpen: setDetail, dark };
  const pages = {
    dashboard: <Dashboard {...shared} />,
    movies: <MoviesPage {...shared} onAdd={addMovie} />,
    favorites: <Favorites {...shared} />,
    watchlist: <Watchlist {...shared} />,
    stats: <StatsPage movies={movies} dark={dark} />,
    discover: <Discover movies={movies} onOpen={setDetail} dark={dark} />,
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        body{background:${t.bg};color:${t.text};font-family:'Segoe UI',system-ui,sans-serif;transition:background 0.3s,color 0.3s}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:${t.scrollbar};border-radius:3px}
        select option{background:${t.modalBg};color:${t.text}}
        @keyframes slideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        input[type=range]{-webkit-appearance:none;width:100%;height:4px;border-radius:99px;background:rgba(128,128,128,0.2);outline:none}
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:#f5c518;cursor:pointer}
      `}</style>
      <div style={{ minHeight: "100vh", background: t.bg, transition: "background 0.3s" }}>
        <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, pointerEvents: "none", zIndex: 0, background: dark ? "radial-gradient(ellipse at 15% 0%,rgba(230,57,70,0.07) 0%,transparent 55%),radial-gradient(ellipse at 85% 100%,rgba(69,123,157,0.06) 0%,transparent 55%)" : "radial-gradient(ellipse at 15% 0%,rgba(230,57,70,0.04) 0%,transparent 55%)" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <Navbar page={page} setPage={setPage} dark={dark} setDark={setDark} movies={movies} />
          <main style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px" }}>
            {pages[page]}
          </main>
        </div>
      </div>
      {detail && (
        <DetailModal movie={detail} onClose={() => setDetail(null)} onToggleWatch={togWatch} onToggleFavorite={togFav} onAddReview={addRev} onDeleteReview={delRev} onSaveNotes={saveNotes} onLikeReview={likeReview} dark={dark} />
      )}
      {toast && <Toast msg={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </>
  );
}
