import { Chess } from 'chess.js';
import { solutionFrames, type Puzzle } from './chessPuzzles.ts';

export const PUZZLE_RESUME_KEY = 'chess_active_puzzle_v1';
export type PuzzleCheckpoint = {
  index: number; id: string; cursor: number; failed: boolean; review: boolean;
  hint: string; status: 'playing' | 'revealed'; frame: number; startingRating: number;
};
export type PuzzleBookmark = { version: 1; updatedAt: string; puzzle: PuzzleCheckpoint | null };
export const emptyPuzzleBookmark = (): PuzzleBookmark => ({ version: 1, updatedAt: '1970-01-01T00:00:00.000Z', puzzle: null });
function validCheckpoint(value: unknown): value is PuzzleCheckpoint {
  if (!value || typeof value !== 'object') return false;
  const p = value as PuzzleCheckpoint;
  return Number.isInteger(p.index) && p.index >= 0 && p.index < 20000 && typeof p.id === 'string' && /^[a-z0-9]{1,32}$/i.test(p.id)
    && Number.isInteger(p.cursor) && p.cursor >= 1 && p.cursor <= 128 && p.cursor % 2 === 1
    && typeof p.failed === 'boolean' && typeof p.review === 'boolean'
    && typeof p.hint === 'string' && /^(?:[a-h][1-8](?:[a-h][1-8][qrbn]?)?)?$/.test(p.hint)
    && (p.status === 'playing' || p.status === 'revealed') && (p.status !== 'revealed' || p.failed)
    && Number.isInteger(p.frame) && p.frame >= 0 && p.frame <= 128
    && Number.isFinite(p.startingRating) && p.startingRating >= 400 && p.startingRating <= 3200;
}
export function readPuzzleBookmark(value: unknown): PuzzleBookmark {
  if (!value || typeof value !== 'object') return emptyPuzzleBookmark();
  const b = value as PuzzleBookmark;
  const timestamp = typeof b.updatedAt === 'string' && b.updatedAt.length <= 30 ? Date.parse(b.updatedAt) : NaN;
  if (b.version !== 1 || !Number.isFinite(timestamp) || new Date(timestamp).toISOString() !== b.updatedAt || (b.puzzle !== null && !validCheckpoint(b.puzzle))) return emptyPuzzleBookmark();
  const p = b.puzzle;
  return { version: 1, updatedAt: b.updatedAt, puzzle: p ? { index: p.index, id: p.id, cursor: p.cursor, failed: p.failed, review: p.review, hint: p.hint, status: p.status, frame: p.frame, startingRating: p.startingRating } : null };
}
export function nextPuzzleBookmark(previous: PuzzleBookmark, puzzle: PuzzleCheckpoint | null, now = Date.now()): PuzzleBookmark {
  return { version: 1, updatedAt: new Date(Math.max(now, Date.parse(previous.updatedAt) + 1)).toISOString(), puzzle };
}
// A timestamped clear prevents an older offline checkpoint from undoing a later
// solve or skip when its device reconnects. Auth metadata remains best-effort.
export function newerPuzzleBookmark(a: PuzzleBookmark, b: PuzzleBookmark) {
  return Date.parse(a.updatedAt) >= Date.parse(b.updatedAt) ? a : b;
}
export function checkpointForPuzzle(round: {
  puzzle: Puzzle; cursor: number; failed: boolean; review: boolean; hint: string;
  status: 'playing' | 'solved' | 'revealed'; frame: number; startingRating: number;
}): PuzzleCheckpoint | null {
  if (round.status === 'solved') return null;
  return { index: round.puzzle.index, id: round.puzzle.id, cursor: round.cursor, failed: round.failed, review: round.review, hint: round.hint, status: round.status, frame: round.frame, startingRating: round.startingRating };
}
export function restorePuzzleCheckpoint(puzzle: Puzzle, checkpoint: PuzzleCheckpoint) {
  if (!validCheckpoint(checkpoint) || checkpoint.index !== puzzle.index || checkpoint.id !== puzzle.id || checkpoint.cursor >= puzzle.moves.length) return null;
  const expected = puzzle.moves[checkpoint.cursor];
  if (checkpoint.hint && (!checkpoint.failed || (checkpoint.hint !== expected && checkpoint.hint !== expected.slice(0, 2)))) return null;
  try {
    const game = new Chess(puzzle.fen); game.move(puzzle.moves[0]);
    const color = game.turn(), san: string[] = [];
    for (const move of puzzle.moves.slice(1, checkpoint.cursor)) san.push(game.move(move).san);
    if (game.turn() !== color) return null;
    const frames = checkpoint.status === 'revealed' ? solutionFrames(puzzle) : null;
    return { fen: game.fen(), color, cursor: checkpoint.cursor, san, failed: checkpoint.failed, review: checkpoint.review,
      hint: checkpoint.hint, status: checkpoint.status, frame: frames ? Math.min(checkpoint.frame, frames.length - 1) : 0,
      startingRating: checkpoint.startingRating, lastMove: checkpoint.cursor > 1 ? puzzle.moves[checkpoint.cursor - 1] : undefined };
  } catch { return null; }
}
