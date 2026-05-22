import { useState, useCallback } from "react";
import "./senate.css";

// ─── Data ────────────────────────────────────────────────────────────────────
const MALE_NAMES = [
  "Augustus Blake","Reginald Vance","Theodore Harrow","Edmund Crest",
  "Leopold Ashford","Cornelius Wren","Montgomery Hale","Percival Stone",
  "Archibald Moor","Clifford Dusk","Barnabas Quill","Sylvester Crane",
  "Ferdinand Cross","Ignatius Fenn","Octavius Vail","Horatio Marsh",
  "Aldous Pyre","Thaddeus Gault","Alistair Webb","Cedric Lorne",
  "Rutherford Caine","Siegfried Nobl","Wallace Trent","Benedict Hurst"
];
const FEMALE_NAMES = [
  "Constance Avery","Wilhelmina Cross","Isadora Vane","Evangeline Moor",
  "Cordelia Ashby","Arabella Stone","Millicent Faye","Rosalind Prest",
  "Octavia Lorne","Lavinia Crest","Celestine Hale","Valentina Dusk",
  "Seraphina Webb","Dorothea Quill","Clementine Ash","Prudence Gault",
  "Annalise Crane","Josephine Vail","Georgiana Marsh","Beatrix Nobl",
  "Harriet Fenn","Elspeth Trent","Lysandra Hurst","Magnolia Caine"
];

// SVG face avatars — stylized, robe-era characters
function SenatorAvatar({ gender, state, votes, isWinner }) {
  const isRevealed = state === "revealed";
  const isSelected = state === "selected";
  const skinTones = ["#f5cba7","#e8b88a","#c8956c","#a0674a","#7c4a2d"];
  // deterministic-ish skin based on name hash passed via key – we just pick index from votes
  const skin = skinTones[votes % skinTones.length];

  const hairColors = gender === "M"
    ? ["#2c1a0e","#5c3d1e","#8b6914","#c0c0c0","#1a1a1a"]
    : ["#1a1a1a","#6b3a2a","#c4a35a","#8b4513","#d4b483"];
  const hair = hairColors[votes % hairColors.length];

  return (
    <svg viewBox="0 0 80 110" xmlns="http://www.w3.org/2000/svg" className="senator-svg">
      {/* Robe body */}
      <path d="M8 110 L8 68 Q40 58 72 68 L72 110 Z" fill="#8B0000" />
      {/* Robe collar gold trim */}
      <path d="M28 68 Q40 62 52 68 L48 80 Q40 76 32 80 Z" fill="#C9A84C" />
      {/* Robe left lapel */}
      <path d="M8 68 L28 68 L32 80 L18 90 Z" fill="#7a0000" />
      {/* Robe right lapel */}
      <path d="M72 68 L52 68 L48 80 L62 90 Z" fill="#7a0000" />
      {/* Gold sash */}
      <path d="M20 72 Q40 66 60 72 L58 78 Q40 72 22 78 Z" fill="#C9A84C" opacity="0.7" />
      {/* Neck */}
      <rect x="34" y="56" width="12" height="14" rx="4" fill={skin} />
      {/* Head */}
      <ellipse cx="40" cy="44" rx="18" ry="20" fill={skin} />
      {/* Hair — male */}
      {gender === "M" ? (
        <path d="M22 38 Q22 20 40 20 Q58 20 58 38 Q58 28 40 26 Q22 28 22 38 Z" fill={hair} />
      ) : (
        <>
          <path d="M22 38 Q22 18 40 18 Q58 18 58 38 Q56 22 40 22 Q24 22 22 38 Z" fill={hair} />
          <path d="M22 38 Q18 50 20 62 Q24 60 26 52 Z" fill={hair} />
          <path d="M58 38 Q62 50 60 62 Q56 60 54 52 Z" fill={hair} />
        </>
      )}
      {/* Eyes */}
      <ellipse cx="33" cy="44" rx="3.5" ry="3" fill="#fff" />
      <ellipse cx="47" cy="44" rx="3.5" ry="3" fill="#fff" />
      <circle cx="33.5" cy="44.5" r="1.8" fill="#2c1a0e" />
      <circle cx="47.5" cy="44.5" r="1.8" fill="#2c1a0e" />
      {/* Nose */}
      <path d="M39 47 Q37 52 40 53 Q43 52 41 47" fill="none" stroke={skin === "#f5cba7" ? "#d4a070" : "#7c4a2d"} strokeWidth="1" />
      {/* Mouth */}
      <path d="M34 57 Q40 61 46 57" fill="none" stroke="#8b4513" strokeWidth="1.5" strokeLinecap="round" />

      {/* Revealed vote badge */}
      {isRevealed && (
        <g>
          <rect x="22" y="90" width="36" height="18" rx="4"
            fill={isWinner ? "#C9A84C" : "#1a0000"}
            stroke={isWinner ? "#fff8dc" : "#8B0000"}
            strokeWidth="1"
          />
          <text x="40" y="103" textAnchor="middle" fontSize="10" fontWeight="700"
            fill={isWinner ? "#1a1000" : "#ffaaaa"}
            fontFamily="Cinzel, serif"
          >
            {votes}v
          </text>
        </g>
      )}
      {/* Selected indicator */}
      {isSelected && !isRevealed && (
        <circle cx="40" cy="8" r="5" fill="#C9A84C" />
      )}
    </svg>
  );
}

