import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, BookOpen, Target, Users } from '@phosphor-icons/react/dist/ssr';
import ChessAccountButton from './ChessAccountButton';
import ChessPositionPreview from './ChessPositionPreview';
import { openings, openingLines } from '@/data/chessOpenings';
import styles from './chess-hub.module.css';
export const metadata: Metadata = {
  title: 'Chess',
  description: 'Your chess space: solve adaptive puzzles, play a friend in a private room, and learn openings for White or Black.',
  alternates: { canonical: '/projects/chess-practice/' },
  openGraph: { title: 'Chess', description: 'Puzzles, games with friends, and opening practice.', url: '/projects/chess-practice/', type: 'website' },
};
export default function Page() { return <main className={styles.hub}>
  <header className={styles.header}><Link href="/#space" className={styles.back} aria-label="Back to Space"><ArrowLeft size={19} /><span>Space</span></Link><Link href="/projects/chess-practice/" className={styles.brand}><Image src="/assets/chess/pieces/classic/wN.svg" width={30} height={30} alt="" />Chess</Link><ChessAccountButton /></header>
  <div className={styles.content}><div className={styles.intro}><h1>How would you like to play?</h1><p>Sharpen your tactics, play a friend, or learn the first moves.</p></div>
    <nav className={styles.modes} aria-label="Chess activities">
      <Link href="/projects/chess-practice/puzzles/" className={styles.mode}><ChessPositionPreview fen="6k1/5ppp/8/8/2B5/8/5PPP/4R1K1 w - - 0 1" /><div><span className={styles.modeType}><Target size={18} />Tactical practice</span><h2>Puzzles<ArrowRight size={22} /></h2><p>Find the best move. Build your skill with puzzles matched to your level.</p><small>Your rating, progress, and saved collection</small></div></Link>
      <Link href="/projects/chess-practice/rooms/" className={styles.mode}><ChessPositionPreview /><div><span className={styles.modeType}><Users size={18} />A board for two</span><h2>Play a friend<ArrowRight size={22} /></h2><p>Share a room, choose your colors, and play at your own pace.</p><small>Piece handicaps and agreed takebacks</small></div></Link>
      <Link href="/projects/chess-practice/openings/" className={styles.mode}><ChessPositionPreview moves={['e4', 'e5', 'Nf3', 'Nc6', 'Bc4']} /><div><span className={styles.modeType}><BookOpen size={18} />Learn the ideas</span><h2>Openings<ArrowRight size={22} /></h2><p>Understand the plans, then practise the moves for White or Black.</p><small>{openings.length} openings · {openingLines.length} guided variations</small></div></Link>
    </nav><footer className={styles.footer}>One account for your puzzle and opening practice. Guest progress stays on this device.</footer>
  </div>
</main>; }
