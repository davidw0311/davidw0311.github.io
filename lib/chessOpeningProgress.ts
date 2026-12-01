import { openingLines } from '../data/chessOpenings.ts';

export const OPENING_PROGRESS_KEY = 'chess_openings_v1';
const lineIds = new Set(openingLines.map(({ line }) => line.id));
const validRun = (value: unknown): value is string => typeof value === 'string' && /^[a-f0-9-]{36}$/i.test(value);
const validDate = (value: unknown): value is string => typeof value === 'string' && value.length <= 30 && Number.isFinite(Date.parse(value));
export type OpeningLineProgress = { studied: boolean; practised: boolean; cleanRuns: string[]; lastAt: string; practisedAt: string };
export type OpeningProgress = { version: 1; lines: Record<string, OpeningLineProgress> };
export type OpeningEvent = { id: string; lineId: string; kind: 'study' | 'clean' | 'assisted'; at: string };
export const initialOpeningProgress = (): OpeningProgress => ({ version: 1, lines: {} });

export function readOpeningProgress(value: unknown): OpeningProgress {
  const result = initialOpeningProgress();
  if (!value || typeof value !== 'object' || (value as OpeningProgress).version !== 1) return result;
  const raw = (value as OpeningProgress).lines;
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return result;
  for (const id of lineIds) {
    const entry = raw[id];
    if (!entry || typeof entry !== 'object' || !validDate(entry.lastAt)) continue;
    const cleanRuns = Array.isArray(entry.cleanRuns) ? [...new Set(entry.cleanRuns.filter(validRun))].sort().slice(0, 3) : [];
    result.lines[id] = { studied: entry.studied === true, practised: entry.practised === true || cleanRuns.length > 0, cleanRuns, lastAt: entry.lastAt, practisedAt: validDate(entry.practisedAt) ? entry.practisedAt : '' };
  }
  return result;
}
export function validOpeningEvent(value: unknown): value is OpeningEvent {
  if (!value || typeof value !== 'object') return false;
  const e = value as OpeningEvent;
  return validRun(e.id) && lineIds.has(e.lineId) && ['study', 'clean', 'assisted'].includes(e.kind) && validDate(e.at);
}
export function recordOpeningEvent(progress: OpeningProgress, event: OpeningEvent): OpeningProgress {
  if (!validOpeningEvent(event)) return progress;
  const previous = progress.lines[event.lineId];
  // Only three distinct clean runs are needed for the learning goal. A bounded
  // set, monotonic flags and max timestamps make retries idempotent forever.
  const cleanRuns = [...new Set([...(previous?.cleanRuns || []), ...(event.kind === 'clean' ? [event.id] : [])])].sort().slice(0, 3);
  const latest = (a: string, b: string) => !a || Date.parse(b) > Date.parse(a) ? b : a;
  const entry: OpeningLineProgress = { studied: true, practised: Boolean(previous?.practised || event.kind !== 'study'), cleanRuns,
    lastAt: latest(previous?.lastAt || '', event.at), practisedAt: event.kind === 'study' ? previous?.practisedAt || '' : latest(previous?.practisedAt || '', event.at) };
  return { version: 1, lines: { ...progress.lines, [event.lineId]: entry } };
}
export function openingProgressEvents(progress: OpeningProgress): OpeningEvent[] {
  return Object.entries(progress.lines).flatMap(([lineId, p]) => [
    { id: '00000000-0000-4000-8000-000000000000', lineId, kind: 'study' as const, at: p.lastAt },
    ...(p.practised ? [{ id: '00000000-0000-4000-8000-000000000001', lineId, kind: 'assisted' as const, at: p.practisedAt || p.lastAt }] : []),
    ...p.cleanRuns.map(id => ({ id, lineId, kind: 'clean' as const, at: p.practisedAt || p.lastAt })),
  ]);
}
export function openingStatus(value?: OpeningLineProgress) {
  return value?.cleanRuns.length === 3 ? 'Well rehearsed' : value?.cleanRuns.length ? 'Practised' : value?.studied ? 'Learning' : 'New';
}