// ─── Game Logic ───────────────────────────────────────────────────────────────
function buildSenate() {
  const allNames = [...MALE_NAMES, ...FEMALE_NAMES];
  // pick 12 male, 12 female names randomly
  const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
  const males = shuffle(MALE_NAMES).slice(0, 12);
  const females = shuffle(FEMALE_NAMES).slice(0, 12);
  const combined = shuffle([
    ...males.map(n => ({ name: n, gender: "M" })),
    ...females.map(n => ({ name: n, gender: "F" }))
  ]);

  const winnerIdx = Math.floor(Math.random() * 24);

  return combined.map((s, i) => ({
    id: i,
    name: s.name,
    gender: s.gender,
    isWinner: i === winnerIdx,
    votes: i === winnerIdx
      ? 13 + Math.floor(Math.random() * 12) // 13–24
      : Math.floor(Math.random() * 13),     // 0–12
  }));
}

// ─── Components ───────────────────────────────────────────────────────────────
function Modal({ type, senator, onReset }) {
  const isVictory = type === "victory";
  return (
    <div className="modal-backdrop">
      <div className={`modal-card ${isVictory ? "modal-victory" : "modal-defeat"}`}>
        <div className="modal-icon">{isVictory ? "⚖️" : "🔨"}</div>
        <div className="modal-decree">{isVictory ? "ORDER IN THE COURT" : "THE AYES HAVE IT NOT"}</div>
        <div className="modal-title">
          {isVictory
            ? `${senator.name} Elected Senate President`
            : `Motion Fails — ${senator.name}`}
        </div>
        <div className="modal-votes">
          {isVictory
            ? `Secured with ${senator.votes} votes — a clear majority of the chamber.`
            : `Received only ${senator.votes} votes — fell short of the 13-vote threshold.`}
        </div>
        <button className="btn-convene" onClick={onReset}>
          {isVictory ? "Convene Next Session" : "Try Again"}
        </button>
      </div>
    </div>
  );
}

function SenatorCard({ senator, gameState, onSelect }) {
  const isClickable = gameState === "playing";
  const isSelected = senator.id === senator._selectedId;
  const isRevealed = gameState !== "playing";

  let cardState = "idle";
  if (isRevealed) {
    cardState = senator.isWinner ? "winner" : "loser";
  }

  return (
    <div
      className={`senator-card ${cardState} ${isClickable ? "clickable" : ""}`}
      onClick={() => isClickable && onSelect(senator)}
      title={gameState === "playing" ? `Senator ${senator.name.split(" ")[1]}` : senator.name}
    >
      <div className="senator-avatar-wrap">
        <SenatorAvatar
          gender={senator.gender}
          state={isRevealed ? "revealed" : "idle"}
          votes={senator.votes}
          isWinner={senator.isWinner}
        />
      </div>
      <div className="senator-nameplate">
        <span className="senator-title">Sen.</span>
        <span className="senator-surname">{senator.name.split(" ")[1]}</span>
      </div>
      {isRevealed && (
        <div className={`vote-bar-wrap ${senator.isWinner ? "vote-win" : "vote-lose"}`}>
          <div
            className="vote-bar-fill"
            style={{ width: `${(senator.votes / 24) * 100}%` }}
          />
          <span className="vote-count">{senator.votes}</span>
        </div>
      )}
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [senators, setSenators] = useState(() => buildSenate());
  const [gameState, setGameState] = useState("playing"); // playing | victory | defeat
  const [selectedSenator, setSelectedSenator] = useState(null);

  const handleSelect = useCallback((senator) => {
    setSelectedSenator(senator);
    setGameState(senator.isWinner ? "victory" : "defeat");
  }, []);

  const handleReset = useCallback(() => {
    setSenators(buildSenate());
    setSelectedSenator(null);
    setGameState("playing");
  }, []);

  return (
    <div className="senate-root">
      {/* Architectural background elements */}
      <div className="chamber-bg" />
      <div className="chamber-columns">
        {[...Array(8)].map((_, i) => <div key={i} className="column" />)}
      </div>
      <div className="chamber-arch" />

      {/* Header / Rostrum */}
      <header className="rostrum">
        <div className="rostrum-seal">⚖</div>
        <div className="rostrum-text">
          <div className="rostrum-title">THE SENATE FLOOR</div>
          <div className="rostrum-subtitle">Election Night — Presidential Vote</div>
        </div>
        <div className="rostrum-rule">
          {gameState === "playing"
            ? "Identify the senator who secured a majority of 13 or more votes"
            : "The votes have been revealed — the chamber has spoken"}
        </div>
      </header>

      {/* Vote threshold indicator */}
      <div className="threshold-bar">
        <span className="threshold-label">Majority Threshold</span>
        <div className="threshold-track">
          <div className="threshold-mark" style={{ left: `${(13/24)*100}%` }}>
            <span className="threshold-value">13</span>
          </div>
        </div>
        <span className="threshold-label">24 Votes Total</span>
      </div>

      {/* Senator Grid */}
      <main className="chamber-floor">
        <div className="senators-grid">
          {senators.map((s) => (
            <SenatorCard
              key={s.id}
              senator={s}
              gameState={gameState}
              onSelect={handleSelect}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="chamber-footer">
        <span>24 Senators · 1 Majority Winner · Click to Reveal</span>
        {gameState !== "playing" && (
          <button className="btn-convene-sm" onClick={handleReset}>
            Convene Next Session
          </button>
        )}
      </footer>

      {/* Modal overlay */}
      {(gameState === "victory" || gameState === "defeat") && selectedSenator && (
        <Modal type={gameState} senator={selectedSenator} onReset={handleReset} />
      )}
    </div>
  );
}
