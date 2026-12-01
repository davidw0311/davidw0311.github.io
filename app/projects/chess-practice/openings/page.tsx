import type { Metadata } from 'next';
import OpeningsPractice from './OpeningsPractice';
export const metadata: Metadata = {
  title: 'Chess Openings',
  description: 'Learn chess openings for White and Black. Explore 12 openings with 24 guided lines, explanations, and practice from memory.',
  alternates: { canonical: '/projects/chess-practice/openings/' },
};
export default function Page() { return <OpeningsPractice />; }
