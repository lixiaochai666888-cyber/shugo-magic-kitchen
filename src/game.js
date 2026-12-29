import { BLESSINGS, DISH_CHAINS, GUESTS } from "./data.js";

export function hashString(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleWithRng(items, rng) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function dailySeedKey(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

export function dishAt(family, tier) {
  return DISH_CHAINS[family][tier];
}

export function orderName(order) {
  return dishAt(order.family, order.tier).name;
}

function makeOrders(rng, mode, wave = 1, level = 1) {
  const difficulties =
    mode === "rogue"
      ? [
          [1, 1, 1],
          [1, 2, 2],
          [2, 2, 3],
        ][wave - 1] || [2, 2, 3]
      : mode === "daily"
        ? [1, 2, 2]
        : level <= 1
          ? [1, 1, 2]
          : level <= 3
            ? [1, 2, 2]
            : [2, 2, 3];

  const familyPool = shuffleWithRng([0, 1, 2, 3], rng);
  const guestPool = shuffleWithRng(GUESTS, rng);
  return difficulties.map((tier, index) => ({
    id: `${mode}-${wave}-${index}`,
    guest: guestPool[index],
    family: familyPool[index],
    tier,
    done: false,
  }));
}

function makeBoard(rng, orders) {
  const cells = Array(20).fill(null);
  const items = [];

  orders.forEach((order) => {
    const baseCount = 2 ** order.tier;
    for (let i = 0; i < baseCount; i += 1) {
      items.push({ family: order.family, tier: 0 });
    }
  });

  const neededFamilies = new Set(orders.map((order) => order.family));
  const fillerFamilies = [0, 1, 2, 3].filter((family) => !neededFamilies.has(family));
  while (items.length < 13) {
    const family = fillerFamilies[Math.floor(rng() * fillerFamilies.length)] ?? Math.floor(rng() * 4);
    items.push({ family, tier: rng() > 0.78 ? 1 : 0 });
  }

  const positions = shuffleWithRng(Array.from({ length: 20 }, (_, i) => i), rng);
  shuffleWithRng(items, rng).slice(0, 16).forEach((item, index) => {
    cells[positions[index]] = item;
  });

  // Guarantee at least one obvious pair for the opening move.
  if (!hasPair(cells)) {
    const empty = positions.filter((index) => cells[index] === null);
    const targetFamily = orders[0].family;
    cells[empty[0]] = { family: targetFamily, tier: 0 };
    cells[empty[1]] = { family: targetFamily, tier: 0 };
  }
  return cells;
}

function hasPair(board) {
  const seen = new Set();
  for (const item of board) {
    if (!item) continue;
    const key = `${item.family}-${item.tier}`;
    if (seen.has(key)) return true;
    seen.add(key);
  }
  return false;
}

export function createRound({ mode = "normal", level = 1, wave = 1, seed, blessings = [], charges = null }) {
  const rng = mulberry32(seed);
  const orders = makeOrders(rng, mode, wave, level);
  const board = makeBoard(rng, orders);
  const time =
    mode === "daily" ? 48 : mode === "rogue" ? Math.max(32, 40 - wave * 2) : Math.max(28, 34 - Math.min(level - 1, 6));

  return {
    mode,
    level,
    wave,
    seed,
    board,
    orders,
    selected: null,
    timeLeft: time,
    totalTime: time,
    status: "playing",
    paused: false,
    elapsed: 0,
    combo: 0,
    maxCombo: 0,
    comboTimer: 0,
    servings: 0,
    merges: 0,
    coinsEarned: 0,
    contractDone: false,
    contractAwarded: false,
    removed: 0,
    skills: charges || { ran: 1, miki: 1, su: 1, dia: 1 },
    blessings,
    feverCount: 0,
    lastAction: "开局顺利！先合成一份客人需要的料理吧。",
  };
}

export function cloneBoard(board) {
  return board.map((item) => (item ? { ...item } : null));
}

export function pendingOrders(round) {
  return round.orders.filter((order) => !order.done);
}

export function findDishIndex(board, order) {
  return board.findIndex(
    (item) => item && item.family === order.family && item.tier === order.tier,
  );
}

export function recipeText(family, tier) {
  return DISH_CHAINS[family]
    .slice(0, tier + 1)
    .map((dish) => dish.name)
    .join(" → ");
}

export function getBlessing(id) {
  return BLESSINGS.find((blessing) => blessing.id === id);
}

export function hasBlessing(round, id) {
  return round.blessings.some((blessing) => blessing.id === id);
}

export function calculateDeficits(board, orders) {
  return orders
    .map((order) => {
      let have = 0;
      board.forEach((item) => {
        if (item && item.family === order.family && item.tier <= order.tier) {
          have += 2 ** item.tier;
        }
      });
      return {
        family: order.family,
        tier: order.tier,
        count: Math.max(0, 2 ** order.tier - have),
      };
    })
    .filter((entry) => entry.count > 0);
}

export function fillSupply(board, orders, maxItems = 4) {
  const next = cloneBoard(board);
  const empty = next
    .map((item, index) => (item === null ? index : -1))
    .filter((index) => index >= 0);
  if (!empty.length) return { board: next, added: 0 };

  const deficits = calculateDeficits(next, orders);
  const queue = [];
  deficits.forEach((deficit) => {
    for (let i = 0; i < deficit.count; i += 1) {
      queue.push({ family: deficit.family, tier: 0 });
    }
  });

  if (!queue.length) {
    const family = orders[0]?.family ?? 0;
    queue.push({ family, tier: 0 }, { family, tier: 0 });
  }

  const totalToAdd = Math.min(maxItems, empty.length, queue.length);
  let added = 0;
  while (added < totalToAdd) {
    next[empty[added]] = { ...queue[added] };
    added += 1;
  }
  return { board: next, added };
}

export function tickRound(round, deltaSeconds) {
  if (round.status !== "playing" || round.paused) return round;

  const timeLeft = Math.max(0, round.timeLeft - deltaSeconds);
  const comboTimer = Math.max(0, round.comboTimer - deltaSeconds);
  const combo = comboTimer === 0 ? 0 : round.combo;

  if (timeLeft === 0) {
    return {
      ...round,
      timeLeft: 0,
      comboTimer,
      combo,
      status: "lost",
      lastAction: "营业时间结束啦，调整配方再挑战一次吧。",
    };
  }

  if (timeLeft === round.timeLeft && comboTimer === round.comboTimer && combo === round.combo) {
    return round;
  }

  return { ...round, timeLeft, comboTimer, combo };
}

export function runSupply(round) {
  const pending = pendingOrders(round);
  const bonus = hasBlessing(round, "doubleSupply") ? 1 : 0;
  const result = fillSupply(round.board, pending, Math.min(5, 4 + bonus));
  if (!result.added) {
    return { ...round, lastAction: "案板已经满满当当啦，先合成或撤下一份食材吧。" };
  }
  return {
    ...round,
    board: result.board,
    selected: null,
    lastAction: `取食材成功：按订单缺口补入了 ${result.added} 份食材。`,
  };
}

export function runMove(round, from, to, rng = Math.random) {
  if (round.status !== "playing" || round.paused) return { round, event: null };
  if (from === to) {
    return { round: { ...round, selected: null }, event: null };
  }

  const board = cloneBoard(round.board);
  const source = board[from];
  const target = board[to];
  if (!source) return { round, event: null };

  let action = "move";
  let lastAction = "食材换了一个更顺手的位置。";
  let extraTime = 0;

  if (!target) {
    board[to] = source;
    board[from] = null;
    lastAction = "已把食材移到空位。";
  } else if (source.family === target.family && source.tier === target.tier) {
    if (source.tier >= 3) {
      return {
        round: {
          ...round,
          selected: null,
          lastAction: `${dishAt(source.family, source.tier).name}已经是最高阶啦。`,
        },
        event: null,
      };
    }

    let nextTier = source.tier + 1;
    let lucky = false;
    if (nextTier < 3 && hasBlessing(round, "luckyMix") && rng() < 0.28) {
      nextTier += 1;
      lucky = true;
    }
    board[from] = null;
    board[to] = { family: source.family, tier: nextTier };
    action = "merge";
    if (hasBlessing(round, "fastHands")) extraTime = 0.45;
    lastAction = lucky
      ? `幸运连锁！${dishAt(source.family, nextTier).name}一次跃升两阶！`
      : `合成成功：${dishAt(source.family, nextTier).name}出现了！`;
  } else {
    [board[from], board[to]] = [board[to], board[from]];
    lastAction = "两份不同料理已经交换位置。";
  }

  return {
    round: {
      ...round,
      board,
      selected: null,
      merges: round.merges + (action === "merge" ? 1 : 0),
      timeLeft: Math.min(round.totalTime, round.timeLeft + extraTime),
      lastAction,
    },
    event: { type: action, from, to },
  };
}

export function describeContract(round) {
  if (round.mode === "daily") {
    return { name: "今日目标", description: "达成 4 连击", target: 4 };
  }
  if (round.mode === "rogue") {
    return { name: "深夜合约", description: "本波达成 3 连击", target: 3 };
  }
  return { name: "主厨合约", description: "达成 3 连击", target: 3 };
}

export function serveOrder(round, orderId) {
  if (round.status !== "playing" || round.paused) return { round, event: null };
  const order = round.orders.find((entry) => entry.id === orderId);
  if (!order || order.done) return { round, event: null };

  const dishIndex = findDishIndex(round.board, order);
  if (dishIndex < 0) {
    return {
      round: {
        ...round,
        lastAction: `还差一份${orderName(order)}。配方：${recipeText(order.family, order.tier)}`,
      },
      event: { type: "missing", orderId },
    };
  }

  const board = cloneBoard(round.board);
  board[dishIndex] = null;
  const orders = round.orders.map((entry) =>
    entry.id === orderId ? { ...entry, done: true } : entry,
  );

  const combo = round.comboTimer > 0 ? round.combo + 1 : 1;
  const maxCombo = Math.max(round.maxCombo, combo);
  const comboTimer = 5 + (hasBlessing(round, "comboHeart") ? 1.5 : 0);
  const fever = combo >= 3;
  let earned = 20 + order.tier * 9;
  if (fever) earned += 15 + combo * 3;
  if (hasBlessing(round, "comboHeart") && fever) earned += 8;
  if (hasBlessing(round, "royalOven") && order.tier >= 2) earned += 18;
  if (hasBlessing(round, "steadyHands")) earned += 8;

  const contract = describeContract(round);
  const contractDone = round.contractDone || maxCombo >= contract.target;
  let contractBonus = 0;
  let contractAwarded = round.contractAwarded;
  if (contractDone && !contractAwarded) {
    contractBonus = round.mode === "rogue" ? 28 : 36;
    contractAwarded = true;
  }

  const allDone = orders.every((entry) => entry.done);
  let status = round.status;
  let waveCleared = false;
  if (allDone) {
    if (round.mode === "rogue" && round.wave < 3) {
      status = "blessing";
      waveCleared = true;
    } else {
      status = "won";
    }
  }

  return {
    round: {
      ...round,
      board,
      orders,
      selected: null,
      combo,
      maxCombo,
      comboTimer,
      feverCount: fever ? round.feverCount + 1 : round.feverCount,
      servings: round.servings + 1,
      coinsEarned: round.coinsEarned + earned + contractBonus,
      contractDone,
      contractAwarded,
      status,
      lastAction: fever
        ? `森林晚高峰 ×${combo}！${orderName(order)}上菜 +${earned} 金币`
        : `${orderName(order)}上菜成功 +${earned} 金币，连击 ×${combo}`,
    },
    event: { type: "serve", orderId, dishIndex, earned, fever, waveCleared },
  };
}

export function useSkill(round, skillId, rng = Math.random) {
  if (round.status !== "playing" || round.paused) return { round, message: "现在不能使用帮厨技能。" };
  if ((round.skills[skillId] ?? 0) <= 0) return { round, message: "这位帮厨本波已经用过技能啦。" };

  const board = cloneBoard(round.board);
  let message = "";
  let changed = false;

  if (skillId === "ran") {
    if (round.selected === null || !board[round.selected]) {
      return { round, message: "先选一份未满阶的食材，再请小兰发动跃迁。" };
    }
    const item = board[round.selected];
    if (item.tier >= 3) return { round, message: "已经是最高阶啦，小兰也抱不动更高的盘子了。" };
    const jump = item.tier < 2 ? 2 : 1;
    board[round.selected] = {
      family: item.family,
      tier: Math.min(3, item.tier + jump),
    };
    message = `小兰心动跃迁！${dishAt(item.family, board[round.selected].tier).name}闪亮登场！`;
    changed = true;
  }

  if (skillId === "miki") {
    const items = board.filter(Boolean);
    if (!items.length) return { round, message: "案板上空空的，美琪没有可以整理的食材。" };
    items.sort((a, b) => a.family - b.family || a.tier - b.tier);
    const lowestIndex = items.findIndex((item) => item.tier < 3);
    if (lowestIndex >= 0) {
      items[lowestIndex] = { ...items[lowestIndex], tier: items[lowestIndex].tier + 1 };
    }
    const nextBoard = Array(20).fill(null);
    items.forEach((item, index) => {
      nextBoard[index] = item;
    });
    board.splice(0, board.length, ...nextBoard);
    message = "美琪灵感整理完成：同系食材排在一起，最低阶还升了一阶。";
    changed = true;
  }

  if (skillId === "su") {
    const result = fillSupply(board, pendingOrders(round), 6);
    if (!result.added) return { round, message: "没有空位啦，先合成腾出一格再让丝丝补货。" };
    board.splice(0, board.length, ...result.board);
    message = `丝丝元气补货：热腾腾地补入了 ${result.added} 份食材！`;
    changed = true;
  }

  if (skillId === "dia") {
    const candidates = board
      .map((item, index) => (item && item.tier < 3 ? index : -1))
      .filter((index) => index >= 0);
    if (!candidates.length) return { round, message: "现在没有可以继续闪耀的未满阶食材。" };
    const chosen = shuffleWithRng(candidates, rng).slice(0, Math.min(3, candidates.length));
    chosen.forEach((index) => {
      board[index] = { ...board[index], tier: board[index].tier + 1 };
    });
    message = `方块闪耀祝福：${chosen.length} 份食材一起升阶啦！`;
    changed = true;
  }

  if (!changed) return { round, message: "这次没有产生变化。" };
  return {
    round: {
      ...round,
      board,
      selected: null,
      skills: { ...round.skills, [skillId]: round.skills[skillId] - 1 },
      lastAction: message,
    },
    message,
  };
}

export function removeSelected(round) {
  if (round.selected === null || !round.board[round.selected]) {
    return { round, message: "先选一份多余食材，再点撤下。" };
  }
  const board = cloneBoard(round.board);
  const removedName = dishAt(board[round.selected].family, board[round.selected].tier).name;
  board[round.selected] = null;
  return {
    round: {
      ...round,
      board,
      selected: null,
      removed: round.removed + 1,
      lastAction: `已撤下一份${removedName}。`,
    },
    message: `已撤下${removedName}`,
  };
}

export function blessingChoices(round, rng = Math.random) {
  const owned = new Set(round.blessings.map((blessing) => blessing.id));
  const available = BLESSINGS.filter((blessing) => !owned.has(blessing.id));
  return shuffleWithRng(available, rng).slice(0, 3);
}

export function applyBlessingToNextWave(round, blessing) {
  const nextBlessings = [...round.blessings, { ...blessing }];
  const nextCharges = {
    ran: 1,
    miki: 1,
    su: 1,
    dia: 1,
  };
  if (blessing.id === "skillSpark") {
    Object.keys(nextCharges).forEach((key) => {
      nextCharges[key] += 1;
    });
  }
  const wave = round.wave + 1;
  const seed = (Math.imul(round.seed ^ 0x9e3779b9, 2654435761) + wave * 97) >>> 0;
  return createRound({
    mode: "rogue",
    level: round.level,
    wave,
    seed,
    blessings: nextBlessings,
    charges: nextCharges,
  });
}

export function finalScore(round) {
  return Math.round(round.timeLeft * 12 + round.maxCombo * 28 + round.coinsEarned + round.feverCount * 16);
}

export function makeDailyLeaderboard(score, bestScore) {
  const baseline = [
    { name: "亚梦", avatar: "amu", score: 1280 },
    { name: "歌呗", avatar: "utau", score: 1150 },
    { name: "弥耶", avatar: "yaya", score: 1010 },
    { name: "璃茉", avatar: "rima", score: 890 },
    { name: "唯世", avatar: "tadase", score: 760 },
  ];
  return [
    ...baseline.map((entry) => ({ ...entry, you: false })),
    {
      name: "我的今日最佳",
      avatar: "ran",
      score: Math.max(score, bestScore || 0),
      you: true,
    },
  ]
    .sort((a, b) => b.score - a.score)
    .map((entry, index) => ({ ...entry, rank: index + 1 }));
}
