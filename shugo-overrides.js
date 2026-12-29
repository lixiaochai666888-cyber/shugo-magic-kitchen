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

  if (typeof artMap === "object") {
    artMap.nini = pathFor("amu");
    artMap.niniGift42 = pathFor("dia");
    artMap.chef0 = pathFor("ran");
    artMap.chef1 = pathFor("miki");
    artMap.chef2 = pathFor("su");
    artMap.judge0 = pathFor("amu");
    artMap.judge1 = pathFor("tadase");
    artMap.judge2 = pathFor("utau");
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
})();
