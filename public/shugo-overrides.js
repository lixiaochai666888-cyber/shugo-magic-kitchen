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
    artMap.nini = pathFor("amu");
    artMap.niniGift42 = pathFor("dia");
    artMap.chef0 = pathFor("ran");
    artMap.chef1 = pathFor("miki");
    artMap.chef2 = pathFor("su");
    artMap.judge0 = pathFor("amu");
    artMap.judge1 = pathFor("tadase");
    artMap.judge2 = pathFor("utau");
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

  // The original bundle hydrates data-graphic images before this patch runs.
  // Re-apply them immediately so even the opening animation uses Guardian Chara art.
  document.querySelectorAll("img[data-graphic]").forEach((img) => {
    const key = img.getAttribute("data-graphic");
    if (key && artMap[key]) img.src = artMap[key];
  });

  const brand = document.querySelector("#brand");
  if (brand) {
    brand.setAttribute("aria-label", "甜心魔法厨房，查看玩法");
    const label = brand.querySelector("span");
    if (label) label.innerHTML = "甜心<wbr>魔法厨房";
  }

  const drawLabel = document.querySelector("#gacha b");
  if (drawLabel) drawLabel.textContent = "抽人物";
  const drawButton = document.querySelector("#gacha");
  if (drawButton) drawButton.setAttribute("aria-label", "抽人物，进入守护甜心人物祈愿");
  const purseButton = document.querySelector("#purse");
  if (purseButton) purseButton.setAttribute("aria-label", "金币，去抽人物");
  const rosterLabel = document.querySelector("#closet b");
  if (rosterLabel) rosterLabel.textContent = "人物";
  const rosterButton = document.querySelector("#closet");
  if (rosterButton) rosterButton.setAttribute("aria-label", "人物图鉴，更换觉醒阵容");
  if (window.ShugoRoster) window.ShugoRoster.syncKitchenNames();
})();
