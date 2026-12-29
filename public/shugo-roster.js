/*
 * Guardian Chara character-gacha and awakened lineup.
 * It replaces the original outfit gacha/wardrobe entry points while keeping the
 * complete original kitchen engine untouched.
 */
(() => {
  const STORAGE_KEY = "shugo-character-roster-v1";
  const guardians = [
    ["ran", "小兰", "Ran", "SR"],
    ["miki", "美琪", "Miki", "SR"],
    ["su", "丝丝", "Su", "SR"],
    ["dia", "方块", "Dia", "SSR"],
    ["xdia", "坏方块", "XDia", "SSR"],
    ["xcharacter", "坏甜心", "XCharacter", "R"],
    ["kiseki", "奇迹", "Kiseki", "SSR"],
    ["yoru", "阿夜", "Yoru", "SR"],
    ["iru", "依琉", "Iru", "SR"],
    ["eru", "绘琉", "Eru", "SR"],
    ["temari", "手鞠", "Temari", "SR"],
    ["rhythm", "节奏", "Rhythm", "SR"],
    ["pepe", "皮皮", "Pepe", "SSR"],
    ["daichi", "大地", "Daichi", "R"],
    ["kusukusu", "嘻嘻", "Kusukusu", "SR"],
    ["musashi", "武藏", "Musashi", "R"],
    ["nana", "娜娜", "Nana", "SR"],
  ];
  const humans = [
    ["amu", "日奈森亚梦", "Amu", "SSR"],
    ["ikuto", "月咏几斗", "Ikuto", "SSR"],
    ["tadase", "边里唯世", "Tadase", "SSR"],
    ["utau", "星那歌呗", "Utau", "SSR"],
    ["nadeshiko", "藤咲抚子", "Nadeshiko", "SR"],
    ["nagihiko", "藤咲凪彦", "Nagihiko", "SR"],
    ["kukai", "相马空海", "Kukai", "SR"],
    ["yaya", "结木弥耶", "Yaya", "SR"],
    ["rima", "真城璃茉", "Rima", "SR"],
    ["kairi", "三条海里", "Kairi", "R"],
    ["lulu", "露露", "Lulu", "R"],
    ["hikaru", "一之宫光", "Hikaru", "R"],
  ];
  const characters = [
    ...guardians.map(([id, name, en, rarity]) => ({ id, name, en, rarity, group: "guardian", groupName: "守护甜心" })),
    ...humans.map(([id, name, en, rarity]) => ({ id, name, en, rarity, group: "human", groupName: "人类伙伴" })),
  ];
  const byId = Object.fromEntries(characters.map((character) => [character.id, character]));
  const outfits = [
    { id: 0, name: "甜心日常", rarity: "R" },
    { id: 1, name: "樱粉制服", rarity: "R" },
    { id: 2, name: "海盐水手", rarity: "R" },
    { id: 3, name: "薄荷花园", rarity: "R" },
    { id: 4, name: "柠檬假日", rarity: "R" },
    { id: 5, name: "星夜睡衣", rarity: "R" },
    { id: 6, name: "蝴蝶结派对", rarity: "R" },
    { id: 7, name: "墨镜潮服", rarity: "R" },
    { id: 8, name: "校园书卷", rarity: "R" },
    { id: 9, name: "软糖运动", rarity: "R" },
    { id: 10, name: "天使羽翼", rarity: "SR" },
    { id: 11, name: "小恶魔舞会", rarity: "SR" },
    { id: 12, name: "樱花和服", rarity: "SR" },
    { id: 13, name: "童话骑士", rarity: "SR" },
    { id: 14, name: "黑桃魔术师", rarity: "SR" },
    { id: 15, name: "梅花茶会", rarity: "SR" },
    { id: 16, name: "偶像舞台", rarity: "SR" },
    { id: 17, name: "国风小侠", rarity: "SSR" },
    { id: 18, name: "星月神使", rarity: "SSR" },
    { id: 19, name: "彩框庆典", rarity: "SSR" },
  ];
  const outfitByKey = Object.fromEntries(outfits.map((outfit) => [outfit.id, outfit]));
  const defaults = {
    owned: ["ran", "miki", "su", "dia"],
    equipped: ["ran", "miki", "su", "dia"],
    copies: { ran: 1, miki: 1, su: 1, dia: 1 },
    dust: 1000,
    pulls: 0,
    skinPulls: 0,
    lastGift: "",
    history: [],
    skins: [],
    selectedSkin: {},
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || typeof saved !== "object") return structuredClone(defaults);
      const state = { ...structuredClone(defaults), ...saved };
      state.owned = [...new Set([...defaults.owned, ...(state.owned || [])])].filter((id) => byId[id]);
      state.equipped = defaults.equipped.map((fallback, slot) =>
        state.owned.includes(state.equipped?.[slot]) ? state.equipped[slot] : fallback,
      );
      state.copies = { ...defaults.copies, ...(state.copies || {}) };
      state.history = Array.isArray(state.history) ? state.history.slice(-40) : [];
      const defaultSkins = characters.map((character) => `${character.id}:0`);
      state.skins = [...new Set([...defaultSkins, ...(Array.isArray(state.skins) ? state.skins : [])])];
      state.selectedSkin = characters.reduce((result, character) => {
        const chosen = Number(state.selectedSkin?.[character.id] ?? 0);
        result[character.id] = Number.isInteger(chosen) && chosen >= 0 && chosen < outfits.length ? chosen : 0;
        return result;
      }, {});
      return state;
    } catch {
      return structuredClone(defaults);
    }
  }

  let state = loadState();
  let layer = null;
  let view = "draw";
  let filter = "all";
  let selected = "ran";
  let skinCharacter = "ran";
  let skinSelected = 0;
  let results = [];
  let message = "";
  let syncingNames = false;

  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  const getGame = () => window.__shugoGetGame?.() || null;
  const getCoins = () => getGame()?.state?.coins ?? 0;
  function spendCoins(amount) {
    const game = getGame();
    if (!game || game.state.coins < amount) return false;
    game.state.coins -= amount;
    game.save();
    game.wallet();
    return true;
  }
  const skinPath = (id, outfit) => `./assets/skins/${id}-${String(outfit).padStart(2, "0")}.webp`;
  const imagePath = (id, outfit = state.selectedSkin[id] ?? 0) =>
    outfit > 0 ? skinPath(id, outfit) : `./assets/characters/${id}.png`;
  const ownedCount = () => characters.filter((character) => state.owned.includes(character.id)).length;
  const ownedSkinCount = () => state.skins.length;

  function applyToMaps(artMap, thumbMap32) {
    for (const map of [artMap, thumbMap32]) {
      if (!map) continue;
      for (const key of Object.keys(map)) {
        const match = /^p([0-3])-(\d+)$/.exec(key);
        if (!match) continue;
        const slot = Number(match[1]);
        map[key] = imagePath(state.equipped[slot]);
      }
    }
  }

  function syncKitchenNames() {
    if (syncingNames) return;
    syncingNames = true;
    document.querySelectorAll("#diners .customer").forEach((button, slot) => {
      const character = byId[state.equipped[slot]];
      if (!character) return;
      const tag = button.querySelector(".tag");
      if (tag && tag.textContent !== character.name) tag.textContent = character.name;
      const img = button.querySelector(".avatar");
      if (img && img.getAttribute("src") !== imagePath(character.id)) img.src = imagePath(character.id);
      const old = button.getAttribute("aria-label") || "";
      const diet = old.replace(/^.*?查看做法\s*/, "");
      const next = `${character.name} 查看做法 ${diet}`.trim();
      if (old !== next) button.setAttribute("aria-label", next);
    });
    syncingNames = false;
  }

  function ensureLayer() {
    if (layer) return layer;
    layer = document.createElement("div");
    layer.id = "shugoRosterLayer";
    layer.className = "shugo-roster-layer";
    layer.hidden = true;
    layer.innerHTML = `
      <div class="shugo-roster-backdrop" data-roster-close></div>
      <section class="shugo-roster-panel" role="dialog" aria-modal="true" aria-label="甜心人物祈愿与觉醒阵容">
        <div class="shugo-roster-ribbon" aria-hidden="true"><i></i><img src="./icons/icon-192.png" alt=""><i></i></div>
        <header class="shugo-roster-head">
          <div><small id="shugoRosterKicker">SHUGO CHARA CHARACTER GACHA</small><h2 id="shugoRosterTitle"></h2></div>
          <button type="button" class="shugo-roster-close" data-roster-close aria-label="关闭">×</button>
        </header>
        <div class="shugo-roster-body" id="shugoRosterBody"></div>
      </section>`;
    document.body.append(layer);
    layer.addEventListener("click", onLayerClick);
    return layer;
  }

  function open(nextView = "draw") {
    view = nextView;
    results = [];
    message = "";
    ensureLayer();
    layer.hidden = false;
    render();
  }

  function close() {
    if (layer) layer.hidden = true;
  }

  function onLayerClick(event) {
    if (event.target.closest("[data-roster-close]")) return close();
    const tab = event.target.closest("[data-roster-view]");
    if (tab) {
      view = tab.dataset.rosterView;
      results = [];
      message = "";
      return render();
    }
    const draw = event.target.closest("[data-roster-draw]");
    if (draw) return drawCharacters(Number(draw.dataset.rosterDraw));
    const skinDraw = event.target.closest("[data-roster-skin-draw]");
    if (skinDraw) return drawSkins(Number(skinDraw.dataset.rosterSkinDraw));
    const skinCharacterButton = event.target.closest("[data-roster-skin-character]");
    if (skinCharacterButton) {
      skinCharacter = skinCharacterButton.dataset.rosterSkinCharacter;
      skinSelected = state.selectedSkin[skinCharacter] || 0;
      results = [];
      message = "";
      return render();
    }
    const skinSelect = event.target.closest("[data-roster-skin-select]");
    if (skinSelect) {
      skinSelected = Number(skinSelect.dataset.rosterSkinSelect);
      return render();
    }
    if (event.target.closest("[data-roster-skin-equip]")) return equipSkin();
    const filterButton = event.target.closest("[data-roster-filter]");
    if (filterButton) {
      filter = filterButton.dataset.rosterFilter;
      return render();
    }
    const card = event.target.closest("[data-roster-select]");
    if (card) {
      selected = card.dataset.rosterSelect;
      return render();
    }
    const equip = event.target.closest("[data-roster-equip]");
    if (equip) return equipCharacter(Number(equip.dataset.rosterEquip));
  }

  function pickRarity() {
    const roll = Math.random();
    return roll < 0.1 ? "SSR" : roll < 0.4 ? "SR" : "R";
  }

  function drawOne() {
    const rarity = pickRarity();
    const pool = characters.filter((character) => character.rarity === rarity);
    const picked = pool[Math.floor(Math.random() * pool.length)];
    const isNew = !state.owned.includes(picked.id);
    let bonus = 0;
    if (isNew) {
      state.owned.push(picked.id);
      state.copies[picked.id] = 1;
    } else {
      state.copies[picked.id] = (state.copies[picked.id] || 0) + 1;
      bonus = picked.rarity === "SSR" ? 80 : picked.rarity === "SR" ? 40 : 20;
      state.dust += bonus;
    }
    state.pulls += 1;
    const entry = { id: picked.id, rarity: picked.rarity, isNew, bonus };
    state.history.push({ ...entry, at: Date.now() });
    return entry;
  }

  function drawCharacters(count) {
    const cost = count === 10 ? 900 : 100;
    if (!spendCoins(cost)) {
      message = `金币不足，还差 ${cost - getCoins()}。先去完成几份订单赚金币吧。`;
      return render();
    }
    results = Array.from({ length: count }, () => drawOne());
    message = "";
    save();
    render();
  }

  function drawSkins(count) {
    if (view !== "skins") view = "skins";
    const cost = count === 10 ? 1800 : 200;
    if (!spendCoins(cost)) {
      message = `金币不足，还差 ${cost - getCoins()}。先去完成几份订单赚金币吧。`;
      return render();
    }
    results = Array.from({ length: count }, () => {
      const roll = Math.random();
      const rarity = roll < 0.08 ? "SSR" : roll < 0.35 ? "SR" : "R";
      const pool = outfits.filter((outfit) => outfit.rarity === rarity);
      const outfit = pool[Math.floor(Math.random() * pool.length)];
      const character = characters[Math.floor(Math.random() * characters.length)];
      const key = `${character.id}:${outfit.id}`;
      const isNew = !state.skins.includes(key);
      let bonus = 0;
      if (isNew) {
        state.skins.push(key);
      } else {
        bonus = rarity === "SSR" ? 80 : rarity === "SR" ? 40 : 20;
        state.dust += bonus;
      }
      state.skinPulls += 1;
      const entry = {
        kind: "skin",
        id: character.id,
        outfit: outfit.id,
        rarity,
        isNew,
        bonus,
        name: `${character.name}·${outfit.name}`,
      };
      state.history.push({ ...entry, at: Date.now() });
      return entry;
    });
    message = "";
    save();
    render();
  }

  function equipCharacter(slot) {
    if (!state.owned.includes(selected)) return;
    state.equipped[slot] = selected;
    save();
    if (typeof artMap === "object") applyToMaps(artMap, thumbMap32);
    syncKitchenNames();
    message = `${byId[selected].name} 已加入 ${slot + 1} 号觉醒位！`;
    render();
  }

  function equipSkin() {
    const key = `${skinCharacter}:${skinSelected}`;
    if (!state.skins.includes(key)) {
      message = "这套皮肤还没有抽到，先去抽皮肤祈愿吧。";
      return render();
    }
    state.selectedSkin[skinCharacter] = skinSelected;
    save();
    if (typeof artMap === "object") applyToMaps(artMap, thumbMap32);
    syncKitchenNames();
    const outfit = outfitByKey[skinSelected];
    message = `${byId[skinCharacter].name} 已换上「${outfit.name}」！`;
    render();
  }

  function portraitCard(entry, index = 0) {
    const character = byId[entry.id];
    const isSkin = entry.kind === "skin";
    return `
      <article class="roster-result-card rarity-${entry.rarity}" style="--delay:${index * 70}ms">
        <span class="roster-rarity">${entry.rarity}</span>
        <img src="${imagePath(character.id, isSkin ? entry.outfit : 0)}" alt="${isSkin ? entry.name : character.name}">
        <strong>${isSkin ? entry.name : character.name}</strong>
        <small>${entry.isNew ? (isSkin ? "新皮肤解锁" : "新人物加入") : `重复觉醒 +${entry.bonus} 星辉`}</small>
      </article>`;
  }

  function renderTabs(active) {
    return `
      <div class="roster-tabs roster-pool-tabs">
        <button class="${active === "draw" ? "active" : ""}" data-roster-view="draw">人物抽奖</button>
        <button class="${active === "skins" ? "active" : ""}" data-roster-view="skins">服装抽奖</button>
      </div>
      <div class="roster-mode-links">
        <button class="${active === "collection" ? "active" : ""}" data-roster-view="collection">人物图鉴 / 换装 · ${ownedCount()}/29</button>
      </div>`;
  }

  function renderDraw() {
    return `
      ${renderTabs("draw")}
      <div class="roster-wallet">
        <span>金币 <b>${getCoins()}</b></span>
        <span>已相遇 <b>${ownedCount()} / 29</b></span>
        <span>累计祈愿 <b>${state.pulls}</b></span>
      </div>
      <div class="roster-banner">
        <div>
          <small>SSR 10% · SR 30% · R 60%</small>
          <h3>守护甜心·人物祈愿</h3>
          <p>抽到新人物即可加入觉醒阵容；重复人物会累积觉醒星辉。小兰、美琪、丝丝和方块已经在新手阵容中。</p>
        </div>
        <div class="roster-banner-art">
          <img src="${imagePath("ran")}" alt="小兰">
          <img src="${imagePath("dia")}" alt="方块">
        </div>
      </div>
      <div class="roster-draw-actions">
        <button class="roster-draw-button single" data-roster-draw="1"><span>人物抽奖一次</span><small>金币 100</small></button>
        <button class="roster-draw-button ten" data-roster-draw="10"><span>人物抽奖十次</span><small>金币 900</small></button>
      </div>
      <div class="roster-gift-row">
        <span>人物奖池：单抽 100 金币 · 十连 900 金币</span>
        <span>与原食堂共用金币余额</span>
      </div>
      ${message ? `<div class="roster-message" role="status">${message}</div>` : ""}
      ${results.length ? `<div class="roster-results count-${results.length}">${results.map(portraitCard).join("")}</div>` : `
        <div class="roster-quiet">
          <img src="${imagePath("su")}" alt="丝丝">
          <div><strong>选择你的心动邂逅</strong><p>点击上方按钮抽取新的守护甜心或人类伙伴。</p></div>
        </div>`}
    `;
  }

  function renderSkins() {
    const character = byId[skinCharacter];
    const outfit = outfitByKey[skinSelected];
    const selectedKey = `${skinCharacter}:${skinSelected}`;
    const selectedOwned = state.skins.includes(selectedKey);
    const isEquipped = (state.selectedSkin[skinCharacter] || 0) === skinSelected;
    return `
      ${renderTabs("skins")}
      <div class="roster-wallet">
        <span>金币 <b>${getCoins()}</b></span>
        <span>皮肤收藏 <b>${ownedSkinCount()} / 580</b></span>
        <span>皮肤祈愿 <b>${state.skinPulls}</b></span>
      </div>
      <div class="roster-banner skin-banner">
        <div>
          <small>SSR 8% · SR 27% · R 65% · 29 人 × 20 套</small>
          <h3>星光衣装·皮肤祈愿</h3>
          <p>每个人物都有 20 套不同打扮。皮肤奖池与原食堂共用金币，抽到后可在这里试穿并同步替换厨房顶部形象。</p>
        </div>
        <div class="roster-banner-art">
          <img src="${skinPath("ran", 19)}" alt="小兰彩框庆典">
          <img src="${skinPath("su", 10)}" alt="丝丝天使羽翼">
        </div>
      </div>
      <div class="roster-draw-actions">
        <button class="roster-draw-button single" data-roster-skin-draw="1"><span>服装抽奖一次</span><small>金币 200</small></button>
        <button class="roster-draw-button ten" data-roster-skin-draw="10"><span>服装抽奖十次</span><small>金币 1800</small></button>
      </div>
      <div class="roster-gift-row">
        <span>皮肤奖池：单抽 200 金币 · 十连 1800 金币</span>
        <span>重复皮肤累积觉醒星辉</span>
      </div>
      ${message ? `<div class="roster-message" role="status">${message}</div>` : ""}
      <div class="roster-skin-character-strip" aria-label="选择换装人物">
        ${characters.map((item) => `
          <button class="${skinCharacter === item.id ? "active" : ""}" data-roster-skin-character="${item.id}" title="${item.name}">
            <img src="${imagePath(item.id, state.selectedSkin[item.id] || 0)}" alt="">
            <span>${item.name}</span>
          </button>`).join("")}
      </div>
      <div class="roster-skin-layout">
        <div>
          <div class="roster-skin-heading">
            <div><small>${character.groupName} · ${character.rarity}</small><strong>${character.name}的 20 套衣装</strong></div>
            <span>${outfits.filter((item) => state.skins.includes(`${character.id}:${item.id}`)).length} / 20 已拥有</span>
          </div>
          <div class="roster-skin-grid">
            ${outfits.map((item) => {
              const key = `${character.id}:${item.id}`;
              const has = state.skins.includes(key);
              const equipped = (state.selectedSkin[character.id] || 0) === item.id;
              return `
                <button class="roster-skin-card rarity-${item.rarity} ${has ? "owned" : "locked"} ${skinSelected === item.id ? "selected" : ""}" data-roster-skin-select="${item.id}">
                  <span class="roster-rarity">${item.rarity}</span>
                  ${equipped ? '<span class="roster-equipped">穿戴中</span>' : ""}
                  <img src="${skinPath(character.id, item.id)}" alt="${item.name}">
                  <strong>${item.name}</strong>
                  <small>${has ? "已解锁" : "未解锁"}</small>
                </button>`;
            }).join("")}
          </div>
        </div>
        <aside class="roster-skin-detail rarity-${outfit.rarity}">
          <span class="roster-rarity">${outfit.rarity}</span>
          <div class="roster-detail-art"><img src="${skinPath(character.id, skinSelected)}" alt="${character.name}·${outfit.name}"></div>
          <small>${character.name} · ${outfit.rarity}</small>
          <h3>${outfit.name}</h3>
          <p>${selectedOwned ? (isEquipped ? "这套皮肤已经穿在身上，会同步显示在厨房顶部。" : "已拥有，点击下方即可穿上并同步到厨房。") : "尚未解锁。可在上方皮肤祈愿中抽取。"}</p>
          <button class="roster-skin-equip" data-roster-skin-equip ${!selectedOwned || isEquipped ? "disabled" : ""}>${isEquipped ? "当前穿戴中" : selectedOwned ? "穿上这套皮肤" : "尚未解锁"}</button>
        </aside>
      </div>
      ${results.length ? `<div class="roster-results count-${results.length} skin-results">${results.map(portraitCard).join("")}</div>` : ""}
    `;
  }

  function filteredCharacters() {
    if (filter === "guardian") return characters.filter((character) => character.group === "guardian");
    if (filter === "human") return characters.filter((character) => character.group === "human");
    if (filter === "owned") return characters.filter((character) => state.owned.includes(character.id));
    if (filter === "new") return characters.filter((character) => !state.owned.includes(character.id));
    return characters;
  }

  function renderCollection() {
    const current = byId[selected];
    const owned = state.owned.includes(current.id);
    return `
      ${renderTabs("collection")}
      <div class="roster-lineup">
        ${state.equipped.map((id, slot) => `
          <div class="lineup-slot"><span>${slot + 1}号觉醒位</span><img src="${imagePath(id)}" alt="${byId[id].name}"><strong>${byId[id].name}</strong></div>`).join("")}
      </div>
      <div class="roster-filters">
        ${[
          ["all", "全部 29"],
          ["guardian", "守护甜心 17"],
          ["human", "人类伙伴 12"],
          ["owned", `已拥有 ${ownedCount()}`],
          ["new", `未拥有 ${29 - ownedCount()}`],
        ].map(([value, label]) => `<button class="${filter === value ? "active" : ""}" data-roster-filter="${value}">${label}</button>`).join("")}
      </div>
      <div class="roster-collection-layout">
        <div class="roster-character-grid">
          ${filteredCharacters().map((character) => {
            const has = state.owned.includes(character.id);
            const slot = state.equipped.indexOf(character.id);
            return `
              <button class="roster-character-card ${has ? "owned" : "locked"} ${selected === character.id ? "selected" : ""} rarity-${character.rarity}" data-roster-select="${character.id}">
                <span class="roster-rarity">${character.rarity}</span>
                ${slot >= 0 ? `<span class="roster-equipped">${slot + 1}号位</span>` : ""}
                <img src="${imagePath(character.id)}" alt="${character.name}">
                <strong>${character.name}</strong>
                <small>${has ? `${character.groupName} · 觉醒×${state.copies[character.id] || 1}` : `${character.groupName} · 未相遇`}</small>
              </button>`;
          }).join("")}
        </div>
        <aside class="roster-detail rarity-${current.rarity}">
          <span class="roster-rarity">${current.rarity}</span>
          <div class="roster-detail-art"><img src="${imagePath(current.id)}" alt="${current.name}"></div>
          <small>${current.en.toUpperCase()} · ${current.groupName}</small>
          <h3>${current.name}</h3>
          <p>${owned ? `已收集，觉醒次数 ×${state.copies[current.id] || 1}` : "尚未抽到。祈愿遇见后即可加入觉醒阵容。"}</p>
          <div class="roster-equip-buttons">
            ${[0, 1, 2, 3].map((slot) => `<button data-roster-equip="${slot}" ${!owned || state.equipped[slot] === current.id ? "disabled" : ""}>${state.equipped[slot] === current.id ? "当前在岗" : `加入${slot + 1}号位`}</button>`).join("")}
          </div>
        </aside>
      </div>
      ${message ? `<div class="roster-message" role="status">${message}</div>` : ""}
    `;
  }

  function render() {
    ensureLayer();
    document.getElementById("shugoRosterTitle").textContent =
      view === "draw" ? "守护甜心·人物抽奖" : view === "skins" ? "星光衣装·服装抽奖" : "人物图鉴与觉醒阵容";
    document.getElementById("shugoRosterKicker").textContent =
      view === "draw"
        ? "SHUGO CHARA · CHARACTER GACHA"
        : view === "skins"
          ? "SHUGO CHARA · OUTFIT GACHA · 580 SKINS"
          : "SHUGO CHARA · AWAKENED LINEUP";
    document.getElementById("shugoRosterBody").innerHTML =
      view === "draw" ? renderDraw() : view === "skins" ? renderSkins() : renderCollection();
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && layer && !layer.hidden) close();
  });

  // Capture the original gacha/wardrobe entry points and replace them with character collection.
  document.addEventListener(
    "click",
    (event) => {
      const entry = event.target.closest("#gacha, [data-act='gacha'], #closet, [data-act='closet'], [data-act^='closet.']");
      if (!entry) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const target = entry.id === "closet" || entry.dataset.act?.startsWith("closet") ? "collection" : "draw";
      open(target);
    },
    true,
  );

  const observer = new MutationObserver(syncKitchenNames);
  const observe = () => {
    const diners = document.getElementById("diners");
    if (diners) observer.observe(diners, { childList: true, subtree: true });
    syncKitchenNames();
  };
  observe();
  window.addEventListener("load", observe, { once: true });

  window.ShugoRoster = {
    characters,
    byId,
    outfits,
    getState: () => structuredClone(state),
    applyToMaps,
    syncKitchenNames,
    open,
    close,
  };
})();
