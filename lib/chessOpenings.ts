import { Chess } from 'chess.js';
import type { OpeningLine } from '../data/chessOpenings.ts';

export type OpeningFrame = { fen: string; san: string; note: string; uci: string; color?: 'w' | 'b' };
export function openingFrames(line: OpeningLine): OpeningFrame[] {
  const game = new Chess();
  return [{ fen: game.fen(), san: '', note: '', uci: '' }, ...line.moves.map(({ san, note }) => {
    const move = game.move(san);
    return { fen: game.fen(), san: move.san, note, uci: `${move.from}${move.to}${move.promotion || ''}`, color: move.color };
  })];
}
export function openingMoveLabel(cursor: number, san: string) {
  return cursor ? `${Math.ceil(cursor / 2)}${cursor % 2 ? '.' : '...'}${san}` : 'Starting position';
}
export function attemptOpeningMove(frames: OpeningFrame[], cursor: number, uci: string) {
  const current = frames[cursor], next = frames[cursor + 1];
  if (!current || !next) return { status: 'illegal' as const, fen: current?.fen || '', cursor };
  const game = new Chess(current.fen);
  try { game.move(uci); } catch { return { status: 'illegal' as const, fen: current.fen, cursor }; }
  if (uci !== next.uci) return { status: 'different' as const, fen: game.fen(), cursor };
  return { status: cursor + 1 === frames.length - 1 ? 'complete' as const : 'correct' as const, fen: next.fen, cursor: cursor + 1 };
}
