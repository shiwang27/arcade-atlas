import { useEffect, useMemo, useRef, useState } from "react";
import { games, genres, leaderboard } from "./data";
import type { Game, Tab } from "./types";

const navItems: { id: Tab; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "⌂" },
  { id: "discover", label: "Discover", icon: "⌕" },
  { id: "leaderboard", label: "Leaderboard", icon: "♛" },
  { id: "profile", label: "My profile", icon: "◉" },
];

function App() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All games");
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [toast, setToast] = useState("");
  const [bestScore, setBestScore] = useState(() => {
    const stored = Number(window.localStorage.getItem("arcade-atlas-best-score"));
    return Number.isFinite(stored) && stored > 0 ? stored : 76840;
  });
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyboard = (event: KeyboardEvent) => {
      const commandKey = event.metaKey || event.ctrlKey;
      if (commandKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
      if (event.key === "/" && document.activeElement?.tagName !== "INPUT") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
      if (event.key === "Escape") {
        setSelectedGame(null);
        searchInputRef.current?.blur();
      }
    };

    window.addEventListener("keydown", handleKeyboard);
    return () => window.removeEventListener("keydown", handleKeyboard);
  }, []);

  const filteredGames = useMemo(() => {
    const search = query.trim().toLowerCase();
    return games.filter((game) => {
      const matchesGenre = genre === "All games" || game.genre === genre;
      const matchesQuery = !search || `${game.title} ${game.studio} ${game.genre}`.toLowerCase().includes(search);
      return matchesGenre && matchesQuery;
    });
  }, [genre, query]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  useEffect(() => {
    const handleGameMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.data?.type !== "neon-drift-score") return;
      const score = Number(event.data.score);
      if (!Number.isFinite(score)) return;

      setBestScore((currentBest) => {
        const nextBest = Math.max(currentBest, score);
        window.localStorage.setItem("arcade-atlas-best-score", String(nextBest));
        return nextBest;
      });
      setToast(`Run recorded · ${score.toLocaleString()} points`);
      window.setTimeout(() => setToast(""), 2600);
    };

    window.addEventListener("message", handleGameMessage);
    return () => window.removeEventListener("message", handleGameMessage);
  }, []);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-lockup">
          <div className="brand-mark">A</div>
          <div>
            <div className="brand-name">Arcade Atlas</div>
            <div className="brand-subtitle">Game discovery hub</div>
          </div>
        </div>

        <div className="sidebar-label">Workspace</div>
        <nav className="primary-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              className={`nav-item ${activeTab === item.id ? "is-active" : ""}`}
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              aria-current={activeTab === item.id ? "page" : undefined}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
              {item.id === "leaderboard" && <span className="nav-badge">5</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-card">
          <span className="eyebrow">Weekly challenge</span>
          <strong>Beat 90,000 in Neon Drift</strong>
          <div className="challenge-progress"><span style={{ width: "78%" }} /></div>
          <div className="challenge-meta"><span>76,840 pts</span><span>90k goal</span></div>
        </div>

        <div className="sidebar-footer">
          <button className="help-link" onClick={() => notify("Help center coming soon")}>?</button>
          <span>Need a hand?</span>
          <button className="feedback-link" onClick={() => notify("Thanks — feedback is on its way")}>Send feedback</button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><span>/</span><strong>{navItems.find((item) => item.id === activeTab)?.label}</strong></div>
          <div className="topbar-actions">
            <span className="demo-status"><span className="status-pulse" /> Demo workspace</span>
            <label className="search-box">
              <span>⌕</span>
              <input ref={searchInputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search games" aria-label="Search games" />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button" aria-label="Notifications" onClick={() => notify("You are all caught up")}>♢<span className="notification-dot" /></button>
            <button className="avatar-button" onClick={() => setActiveTab("profile")} aria-label="Open profile">AR</button>
          </div>
        </header>

        <div className="page-wrap">
          {activeTab === "overview" && <Overview onPlay={setSelectedGame} onDiscover={() => setActiveTab("discover")} />}
          {activeTab === "discover" && <Discover games={filteredGames} genre={genre} onGenre={setGenre} onPlay={setSelectedGame} />}
          {activeTab === "leaderboard" && <Leaderboard bestScore={bestScore} onPlay={() => setSelectedGame(games[0])} />}
          {activeTab === "profile" && <Profile onPlay={() => setSelectedGame(games[0])} />}
        </div>
      </main>

      {selectedGame && <GameModal game={selectedGame} onClose={() => setSelectedGame(null)} onNotify={notify} />}
      {toast && <div className="toast" role="status" aria-live="polite">{toast}</div>}
    </div>
  );
}

