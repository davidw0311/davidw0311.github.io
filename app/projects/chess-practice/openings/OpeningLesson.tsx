'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess, type Square } from 'chess.js';
import { useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle, Lightbulb, Repeat, ArrowsClockwise, CaretLeft, CaretRight } from '@phosphor-icons/react';
import { openingLessons, type Opening, type OpeningLine } from '@/data/chessOpenings';
import { attemptOpeningMove, openingFrames, openingMoveLabel } from '@/lib/chessOpenings';
import { SLOW_MOVE_MS, REPLY_PAUSE_MS, waitForMove } from '@/lib/chessMotion';
import type { OpeningEvent, OpeningLineProgress } from '@/lib/chessOpeningProgress';
import AnimatedBoard from '../AnimatedBoard';
import RoomDialog from '../rooms/RoomDialog';
import board from '../chess.module.css';
import styles from './openings.module.css';

export type LessonMode = 'learn' | 'practice';
type Session = { cursor: number; fen: string; lastMove: string; hint: string; message: string; mistakes: number; hints: number; complete: boolean };
export default function OpeningLesson({ opening, line, mode, progress, onMode, onLine, onBack, onRepeat, onComplete }: {
  opening: Opening; line: OpeningLine; mode: LessonMode; progress?: OpeningLineProgress;
  onMode: (mode: LessonMode) => void; onLine: (id: string) => void; onBack: () => void; onRepeat: () => void;
  onComplete: (kind: OpeningEvent['kind']) => void;
}) {
  const frames = useMemo(() => openingFrames(line), [line]);
  const start = mode === 'practice' && opening.color === 'b' ? 1 : 0;
  const [session, setSession] = useState<Session>(() => ({ cursor: start, fen: frames[start].fen, lastMove: frames[start].uci, hint: '', message: 'Play the opening from memory. The other side replies automatically.', mistakes: 0, hints: 0, complete: false }));
  const current = useRef(session), lock = useRef(false), finished = useRef(false);
  const controller = useRef<AbortController | null>(null);
  const [busy, setBusy] = useState(false), [selected, setSelected] = useState<Square | null>(null);
  const [ideasOpen, setIdeasOpen] = useState(false), [whiteBottom, setWhiteBottom] = useState(opening.color === 'w');
  const reducedMotion = useReducedMotion(), duration = reducedMotion ? 0 : SLOW_MOVE_MS;
  useEffect(() => { controller.current = new AbortController(); return () => { controller.current?.abort(); }; }, []);
  function update(patch: Partial<Session>) { current.current = { ...current.current, ...patch }; setSession(current.current); }
  function complete(kind: OpeningEvent['kind']) { if (!finished.current) { finished.current = true; onComplete(kind); } }
  async function step(direction: number) {
    if (lock.current) return;
    const cursor = current.current.cursor + direction;
    if (cursor < 0 || cursor >= frames.length) return;
    lock.current = true; setBusy(true);
    update({ cursor, fen: frames[cursor].fen, lastMove: frames[Math.max(cursor, cursor - direction)].uci });
    if (!await waitForMove(duration, controller.current!.signal)) return;
    if (cursor === frames.length - 1) complete('study');
    lock.current = false; setBusy(false);
  }
  async function move(from: string, to: string) {
    if (mode !== 'practice' || lock.current || current.current.complete) return;
    const before = current.current, result = attemptOpeningMove(frames, before.cursor, `${from}${to}`);
    setSelected(null);
    if (result.status === 'illegal') { update({ message: 'That move is not legal here. Try another square.' }); return; }
    lock.current = true; setBusy(true);
    const signal = controller.current!.signal;
    if (result.status === 'different') {
      update({ fen: result.fen, lastMove: `${from}${to}`, mistakes: before.mistakes + 1, hint: '', message: 'A legal alternative. Let’s return to the line we are learning.' });
      if (!await waitForMove(duration + (reducedMotion ? 0 : REPLY_PAUSE_MS), signal)) return;
      update({ fen: frames[before.cursor].fen, lastMove: `${from}${to}` });
      if (!await waitForMove(duration, signal)) return;
      update({ message: `This line uses ${openingMoveLabel(before.cursor + 1, frames[before.cursor + 1].san)}. Try that move, or use Hint for the idea.` });
    } else {
      let cursor = result.cursor;
      update({ cursor, fen: result.fen, lastMove: frames[cursor].uci, hint: '', message: frames[cursor].note });
      if (!await waitForMove(duration, signal)) return;
      if (cursor < frames.length - 1 && frames[cursor + 1].color !== opening.color) {
        if (!await waitForMove(reducedMotion ? 0 : REPLY_PAUSE_MS, signal)) return;
        cursor++;
        update({ cursor, fen: frames[cursor].fen, lastMove: frames[cursor].uci, message: `${openingMoveLabel(cursor, frames[cursor].san)}: ${frames[cursor].note}` });
        if (!await waitForMove(duration, signal)) return;
      }
      if (cursor === frames.length - 1) {
        const clean = current.current.mistakes === 0 && current.current.hints === 0;
        update({ complete: true, message: clean ? 'You played the whole line without help. Come back and repeat it to make it stick.' : 'Line completed. Try again without hints or corrections for a clean run.' });
        complete(clean ? 'clean' : 'assisted');
      }
    }
    lock.current = false; setBusy(false);
  }
  function select(square: Square) {
    if (mode !== 'practice' || lock.current || session.complete) return;
    const game = new Chess(current.current.fen), piece = game.get(square);
    if (piece?.color === opening.color) setSelected(selected === square ? null : square);
    else if (selected) void move(selected, square);
  }
  function hint() {
    if (lock.current || session.complete) return;
    const next = frames[session.cursor + 1];
    update({ hint: next.uci, hints: session.hints + 1, message: `${openingMoveLabel(session.cursor + 1, next.san)}: ${next.note}` });
  }
  const frame = frames[session.cursor], last = session.cursor === frames.length - 1;
  const lessons = openingLessons(opening);
  const nextLine = lessons[(lessons.findIndex(item => item.id === line.id) + 1) % lessons.length];
  const parent = opening.lines.find(item => item.variations?.some(variation => variation.id === line.id));
  const branchContext = line.branchAfter ? `After ${openingMoveLabel(line.branchAfter, frames[line.branchAfter].san)}` : '';
  const cleanRuns = progress?.cleanRuns.length || 0;
  const ownMoves = frames.slice(1).filter(item => item.color === opening.color).length;
  const played = frames.slice(1, session.cursor + 1).filter(item => item.color === opening.color).length;
  return <main className={`${board.app} ${styles.lesson}`}>
    <header className={styles.lessonHeader}><button onClick={onBack} className={styles.back} aria-label="Back to openings"><ArrowLeft size={19} /><span>Openings</span></button><div><h1>{opening.name}</h1><span>Playing {opening.color === 'w' ? 'White' : 'Black'}</span></div><button className={styles.iconButton} onClick={() => setIdeasOpen(true)} aria-label="Opening ideas"><BookOpen size={21} /></button></header>
    <div className={styles.lessonShell}>
      <div className={styles.toolbar}><div className={styles.modeTabs} role="group" aria-label="Lesson mode"><button aria-pressed={mode === 'learn'} onClick={() => onMode('learn')}>Learn</button><button aria-pressed={mode === 'practice'} onClick={() => onMode('practice')}>Practise</button></div><label className={styles.variation}><span className={board.srOnly}>Opening line</span><select value={line.id} onChange={event => onLine(event.target.value)}>{opening.lines.map(item => <optgroup key={item.id} label={item.title}><option value={item.id}>{item.title} (original)</option>{item.variations?.map(variation => <option key={variation.id} value={variation.id}>{variation.title}</option>)}</optgroup>)}</select></label></div>
      <div className={styles.workspace}>
        <section className={board.boardSection} aria-label="Opening board"><div className={board.boardGroup}>
          <div className={board.boardCaption}><span className={board.turn}><span className={opening.color === 'w' ? board.whiteDisc : board.blackDisc} />{mode === 'learn' ? 'Follow the moves' : session.complete ? 'Line complete' : busy ? 'Playing the line…' : `${opening.color === 'w' ? 'White' : 'Black'} to play`}</span><span>{mode === 'learn' ? `${session.cursor} / ${frames.length - 1}` : `${played} / ${ownMoves} moves`}</span></div>
          <div className={board.boardFrame}><AnimatedBoard fen={session.fen} whiteBottom={whiteBottom} selected={selected} hint={session.hint} lastMove={session.lastMove} canPlay={mode === 'practice' && !busy && !session.complete} playerColor={opening.color} duration={duration} onSelect={select} onMove={(from, to) => void move(from, to)} /></div>
          <div className={board.boardFooter}><span>{mode === 'practice' && opening.color === 'b' && !session.cursor ? 'White moves first' : session.cursor ? openingMoveLabel(session.cursor, frame.san) : 'Standard starting position'}</span><button onClick={() => setWhiteBottom(!whiteBottom)} disabled={busy}><ArrowsClockwise size={13} />Flip board</button></div>
        </div></section>
        <aside className={styles.lessonSidebar}>
          <section className={styles.feedbackPanel} data-complete={session.complete || (mode === 'learn' && last)} aria-label="Lesson feedback">
            <div className={styles.feedbackTitle}><h2>{mode === 'learn' ? last ? 'You’ve seen the plan' : session.cursor ? openingMoveLabel(session.cursor, frame.san) : 'Start with the idea' : session.complete ? <><CheckCircle size={19} />{session.mistakes || session.hints ? 'Keep practising' : 'Clean run'}</> : session.hint ? <><Lightbulb size={18} />The idea behind the move</> : 'Your move'}</h2><small>{mode === 'practice' && session.complete ? `${Math.min(3, cleanRuns)} / 3 clean` : mode === 'learn' ? 'Guided lesson' : 'From memory'}</small></div>
            <p className={styles.feedback} aria-live="polite">{mode === 'learn' ? session.cursor ? frame.note : opening.description : session.message}</p>
            <div className={styles.lessonTrack}><span style={{ width: `${session.cursor / (frames.length - 1) * 100}%` }} /></div>
            <div className={styles.lessonActions}>{mode === 'learn' ? <><button className={styles.secondary} aria-label="Previous move" disabled={!session.cursor || busy} onClick={() => void step(-1)}><CaretLeft size={20} /></button>{last ? <button className={styles.primary} onClick={() => onMode('practice')}>Practise this line<ArrowRight size={17} /></button> : <button className={styles.primary} disabled={busy} onClick={() => void step(1)}>Next move<CaretRight size={18} /></button>}</> : session.complete ? <><button className={styles.secondary} onClick={onRepeat}><Repeat size={16} />Repeat</button><button className={styles.primary} onClick={() => onLine(nextLine.id)}>Next line<ArrowRight size={17} /></button></> : <><button className={styles.secondary} disabled={busy} onClick={hint}><Lightbulb size={17} />Hint</button><button className={styles.secondary} disabled={busy} onClick={onRepeat}><Repeat size={16} />Restart</button></>}</div>
          </section>
          <section className={styles.desktopIdeas}><span className={styles.eyebrow}>The plan</span><h3>{line.title}</h3>{branchContext && <p className={styles.branchContext}>{branchContext}</p>}<ul>{opening.ideas.map(idea => <li key={idea}>{idea}</li>)}</ul><p><strong>Watch out</strong>{opening.watchOut}</p><button onClick={() => setIdeasOpen(true)}>Read the opening notes<ArrowRight size={15} /></button><div className={styles.cleanGoal}><span>{cleanRuns} of 3 clean runs</span><div>{[0, 1, 2].map(index => <i key={index} data-done={index < cleanRuns} />)}</div></div></section>
        </aside>
      </div>
    </div>
    {ideasOpen && <RoomDialog title={opening.name} onClose={() => setIdeasOpen(false)}><div className={styles.notes}><h3>{line.title}</h3>{parent && <p>A variation of “{parent.title}”. {branchContext}, the moves follow a different plan.</p>}<p>{opening.description}</p><h3>What you’re aiming for</h3><ul>{opening.ideas.map(idea => <li key={idea}>{idea}</li>)}</ul><h3>Watch out</h3><p>{opening.watchOut}</p><h3>After this line</h3><p>{line.takeaway}</p><p className={styles.teachingNote}>These are short teaching lines. Other legal moves can also be good. Practise one plan at a time; your puzzle rating is separate.</p></div></RoomDialog>}
  </main>;
}
