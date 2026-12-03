import type { Metadata } from 'next';
import OpeningsPractice from './OpeningsPractice';
import { openings, openingLines } from '@/data/chessOpenings';
export const metadata: Metadata = {
  title: 'Chess Openings',
  description: `Learn chess openings for White and Black. Explore ${openings.length} openings with ${openingLines.length} guided variations, explanations, and practice from memory.`,
  alternates: { canonical: '/projects/chess-practice/openings/' },
};
export default function Page() { return <OpeningsPractice />; }