function Overview({ onPlay, onDiscover }: { onPlay: (game: Game) => void; onDiscover: () => void }) {
  return (
    <>
      <section className="welcome-row">
        <div>
          <p className="eyebrow">Tuesday, 09 December 2026</p>
          <h1>Good evening, Alex <span className="wave">✦</span></h1>
          <p className="muted-copy">Pick up where you left off or find your next favorite world.</p>
        </div>
        <button className="ghost-button" onClick={onDiscover}>Explore all games</button>
      </section>

      <section className="hero-card">
        <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
        <div className="hero-content">
          <div className="hero-kicker"><span className="live-dot" /> Featured game <span className="divider-dot">•</span> 2.4k playing now</div>
          <h2>Neon<br /><em>Drift</em></h2>
          <p>Find the cleanest line through a city that never sleeps.</p>
          <div className="hero-actions"><button className="primary-button" onClick={() => onPlay(games[0])}>Play now</button><button className="text-button" onClick={() => onPlay(games[0])}>View details</button></div>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="sun" /><div className="mountain mountain-back" /><div className="mountain mountain-front" /><div className="road" /><div className="car">▰</div><span className="art-label">01 / 06</span></div>
      </section>

      <section className="stats-grid">
        <StatCard label="Games played" value="24" trend="+3 this week" icon="◈" tone="violet" />
        <StatCard label="Hours explored" value="18.6" trend="+4.2h this week" icon="◷" tone="cyan" />
        <StatCard label="Top percentile" value="12%" trend="Up from 18%" icon="♛" tone="orange" />
        <StatCard label="Atlas streak" value="07 days" trend="Best: 14 days" icon="✦" tone="pink" />
      </section>

      <BuildSignals />

      <section className="section-block">
        <div className="section-heading"><div><span className="eyebrow">Continue playing</span><h3>Back in the flow</h3></div><button className="small-link" onClick={onDiscover}>View library</button></div>
        <div className="continue-card">
          <div className="game-thumb thumb-violet"><span>✦</span><div className="thumb-lines" /></div>
          <div className="continue-info"><div className="meta-row"><span className="tag">ARCADE</span><span className="muted-small">Last played 2h ago</span></div><h4>Neon Drift</h4><p>Chapter 4 · Midnight Circuit</p><div className="progress-row"><div className="wide-progress"><span style={{ width: "72%" }} /></div><span>72%</span></div></div>
          <button className="round-play" onClick={() => onPlay(games[0])} aria-label="Continue playing Neon Drift">▶</button>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading"><div><span className="eyebrow">Curated for you</span><h3>Trending in the Atlas</h3></div><button className="small-link" onClick={onDiscover}>See all</button></div>
        <div className="game-grid">{games.slice(1, 4).map((game) => <GameCard key={game.id} game={game} onPlay={onPlay} />)}</div>
      </section>
    </>
  );
}

function StatCard({ label, value, trend, icon, tone }: { label: string; value: string; trend: string; icon: string; tone: string }) {
  return <div className={`stat-card stat-${tone}`}><div className="stat-top"><span>{label}</span><span className="stat-icon">{icon}</span></div><strong>{value}</strong><small><span className="trend-dot">↑</span> {trend}</small></div>;
}

