import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { checkpointForPuzzle, emptyPuzzleBookmark, newerPuzzleBookmark, nextPuzzleBookmark, readPuzzleBookmark, restorePuzzleCheckpoint } from '../lib/chessPuzzleResume.ts';
import { playPuzzleMove, startPuzzle, type Puzzle } from '../lib/chessPuzzles.ts';

const puzzle: Puzzle = { id: 'resume', index: 42, fen: new Chess().fen(), moves: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5'], rating: 800, themes: [], gameUrl: '' };
const round = () => ({ puzzle, ...startPuzzle(puzzle), failed: false, review: false, hint: '', status: 'playing' as const, frame: 0, startingRating: 800 });
const checkpoint = () => checkpointForPuzzle(round())!;
const now = Date.parse('2026-12-03T05:00:00.000Z');

test('an unfinished puzzle round trips without storing an arbitrary board position', () => {
  const bookmark = nextPuzzleBookmark(emptyPuzzleBookmark(), checkpoint(), now);
  const restored = restorePuzzleCheckpoint(puzzle, readPuzzleBookmark(JSON.parse(JSON.stringify(bookmark))).puzzle!);
  assert.ok(restored); assert.equal(restored.fen, startPuzzle(puzzle).fen);
  assert.equal(restored.cursor, 1); assert.equal(restored.color, 'b'); assert.deepEqual(restored.san, []);
  assert.equal(restored.startingRating, 800); assert.equal(restored.review, false);
  const encoded = JSON.stringify(bookmark); assert.ok(encoded.length < 500);
  assert.equal(encoded.includes('fen'), false); assert.equal(encoded.includes('san'), false);
});
test('accepted moves restore after the automatic reply, including while animations are unfinished', () => {
  const start = startPuzzle(puzzle), result = playPuzzleMove(puzzle, start.fen, 1, puzzle.moves[1]);
  assert.equal(result.status, 'correct'); assert.equal(result.cursor, 3);
  const restored = restorePuzzleCheckpoint(puzzle, { ...checkpoint(), cursor: result.cursor });
  assert.ok(restored); assert.equal(restored.fen, result.fen); assert.deepEqual(restored.san, result.san);
  assert.equal(restored.lastMove, 'g1f3'); assert.equal(new Chess(restored.fen).turn(), 'b');
});
test('mistakes, partial hints, full hints, unrated reviews and starting ratings survive reload', () => {
  for (const hint of ['', 'e7', 'e7e5']) {
    const p = { ...checkpoint(), failed: true, hint, review: true, startingRating: 1450 };
    const restored = restorePuzzleCheckpoint(puzzle, p);
    assert.ok(restored); assert.equal(restored.failed, true); assert.equal(restored.review, true);
    assert.equal(restored.hint, hint); assert.equal(restored.startingRating, 1450);
  }
  assert.equal(restorePuzzleCheckpoint(puzzle, { ...checkpoint(), hint: 'e7e5' }), null, 'a hint cannot masquerade as an unaided attempt');
  assert.equal(restorePuzzleCheckpoint(puzzle, { ...checkpoint(), failed: true, hint: 'a1' }), null);
});
test('solution review stays on the same puzzle and bounds playback to its solution', () => {
  const restored = restorePuzzleCheckpoint(puzzle, { ...checkpoint(), status: 'revealed', failed: true, frame: 128 });
  assert.ok(restored); assert.equal(restored.status, 'revealed'); assert.equal(restored.frame, puzzle.moves.length - 1);
  assert.equal(restorePuzzleCheckpoint(puzzle, { ...checkpoint(), status: 'revealed', failed: false }), null);
});
test('solving and skipping clear the bookmark; stale offline state cannot resurrect it', () => {
  const unfinished = nextPuzzleBookmark(emptyPuzzleBookmark(), checkpoint(), now);
  assert.equal(checkpointForPuzzle({ ...round(), status: 'solved' }), null);
  const cleared = nextPuzzleBookmark(unfinished, null, now + 10);
  assert.equal(cleared.puzzle, null); assert.deepEqual(readPuzzleBookmark(JSON.parse(JSON.stringify(cleared))), cleared);
  assert.equal(newerPuzzleBookmark(unfinished, cleared), cleared); assert.equal(newerPuzzleBookmark(cleared, unfinished), cleared);
  const another = nextPuzzleBookmark(cleared, { ...checkpoint(), id: 'next', index: 43 }, now + 20);
  assert.equal(newerPuzzleBookmark(cleared, another), another);
});
test('successive actions remain ordered within one millisecond or after a clock adjustment', () => {
  const first = nextPuzzleBookmark(emptyPuzzleBookmark(), checkpoint(), now);
  const second = nextPuzzleBookmark(first, null, now);
  const third = nextPuzzleBookmark(second, checkpoint(), now - 10000);
  assert.ok(Date.parse(second.updatedAt) > Date.parse(first.updatedAt));
  assert.ok(Date.parse(third.updatedAt) > Date.parse(second.updatedAt));
});
test('invalid and incompatible checkpoints are rejected without accepting untrusted FEN or moves', () => {
  const valid = nextPuzzleBookmark(emptyPuzzleBookmark(), checkpoint(), now);
  for (const value of [null, {}, { ...valid, version: 2 }, { ...valid, updatedAt: 'bad' }, { ...valid, puzzle: undefined }]) assert.deepEqual(readPuzzleBookmark(value), emptyPuzzleBookmark());
  for (const p of [{ ...checkpoint(), index: -1 }, { ...checkpoint(), id: '../bad' }, { ...checkpoint(), cursor: 2 }, { ...checkpoint(), cursor: 129 }, { ...checkpoint(), failed: 'false' }, { ...checkpoint(), frame: -1 }, { ...checkpoint(), status: 'solved' }, { ...checkpoint(), startingRating: Infinity }]) assert.deepEqual(readPuzzleBookmark({ ...valid, puzzle: p }), emptyPuzzleBookmark());
  assert.equal(restorePuzzleCheckpoint(puzzle, { ...checkpoint(), id: 'different' }), null);
  assert.equal(restorePuzzleCheckpoint(puzzle, { ...checkpoint(), index: 43 }), null);
  assert.equal(restorePuzzleCheckpoint(puzzle, { ...checkpoint(), cursor: 7 }), null);
  const injected = readPuzzleBookmark({ ...valid, puzzle: { ...checkpoint(), fen: 'bad', san: ['Qh5#'] } });
  assert.deepEqual(injected, valid);
});
test('restoration handles castling, captures and promotion in the canonical sequence', () => {
  const fixtures: Puzzle[] = [
    { ...puzzle, fen: 'r3k2r/ppp2ppp/2n5/8/8/2N5/PPP2PPP/R3K2R b KQkq - 0 1', moves: ['e8g8', 'e1c1', 'c6d4', 'c3d5'] },
    { ...puzzle, fen: '8/P6k/8/8/8/8/1K5p/8 b - - 0 1', moves: ['h2h1q', 'a7a8q', 'h1a1', 'a8a1'] },
  ];
  for (const item of fixtures) {
    const start = startPuzzle(item), result = playPuzzleMove(item, start.fen, 1, item.moves[1]);
    assert.equal(result.status, 'correct');
    const restored = restorePuzzleCheckpoint(item, { ...checkpoint(), cursor: result.cursor });
    assert.ok(restored); assert.equal(restored.fen, result.fen); assert.deepEqual(restored.san, result.san);
  }
});
