'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle, MagnifyingGlass, Repeat, CloudArrowUp } from '@phosphor-icons/react';
import { findOpeningLine, openingLessons, openingLines, openings, type OpeningLine } from '@/data/chessOpenings';
import { openingStatus } from '@/lib/chessOpeningProgress';
import ChessAccountButton from '../ChessAccountButton';
import ChessPositionPreview from '../ChessPositionPreview';
import OpeningLesson, { type LessonMode } from './OpeningLesson';
import { useOpeningProgress } from './useOpeningProgress';
import styles from './openings.module.css';
import hub from '../chess-hub.module.css';

export default function OpeningsPractice() {
  const { progress, user, ready, syncStatus, retrySync, record, guestAvailable, importGuest } = useOpeningProgress();
  const [color, setColor] = useState<'w' | 'b'>('w'), [search, setSearch] = useState('');
  const [lineId, setLineId] = useState<string | null>(null), [mode, setMode] = useState<LessonMode>('learn'), [run, setRun] = useState(0);
  useEffect(() => {
    const read = () => {
      const params = new URLSearchParams(window.location.search), found = findOpeningLine(params.get('line') || '');
      setLineId(found?.line.id || null);
      if (found) setColor(found.opening.color);
      setMode(params.get('mode') === 'practice' ? 'practice' : 'learn'); setRun(value => value + 1);
    };
    const timer = setTimeout(read, 0); window.addEventListener('popstate', read);
    return () => { clearTimeout(timer); window.removeEventListener('popstate', read); };
  }, []);
  function open(id: string | null, nextMode: LessonMode = mode) {
    setLineId(id); setMode(nextMode); setRun(value => value + 1);
    const url = new URL(window.location.href); url.searchParams.delete('line'); url.searchParams.delete('mode');
    if (id) { url.searchParams.set('line', id); url.searchParams.set('mode', nextMode); }
    window.history.replaceState({}, '', url); window.scrollTo(0, 0);
  }
  const selected = findOpeningLine(lineId || '');
  if (selected && ready) return <OpeningLesson key={`${user?.id || 'guest'}-${lineId}-${mode}-${run}`} opening={selected.opening} line={selected.line} mode={mode} progress={progress.lines[selected.line.id]} onBack={() => open(null)} onMode={next => open(selected.line.id, next)} onLine={id => open(id)} onRepeat={() => setRun(value => value + 1)} onComplete={kind => record(selected.line.id, kind)} />;
  const studied = Object.values(progress.lines).filter(value => value.studied).length;
  const rehearsed = Object.values(progress.lines).filter(value => value.cleanRuns.length === 3).length;
  const choices = openings.filter(opening => opening.color === color && `${opening.name} ${opening.starts} ${opening.description} ${openingLessons(opening).map(line => line.title).join(' ')}`.toLowerCase().includes(search.trim().toLowerCase()));
  const review = openingLines.filter(({ opening, line }) => opening.color === color && progress.lines[line.id]?.studied).sort((a, b) => {
    const pa = progress.lines[a.line.id], pb = progress.lines[b.line.id];
    return pa.cleanRuns.length - pb.cleanRuns.length || (pa.practisedAt || '').localeCompare(pb.practisedAt || '');
  })[0];
  function lessonButton(line: OpeningLine, marker: string) {
    const value = progress.lines[line.id], count = value?.cleanRuns.length || 0;
    return <button key={line.id} className={styles.lineButton} disabled={!ready} onClick={() => open(line.id, 'learn')}><span className={styles.lineNumber}>{count === 3 ? <CheckCircle size={19} weight="fill" /> : marker}</span><span>{line.title}<small>{openingStatus(value)}<span className={styles.runDots} aria-label={`${count} of 3 clean runs`}>{[0, 1, 2].map(dot => <i key={dot} data-done={dot < count} />)}</span></small></span><ArrowRight size={17} /></button>;
  }
  return <main className={styles.library}>
    <header className={hub.header}><Link href="/projects/chess-practice/" className={hub.back} aria-label="Back to Chess"><ArrowLeft size={19} /><span>Chess</span></Link><Link href="/projects/chess-practice/openings/" className={hub.brand}><Image src="/assets/chess/pieces/classic/wB.svg" width={29} height={29} alt="" />Openings</Link><ChessAccountButton /></header>
    <div className={styles.libraryContent}>
      <section className={styles.libraryIntro}><div><span className={styles.eyebrow}>A good beginning</span><h1>Learn the moves.<br />Understand the plan.</h1><p>Choose a line, compare its three variations, then practise the moves from memory. Learn how the plan changes when either side plays differently.</p></div><div className={styles.progressSummary}><BookOpen size={24} /><strong>{studied}<span> / {openingLines.length}</span></strong><span>variations explored</span><small>{rehearsed} well rehearsed · 3 clean runs per variation</small></div></section>
      <div className={styles.libraryTools}><div className={styles.colorTabs} role="group" aria-label="Choose your side"><button aria-pressed={color === 'w'} onClick={() => setColor('w')}><i className={styles.whiteDisc} />Play as White</button><button aria-pressed={color === 'b'} onClick={() => setColor('b')}><i className={styles.blackDisc} />Play as Black</button></div><label className={styles.search}><MagnifyingGlass size={18} /><span className={styles.srOnly}>Search openings</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search openings" type="search" /></label></div>
      <div className={styles.sectionLabel}><p>{color === 'w' ? 'Build your first move' : 'Have an answer ready'}<span>{choices.length} openings · 3 variations per line</span></p>{review && ready && <button onClick={() => open(review.line.id, 'practice')}><Repeat size={15} />Review a variation</button>}</div>
      {!ready && <p className={styles.loading} role="status">Loading your opening progress…</p>}
      <div className={styles.openingGrid}>{choices.map(opening => <article key={opening.id} className={styles.openingCard}>
        <div className={styles.cardIntro}><ChessPositionPreview moves={opening.lines[0].moves.slice(0, 6).map(move => move.san)} whiteBottom={opening.color === 'w'} className={styles.miniBoard} /><div><span className={styles.level}>{opening.level}</span><h2>{opening.name}</h2><p className={styles.notation}>{opening.starts}</p></div></div>
        <p className={styles.cardDescription}>{opening.description}</p>
        <div className={styles.lineChoices}>{opening.lines.map((line, index) => <div key={line.id} className={styles.lineGroup}>
          {lessonButton(line, `0${index + 1}`)}
          <details className={styles.moreVariations} open={search.trim() ? true : undefined}><summary>{line.variations?.length || 0} more variations<small>Explore the branches</small></summary><div>{line.variations?.map((variation, branch) => lessonButton(variation, `${index + 1}${String.fromCharCode(97 + branch)}`))}</div></details>
        </div>)}</div>
      </article>)}</div>
      {!choices.length && <p className={styles.noResults}>No openings match that search. Try a name such as Italian or Sicilian, or switch sides.</p>}
      {guestAvailable && <div className={styles.importNotice}><CloudArrowUp size={22} /><p>You also have opening practice saved as a guest on this device.</p><button onClick={importGuest}>Add to my account</button></div>}
      <footer className={styles.libraryFooter}><div><span className={styles.saveDot} /><span role="status">{syncStatus}</span>{user && <button onClick={() => void retrySync()} aria-label="Retry saving opening progress"><CloudArrowUp size={17} /></button>}</div><p>Opening names and reference sequences: <a href="https://github.com/lichess-org/chess-openings" target="_blank" rel="noreferrer">Lichess (CC0)</a>. Lessons cover selected plans; other moves can also be good.</p><p>Guests save on this device. Sign in to sync opening progress with your account. Opening practice does not change your puzzle rating.</p></footer>
    </div>
  </main>;
}
