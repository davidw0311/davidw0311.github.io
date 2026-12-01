import Image from 'next/image';
import { Chess, type Square } from 'chess.js';
import styles from './chess-hub.module.css';
export default function ChessPositionPreview({ fen, moves = [], whiteBottom = true, className = '' }: { fen?: string; moves?: string[]; whiteBottom?: boolean; className?: string }) {
  const game = new Chess(fen);
  moves.forEach(move => game.move(move));
  const board = game.board().flat();
  if (!whiteBottom) board.reverse();
  return <div className={`${styles.preview} ${className}`} aria-hidden="true">{board.map((piece, index) => {
    const file = whiteBottom ? index % 8 : 7 - index % 8, rank = whiteBottom ? 8 - Math.floor(index / 8) : 1 + Math.floor(index / 8);
    return <span key={index} className={game.squareColor(`${'abcdefgh'[file]}${rank}` as Square) === 'dark' ? styles.previewDark : styles.previewLight}>{piece && <Image src={`/assets/chess/pieces/classic/${piece.color}${piece.type.toUpperCase()}.svg`} width={40} height={40} alt="" />}</span>;
  })}</div>;
}
