import test from 'node:test';
import assert from 'node:assert/strict';
import { Chess } from 'chess.js';
import { findOpeningLine, openingLessons, openingLines, openings } from '../data/chessOpenings.ts';
import { openingVariationPlans } from '../data/chessOpeningVariations.ts';
import { attemptOpeningMove, openingFrames, openingMoveLabel } from '../lib/chessOpenings.ts';
import { initialOpeningProgress, openingProgressEvents, openingStatus, readOpeningProgress, recordOpeningEvent, validOpeningEvent, type OpeningEvent } from '../lib/chessOpeningProgress.ts';
import { createHash, randomUUID } from 'node:crypto';

test('the opening curriculum has two families per opening with three variations each', () => {
  assert.equal(openings.length, 12); assert.equal(openingLines.length, 72);
  assert.equal(new Set(openings.map(o => o.id)).size, openings.length);
  assert.equal(new Set(openingLines.map(({ line }) => line.id)).size, openingLines.length);
  for (const color of ['w', 'b']) assert.equal(openings.filter(o => o.color === color).length, 6);
  for (const opening of openings) {
    assert.equal(opening.lines.length, 2); assert.ok(opening.ideas.length >= 3 && opening.watchOut.length > 30);
    assert.equal(openingLessons(opening).length, 6);
    assert.equal(new Set(openingLessons(opening).map(line => line.moves.map(move => move.san).join(' '))).size, 6);
    assert.notEqual(opening.lines[0].moves.map(m => m.san).join(), opening.lines[1].moves.map(m => m.san).join());
    for (const line of opening.lines) {
      assert.equal(line.variations?.length, 2);
      for (const variation of line.variations || []) {
        const after = variation.branchAfter!;
        assert.ok(after > 0 && after <= line.moves.length, variation.id);
        assert.deepEqual(variation.moves.slice(0, after), line.moves.slice(0, after), variation.id);
        assert.ok(variation.moves.length - after >= 5, variation.id);
        assert.equal(variation.variations, undefined);
        assert.equal(findOpeningLine(variation.id)?.opening.id, opening.id);
      }
    }
  }
  assert.deepEqual(Object.keys(openingVariationPlans).sort(), openings.flatMap(opening => opening.lines.map(line => line.id)).sort());
});
test('all released parent lesson IDs and moves stay compatible with saved progress', () => {
  const legacy = openings.flatMap(opening => opening.lines.map(line => [line.id, line.moves.map(move => move.san)]));
  assert.equal(createHash('sha256').update(JSON.stringify(legacy)).digest('hex'), 'b3bef36220c2e9d8c51a59e517ca102a8492f54b0f972eee691b5492c21e989c');
  let previous = initialOpeningProgress();
  for (const opening of openings) for (const line of opening.lines) previous = recordOpeningEvent(previous, { id: randomUUID(), lineId: line.id, kind: 'clean', at: '2026-12-01T00:00:00.000Z' });
  const restored = readOpeningProgress(JSON.parse(JSON.stringify(previous)));
  assert.deepEqual(restored, previous);
  assert.equal(Object.keys(restored.lines).length, 24);
  for (const { line } of openingLines.filter(entry => entry.line.branchAfter)) assert.equal(restored.lines[line.id], undefined);
});
test('every teaching line is legal, fully annotated, and has moves for the chosen side', () => {
  for (const { opening, line } of openingLines) {
    const frames = openingFrames(line);
    assert.equal(frames.length, line.moves.length + 1, line.id);
    assert.equal(frames[0].fen, new Chess().fen());
    assert.ok(frames.filter(f => f.color === opening.color).length >= 5, line.id);
    assert.ok(line.takeaway.length > 40);
    for (let cursor = 0; cursor < frames.length - 1; cursor++) {
      const result = attemptOpeningMove(frames, cursor, frames[cursor + 1].uci);
      assert.ok(['correct', 'complete'].includes(result.status), line.id);
      assert.equal(result.fen, frames[cursor + 1].fen);
      assert.ok(frames[cursor + 1].note.trim(), `${line.id}: ${frames[cursor + 1].san}`);
      assert.equal(new Chess(frames[cursor].fen).turn(), frames[cursor + 1].color);
      const strict = new Chess(frames[cursor].fen).move(line.moves[cursor].san, { strict: true });
      assert.equal(strict.san, line.moves[cursor].san, `${line.id}: canonical SAN includes checks and disambiguation`);
    }
    assert.ok(!new Chess(frames.at(-1)!.fen).isGameOver(), line.id);
  }
});
test('legal alternatives are distinguished from illegal moves without advancing the lesson', () => {
  const frames = openingFrames(openings[0].lines[0]);
  const different = attemptOpeningMove(frames, 0, 'd2d4');
  assert.equal(different.status, 'different'); assert.equal(different.cursor, 0); assert.notEqual(different.fen, frames[0].fen);
  const illegal = attemptOpeningMove(frames, 0, 'e2e5');
  assert.equal(illegal.status, 'illegal'); assert.equal(illegal.fen, frames[0].fen);
  assert.equal(attemptOpeningMove(frames, frames.length - 1, 'e2e4').status, 'illegal');
});
test('Black practices start after White’s first move; notation and castling retain their meaning', () => {
  for (const { opening, line } of openingLines.filter(e => e.opening.color === 'b')) {
    const frames = openingFrames(line);
    assert.equal(new Chess(frames[1].fen).turn(), opening.color);
    assert.equal(frames[2].color, 'b');
  }
  assert.equal(openingMoveLabel(0, ''), 'Starting position');
  assert.equal(openingMoveLabel(3, 'Nf3'), '2.Nf3'); assert.equal(openingMoveLabel(4, 'Nc6'), '2...Nc6');
  const frames = openingFrames(openings[0].lines[0]);
  const castle = frames.find(f => f.uci === 'e1g1')!;
  assert.equal(new Chess(castle.fen).get('g1')?.type, 'k');
  assert.equal(new Chess(castle.fen).get('f1')?.type, 'r');
});
const lineId = openingLines[0].line.id;
const event = (kind: OpeningEvent['kind'] = 'clean'): OpeningEvent => ({ id: randomUUID(), lineId, kind, at: '2026-12-01T00:00:00.000Z' });
test('study and assisted practice do not count as clean repetitions', () => {
  let p = recordOpeningEvent(initialOpeningProgress(), event('study'));
  assert.equal(p.lines[lineId].studied, true); assert.equal(p.lines[lineId].practised, false);
  p = recordOpeningEvent(p, event('assisted'));
  assert.equal(p.lines[lineId].cleanRuns.length, 0); assert.equal(p.lines[lineId].practised, true);
  assert.equal(openingStatus(p.lines[lineId]), 'Learning');
});
test('clean practice is idempotent across retries, bounded, and commutative across devices', () => {
  const events = Array.from({ length: 20 }, () => event());
  const a = events.reduce(recordOpeningEvent, initialOpeningProgress());
  const b = events.slice().reverse().reduce(recordOpeningEvent, initialOpeningProgress());
  assert.deepEqual(a, b); assert.equal(a.lines[lineId].cleanRuns.length, 3);
  assert.deepEqual(events.reduce(recordOpeningEvent, a), a);
  assert.equal(openingStatus(a.lines[lineId]), 'Well rehearsed');
});
test('progress and event validation isolate malformed data and unknown lesson IDs', () => {
  const p = recordOpeningEvent(initialOpeningProgress(), event());
  assert.deepEqual(readOpeningProgress(JSON.parse(JSON.stringify(p))), p);
  for (const value of [null, [], { version: 2 }, { version: 1, lines: [] }]) assert.deepEqual(readOpeningProgress(value), initialOpeningProgress());
  assert.equal(validOpeningEvent({ ...event(), lineId: 'unknown' }), false);
  assert.equal(validOpeningEvent({ ...event(), at: 'bad' }), false);
  assert.equal(validOpeningEvent({ ...event(), id: 'bad' }), false);
  assert.equal(validOpeningEvent({ ...event(), kind: 'win' }), false);
  const corrupted = readOpeningProgress({ ...p, lines: { ...p.lines, unknown: p.lines[lineId], [lineId]: { ...p.lines[lineId], cleanRuns: ['bad', ...p.lines[lineId].cleanRuns] } } });
  assert.deepEqual(corrupted, p);
});
test('guest imports merge learning without replacing existing account lines', () => {
  const guest = recordOpeningEvent(initialOpeningProgress(), event());
  const account = recordOpeningEvent(initialOpeningProgress(), { ...event(), lineId: openingLines[1].line.id });
  const merged = openingProgressEvents(guest).reduce(recordOpeningEvent, account);
  assert.deepEqual(merged.lines[lineId], guest.lines[lineId]);
  assert.deepEqual(merged.lines[openingLines[1].line.id], account.lines[openingLines[1].line.id]);
  assert.deepEqual(openingProgressEvents(guest).reduce(recordOpeningEvent, merged), merged);
});
test('the full opening progress profile has a fixed compact upper bound', () => {
  let p = initialOpeningProgress();
  for (const { line } of openingLines) for (let i = 0; i < 5; i++) p = recordOpeningEvent(p, { ...event(), lineId: line.id });
  assert.equal(Object.keys(p.lines).length, 72); assert.ok(JSON.stringify(p).length < 24000);
});
