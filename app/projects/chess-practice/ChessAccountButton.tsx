'use client';
import { useEffect, useState } from 'react';
import { SignOut, UserCircle } from '@phosphor-icons/react';
import { getSupabase } from '../piano-party/account/supabase';
import AccountDialog from './AccountDialog';
import styles from './chess-hub.module.css';
export default function ChessAccountButton() {
  const [signedIn, setSignedIn] = useState(false), [open, setOpen] = useState(false), [error, setError] = useState('');
  useEffect(() => {
    const { data: { subscription } } = getSupabase().auth.onAuthStateChange((_event, session) => { setSignedIn(Boolean(session)); });
    const timer = setTimeout(() => {
      const message = new URLSearchParams(window.location.hash.slice(1)).get('error_description');
      if (message) { setError(message); window.history.replaceState(null, '', window.location.pathname); }
    }, 0);
    return () => { subscription.unsubscribe(); clearTimeout(timer); };
  }, []);
  async function account() {
    if (!signedIn) { setOpen(true); return; }
    const { error } = await getSupabase().auth.signOut();
    if (error) setError('Could not log out. Please reconnect and try again.');
  }
  return <><button className={styles.accountButton} onClick={() => void account()}>{signedIn ? <SignOut size={18} /> : <UserCircle size={19} />}<span>{signedIn ? 'Log out' : 'Log in'}</span></button>{error && <button className={styles.accountError} role="alert" onClick={() => setError('')}>{error} · Dismiss</button>}{open && <AccountDialog onClose={() => setOpen(false)} />}</>;
}
