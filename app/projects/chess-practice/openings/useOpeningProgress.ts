'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { getSupabase } from '../../piano-party/account/supabase';
import { initialOpeningProgress, OPENING_PROGRESS_KEY, openingProgressEvents, readOpeningProgress, recordOpeningEvent, validOpeningEvent, type OpeningEvent, type OpeningProgress } from '@/lib/chessOpeningProgress';

const cacheKey = (owner: string | null) => `chess-openings.v1.${owner || 'guest'}`;
function readCache(owner: string | null): { progress: OpeningProgress; pending: OpeningEvent[] } {
  try {
    const raw = JSON.parse(localStorage.getItem(cacheKey(owner)) || 'null');
    return { progress: readOpeningProgress(raw?.progress), pending: Array.isArray(raw?.pending) ? raw.pending.filter(validOpeningEvent) : [] };
  } catch { return { progress: initialOpeningProgress(), pending: [] }; }
}
export function useOpeningProgress() {
  const [progress, setProgress] = useState(initialOpeningProgress);
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false), [guestAvailable, setGuestAvailable] = useState(false);
  const [syncStatus, setSyncStatus] = useState('Loading progress…');
  const current = useRef(initialOpeningProgress()), pending = useRef<OpeningEvent[]>([]), owner = useRef<string | null>(null);
  const generation = useRef(0), activeSync = useRef(false), mounted = useRef(true), readyRef = useRef(false);
  const persist = useCallback(() => {
    try { localStorage.setItem(cacheKey(owner.current), JSON.stringify({ progress: current.current, pending: pending.current })); return true; }
    catch { setSyncStatus('Browser storage unavailable. Keep this tab open until your account saves.'); return false; }
  }, []);
  const sync = useCallback(async () => {
    if (!owner.current || activeSync.current || !pending.current.length) return;
    activeSync.current = true;
    const id = owner.current, version = generation.current;
    setSyncStatus('Saving opening progress…');
    const run = async () => {
      const { data, error } = await getSupabase().auth.getUser();
      if (error || data.user?.id !== id) throw new Error('Account unavailable');
      if (!mounted.current || generation.current !== version) return;
      const batch = [...pending.current];
      const merged = batch.reduce(recordOpeningEvent, readOpeningProgress(data.user.user_metadata[OPENING_PROGRESS_KEY]));
      const { error: saveError } = await getSupabase().auth.updateUser({ data: { [OPENING_PROGRESS_KEY]: merged } });
      if (saveError) throw saveError;
      if (!mounted.current || generation.current !== version) return;
      pending.current = pending.current.filter(event => !batch.includes(event));
      current.current = pending.current.reduce(recordOpeningEvent, merged);
      setProgress(current.current); persist();
      setSyncStatus(pending.current.length ? 'Changes waiting to save' : 'Saved to your account');
    };
    try { if (navigator.locks) await navigator.locks.request(`chess-openings-save-${id}`, run); else await run(); }
    catch { if (mounted.current && generation.current === version) setSyncStatus('Saved on this device. Account sync will retry.'); }
    finally { activeSync.current = false; }
  }, [persist]);
  useEffect(() => {
    mounted.current = true;
    let loadNumber = 0;
    const load = async (nextUser: User | null) => {
      if (readyRef.current && owner.current === (nextUser?.id || null)) return;
      const number = ++loadNumber;
      generation.current++; readyRef.current = false; setReady(false);
      owner.current = nextUser?.id || null;
      const cached = readCache(owner.current);
      let value = cached.progress, cloudLoaded = !nextUser;
      pending.current = cached.pending;
      if (nextUser) {
        try {
          const { data, error } = await getSupabase().auth.getUser();
          if (number !== loadNumber || !mounted.current) return;
          if (!error && data.user?.id === nextUser.id) { value = cached.pending.reduce(recordOpeningEvent, readOpeningProgress(data.user.user_metadata[OPENING_PROGRESS_KEY])); cloudLoaded = true; }
        } catch { /* Keep the isolated device cache for offline practice. */ }
      }
      if (number !== loadNumber || !mounted.current) return;
      current.current = value; setProgress(value); setUser(nextUser);
      setGuestAvailable(Boolean(nextUser && Object.keys(readCache(null).progress.lines).length));
      readyRef.current = true; setReady(true); persist();
      setSyncStatus(nextUser ? cloudLoaded ? 'Saved to your account' : 'Using device progress. Reconnect to sync.' : 'Saved on this device');
      if (nextUser) void sync();
    };
    const { data: { subscription } } = getSupabase().auth.onAuthStateChange((_event, session) => {
      setTimeout(() => { if (mounted.current) void load(session?.user || null); }, 0);
    });
    const retry = () => { if (!document.hidden) void sync(); };
    const timer = setInterval(() => { void sync(); }, 15000);
    window.addEventListener('online', retry); document.addEventListener('visibilitychange', retry);
    return () => { mounted.current = false; loadNumber++; subscription.unsubscribe(); clearInterval(timer); window.removeEventListener('online', retry); document.removeEventListener('visibilitychange', retry); };
  }, [persist, sync]);
  const record = useCallback((lineId: string, kind: OpeningEvent['kind']) => {
    if (!readyRef.current) return;
    const event: OpeningEvent = { id: crypto.randomUUID(), lineId, kind, at: new Date().toISOString() };
    current.current = recordOpeningEvent(current.current, event);
    if (owner.current) pending.current.push(event);
    setProgress(current.current);
    if (persist()) setSyncStatus(owner.current ? 'Saving opening progress…' : 'Saved on this device');
    if (owner.current) void sync();
  }, [persist, sync]);
  function importGuest() {
    if (!owner.current || !readyRef.current) return;
    const events = openingProgressEvents(readCache(null).progress);
    current.current = events.reduce(recordOpeningEvent, current.current);
    pending.current.push(...events); setProgress(current.current); persist(); setGuestAvailable(false); void sync();
  }
  return { progress, user, ready, syncStatus, record, retrySync: sync, guestAvailable, importGuest };
}
