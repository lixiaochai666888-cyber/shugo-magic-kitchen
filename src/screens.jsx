import { useEffect, useMemo, useState } from "react";
import {
  CHARACTERS,
  CHARACTER_BY_ID,
  DISH_CHAINS,
  HEART_COLORS,
  MODE_META,
  SKILLS,
  characterPath,
} from "./data.js";
import { dailySeedKey, describeContract, dishAt, pendingOrders } from "./game.js";
import { Glyph } from "./icons.jsx";

export function BackgroundOrnaments() {
  return (
    <div className="background-ornaments" aria-hidden="true">
      <Glyph name="Heart" className="floating-glyph glyph-a" />
      <Glyph name="Spade" className="floating-glyph glyph-b" />
      <Glyph name="Club" className="floating-glyph glyph-c" />
      <Glyph name="Diamond" className="floating-glyph glyph-d" />
      <Glyph name="Sparkle" className="floating-glyph glyph-e" />
      <Glyph name="StarFour" className="floating-glyph glyph-f" />
      <Glyph name="Crown" className="floating-glyph glyph-g" />
      <Glyph name="CastleTurret" className="floating-glyph glyph-castle" weight="duotone" />
    </div>
  );
}

export function HomeScreen({
  profile,
  dailyBest,
  onStart,
  onDaily,
  onRogue,
  onGallery,
  onHelp,
  onSettings,
}) {
  const expPercent = Math.min(88, 28 + profile.wins * 7);
  return (
    <main className="home-screen">
      <header className="home-topbar glass-card">
        <div className="player-chip">
          <div className="player-avatar">
            <img src={characterPath("amu")} alt="日奈森亚梦" />
          </div>
          <div className="player-copy">
            <span>甜心见习主厨</span>
            <strong>日奈森亚梦 · Lv.{profile.level}</strong>
            <div className="exp-track" aria-label={`成长进度 ${expPercent}%`}>
              <i style={{ width: `${expPercent}%` }} />
            </div>
          </div>
        </div>
        <div className="resource-cluster">
          <div className="resource-pill">
            <Glyph name="Coins" size={23} />
            <strong>{profile.coins.toLocaleString()}</strong>
          </div>
          <div className="resource-pill">
            <Glyph name="Trophy" size={22} />
            <strong>{profile.wins}</strong>
          </div>
          <div className="resource-pill resource-pill-combo">
            <Glyph name="Lightning" size={22} />
            <strong>×{profile.bestCombo}</strong>
          </div>
        </div>
        <button className="icon-button" onClick={onSettings} aria-label="打开设置">
          <Glyph name="GearSix" size={29} />
        </button>
      </header>

      <section className="home-hero">
        <div className="hero-copy-block">
          <div className="eyebrow">
            <Glyph name="Sparkle" size={18} />
            SHUGO CHARA · MAGIC KITCHEN
          </div>
          <h1>
            甜心
            <span>魔法厨房</span>
          </h1>
          <p>把心动、旋律、花朵与星光合成闪耀料理，和守护甜心一起点亮魔法学院晚餐。</p>
          <div className="hero-actions">
            <button className="magic-button primary-button hero-main-button" onClick={onStart}>
              <Glyph name="Heart" size={24} />
              <span>开始营业</span>
              <Glyph name="ArrowRight" size={22} />
            </button>
            <div className="hero-secondary-actions">
              <button className="magic-button lavender-button" onClick={onDaily}>
                <Glyph name="Hourglass" size={21} />
                每日同锅
                {dailyBest > 0 && <small>{dailyBest}</small>}
              </button>
              <button className="magic-button sky-button" onClick={onRogue}>
                <Glyph name="MoonStars" size={21} />
                深夜营业
              </button>
            </div>
          </div>
          <button className="text-link-button" onClick={onHelp}>
            <Glyph name="Question" size={19} />
            查看新玩法说明
          </button>
        </div>

        <div className="hero-characters" aria-label="守护甜心角色展示">
          <div className="hero-halo halo-one" />
          <div className="hero-halo halo-two" />
          <img className="hero-chara chara-ran" src={characterPath("ran")} alt="小兰" />
          <img className="hero-chara chara-miki" src={characterPath("miki")} alt="美琪" />
          <img className="hero-chara chara-su" src={characterPath("su")} alt="丝丝" />
          <img className="hero-chara chara-dia" src={characterPath("dia")} alt="方块" />
          <div className="suit-bubble bubble-heart">
            <Glyph name="Heart" />
          </div>
          <div className="suit-bubble bubble-spade">
            <Glyph name="Spade" />
          </div>
          <div className="suit-bubble bubble-club">
            <Glyph name="Club" />
          </div>
          <div className="suit-bubble bubble-diamond">
            <Glyph name="Diamond" />
          </div>
        </div>

        <aside className="home-menu-card glass-card">
          <div className="card-wing">
            <Glyph name="Sparkle" size={18} />
            <span>今日推荐</span>
            <Glyph name="Sparkle" size={18} />
          </div>
          <h2>魔法学院晚餐</h2>
          <p>完成三份订单，连续上菜点燃森林晚高峰。</p>
          <div className="menu-divider">
            <Glyph name="Heart" />
            <Glyph name="Diamond" />
            <Glyph name="Spade" />
            <Glyph name="Club" />
          </div>
          <button className="magic-button secondary-button menu-card-button" onClick={onGallery}>
            <Glyph name="Cards" size={24} />
            <span>
              守护甜心图鉴
              <small>29 位伙伴的魔法档案</small>
            </span>
            <Glyph name="ArrowRight" size={21} />
          </button>
          <div className="feature-list">
            <div>
              <span className="feature-icon pink">
                <Glyph name="Lightning" size={20} />
              </span>
              <p>
                <strong>晚高峰连击</strong>
                快速上菜，金币与火力一起飙升
              </p>
            </div>
            <div>
              <span className="feature-icon lavender-icon">
                <Glyph name="Target" size={20} />
              </span>
              <p>
                <strong>每日同锅挑战</strong>
                同一个配方种子，天天刷新最高分
              </p>
            </div>
            <div>
              <span className="feature-icon gold-icon">
                <Glyph name="StarFour" size={20} />
              </span>
              <p>
                <strong>三波厨房祝福</strong>
                每波三选一，组合你自己的深夜流派
              </p>
            </div>
          </div>
        </aside>
      </section>

      <footer className="home-suit-strip glass-card">
        <span>
          <Glyph name="Heart" /> 心动
        </span>
        <i />
        <span>
          <Glyph name="Spade" /> 灵感
        </span>
        <i />
        <span>
          <Glyph name="Club" /> 元气
        </span>
        <i />
        <span>
          <Glyph name="Diamond" /> 闪耀
        </span>
        <small>同人主题素材 · 本机存档</small>
      </footer>
    </main>
  );
}

