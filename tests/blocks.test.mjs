import test from 'node:test';
import assert from 'node:assert/strict';
import { createBoard, stepBlocks } from '../js/retro-art.js';

test('a square lands on the stack and clears only the two completed rows', () => {
  const game = createBoard(4, 5);
  game.board[2][3] = 5;
  game.board[3].set([0,0,3,3]);
  game.board[4].set([0,0,4,4]);
  game.active = { cells: [[0,0],[1,0],[0,1],[1,1]], x:0, y:2, target:3, color:2 };
  stepBlocks(game);
  stepBlocks(game);
  assert.ok(game.flash);
  assert.deepEqual([...game.board[3]], [2,2,3,3]);
  while (game.flash) stepBlocks(game);
  assert.deepEqual([...game.board[4]], [0,0,0,5]);
  assert.ok(game.board.slice(0,4).every(row => row.every(value => !value)));
});

test('automatic drops never intersect locked cells and land on first contact', () => {
  for (const width of [4,10,26]) {
    const game = createBoard(width, 14);
    let clears = 0;
    for (let tick = 0; tick < 1800; tick++) {
      const piece = game.active;
      if (piece) {
        const {cells,x,y,target} = piece;
        for (const [dx,dy] of cells) {
          if (y + dy >= 0) assert.equal(game.board[y+dy][x+dx], 0);
        }
        const supported = cells.some(([dx,dy]) => y+dy+1 === game.rows || game.board[y+dy+1]?.[x+dx]);
        assert.equal(supported, y === target);
      } else if (game.flash === 1) clears++;
      stepBlocks(game);
    }
    assert.ok(clears > 0);
  }
});
