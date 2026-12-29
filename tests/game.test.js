import test from "node:test";
import assert from "node:assert/strict";
import { BLESSINGS } from "../src/data.js";
import {
  applyBlessingToNextWave,
  createRound,
  runMove,
  runSupply,
  serveOrder,
  useSkill,
} from "../src/game.js";

test("每日同锅使用相同种子时生成完全相同的案板与订单", () => {
  const first = createRound({ mode: "daily", seed: 20261229 });
  const second = createRound({ mode: "daily", seed: 20261229 });

  assert.deepEqual(first.board, second.board);
  assert.deepEqual(
    first.orders.map(({ guest, family, tier }) => ({ guest, family, tier })),
    second.orders.map(({ guest, family, tier }) => ({ guest, family, tier })),
  );
});

test("两份相同食材会合成下一阶，不同食材交换位置", () => {
  const base = createRound({ mode: "normal", seed: 7 });
  const board = Array(20).fill(null);
  board[0] = { family: 0, tier: 0 };
  board[1] = { family: 0, tier: 0 };
  board[2] = { family: 2, tier: 1 };
  const round = { ...base, board, selected: 0 };

  const merged = runMove(round, 0, 1);
  assert.equal(merged.round.board[0], null);
  assert.deepEqual(merged.round.board[1], { family: 0, tier: 1 });
  assert.equal(merged.round.merges, round.merges + 1);

  const swapped = runMove(
    { ...round, selected: 1, board: [board[0], board[1], board[2]] },
    1,
    2,
  );
  assert.deepEqual(swapped.round.board[1], { family: 2, tier: 1 });
  assert.deepEqual(swapped.round.board[2], { family: 0, tier: 0 });
});

test("上齐订单会增加连击、触发合约并完成关卡", () => {
  const base = createRound({ mode: "normal", seed: 9 });
  const board = Array(20).fill(null);
  board[4] = { family: 1, tier: 2 };
  const order = { id: "test-order", guest: "amu", family: 1, tier: 2, done: false };
  const round = { ...base, board, orders: [order] };

  const result = serveOrder(round, order.id);
  assert.equal(result.round.board[4], null);
  assert.equal(result.round.orders[0].done, true);
  assert.equal(result.round.combo, 1);
  assert.equal(result.round.servings, 1);
  assert.ok(result.round.coinsEarned > 0);
  assert.equal(result.round.status, "won");
});

test("取食材按订单缺口补料，小兰技能可让所选食材跃迁", () => {
  const base = createRound({ mode: "normal", seed: 11 });
  const order = { id: "test-supply", guest: "amu", family: 2, tier: 1, done: false };
  const emptyRound = {
    ...base,
    board: Array(20).fill(null),
    orders: [order],
    selected: null,
  };

  const supplied = runSupply(emptyRound);
  assert.equal(supplied.board.filter(Boolean).length, 2);
  assert.ok(supplied.board.filter(Boolean).every((item) => item.family === 2 && item.tier === 0));

  const skillRound = {
    ...emptyRound,
    board: [{ family: 1, tier: 0 }, ...Array(19).fill(null)],
    selected: 0,
  };
  const skill = useSkill(skillRound, "ran");
  assert.deepEqual(skill.round.board[0], { family: 1, tier: 2 });
  assert.equal(skill.round.skills.ran, 0);
});

test("深夜营业选择祝福后进入下一波并保留祝福", () => {
  const round = createRound({ mode: "rogue", seed: 17, wave: 1 });
  const next = applyBlessingToNextWave(round, BLESSINGS[0]);

  assert.equal(next.mode, "rogue");
  assert.equal(next.wave, 2);
  assert.deepEqual(next.blessings.map((blessing) => blessing.id), [BLESSINGS[0].id]);
  assert.equal(next.status, "playing");
});
