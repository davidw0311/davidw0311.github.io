import type { Metadata } from 'next';
import ChessPractice from '../ChessPractice';
export const metadata: Metadata = { title: 'Chess Puzzles', description: 'Unlimited adaptive chess puzzles, your puzzle rating, and your personal collection.', alternates: { canonical: '/projects/chess-practice/puzzles/' } };
export default function Page() { return <ChessPractice />; }