function BuildSignals() {
  return <section className="build-signals" aria-labelledby="build-signals-title">
    <div className="section-heading build-heading"><div><span className="eyebrow">Frontend craft</span><h3 id="build-signals-title">Built for the way products ship</h3></div><span className="quality-badge"><span>✓</span> v1.0 ready</span></div>
    <div className="signal-grid">
      <article className="signal-card"><span className="signal-icon signal-violet">⌘</span><div><strong>Responsive by default</strong><p>Fluid layout, mobile navigation, and touch-friendly states.</p></div><span className="signal-state">Ready</span></article>
      <article className="signal-card"><span className="signal-icon signal-cyan">◌</span><div><strong>Async UI states</strong><p>Search, filtering, empty states, and launch feedback are visible.</p></div><span className="signal-state">Ready</span></article>
      <article className="signal-card"><span className="signal-icon signal-green">⌁</span><div><strong>Unity bridge</strong><p>WebGL launch boundary and C# score submission path are documented.</p></div><span className="signal-state">Ready</span></article>
    </div>
    <div className="stack-rail"><span className="stack-label">Built with</span><span className="stack-pill">React</span><span className="stack-pill">TypeScript</span><span className="stack-pill">Vite</span><span className="stack-pill">CSS</span><span className="stack-pill">Unity</span><span className="stack-pill">C#</span></div>
  </section>;
}

function Discover({ games: visibleGames, genre, onGenre, onPlay }: { games: Game[]; genre: string; onGenre: (value: string) => void; onPlay: (game: Game) => void }) {
  return <>
    <section className="page-title"><div><span className="eyebrow">The catalog</span><h1>Find your next world</h1><p className="muted-copy">Fresh releases, hidden gems, and games worth getting lost in.</p></div><div className="catalog-count"><strong>{visibleGames.length}</strong><span>matches</span></div></section>
    <div className="filter-row">{genres.map((item) => <button key={item} className={`filter-chip ${genre === item ? "is-selected" : ""}`} onClick={() => onGenre(item)}>{item}</button>)}</div>
    {visibleGames.length ? <div className="game-grid discover-grid">{visibleGames.map((game) => <GameCard key={game.id} game={game} onPlay={onPlay} />)}</div> : <div className="empty-state"><span>⌁</span><h3>No games found</h3><p>Try a different search or category.</p></div>}
  </>;
}

function GameCard({ game, onPlay }: { game: Game; onPlay: (game: Game) => void }) {
  return <article className="game-card"><div className={`game-cover cover-${game.accent}`}><span className="cover-icon">{game.icon}</span><span className="cover-number">{game.id.slice(0, 2).toUpperCase()}</span><div className="cover-orbit" /></div><div className="game-card-body"><div className="meta-row"><span className="tag">{game.genre}</span><span className="rating">★ {game.rating}</span></div><h4>{game.title}</h4><p>{game.description}</p><div className="card-footer"><span className="muted-small">{game.players} players</span><button className="mini-play" onClick={() => onPlay(game)}>Play</button></div></div></article>;
}

