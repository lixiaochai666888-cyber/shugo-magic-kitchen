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
    { id: 0, name: "复古街头", rarity: "R" },
    { id: 1, name: "清新学院", rarity: "R" },
    { id: 2, name: "运动活力", rarity: "R" },
    { id: 3, name: "户外探险", rarity: "R" },
    { id: 4, name: "冬日雪绒", rarity: "R" },
    { id: 5, name: "夏日海滨", rarity: "R" },
    { id: 6, name: "甜品咖啡", rarity: "R" },
    { id: 7, name: "典雅礼服", rarity: "SSR" },
    { id: 8, name: "国风雅韵", rarity: "R" },
    { id: 9, name: "日式祭典", rarity: "SR" },
    { id: 10, name: "洛丽塔复古", rarity: "SR" },
    { id: 11, name: "蒸汽朋克", rarity: "SR" },
    { id: 12, name: "未来科技", rarity: "SR" },
    { id: 13, name: "魔法学院", rarity: "SR" },
    { id: 14, name: "森林精灵", rarity: "R" },
    { id: 15, name: "皇家骑士", rarity: "SSR" },
    { id: 16, name: "甜酷舞台", rarity: "SR" },
    { id: 17, name: "星际探索", rarity: "SR" },
    { id: 18, name: "暗夜哥特", rarity: "SSR" },
    { id: 19, name: "居家睡衣", rarity: "R" },
  ];
  const outfitByKey = Object.fromEntries(outfits.map((outfit) => [outfit.id, outfit]));
  // The four starter mascots use a tiny CSS rig cut from their own artwork.
  // Arm shapes are normalised to the 1254 square canvas, so every 512px outfit
  // sprite inherits the same limb motion without shipping hundreds of layers.
  const petMotion = {
    ran: {
      arm: [[.398, .595], [.407, .64], [.395, .688], [.365, .708], [.325, .71], [.265, .694], [.276, .665], [.31, .64], [.345, .612]],
      pivot: [.401, .625],
      skinScale: .969,
      raise: 30,
      heart: 48,
      heartColor: "#ff5a91",
      blink: "5.4s",
    },
    miki: {
      arm: [[.398, .598], [.41, .64], [.398, .684], [.37, .704], [.335, .708], [.295, .695], [.298, .672], [.33, .65], [.35, .616]],
      pivot: [.402, .63],
      skinScale: .961,
      raise: 30,
      heart: 48,
      heartColor: "#738dff",
      blink: "6.1s",
    },
    su: {
      arm: [[.398, .59], [.41, .63], [.398, .675], [.375, .699], [.34, .706], [.30, .696], [.278, .675], [.288, .652], [.325, .63], [.355, .606]],
      pivot: [.403, .622],
      skinScale: .963,
      raise: 30,
      heart: 48,
      heartColor: "#4fc783",
      blink: "5.8s",
    },
    dia: {
      arm: [[.378, .552], [.40, .585], [.393, .63], [.365, .68], [.33, .707], [.285, .71], [.255, .682], [.255, .648], [.285, .626], [.315, .602], [.345, .575]],
      pivot: [.392, .59],
      skinScale: .961,
      raise: 28,
      heart: 46,
      heartColor: "#f4ad36",
      blink: "6.5s",
    },
  };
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
  const imagePath = (id, outfit = state.selectedSkin[id] ?? 0) => skinPath(id, outfit);
  const ownedCount = () => characters.filter((character) => state.owned.includes(character.id)).length;
  const ownedSkinCount = () => state.skins.length;
  const mirrorArm = (points) => points.map(([x, y]) => [1 - x, y]);
  const polygonCss = (points) =>
    `polygon(${points.map(([x, y]) => `${(x * 100).toFixed(2)}% ${(y * 100).toFixed(2)}%`).join(",")})`;

  function bodyMaskUri(armPoints) {
    const serialise = (points) => points.map(([x, y]) => `${Math.round(x * 1000)},${Math.round(y * 1000)}`).join(" ");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" preserveAspectRatio="none"><rect width="1000" height="1000" fill="white"/><polygon points="${serialise(armPoints)}" fill="black"/><polygon points="${serialise(mirrorArm(armPoints))}" fill="black"/></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }

  function setMask(image, mask) {
    image.style.webkitMaskImage = mask;
    image.style.maskImage = mask;
    image.style.webkitMaskSize = "100% 100%";
    image.style.maskSize = "100% 100%";
    image.style.webkitMaskRepeat = "no-repeat";
    image.style.maskRepeat = "no-repeat";
  }

  function ensurePet(button, image, character, slot) {
    const motion = petMotion[character.id];
    let pet = button.querySelector(":scope > .shugo-pet");

    if (!motion) {
      if (pet && pet.contains(image)) {
        image.classList.remove("pet-body");
        image.removeAttribute("style");
        pet.replaceWith(image);
      }
      return;
    }

    if (!pet) {
      pet = document.createElement("div");
      pet.className = "shugo-pet";
      image.replaceWith(pet);
      pet.append(image);
    }

    const layer = (className) => {
      const element = document.createElement("img");
      element.className = `shugo-pet-layer ${className}`;
      element.alt = "";
      element.draggable = false;
      element.setAttribute("aria-hidden", "true");
      pet.append(element);
      return element;
    };
    const left = pet.querySelector(":scope > .shugo-pet-arm-left") || layer("shugo-pet-arm shugo-pet-arm-left");
    const right = pet.querySelector(":scope > .shugo-pet-arm-right") || layer("shugo-pet-arm shugo-pet-arm-right");
    const blink = pet.querySelector(":scope > .shugo-pet-blink") || layer("shugo-pet-blink");
    let heartA = pet.querySelector(":scope > .shugo-pet-heart-a");
    let heartB = pet.querySelector(":scope > .shugo-pet-heart-b");
    if (!heartA || !heartB) {
      if (heartA) heartA.remove();
      if (heartB) heartB.remove();
      heartA = document.createElement("span");
      heartB = document.createElement("span");
      heartA.className = "shugo-pet-heart shugo-pet-heart-a";
      heartB.className = "shugo-pet-heart shugo-pet-heart-b";
      heartA.setAttribute("aria-hidden", "true");
      heartB.setAttribute("aria-hidden", "true");
      heartA.textContent = "♥";
      heartB.textContent = "♥";
      pet.append(heartA, heartB);
    }

    const source = image.getAttribute("src");
    const activeOutfit = state.selectedSkin[character.id] ?? 0;
    const rigActive = activeOutfit === 0;
    const fitSkin = ([x, y]) => [
      .5 + (x - .5) * motion.skinScale,
      .5 + (y - .5) * motion.skinScale,
    ];
    const armPoints = motion.arm.map(fitSkin);
    const pivot = fitSkin(motion.pivot);
    image.classList.add("pet-body");
    if (rigActive) setMask(image, bodyMaskUri(armPoints));
    else setMask(image, "none");
    left.src = source;
    right.src = source;
    left.style.clipPath = rigActive ? polygonCss(armPoints) : "none";
    right.style.clipPath = rigActive ? polygonCss(mirrorArm(armPoints)) : "none";
    left.style.webkitClipPath = left.style.clipPath;
    right.style.webkitClipPath = right.style.clipPath;
    blink.src = `./assets/pet-motion/blink-${character.id}.webp`;

    pet.dataset.character = character.id;
    pet.dataset.rig = rigActive ? "on" : "off";
    pet.style.setProperty("--skin-scale", motion.skinScale);
    pet.style.setProperty("--arm-pivot-x", `${pivot[0] * 100}%`);
    pet.style.setProperty("--arm-pivot-y", `${pivot[1] * 100}%`);
    pet.style.setProperty("--raise-angle", `${motion.raise}deg`);
    pet.style.setProperty("--heart-angle", `-${motion.heart}deg`);
    pet.style.setProperty("--heart-color", motion.heartColor);
    pet.style.setProperty("--blink-duration", motion.blink);
    pet.style.setProperty("--motion-delay", `${slot * -1.65}s`);
  }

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
      if (img) ensurePet(button, img, character, slot);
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
      <section class="shugo-roster-panel" role="dialog" aria-modal="true" aria-label="守护甜心人物抽奖、服装抽奖与换装图鉴">
        <div class="shugo-roster-ribbon" aria-hidden="true"><i></i><img src="./icons/icon-192.png" alt=""><i></i></div>
        <div class="shugo-roster-head">
          <div><small id="shugoRosterKicker">SHUGO CHARA CHARACTER GACHA</small><h2 id="shugoRosterTitle"></h2></div>
          <button type="button" class="shugo-roster-close" data-roster-close aria-label="关闭">×</button>
        </div>
        <div class="shugo-roster-body" id="shugoRosterBody"></div>
      </section>
      <div class="roster-reveal-layer" id="shugoRosterReveal" hidden></div>`;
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
    render({ resetScroll: true });
  }

  function close() {
    closeReveal();
    if (layer) layer.hidden = true;
  }

  function closeReveal() {
    const reveal = document.getElementById("shugoRosterReveal");
    if (reveal) {
      reveal.hidden = true;
      reveal.innerHTML = "";
    }
    if (results.length) {
      results = [];
      render();
    }
  }

  function showReveal() {
    if (!results.length) return;
    const reveal = document.getElementById("shugoRosterReveal");
    if (!reveal) return;
    const ten = results.length > 1;
    const newCount = results.filter((entry) => entry.isNew).length;
    const skinCount = results.filter((entry) => entry.kind === "skin").length;
    const summary = skinCount
      ? `服装 ${results.length} 件，其中 ${newCount} 件新解锁${results.length > newCount ? ` · 重复返还 ${results.filter((entry) => !entry.isNew).reduce((sum, entry) => sum + entry.bonus, 0)} 星辉` : ""}`
      : `${results.length} 位伙伴，其中 ${newCount} 位新加入${results.length > newCount ? ` · 重复返还 ${results.filter((entry) => !entry.isNew).reduce((sum, entry) => sum + entry.bonus, 0)} 星辉` : ""}`;
    const cards = results.map((entry, index) => {
      const character = byId[entry.id];
      const isSkin = entry.kind === "skin";
      const title = isSkin ? entry.name : character.name;
      const note = entry.isNew ? (isSkin ? "新皮肤解锁" : "新人物加入") : `重复觉醒 +${entry.bonus} 星辉`;
      const src = imagePath(character.id, isSkin ? entry.outfit : state.selectedSkin[character.id] ?? 0);
      return `
        <button type="button" class="reveal-flip-card rarity-${entry.rarity}" data-reveal-card="${index}" data-reveal-label="${entry.rarity} · ${title} · ${note}" aria-label="第 ${index + 1} 张卡，未翻开">
          <span class="reveal-card-inner">
            <span class="reveal-card-back"><i>✦</i><b>${isSkin ? "星光衣装" : "甜心祈愿"}</b><small>点击翻牌</small></span>
            <span class="reveal-card-front">
              <span class="roster-rarity">${entry.rarity}</span>
              <img src="${src}" alt="${title}">
              <strong>${title}</strong>
              <small>${note}</small>
              <em>${entry.isNew ? "NEW" : "重复"}</em>
            </span>
          </span>
        </button>`;
    }).join("");
    reveal.dataset.allRevealed = "false";
    reveal.dataset.summary = summary;
    reveal.innerHTML = `
      <section class="roster-reveal-panel ${skinCount ? "skin-reveal" : ""}" role="dialog" aria-modal="true" aria-labelledby="shugoRevealTitle">
        <small>${ten ? "TEN PULL · 祈愿结果" : "GACHA · 祈愿结果"}</small>
        <h2 id="shugoRevealTitle">${ten ? "十连祈愿 · 翻开卡牌" : "祈愿结果 · 翻开卡牌"}</h2>
        <p class="roster-reveal-summary">点击任意卡牌逐张翻开，或点「一键反转」全部揭晓。</p>
        <div class="reveal-cards count-${results.length}">${cards}</div>
        <button type="button" class="roster-reveal-ok" data-reveal-action>一键反转</button>
      </section>`;
    reveal.hidden = false;
  }

  function flipRevealCard(card) {
    if (!card || card.classList.contains("flipped")) return;
    card.classList.add("flipped");
    card.setAttribute("aria-label", card.dataset.revealLabel || "已翻开的卡牌");
    const reveal = card.closest("#shugoRosterReveal");
    if (!reveal) return;
    const all = [...reveal.querySelectorAll(".reveal-flip-card")].every((item) => item.classList.contains("flipped"));
    if (all) {
      reveal.dataset.allRevealed = "true";
      const button = reveal.querySelector("[data-reveal-action]");
      if (button) {
        button.disabled = false;
        button.textContent = "收下啦";
      }
      const summary = reveal.querySelector(".roster-reveal-summary");
      if (summary) summary.textContent = reveal.dataset.summary || "全部卡牌已翻开。";
    }
  }

  function revealAllCards() {
    const reveal = document.getElementById("shugoRosterReveal");
    if (!reveal || reveal.dataset.allRevealed === "true") return closeReveal();
    const cards = [...reveal.querySelectorAll(".reveal-flip-card:not(.flipped)")];
    if (!cards.length) return flipRevealCard(reveal.querySelector(".reveal-flip-card:last-of-type"));
    const button = reveal.querySelector("[data-reveal-action]");
    if (button) button.disabled = true;
    cards.forEach((card, index) => {
      setTimeout(() => flipRevealCard(card), index * 85);
    });
  }

  function onLayerClick(event) {
    const reveal = document.getElementById("shugoRosterReveal");
    const revealAction = event.target.closest("[data-reveal-action]");
    if (revealAction) {
      if (reveal?.dataset.allRevealed === "true") return closeReveal();
      return revealAllCards();
    }
    const flipCard = event.target.closest("[data-reveal-card]");
    if (flipCard) return flipRevealCard(flipCard);
    if (event.target.id === "shugoRosterReveal") {
      if (reveal?.dataset.allRevealed === "true") closeReveal();
      return;
    }
    if (event.target.closest("[data-roster-close]")) return close();
    const tab = event.target.closest("[data-roster-view]");
    if (tab) {
      view = tab.dataset.rosterView;
      results = [];
      message = "";
      return render({ resetScroll: true });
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
    showReveal();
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
    showReveal();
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
          <img src="${skinPath("ran", 19)}" alt="小兰居家睡衣">
          <img src="${skinPath("su", 10)}" alt="丝丝洛丽塔复古">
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

  function render({ resetScroll = false } = {}) {
    ensureLayer();
    const body = document.getElementById("shugoRosterBody");
    const previousScrollTop = resetScroll ? 0 : body.scrollTop;
    const previousStripLeft = resetScroll ? 0 : (body.querySelector(".roster-skin-character-strip")?.scrollLeft || 0);
    document.getElementById("shugoRosterTitle").textContent =
      view === "draw" ? "守护甜心·人物抽奖" : view === "skins" ? "星光衣装·服装抽奖" : "人物图鉴与觉醒阵容";
    document.getElementById("shugoRosterKicker").textContent =
      view === "draw"
        ? "SHUGO CHARA · CHARACTER GACHA"
        : view === "skins"
          ? "SHUGO CHARA · OUTFIT GACHA · 580 SKINS"
          : "SHUGO CHARA · AWAKENED LINEUP";
    body.innerHTML = view === "draw" ? renderDraw() : view === "skins" ? renderSkins() : renderCollection();
    body.scrollTop = previousScrollTop;
    const nextStrip = body.querySelector(".roster-skin-character-strip");
    if (nextStrip) nextStrip.scrollLeft = previousStripLeft;
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && layer && !layer.hidden) close();
  });

  // Open the matching Shugo pool directly while keeping wardrobe links inside the skin page.
  document.addEventListener(
    "click",
    (event) => {
      const entry = event.target.closest("#gacha, [data-act='gacha'], #closet, [data-act='closet'], [data-act^='closet.']");
      if (!entry) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const target = entry.id === "closet" || entry.dataset.act?.startsWith("closet") ? "skins" : "draw";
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
