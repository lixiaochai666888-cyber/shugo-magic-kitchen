/*
 * Replace the original forest mascots with the supplied Guardian Chara artwork
 * while keeping the complete original kitchen engine, recipes, gacha, wardrobe,
 * home, achievements, events and every save-code slot intact.
 */
(() => {
  const guardians = [
    "ran",
    "miki",
    "su",
    "dia",
    "xdia",
    "xcharacter",
    "kiseki",
    "yoru",
    "iru",
    "eru",
    "temari",
    "rhythm",
    "pepe",
    "daichi",
    "kusukusu",
    "musashi",
    "nana",
  ];
  const humans = [
    "amu",
    "ikuto",
    "tadase",
    "utau",
    "nadeshiko",
    "nagihiko",
    "kukai",
    "yaya",
    "rima",
    "kairi",
    "lulu",
    "hikaru",
  ];
  const allCharacters = [...guardians, ...humans];
  const pathFor = (id) => `./assets/characters/${id}.png`;

  const replaceCostume = (map) => {
    if (!map) return;
    for (const key of Object.keys(map)) {
      const match = /^p([0-3])-(\d+)$/.exec(key);
      if (!match) continue;
      const character = Number(match[1]);
      const slot = Number(match[2]);
      map[key] = pathFor(allCharacters[(character + slot) % allCharacters.length]);
    }
  };

  replaceCostume(artMap);
  replaceCostume(thumbMap32);
  if (window.ShugoRoster) window.ShugoRoster.applyToMaps(artMap, thumbMap32);

  if (typeof artMap === "object") {
    const background = (name) => `./assets/backgrounds/${name}.webp`;
    artMap.kitchen = background("kitchen");
    artMap.diner22 = background("opening-portrait");
    artMap.party = background("party");
    artMap.glade = background("glade");
    for (const key of ["event16welcome", "event16feast", "event16ghost", "event16ice", "event16luck", "event16rain"]) {
      artMap[key] = background("event");
    }
    for (let n = 0; n < 4; n += 1) {
      for (let level = 1; level <= 5; level += 1) {
        artMap[`room${n}v${level}`] = background(`room-${n}`);
        artMap[`lot${n}v${level}`] = background(`lot-${n}`);
      }
    }
    artMap.nini = pathFor("amu");
    artMap.niniGift42 = background("daily-gift");
    artMap.chef0 = pathFor("ran");
    artMap.chef1 = pathFor("miki");
    artMap.chef2 = pathFor("su");
    artMap.judge0 = pathFor("amu");
    artMap.judge1 = pathFor("tadase");
    artMap.judge2 = pathFor("utau");
    Object.assign(artMap, {
      snail: pathFor("ran"),
      cactus: pathFor("miki"),
      raccoon: pathFor("su"),
      bandit: pathFor("xcharacter"),
      sack: pathFor("xdia"),
      rag0: pathFor("ran"),
      rag1: pathFor("miki"),
      rag2: pathFor("su"),
      sorry: pathFor("xcharacter"),
    });
    const icon = (name) => `./assets/shugo-icons/${name}.png`;
    Object.assign(artMap, {
      cup: icon("rank"),
      pins: icon("achievement"),
      i0: icon("recipe"),
      i1: icon("supply"),
      i2: icon("draw"),
      i3: icon("roster"),
      i4: icon("recipe"),
      i6: "./icons/icon-192.png",
      i7: icon("timer"),
    });
  }

  document.documentElement.style.setProperty("--kitchen-image", `url(${artMap.kitchen})`);
  document.documentElement.style.setProperty("--ball", `url(${artMap.party})`);
  const openingView = document.querySelector("#opening17");
  if (openingView) openingView.style.setProperty("--cafe17", `url("${artMap.diner22}")`);
  const openingStage = document.querySelector("#opening17 .stage17");
  if (openingStage) openingStage.setAttribute("aria-label", "美琪和方块开心地挥手，小兰和丝丝蹦蹦跳跳地端来料理。");

  // The original bundle hydrates data-graphic images before this patch runs.
  // Re-apply them immediately so even the opening animation uses Guardian Chara art.
  document.querySelectorAll("img[data-graphic]").forEach((img) => {
    const key = img.getAttribute("data-graphic");
    if (key && artMap[key]) img.src = artMap[key];
  });
  const openingBackground = document.querySelector("#opening17 .back17");
  if (openingBackground) openingBackground.src = artMap.diner22;

  const brand = document.querySelector("#brand");
  if (brand) {
    brand.setAttribute("aria-label", "甜心小食堂，查看玩法");
    const label = brand.querySelector("span");
    if (label) label.innerHTML = "甜心<wbr>小食堂";
  }

  const drawLabel = document.querySelector("#gacha b");
  if (drawLabel) drawLabel.textContent = "人物抽奖";
  const drawButton = document.querySelector("#gacha");
  if (drawButton) drawButton.setAttribute("aria-label", "人物抽奖，进入守护甜心人物祈愿");
  const purseButton = document.querySelector("#purse");
  if (purseButton) purseButton.setAttribute("aria-label", "金币，去人物抽奖或服装抽奖");
  const rosterLabel = document.querySelector("#closet b");
  if (rosterLabel) rosterLabel.textContent = "服装抽奖";
  const rosterButton = document.querySelector("#closet");
  if (rosterButton) rosterButton.setAttribute("aria-label", "服装抽奖，进入星光衣装皮肤祈愿");
  if (window.ShugoRoster) window.ShugoRoster.syncKitchenNames();
})();