export function GameScreen({
  round,
  profile,
  onBack,
  onCellClick,
  onCellDrag,
  onSupply,
  onRemove,
  onSkill,
  onServe,
  onPause,
  onHelp,
}) {
  const meta = MODE_META[round.mode];
  const pending = pendingOrders(round);
  const contract = describeContract(round);
  const timePercent = Math.max(0, (round.timeLeft / round.totalTime) * 100);
  const isFever = round.combo >= 3 && round.comboTimer > 0;

  return (
    <main className={`game-screen ${isFever ? "is-fever" : ""}`}>
      <header className="game-topbar glass-card">
        <button className="icon-button back-button" onClick={onBack} aria-label="返回首页">
          <Glyph name="ArrowLeft" size={25} />
        </button>
        <div className="game-brand">
          <div className="mini-emblem">
            <Glyph name="Heart" />
          </div>
          <div>
            <span>{meta.kicker}</span>
            <strong>{meta.title}</strong>
          </div>
        </div>
        <div className="game-headline-stats">
          <div className="compact-stat">
            <Glyph name="Timer" size={20} />
            <span>{Math.ceil(round.timeLeft)}s</span>
          </div>
          <div className={`compact-stat combo-stat ${isFever ? "active" : ""}`}>
            <Glyph name="Lightning" size={20} />
            <span>{isFever ? `晚高峰 ×${round.combo}` : `连击 ×${round.combo}`}</span>
          </div>
          <div className="compact-stat desktop-only">
            <Glyph name="Coins" size={20} />
            <span>+{round.coinsEarned}</span>
          </div>
        </div>
        <div className="topbar-actions">
          <button className="icon-button" onClick={onHelp} aria-label="玩法说明">
            <Glyph name="Question" size={24} />
          </button>
          <button className="icon-button" onClick={onPause} aria-label={round.paused ? "继续游戏" : "暂停游戏"}>
            <Glyph name={round.paused ? "Play" : "Pause"} size={24} />
          </button>
        </div>
      </header>

      <div className="game-grid">
        <aside className="customer-stage glass-card">
          <div className="section-title">
            <div>
              <span className="section-kicker">MAGIC ORDER</span>
              <h2>今日客人</h2>
            </div>
            <span className="count-badge">
              {round.orders.length - pending.length}/{round.orders.length}
            </span>
          </div>
          <div className="guest-orders">
            {round.orders.map((order) => {
              const guest = CHARACTER_BY_ID[order.guest];
              const dish = dishAt(order.family, order.tier);
              return (
                <button
                  key={order.id}
                  className={`guest-order ${order.done ? "is-done" : ""}`}
                  onClick={() => onServe(order.id)}
                  aria-label={`${guest.name}想要${dish.name}，点击上菜`}
                  style={{ "--accent": guest.color, "--dish-tint": dish.tint }}
                >
                  <div className="order-bubble">
                    <span className="dish-roulette" style={{ "--dish-color": dish.color }}>
                      <Glyph name={dish.icon} size={28} />
                    </span>
                    <span className="order-copy">
                      <small>想吃</small>
                      <strong>{dish.name}</strong>
                      <em>
                        {DISH_CHAINS[order.family]
                          .map((item) => item.name)
                          .slice(0, order.tier + 1)
                          .join(" · ")}
                      </em>
                    </span>
                  </div>
                  <div className="guest-portrait-wrap">
                    <div className="guest-aura" />
                    <img className="guest-portrait" src={characterPath(order.guest)} alt={guest.name} />
                    {order.done && (
                      <span className="served-stamp">
                        <Glyph name="Check" size={26} />
                      </span>
                    )}
                  </div>
                  <span className="guest-name">{guest.name}</span>
                </button>
              );
            })}
          </div>
          <div className="stage-note">
            <Glyph name="Sparkle" size={18} />
            <span>点击客人或订单气泡即可上菜；案板上已经做好的料理会亮起。</span>
          </div>
        </aside>

        <section className="play-panel glass-card">
          <div className="round-status-row">
            <div className="round-pill">
              <span>
                {round.mode === "rogue"
                  ? `第 ${round.wave} 波`
                  : round.mode === "daily"
                    ? "今日配方"
                    : `第 ${round.level} 关`}
              </span>
              <strong>{meta.description}</strong>
            </div>
            <div className="seed-chip" title="相同日期会得到相同案板与订单">
              <Glyph name="MagicWand" size={16} />
              {round.mode === "daily" ? dailySeedKey().slice(5) : "魔法种子"}
            </div>
          </div>

          <div className="meter-row">
            <div className={`time-meter ${timePercent < 25 ? "is-low" : ""}`}>
              <div className="meter-label">
                <span>
                  <Glyph name="Timer" size={19} /> 营业时间
                </span>
                <strong>{Math.ceil(round.timeLeft)}s</strong>
              </div>
              <div className="meter-track">
                <i style={{ width: `${timePercent}%` }} />
                <b style={{ left: "62.5%" }} />
              </div>
            </div>
            <div className={`combo-meter ${isFever ? "active" : ""}`}>
              <div className="meter-label">
                <span>
                  <Glyph name="Lightning" size={19} /> 晚高峰火力
                </span>
                <strong>{round.comboTimer > 0 ? `${round.comboTimer.toFixed(1)}s` : "待命"}</strong>
              </div>
              <div className="combo-pips">
                {[1, 2, 3, 4, 5].map((step) => (
                  <i key={step} className={round.combo >= step ? "on" : ""} />
                ))}
              </div>
            </div>
          </div>

          <div className={`board-frame ${isFever ? "fever-board" : ""}`}>
            <div className="board-glow" aria-hidden="true" />
            <div className="merge-board" role="grid" aria-label="四乘五合成案板">
              {round.board.map((item, index) => {
                const dish = item ? dishAt(item.family, item.tier) : null;
                const selected = round.selected === index;
                return (
                  <button
                    key={index}
                    type="button"
                    role="gridcell"
                    className={`board-cell ${item ? "has-item" : "is-empty"} ${selected ? "is-selected" : ""}`}
                    style={dish ? { "--dish-color": dish.color, "--dish-tint": dish.tint } : {}}
                    onClick={() => onCellClick(index)}
                    draggable={Boolean(item)}
                    onDragStart={(event) => {
                      if (!item) return;
                      event.dataTransfer.effectAllowed = "move";
                      event.dataTransfer.setData("text/plain", String(index));
                      if (round.selected !== index) onCellClick(index);
                    }}
                    onDragOver={(event) => event.preventDefault()}
                    onDrop={(event) => {
                      event.preventDefault();
                      const from = Number(event.dataTransfer.getData("text/plain"));
                      if (Number.isInteger(from) && from !== index) onCellDrag(from, index);
                    }}
                    aria-label={item ? `${dish.name}，等级 ${item.tier + 1}` : `空位 ${index + 1}`}
                    aria-pressed={selected}
                  >
                    {item ? (
                      <>
                        <span className="dish-orb">
                          <Glyph name={dish.icon} size={39} />
                        </span>
                        <span className="dish-name">{dish.name}</span>
                        <span className="tier-dots" aria-hidden="true">
                          {[0, 1, 2, 3].map((tier) => (
                            <i key={tier} className={tier <= item.tier ? "on" : ""} />
                          ))}
                        </span>
                      </>
                    ) : (
                      <Glyph name="Sparkle" size={26} weight="duotone" className="empty-star" />
                    )}
                  </button>
                );
              })}
            </div>
            {round.paused && (
              <div className="pause-overlay">
                <div className="pause-card">
                  <Glyph name="Pause" size={40} />
                  <h3>魔法小憩</h3>
                  <p>炉火和倒计时都为你停住了。</p>
                  <button className="magic-button primary-button" onClick={onPause}>
                    <Glyph name="Play" size={20} />
                    继续营业
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="hint-ribbon" aria-live="polite">
            <Glyph name="Sparkle" size={19} />
            <span>{round.lastAction}</span>
          </div>

          <div className="board-actions">
            <button className="magic-button primary-button supply-button" onClick={onSupply}>
              <Glyph name="ShoppingBag" size={23} />
              <span>
                取食材
                <small>按订单缺口智能补货</small>
              </span>
            </button>
            <button
              className="magic-button soft-button remove-button"
              onClick={onRemove}
              disabled={round.selected === null || !round.board[round.selected]}
            >
              <Glyph name="ArrowLeft" size={20} />
              撤下所选
            </button>
          </div>
        </section>

        <aside className="side-panel">
          <section className={`side-card fever-card ${isFever ? "active" : ""}`}>
            <div className="side-card-title">
              <span className="side-icon pink-bg">
                <Glyph name="Lightning" size={22} />
              </span>
              <div>
                <small>FOREST RUSH</small>
                <h3>森林晚高峰</h3>
              </div>
            </div>
            <div className="fever-display">
              <div className="fever-ring" style={{ "--progress": `${Math.min(100, round.combo * 20)}%` }}>
                <strong>×{Math.max(1, round.combo)}</strong>
                <span>连击</span>
              </div>
              <p>
                {isFever
                  ? "晚高峰启动中！上菜金币提升，继续接单保持火力。"
                  : "5 秒内连续上菜，达到 3 连击即可点燃晚高峰。"}
              </p>
            </div>
            <div className="fever-boost-row">
              <span>本局最高 ×{Math.max(1, round.maxCombo)}</span>
              <span>触发 {round.feverCount} 次</span>
            </div>
          </section>

          <section className="side-card compact-contract">
            <div className="side-card-title">
              <span className="side-icon gold-bg">
                <Glyph name="SealCheck" size={22} />
              </span>
              <div>
                <small>{contract.name}</small>
                <h3>{contract.description}</h3>
              </div>
              <span className={`contract-status ${round.contractDone ? "done" : ""}`}>
                {round.contractDone ? "已达成" : `${Math.min(round.maxCombo, contract.target)}/${contract.target}`}
              </span>
            </div>
            <div className="contract-track">
              <i style={{ width: `${Math.min(100, (round.maxCombo / contract.target) * 100)}%` }} />
            </div>
            <p>完成后额外获得 {round.mode === "rogue" ? 28 : 36} 金币。</p>
          </section>

          <section className="side-card helper-card">
            <div className="side-card-title helper-title">
              <span className="side-icon lavender-bg">
                <Glyph name="HeartStraight" size={22} />
              </span>
              <div>
                <small>GUARDIAN HELP</small>
                <h3>四小只帮厨</h3>
              </div>
            </div>
            <div className="skill-list">
              {SKILLS.map((skill) => {
                const character = CHARACTER_BY_ID[skill.id];
                const charges = round.skills[skill.id] || 0;
                return (
                  <button
                    key={skill.id}
                    className={`skill-row ${charges <= 0 ? "is-used" : ""}`}
                    onClick={() => onSkill(skill.id)}
                    style={{ "--skill-color": skill.color }}
                    disabled={charges <= 0 || round.status !== "playing" || round.paused}
                    title={skill.description}
                  >
                    <span className="skill-avatar" style={{ background: `${skill.color}25` }}>
                      <img src={characterPath(character.id)} alt="" />
                    </span>
                    <span className="skill-copy">
                      <strong>{skill.name}</strong>
                      <small>{skill.description}</small>
                    </span>
                    <span className="skill-charge">×{charges}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {round.mode === "rogue" && (
            <section className="side-card blessing-summary">
              <div className="side-card-title">
                <span className="side-icon sky-bg">
                  <Glyph name="StarFour" size={22} />
                </span>
                <div>
                  <small>NIGHT BUFFET</small>
                  <h3>本局厨房祝福</h3>
                </div>
              </div>
              <div className="blessing-tags">
                {round.blessings.length ? (
                  round.blessings.map((blessing) => (
                    <span key={blessing.id} style={{ "--tag-color": blessing.color }}>
                      <Glyph name={blessing.icon} size={16} />
                      {blessing.name}
                    </span>
                  ))
                ) : (
                  <p>完成第一波后，从三张祝福中挑选一张。</p>
                )}
              </div>
            </section>
          )}
        </aside>
      </div>
    </main>
  );
}

export function GalleryScreen({ onBack }) {
  const [filter, setFilter] = useState("all");
  const [selectedId, setSelectedId] = useState("ran");
  const visible = useMemo(
    () =>
      filter === "all"
        ? CHARACTERS
        : CHARACTERS.filter((character) => character.group === filter),
    [filter],
  );
  const selected = visible.find((character) => character.id === selectedId) || visible[0];

  useEffect(() => {
    if (!visible.some((character) => character.id === selectedId)) {
      setSelectedId(visible[0].id);
    }
  }, [filter, selectedId, visible]);

  return (
    <main className="gallery-screen">
      <header className="gallery-header glass-card">
        <button className="icon-button back-button" onClick={onBack} aria-label="返回首页">
          <Glyph name="ArrowLeft" size={25} />
        </button>
        <div className="gallery-title">
          <span>SHUGO CHARA ARCHIVE</span>
          <h1>守护甜心图鉴</h1>
        </div>
        <div className="gallery-suits" aria-hidden="true">
          <Glyph name="Heart" />
          <Glyph name="Spade" />
          <Glyph name="Club" />
          <Glyph name="Diamond" />
        </div>
        <div className="gallery-count">
          <strong>{CHARACTERS.length}</strong>
          <span>位伙伴</span>
        </div>
      </header>

      <div className="gallery-toolbar">
        <div className="filter-tabs" role="tablist" aria-label="角色分组">
          {[
            ["all", "全部角色", 29],
            ["guardian", "守护甜心", 17],
            ["human", "人类伙伴", 12],
          ].map(([value, label, count]) => (
            <button
              key={value}
              role="tab"
              aria-selected={filter === value}
              className={filter === value ? "active" : ""}
              onClick={() => setFilter(value)}
            >
              {label}
              <span>{count}</span>
            </button>
          ))}
        </div>
        <p>点击任意角色卡片，查看她的守护关键词与魔法档案。</p>
      </div>

      <div className="gallery-layout">
        <section className="character-grid" aria-label="角色列表">
          {visible.map((character) => (
            <button
              key={character.id}
              className={`character-card ${selected?.id === character.id ? "active" : ""}`}
              style={{ "--char-color": character.color }}
              onClick={() => setSelectedId(character.id)}
              aria-pressed={selected?.id === character.id}
            >
              <span className="character-card-suit">
                <Glyph name={character.suit} size={20} />
              </span>
              <span className="character-card-art">
                <img src={characterPath(character.id)} alt={character.name} loading="lazy" />
              </span>
              <span className="character-card-name">
                <strong>{character.name}</strong>
                <small>{character.en}</small>
              </span>
              {selected?.id === character.id && (
                <span className="selected-check">
                  <Glyph name="Check" size={17} />
                </span>
              )}
            </button>
          ))}
        </section>

        {selected && (
          <aside className="character-detail glass-card" style={{ "--char-color": selected.color }}>
            <div className="detail-ribbon">
              <Glyph name={selected.suit} size={19} />
              {selected.group === "guardian" ? "守护甜心档案" : "人类伙伴档案"}
            </div>
            <div className="detail-portrait">
              <div className="detail-radiance" />
              <img src={characterPath(selected.id)} alt={selected.name} />
              <span className="detail-suit-watermark">
                <Glyph name={selected.suit} size={130} weight="thin" />
              </span>
            </div>
            <div className="detail-name">
              <small>{selected.en.toUpperCase()}</small>
              <h2>{selected.name}</h2>
              <p>{selected.tagline}</p>
            </div>
            <div className="trait-chips">
              {selected.traits.map((trait) => (
                <span key={trait}>{trait}</span>
              ))}
            </div>
            <div className="magic-stats">
              <div>
                <span>甜心默契</span>
                <i>
                  <b
                    style={{
                      width: `${74 + ((selected.name.charCodeAt(0) + selected.en.length) % 23)}%`,
                    }}
                  />
                </i>
              </div>
              <div>
                <span>魔法星光</span>
                <i>
                  <b
                    style={{
                      width: `${66 + (((selected.name.charCodeAt(1) || 8) + selected.en.length) % 30)}%`,
                    }}
                  />
                </i>
              </div>
            </div>
            <button className="magic-button primary-button detail-button" onClick={onBack}>
              <Glyph name="House" size={21} />
              回到魔法厨房
            </button>
          </aside>
        )}
      </div>
    </main>
  );
}