function Leaderboard({ bestScore, onPlay }: { bestScore: number; onPlay: () => void }) {
  const gapToFirst = Math.max(0, leaderboard[0].score - bestScore);
  return <>
    <section className="page-title"><div><span className="eyebrow">Competitive corner</span><h1>Leaderboard</h1><p className="muted-copy">A little friendly pressure makes the best runs.</p></div><button className="primary-button compact" onClick={onPlay}>Play Neon Drift</button></section>
    <section className="leaderboard-layout"><div className="leaderboard-card"><div className="leaderboard-header"><div><span className="eyebrow">Neon Drift</span><h3>Weekly high scores</h3></div><span className="period-pill">This week⌄</span></div>{leaderboard.map((entry) => <div className={`leader-row ${entry.name === "You" ? "you-row" : ""}`} key={entry.rank}><span className="rank">{String(entry.rank).padStart(2, "0")}</span><span className={`leader-avatar ${entry.tone}`}>{entry.name === "You" ? "YO" : entry.initials}</span><strong>{entry.name}</strong><span className="score">{entry.name === "You" ? bestScore.toLocaleString() : entry.score.toLocaleString()} <small>pts</small></span></div>)}</div><div className="challenge-panel"><span className="eyebrow">Your best run</span><div className="challenge-score">{bestScore.toLocaleString()}</div><span className="muted-small">You are {gapToFirst.toLocaleString()} points from first place.</span><div className="score-bars"><span style={{ height: "45%" }} /><span style={{ height: "62%" }} /><span style={{ height: "50%" }} /><span style={{ height: "84%" }} /><span style={{ height: "72%" }} /><span style={{ height: "100%" }} /></div><button className="secondary-button" onClick={onPlay}>Beat your score</button></div></section>
  </>;
}

function Profile({ onPlay }: { onPlay: () => void }) {
  return <>
    <section className="profile-header"><div className="profile-avatar-large">AR</div><div><span className="eyebrow">Member since 2026</span><h1>Alex Rivera</h1><p className="muted-copy">Curious player · Arcade explorer · 24 games completed</p></div><button className="ghost-button" onClick={() => onPlay()}>Play something</button></section>
    <section className="profile-grid"><div className="profile-panel"><div className="section-heading"><div><span className="eyebrow">Your activity</span><h3>Atlas in numbers</h3></div></div><div className="profile-stat-list"><div><span>Games completed</span><strong>24</strong></div><div><span>Favorite genre</span><strong>Arcade</strong></div><div><span>Best streak</span><strong>14 days</strong></div><div><span>Community rank</span><strong>#5,284</strong></div></div></div><div className="profile-panel accent-panel"><span className="eyebrow">Achievement unlocked</span><div className="achievement-icon">✦</div><h3>First light</h3><p>Finish your first featured game.</p><span className="muted-small">Unlocked 2 days ago</span></div></section>
    <section className="case-study-card"><div><span className="eyebrow">Frontend case study</span><h3>Arcade Atlas is more than a visual concept.</h3><p>It makes the implementation visible: reusable cards, responsive states, keyboard search, accessible navigation, and a documented Unity WebGL boundary.</p></div><div className="case-study-list"><span><b>01</b> Product UI</span><span><b>02</b> Interaction design</span><span><b>03</b> Integration thinking</span></div></section>
  </>;
}

function GameModal({ game, onClose, onNotify }: { game: Game; onClose: () => void; onNotify: (message: string) => void }) {
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><div className="game-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={onClose} aria-label="Close">×</button><div className={`modal-stage stage-${game.accent}`}><iframe title={`${game.title} playable demo`} src={import.meta.env.VITE_UNITY_BUILD_URL ?? "/unity/neon-drift/index.html"} className="unity-frame" allow="autoplay; fullscreen" /><div className="stage-status"><span className="live-dot" /> Playable build · Unity-ready slot</div></div><div className="modal-body"><div className="meta-row"><span className="tag">{game.genre}</span><span className="rating">★ {game.rating}</span></div><h2 id="modal-title">{game.title}</h2><p>{game.description}</p><div className="modal-details"><div><span>Studio</span><strong>{game.studio}</strong></div><div><span>Players</span><strong>{game.players}</strong></div><div><span>Session</span><strong>~12 min</strong></div></div><div className="modal-actions"><button className="primary-button" onClick={() => onNotify(`${game.title} is playable above — replace the demo URL with your Unity WebGL build when ready.`)}>Play demo</button><button className="text-button" onClick={() => onNotify("Game saved to your library")}>♡ Save to library</button></div></div></div></div>;
}

export default App;
