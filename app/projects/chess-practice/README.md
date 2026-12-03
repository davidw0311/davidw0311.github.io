# Chess

Public hub: `/projects/chess-practice/`, linked as Chess from the homepage Space section. The hub separates Puzzles (`/puzzles/`), Play a friend (`/rooms/`), and Openings (`/openings/`). All three routes live under `/projects/chess-practice/`. The existing account confirmation callback stays at the hub; puzzle storage keys, bank indexes, ratings, collections, and shared room URLs remain compatible.

## Opening lessons

`/projects/chess-practice/openings/` offers six openings for White and six for Black, with two line families each. Each family keeps its original lesson and adds two annotated branches, for 72 practice variations overall. White covers the Italian, Ruy Lopez, Scotch, Queen’s Gambit, London, and English. Black covers the Sicilian, Caro–Kann, French, Scandinavian, Queen’s Gambit Declined, and King’s Indian. Names and reference sequences were cross-checked against the [Lichess CC0 opening dataset](https://github.com/lichess-org/chess-openings); explanatory lesson copy is original. These are selected teaching lines, not an exhaustive repertoire or engine evaluations. The library groups the added branches under “2 more variations”; the lesson selector groups all six choices by their original line. Next line follows the complete six-lesson sequence. Search includes variation names. Existing parent IDs and move sequences are preserved, and every added branch gets its own progress record.

Learn steps forward/backward through every move with an explanation and a plan/typical mistake dialog. Practise presents the board from the student’s side and automatically plays the opposing moves. Black starts after White’s first move. Legal alternatives return to the chosen teaching line and are described as alternatives; illegal moves are ignored. Hints explain and highlight the expected move. A clean run requires the entire line without hints or legal corrections. Three distinct clean runs mark a line Well rehearsed; guided viewing and assisted runs show Learning. Review selects a studied line for the chosen color, prioritizing fewer clean runs and then the oldest practice date. Opening practice never changes puzzle Elo.

The lesson workspace reuses the animated board, 650 ms movement, reduced-motion support, and abortable sequencing. Input remains locked through the student and opponent animations. Mode, line, account, and page changes cancel pending playback. Lesson URLs include `?line=…&mode=learn` or `practice`; native history changes restore the selected lesson. The board, feedback, and next/repeat actions share a fixed phone viewport; extra notes open in a dialog.

Opening progress uses isolated guest/user caches and the separate `user_metadata.chess_openings_v1` key. It stores monotonic study/practice flags, the latest study/practice timestamps, and up to three distinct clean-run IDs per known variation. This bounded representation makes retries and explicit guest imports idempotent, including delayed older events; the expanded 72-lesson curriculum stays under 24 KB. Auth metadata updates send only this key and preserve puzzle/account metadata. Pending account events rebase onto the latest remote state, retry after reconnect/visibility/15 seconds, and use Web Locks for same-browser serialization. Guest progress imports only on an explicit action. Like puzzle metadata, cross-device concurrent saves are best-effort; sequential sessions load the latest account state. No new Supabase tables, services, or credentials are required.

## Puzzles and rating

The immutable v1 bank contains 11,193 legal puzzles from the Lichess CC0 database, grouped into 100-point bands. The manifest assigns each bucket a stable offset. The app downloads the manifest and only the bands it needs; it has no dependency on a runtime Lichess API or a chess engine. Source: https://database.lichess.org/ . The play board uses classic Cburnett SVG pieces by Colin M. L. Burnett (GPL 2.0 or later). Unmodified SVG sources and the license are distributed at `/assets/chess/pieces/classic/`. Legacy Chessnut assets retain their Apache 2.0 license.

`chess.js` uses BSD-2-Clause; its distribution notice is included at `/assets/chess/CHESS_JS_LICENSE.txt`. It validates moves, promotions, and checkmate. The first dataset move is the opponent's setup move, applied before presenting the position. The solver must complete the entire line. Alternate immediate checkmates are accepted. Illegal moves do not count as failures.

The initial puzzle rating is 800. Elo updates use the puzzle's imported rating with K=64 for the first 10 rated attempts, then K=32. Ratings are bounded to 400–3200. Adaptive selection targets a band roughly 150 points below the player's rating 70% of the time, at the rating 20%, and 150 above it 10%; band rounding is downward. Gentle and stretch settings change the next selection. First mistakes, hints, reveals, and skips record one loss. Reviews are unrated. Skill labels are app-specific milestones, not official chess ratings.

A compact bitmap records every attempted puzzle, so repeats never earn rating points. **Do not reorder or regenerate the released v1 bank or its offsets.** Introduce an explicit data/progress migration for future puzzle bank versions. The importer requires a local Lichess CSV.zst and the `zstd` CLI. It can use a byte-range prefix; only complete records that pass the feedback, sample-size, uncertainty, and legal-move filters are imported.

## Play screen and motion

The board caption reveals the puzzle’s imported difficulty rating after a solve, first incorrect legal move, hint, or solution reveal. It remains visible while retrying or exploring that position and is hidden again for a fresh attempt. The player’s rating and earned points stay separately labelled.

The play workspace uses the dynamic viewport height and a size container for the board. Feedback and actions occupy a fixed-height panel; introductory content, account banners, detailed statistics, and help are kept in Progress or Practice settings. The solving screen has no page scrolling. Browser QA verified board/result/Next button bounds at 390×844, 375×667, 320×568, phone landscape 844×390, tablet 768×1024, and desktop 1280×800.

`AnimatedBoard` maintains piece identities with `reconcilePieces` so Motion can animate the same DOM piece between squares, including castling, captures, en passant, promotions, board flips, and solution playback. Default movement is 650 ms with a 180 ms pause before the opponent replies. Input is locked through both moves and final results are shown afterward. Incorrect moves animate forward, then return. Pending sequences use AbortController and are cancelled on puzzle/account changes and unmount. Settings also offer standard/instant movement; the device reduced-motion preference overrides the selected speed.

## Exploring and saving puzzles

After solving or revealing a puzzle, Explore unlocks legal moves for both sides in turn. The existing previous/next controls become undo/redo. A new move from an earlier position replaces the redo branch; Solution restores the original replay. Checkmate and stalemate positions prompt the player to rewind. Exploration never records attempts or changes the rating, and keeps the slow animations and fixed phone controls. Solved replays retain the accepted moves, including alternate immediate mates.

Save below the board adds or removes the current puzzle from a personal collection. The Saved tab loads up to 12 positions per page with ratings and themes, provides replay and removal, and downloads only the needed rating buckets. Saves use the immutable puzzle indexes. Guest collections remain on the device; account collections sync using the same retry queue and auth isolation as progress. Guest import explicitly includes currently saved puzzles.

`user_metadata.chess_collection_v1` stores a validated bitmap (under 1.9 KB for the entire current bank), separately from the existing bounded progress schema. Pending save/remove operations are merged onto the latest cloud collection and changes made during a save are replayed afterward. There is no small favorites cap. No schema migration or new database table is required.

## Two-player chess rooms

`/projects/chess-practice/rooms/` is reached through **Play a friend** in the Chess hub or puzzle navigation. Create a room, share its six-character code/link, choose opposite colors, and confirm the setup from both seats. Either player can choose their own color; the other seat gets the opposite. Only the host edits handicaps. Any color, participant, or handicap change clears both ready confirmations. Ready actions include the setup revision so simultaneous confirmations are safe while stale setup approvals are rejected.

Handicaps remove any starting pieces except kings, with common presets for either army. The preview matches the server-generated starting FEN; missing rooks lose their castling rights. Both sides must approve that exact setup before playing. Games are untimed and never affect puzzle ratings. `chess.js` validates all moves server-side, including checks, castling, en passant, promotions, checkmate and draws. Repetition uses the complete move history.

Takebacks request one or two half-moves. The game pauses until the **other** player explicitly accepts or declines; the requester can cancel, and requests expire after two minutes without changing any moves. Accepted takebacks rewind the stored move list and rebuild the position. A checkmating move can be taken back by agreement; resignations and agreed draws cannot. Draw offers also require agreement. Final results and move history remain available for reconnecting players.

Rooms use a separate Supabase Edge Function (`chess`) and private `chess_state` table with service-role-only RPCs, compare-and-swap writes, durable idempotency receipts, rate limits, and expiry cleanup. No existing account or game table is modified. Rooms expire after 24 hours without a game action. The share URL contains only the room code. Browser-generated seat tokens stay in scoped local storage and are hashed server-side; they are never returned in a room view. Keeping the browser allows refresh/rejoin without an account. Clearing its storage loses the seat. Polling reconnects automatically, ignores old revisions, and uncertain actions retain their request ID for safe retries.

Source: `api/src/chess/`. After changes, run `node scripts/build-chess-edge.mjs` to regenerate the deployable ESM under `supabase/functions/chess/`. Apply the isolated migration `supabase/migrations/202610300001_chess.sql`, then deploy only the `chess` function with JWT gateway verification retained. The browser uses the existing public Supabase project key; service-role credentials stay inside the function. For dashboard deployment, `node scripts/build-chess-edge.mjs --dashboard` also emits a single-file copy at `/tmp/chess-room-deploy.ts` from the same tested sources.

Verify with `node --test api/test/chess-room.test.js` and `node scripts/chess-room-smoke.mjs` (the latter creates disposable live rooms). Browser QA uses two independent browser stores and verifies shared moves, color selection, custom handicaps, declined/accepted takebacks, seat recovery, and compact phone controls.

## Puzzle account storage

The app reuses the existing Supabase browser singleton from Piano Party, including the same account/session and public project credentials. No service-role key is exposed. Signup, email confirmation, login, password recovery, and logout use Supabase Auth. Password recovery currently returns to the existing Piano Party profile password form.

Private, bounded personal training state is saved in `user_metadata.chess_practice_v1`. The bitmap covers the complete bank, while detailed history is capped at 30 attempts, activity at 30 active UTC dates, review at 30 puzzles, and recent attempts at 12. A full-bank regression test keeps the JSON profile under 5 KB. This state is user-editable, appropriate for personal practice; it must never grant authorization or determine competitive leaderboards. A future leaderboard needs server-validated attempts and a separate protected database model.

Device caches and pending attempts are keyed by user ID, with a separate guest cache. Signing in never silently replaces the account with guest progress; users can explicitly import their guest history. Saves are serialized, re-read the latest remote profile, deduplicate attempts, and rebase moves made during a save. Browser Web Locks coordinate tabs when supported. Offline attempts remain queued for retries on reconnect, page visibility, and a 15-second retry interval. Concurrent updates on different devices are best-effort; avoid simultaneous sessions because Auth metadata has no compare-and-swap operation. Each sequential device session reads the account's latest progress when it opens.

## Verified account configuration (2026-10-28)

- Email/password login and signup enabled; email confirmation remains enabled.
- Custom SMTP **enabled**, using Gmail SMTP on port 465. Supabase warns that personal-email SMTP can affect deliverability. Credentials remain in Supabase; no secrets are copied into source.
- Preserved existing Piano Party Site URL and callbacks.
- Added exact redirect URLs for `https://davidw0311.github.io/projects/chess-practice/`, `http://localhost:3000/projects/chess-practice/`, and `http://127.0.0.1:3159/projects/chess-practice/`.
- Signup returns directly to Chess Practice after email confirmation.
- Actual mailbox delivery and authenticated multi-device persistence require a user-controlled account for final end-to-end verification.

## Verification

`npm test` includes all-bank solution playback, alternate mates, promotions, invalid moves, rating direction, repeat deduplication, review behavior, storage validation, compact profiles, and difficulty selection. `tests/chessOpenings.test.ts` validates every annotated line, both student colors, castling, legal alternatives, progress sanitization, retry/import idempotence, unchanged released parent sequences, shared branch prefixes, and bounded cloud storage. Use `npm run typecheck` and targeted ESLint. Run `node node_modules/next/dist/bin/next build` to verify the static export without overwriting unrelated generated branch-hosting files. The existing GitHub Pages workflow publishes `out/` after a push to main.

Opening browser QA covers every variation through the UI, guided replay in both directions, assisted/clean repetitions, persisted guest progress, color/search controls, phone/landscape lesson bounds, and existing puzzle/room entry routes. A separate mocked Supabase Auth contract check exercised account login/logout, explicit guest import, account isolation, preserved puzzle metadata, failed-save retries, normal slow animations, and cancellation during a line change. Mocked account checks do not verify live mailbox delivery or actual multi-device account sessions.
