import { useEffect, useRef, useState } from "react";
import { MODE_META } from "./data.js";
import {
  applyBlessingToNextWave,
  blessingChoices,
  createRound,
  dailySeedKey,
  finalScore,
  hashString,
  removeSelected,
  runMove,
  runSupply,
  serveOrder,
  tickRound,
  useSkill,
} from "./game.js";
import { Glyph } from "./icons.jsx";
import { ModalHost } from "./modals.jsx";
import { BackgroundOrnaments, GalleryScreen, GameScreen, HomeScreen } from "./screens.jsx";

const SAVE_KEY = "shugo-magic-kitchen-v1";

function loadProfile() {
  const fallback = {
    coins: 1280,
    level: 1,
    wins: 0,
    bestCombo: 0,
    bestScore: 0,
    dailyBest: {},
    sound: true,
    music: true,
    reducedMotion: false,
  };
  try {
    const stored = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
    if (!stored || typeof stored !== "object") return fallback;
    return { ...fallback, ...stored, dailyBest: { ...(stored.dailyBest || {}) } };
  } catch {
    return fallback;
  }
}

export function App() {
  const [profile, setProfile] = useState(loadProfile);
  const [screen, setScreen] = useState("home");
  const [round, setRound] = useState(null);
  const [modal, setModal] = useState(null);
  const [blessingOptions, setBlessingOptions] = useState([]);
  const [toast, setToast] = useState(null);
  const [lastScore, setLastScore] = useState(0);
  const toastTimer = useRef(null);

  useEffect(() => {
    localStorage.setItem(SAVE_KEY, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    document.title = "甜心魔法厨房 · 守护甜心主题合成游戏";
  }, []);

  useEffect(() => {
    if (screen !== "game" || !round || round.status !== "playing" || round.paused || modal) {
      return undefined;
    }
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = Math.min(0.6, (now - last) / 1000);
      last = now;
      setRound((current) => (current ? tickRound(current, delta) : current));
    }, 180);
    return () => window.clearInterval(timer);
  }, [screen, round?.status, round?.paused, modal]);

  useEffect(() => {
    if (screen === "game" && round?.status === "lost" && !modal) {
      const score = finalScore(round);
      setLastScore(score);
      setModal({ type: "result", finished: round, score });
    }
  }, [round?.status, screen, modal]);

  function notify(message, tone = "info") {
    window.clearTimeout(toastTimer.current);
    setToast({ message, tone, id: Date.now() });
    toastTimer.current = window.setTimeout(() => setToast(null), 2200);
  }

  function startMode(mode, levelOverride) {
    const today = dailySeedKey();
    const level = levelOverride ?? (mode === "normal" ? profile.level : 1);
    const seed =
      mode === "daily"
        ? hashString(`shugo-daily-${today}`)
        : hashString(`${mode}-${Date.now()}-${profile.wins}-${level}-${Math.random()}`);
    const nextRound = createRound({ mode, level, wave: 1, seed });
    setRound(nextRound);
    setScreen("game");
    setModal(null);
    setBlessingOptions([]);
    setLastScore(0);
    notify(`${MODE_META[mode].title}开始！${MODE_META[mode].description}`, "success");
  }

  function finishRound(finished) {
    const score = finalScore(finished);
    const today = dailySeedKey();
    setLastScore(score);
    setProfile((current) => {
      const dailyBest = { ...current.dailyBest };
      if (finished.mode === "daily") {
        dailyBest[today] = Math.max(current.dailyBest[today] || 0, score);
      }
      return {
        ...current,
        coins: current.coins + finished.coinsEarned,
        wins: current.wins + 1,
        level: finished.mode === "normal" ? current.level + 1 : current.level,
        bestCombo: Math.max(current.bestCombo, finished.maxCombo),
        bestScore: Math.max(current.bestScore, score),
        dailyBest,
      };
    });
    setModal({ type: "result", finished, score });
  }

  function handleCellClick(index) {
    if (!round || round.status !== "playing" || round.paused) return;
    if (round.selected === null) {
      if (round.board[index]) {
        setRound({ ...round, selected: index });
      } else {
        notify("先选一份案板上的食材吧", "warning");
      }
      return;
    }
    const result = runMove(round, round.selected, index);
    setRound(result.round);
    if (result.round.lastAction !== round.lastAction) {
      notify(result.round.lastAction, result.event?.type === "merge" ? "success" : "info");
    }
  }

  function handleSupply() {
    if (!round || round.status !== "playing" || round.paused) return;
    const next = runSupply(round);
    setRound(next);
    notify(next.lastAction, "success");
  }

  function handleRemove() {
    if (!round || round.status !== "playing" || round.paused) return;
    const result = removeSelected(round);
    setRound(result.round);
    notify(result.message, "info");
  }

  function handleSkill(skillId) {
    if (!round || round.status !== "playing" || round.paused) return;
    const result = useSkill(round, skillId);
    setRound(result.round);
    notify(result.message, result.round === round ? "warning" : "success");
  }

  function handleServe(orderId) {
    if (!round || round.status !== "playing" || round.paused) return;
    const result = serveOrder(round, orderId);
    const next = result.round;
    setRound(next);
    notify(next.lastAction, result.event?.type === "missing" ? "warning" : "success");

    if (next.status === "blessing") {
      setBlessingOptions(blessingChoices(next));
      setModal({ type: "blessing" });
    } else if (next.status === "won") {
      finishRound(next);
    }
  }

  function chooseBlessing(blessing) {
    if (!round) return;
    const next = applyBlessingToNextWave(round, blessing);
    setRound(next);
    setBlessingOptions([]);
    setModal(null);
    notify(`祝福生效：${blessing.name}！第 ${next.wave} 波开始。`, "success");
  }

  function returnHome() {
    setScreen("home");
    setRound(null);
    setModal(null);
    setBlessingOptions([]);
  }

  function updateProfile(patch) {
    setProfile((current) => ({ ...current, ...patch }));
  }

  const currentDailyKey = dailySeedKey();
  const dailyBest = profile.dailyBest[currentDailyKey] || 0;
  const activeModal = modal ? (
    <ModalHost
      modal={modal}
      round={round}
      profile={profile}
      blessingOptions={blessingOptions}
      dailyBest={dailyBest}
      lastScore={lastScore}
      onClose={() => setModal(null)}
      onReplay={() =>
        startMode(modal.finished?.mode || (modal.type === "dailyBoard" ? "daily" : "normal"))
      }
      onNext={() => startMode("normal")}
      onHome={returnHome}
      onDailyBoard={() => setModal({ type: "dailyBoard" })}
      onChooseBlessing={chooseBlessing}
      onUpdateProfile={updateProfile}
    />
  ) : null;

  return (
    <div
      className={`app-shell ${profile.reducedMotion ? "reduced-motion" : ""} ${
        round?.mode === "rogue" ? "night-theme" : ""
      }`}
    >
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <BackgroundOrnaments />

      {screen === "home" && (
        <HomeScreen
          profile={profile}
          dailyBest={dailyBest}
          onStart={() => startMode("normal")}
          onDaily={() => startMode("daily")}
          onRogue={() => startMode("rogue")}
          onGallery={() => setScreen("gallery")}
          onHelp={() => setModal({ type: "help" })}
          onSettings={() => setModal({ type: "settings" })}
        />
      )}

      {screen === "gallery" && <GalleryScreen onBack={() => setScreen("home")} />}

      {screen === "game" && round && (
        <GameScreen
          round={round}
          profile={profile}
          onBack={returnHome}
          onCellClick={handleCellClick}
          onCellDrag={handleCellClick}
          onSupply={handleSupply}
          onRemove={handleRemove}
          onSkill={handleSkill}
          onServe={handleServe}
          onPause={() => setRound({ ...round, paused: !round.paused })}
          onHelp={() => setModal({ type: "help" })}
        />
      )}

      {toast && (
        <div className={`toast toast-${toast.tone}`} role="status">
          <Glyph name="Sparkle" size={18} />
          <span>{toast.message}</span>
        </div>
      )}
      {activeModal}
    </div>
  );
}
