import { useEffect } from "react";
import { MODE_META, characterPath } from "./data.js";
import { dailySeedKey, makeDailyLeaderboard } from "./game.js";
import { Glyph } from "./icons.jsx";

export function ModalHost({
  modal,
  round,
  profile,
  blessingOptions,
  dailyBest,
  lastScore,
  onClose,
  onReplay,
  onNext,
  onHome,
  onDailyBoard,
  onChooseBlessing,
  onUpdateProfile,
}) {
  if (modal.type === "help") {
    return (
      <ModalFrame title="甜心魔法厨房怎么玩" onClose={onClose} wide>
        <div className="help-hero">
          <div>
            <span className="modal-kicker">NEW MAGIC RECIPE</span>
            <h3>保留二合合成的爽快，再加入每局不同的选择。</h3>
            <p>点击两份相同料理即可升阶；不同料理会交换位置。照着客人的订单合成，再点击订单气泡上菜。</p>
          </div>
          <img src={characterPath("su")} alt="丝丝" />
        </div>
        <div className="help-grid">
          <article>
            <span className="help-icon pink-bg">
              <Glyph name="Lightning" size={25} />
            </span>
            <h4>森林晚高峰</h4>
            <p>5 秒内连续上菜累积连击，3 连击后进入晚高峰，每次上菜获得更多金币。</p>
          </article>
          <article>
            <span className="help-icon sky-bg">
              <Glyph name="Hourglass" size={25} />
            </span>
            <h4>每日同锅挑战</h4>
            <p>每日使用同一个随机种子，所有玩家拿到相同案板与订单，适合研究最优路线。</p>
          </article>
          <article>
            <span className="help-icon lavender-bg">
              <Glyph name="HeartStraight" size={25} />
            </span>
            <h4>四小只帮厨</h4>
            <p>小兰跃迁、美琪整理、丝丝补货、方块闪耀，每位帮厨每波可发动一次技能。</p>
          </article>
          <article>
            <span className="help-icon gold-bg">
              <Glyph name="MoonStars" size={25} />
            </span>
            <h4>深夜营业</h4>
            <p>连续完成三波订单，每过一波从三项厨房祝福中选一项，组合出不同流派。</p>
          </article>
        </div>
        <div className="modal-actions">
          <button className="magic-button primary-button" onClick={onClose}>
            <Glyph name="Check" size={20} />
            我知道啦
          </button>
        </div>
      </ModalFrame>
    );
  }

  if (modal.type === "settings") {
    return (
      <ModalFrame title="魔法设置" onClose={onClose}>
        <div className="settings-profile">
          <img src={characterPath("amu")} alt="日奈森亚梦" />
          <div>
            <span>当前主厨</span>
            <strong>日奈森亚梦 · Lv.{profile.level}</strong>
            <small>已通关 {profile.wins} 次 · 最高连击 ×{profile.bestCombo}</small>
          </div>
        </div>
        <div className="setting-list">
          <ToggleRow
            icon="SpeakerHigh"
            label="操作音效"
            copy="按钮、合成与上菜回应"
            checked={profile.sound}
            onChange={() => onUpdateProfile({ sound: !profile.sound })}
          />
          <ToggleRow
            icon="MusicNotes"
            label="魔法点唱机"
            copy="轻快的学院主题背景音乐"
            checked={profile.music}
            onChange={() => onUpdateProfile({ music: !profile.music })}
          />
          <ToggleRow
            icon="Sparkle"
            label="减少动态效果"
            copy="关闭漂浮与弹跳动画"
            checked={profile.reducedMotion}
            onChange={() => onUpdateProfile({ reducedMotion: !profile.reducedMotion })}
          />
        </div>
        <div className="save-note">
          <Glyph name="SealCheck" size={21} />
          <span>金币、关卡与今日最佳会自动保存在本机浏览器，不会上传到服务器。</span>
        </div>
        <div className="modal-actions">
          <button className="magic-button primary-button" onClick={onClose}>
            保存并返回
          </button>
        </div>
      </ModalFrame>
    );
  }

  if (modal.type === "blessing") {
    return (
      <ModalFrame title="选择一张厨房祝福" kicker="NIGHT BUFFET · 三选一" wide locked>
        <div className="blessing-intro">
          <img src={characterPath("xcharacter")} alt="坏甜心" />
          <div>
            <strong>第 {round?.wave || 1} 波完成！</strong>
            <p>坏甜心把三张魔法卡牌摊在桌上：“选一张吧，今晚的厨房会记住你的选择。”</p>
          </div>
        </div>
        <div className="blessing-options">
          {blessingOptions.map((blessing, index) => (
            <button
              key={blessing.id}
              className="blessing-option"
              style={{ "--blessing-color": blessing.color }}
              onClick={() => onChooseBlessing(blessing)}
            >
              <span className="blessing-number">0{index + 1}</span>
              <span className="blessing-glyph">
                <Glyph name={blessing.icon} size={42} />
              </span>
              <small>KITCHEN BLESSING</small>
              <h3>{blessing.name}</h3>
              <p>{blessing.description}</p>
              <span className="blessing-pick">
                选择这张卡
                <Glyph name="ArrowRight" size={18} />
              </span>
            </button>
          ))}
        </div>
      </ModalFrame>
    );
  }

  if (modal.type === "dailyBoard") {
    const entries = makeDailyLeaderboard(lastScore, dailyBest);
    return (
      <ModalFrame title="今日同锅榜" kicker={dailySeedKey()} onClose={onClose}>
        <div className="daily-board-hero">
          <div className="trophy-orbit">
            <Glyph name="Trophy" size={41} />
          </div>
          <div>
            <span>今日固定配方</span>
            <strong>{dailySeedKey()}</strong>
            <p>本机模拟榜单。所有玩家使用相同案板与订单，分数来自剩余时间、连击、上菜与晚高峰。</p>
          </div>
        </div>
        <div className="leaderboard-list">
          {entries.map((entry) => (
            <div key={`${entry.name}-${entry.rank}`} className={`leaderboard-row ${entry.you ? "is-you" : ""}`}>
              <span className="rank-number">{entry.rank}</span>
              <img src={characterPath(entry.avatar)} alt="" />
              <strong>{entry.name}</strong>
              {entry.you && <em>YOU</em>}
              <span className="leader-score">{entry.score.toLocaleString()}</span>
            </div>
          ))}
        </div>
        <div className="modal-actions">
          <button className="magic-button primary-button" onClick={onReplay}>
            <Glyph name="ArrowsClockwise" size={20} />
            再挑战一次
          </button>
          <button className="magic-button soft-button" onClick={onHome}>
            回到首页
          </button>
        </div>
      </ModalFrame>
    );
  }

  if (modal.type === "result" && modal.finished) {
    const finished = modal.finished;
    const won = finished.status === "won";
    const isNormal = finished.mode === "normal";
    const isDaily = finished.mode === "daily";
    const isRogue = finished.mode === "rogue";
    return (
      <ModalFrame
        title={won ? (finished.maxCombo >= 3 ? "晚高峰完美收工！" : "心动订单全部完成！") : "魔法小憩时间到"}
        kicker={won ? "MAGICAL CLEAR" : "TRY AGAIN"}
        locked
        wide
      >
        <div className={`result-hero ${won ? "won" : "lost"}`}>
          <div className="result-rays" />
          <img src={characterPath(won ? (isRogue ? "dia" : "ran") : "xcharacter")} alt="" />
          <div className="result-copy">
            <span>{MODE_META[finished.mode].title}</span>
            <h3>{won ? `${finished.servings} 份料理，全部闪耀上桌！` : "还差一点点，下一次一定可以。"}</h3>
            <div className="result-score">
              <small>本局魔法分</small>
              <strong>{modal.score.toLocaleString()}</strong>
            </div>
          </div>
        </div>
        <div className="result-stats">
          <div>
            <span>获得金币</span>
            <strong>+{finished.coinsEarned}</strong>
          </div>
          <div>
            <span>最高连击</span>
            <strong>×{finished.maxCombo}</strong>
          </div>
          <div>
            <span>合成次数</span>
            <strong>{finished.merges}</strong>
          </div>
          <div>
            <span>剩余时间</span>
            <strong>{Math.ceil(finished.timeLeft)}s</strong>
          </div>
        </div>
        {finished.contractDone && (
          <div className="contract-result">
            <Glyph name="SealCheck" size={22} />
            主厨合约达成，奖励已经计入本局金币。
          </div>
        )}
        <div className="modal-actions result-actions">
          {won && isNormal && (
            <button className="magic-button primary-button" onClick={onNext}>
              <Glyph name="ArrowRight" size={21} />
              进入第 {profile.level} 关
            </button>
          )}
          {won && isDaily && (
            <button className="magic-button primary-button" onClick={onDailyBoard}>
              <Glyph name="ChartLineUp" size={21} />
              查看今日榜单
            </button>
          )}
          <button
            className={`magic-button ${won && !isRogue ? "soft-button" : "primary-button"}`}
            onClick={onReplay}
          >
            <Glyph name="ArrowsClockwise" size={20} />
            {isRogue && won ? "再开一夜" : "再玩一次"}
          </button>
          <button className="magic-button soft-button" onClick={onHome}>
            <Glyph name="House" size={20} />
            回到首页
          </button>
        </div>
      </ModalFrame>
    );
  }

  return null;
}

function ToggleRow({ icon, label, copy, checked, onChange }) {
  return (
    <button className="toggle-row" onClick={onChange} aria-pressed={checked}>
      <span className="setting-icon">
        <Glyph name={icon} size={23} />
      </span>
      <span className="setting-copy">
        <strong>{label}</strong>
        <small>{copy}</small>
      </span>
      <span className={`toggle-switch ${checked ? "on" : ""}`}>
        <i />
      </span>
    </button>
  );
}

function ModalFrame({ title, kicker, children, onClose, locked = false, wide = false }) {
  useEffect(() => {
    if (locked) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [locked, onClose]);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (!locked && event.target === event.currentTarget) onClose?.();
      }}
    >
      <section
        className={`modal-card ${wide ? "modal-wide" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <div className="modal-ribbon">
          <span />
          <Glyph name="Heart" size={31} />
          <span />
        </div>
        <header className="modal-header">
          <div>
            {kicker && <small>{kicker}</small>}
            <h2>{title}</h2>
          </div>
          {!locked && (
            <button className="modal-close" onClick={onClose} aria-label="关闭弹窗">
              <Glyph name="X" size={22} />
            </button>
          )}
        </header>
        <div className="modal-body">{children}</div>
      </section>
    </div>
  );
}
