import { openingVariationPlans } from './chessOpeningVariations.ts';

export type OpeningMove = { san: string; note: string };
export type OpeningLine = {
  id: string; title: string; moves: OpeningMove[]; takeaway: string;
  variations?: OpeningLine[]; branchAfter?: number;
};
export type Opening = {
  id: string; name: string; color: 'w' | 'b'; level: 'First steps' | 'Build on the basics';
  starts: string; description: string; ideas: string[]; watchOut: string; lines: OpeningLine[];
};
function line(id: string, title: string, moves: [string, string][], takeaway: string): OpeningLine {
  const annotated = moves.map(([san, note]) => ({ san, note }));
  const variations = (openingVariationPlans[id] || []).map(plan => ({
    id: plan.id, title: plan.title, branchAfter: plan.afterPly,
    moves: [...annotated.slice(0, plan.afterPly), ...plan.moves.map(([san, note]) => ({ san, note }))],
    takeaway: plan.takeaway,
  }));
  return { id, title, moves: annotated, takeaway, variations };
}

// Opening names and defining sequences cross-checked against lichess-org/chess-openings (CC0).
// These short, annotated teaching lines are examples, not an exhaustive or forced repertoire.
export const openings: Opening[] = [
  {
    id: 'italian', name: 'Italian Game', color: 'w', level: 'First steps', starts: '1.e4 e5 2.Nf3 Nc6 3.Bc4',
    description: 'Develop quickly, point a bishop at f7, and prepare a healthy center.',
    ideas: ['Use Nf3 and Bc4 to develop with purpose.', 'Support the center before opening it.', 'Castle before launching an attack.'],
    watchOut: 'The bishop eyes f7, but that does not make an immediate sacrifice sound. Finish development first.',
    lines: [
      line('italian-piano', 'A quiet Italian setup', [
        ['e4', 'Take central space and open the diagonals for your bishop and queen.'],
        ['e5', 'Black claims an equal share of the center.'],
        ['Nf3', 'Develop toward the center and attack the e5 pawn.'],
        ['Nc6', 'Black develops while defending e5.'],
        ['Bc4', 'Aim at f7, a square defended only by the black king at this stage.'],
        ['Bc5', 'Black develops the bishop actively toward your kingside.'],
        ['c3', 'Support a future d4 pawn push and give the bishop a retreat on c2.'],
        ['Nf6', 'Black develops with an attack on your e4 pawn.'],
        ['d3', 'Defend e4 and release your dark-squared bishop before opening the center.'],
        ['d6', 'Black supports e5 and opens a path for the c8 bishop.'],
        ['O-O', 'Put the king safely behind its pawns and connect a rook to the center.'],
        ['O-O', 'Black also castles; both sides can now finish developing.'],
      ], 'Next, develop the b1 knight and c1 bishop. Prepare d4 when your pieces can support the central break.'),
      line('italian-two-knights', 'Against the Two Knights', [
        ['e4', 'Claim space in the center.'], ['e5', 'Black meets you in the center.'],
        ['Nf3', 'Develop and attack e5.'], ['Nc6', 'Black defends the pawn with a developing move.'],
        ['Bc4', 'Develop the bishop onto its active diagonal.'],
        ['Nf6', 'The Two Knights Defense develops a second knight and attacks e4.'],
        ['d3', 'Choose a calm defense of e4 instead of entering the sharp Ng5 lines.'],
        ['Bc5', 'Black develops the bishop before castling.'],
        ['c3', 'Build support for d4 and leave c2 available for the bishop.'],
        ['d6', 'Black reinforces the center.'], ['O-O', 'Castle before considering a central advance.'],
        ['O-O', 'Black completes king safety.'],
      ], 'The move order changed, but your plan is familiar: develop, castle, then prepare the center.'),
    ],
  },
  {
    id: 'ruy-lopez', name: 'Ruy Lopez', color: 'w', level: 'Build on the basics', starts: '1.e4 e5 2.Nf3 Nc6 3.Bb5',
    description: 'Put pressure on the knight that defends Black’s central e5 pawn.',
    ideas: ['Bb5 adds pressure to the center indirectly.', 'Retreat the bishop when it is chased; keep its diagonal.', 'Use castling and Re1 to support your e-pawn.'],
    watchOut: 'Do not assume Bxc6 wins e5 immediately. Black can often recover the pawn with a queen move.',
    lines: [
      line('ruy-morphy', 'Against ...a6', [
        ['e4', 'Occupy the center and open development lines.'], ['e5', 'Black contests the center.'],
        ['Nf3', 'Attack e5 while developing.'], ['Nc6', 'The knight defends e5.'],
        ['Bb5', 'Pressure the defender of e5 rather than attacking the pawn again.'],
        ['a6', 'Black asks the bishop to make a decision.'],
        ['Ba4', 'Keep your bishop and maintain the diagonal toward c6 and e8.'],
        ['Nf6', 'Black counterattacks e4.'], ['O-O', 'Castle; the rook can soon support the e-pawn.'],
        ['Be7', 'Black prepares to castle.'], ['Re1', 'Defend e4 with the rook and strengthen the central file.'],
        ['b5', 'Black gains queenside space and attacks your bishop.'],
        ['Bb3', 'Keep the bishop active along the a2–g8 diagonal.'],
      ], 'Follow with c3 and d4 when ready. Bishop retreats can preserve pressure without wasting your opening.'),
      line('ruy-berlin', 'A quiet answer to the Berlin', [
        ['e4', 'Take central space.'], ['e5', 'Black answers symmetrically.'],
        ['Nf3', 'Develop and attack e5.'], ['Nc6', 'Black defends e5.'],
        ['Bb5', 'Pressure the central defender.'], ['Nf6', 'The Berlin Defense attacks e4 immediately.'],
        ['d3', 'Defend e4 and avoid the early endgame lines after castling.'],
        ['Bc5', 'Black develops the bishop actively.'], ['c3', 'Prepare d4 and a possible retreat for your bishop.'],
        ['O-O', 'Black secures the king.'], ['O-O', 'Match king safety before expanding in the center.'],
        ['d6', 'Black reinforces e5.'],
      ], 'A quiet Berlin line rewards patient development. The d4 break matters more than a rushed attack.'),
    ],
  },
  {
    id: 'scotch', name: 'Scotch Game', color: 'w', level: 'First steps', starts: '1.e4 e5 2.Nf3 Nc6 3.d4',
    description: 'Open the center early and give your pieces clear routes into the game.',
    ideas: ['Challenge e5 directly with d4.', 'Recapture with a piece and gain central activity.', 'Develop the remaining pieces before moving the queen repeatedly.'],
    watchOut: 'An open center makes king safety urgent. Do not spend all your moves chasing one knight.',
    lines: [
      line('scotch-classical', 'Against ...Bc5', [
        ['e4', 'Claim the center.'], ['e5', 'Black challenges your claim.'],
        ['Nf3', 'Develop with an attack on e5.'], ['Nc6', 'Black defends the central pawn.'],
        ['d4', 'Open the center while your knight is already developed.'],
        ['exd4', 'Black exchanges a central pawn.'], ['Nxd4', 'Recapture with an active central knight.'],
        ['Bc5', 'Black develops while attacking the d4 knight.'],
        ['Be3', 'Develop a bishop and support the knight.'],
        ['Qf6', 'Black adds pressure along the f6–d4 diagonal.'],
        ['c3', 'Give the d4 knight another defender and stabilize your center.'],
        ['Nge7', 'Black develops without blocking the queen on f6.'],
      ], 'Your center is supported. Develop the b1 knight and finish king safety rather than grabbing loose pawns.'),
      line('scotch-schmidt', 'Against ...Nf6', [
        ['e4', 'Occupy the center.'], ['e5', 'Black meets you there.'],
        ['Nf3', 'Develop and attack e5.'], ['Nc6', 'Black defends e5.'],
        ['d4', 'Challenge the center immediately.'], ['exd4', 'Black opens the central files.'],
        ['Nxd4', 'Place the knight actively in the center.'], ['Nf6', 'Black develops with pressure on e4.'],
        ['Nxc6', 'Exchange the c6 defender before Black builds more central pressure.'],
        ['bxc6', 'Black recaptures and gains support for a future d5 break.'],
        ['Bd3', 'Develop the bishop and defend e4.'], ['d5', 'Black challenges the center with the newly supported pawn.'],
      ], 'The exchange gave Black central pawn support. Keep developing and calculate carefully when the center opens.'),
    ],
  },
  {
    id: 'queens-gambit', name: 'Queen’s Gambit', color: 'w', level: 'First steps', starts: '1.d4 d5 2.c4',
    description: 'Use a flank pawn to challenge Black’s central d5 pawn.',
    ideas: ['Support central space with d4.', 'Use c4 to question Black’s pawn on d5.', 'Recover a gambit pawn through development, not a queen chase.'],
    watchOut: 'The c4 pawn is not always lost for good. Avoid wasting time trying to recover it immediately.',
    lines: [
      line('queens-declined', 'When Black declines', [
        ['d4', 'Occupy d4, protected by the queen from the starting position.'],
        ['d5', 'Black meets your central pawn.'], ['c4', 'Challenge d5 with a flank pawn.'],
        ['e6', 'Black supports d5 but temporarily blocks the c8 bishop.'],
        ['Nc3', 'Develop and add another attacker to d5.'], ['Nf6', 'Black develops and reinforces d5.'],
        ['Bg5', 'Pin the f6 knight to the queen and increase central pressure.'],
        ['Be7', 'Black breaks the pin to the queen and prepares to castle.'],
        ['e3', 'Open the f1 bishop’s diagonal and reinforce the center.'],
        ['O-O', 'Black castles.'], ['Nf3', 'Develop the second knight and prepare your own king safety.'],
      ], 'Finish development and decide when to exchange on d5. Your pressure is positional, not an immediate pawn win.'),
      line('queens-accepted', 'When Black takes the pawn', [
        ['d4', 'Take central space.'], ['d5', 'Black contests d4.'], ['c4', 'Offer the c-pawn to challenge Black’s center.'],
        ['dxc4', 'Black accepts and temporarily wins a pawn, but leaves the center.'],
        ['Nf3', 'Develop and discourage an immediate ...e5 advance.'],
        ['Nf6', 'Black develops instead of spending time holding the extra pawn.'],
        ['e3', 'Open the bishop’s route to recover the pawn on c4.'],
        ['e6', 'Black opens a diagonal for the f8 bishop.'],
        ['Bxc4', 'Recover the pawn with a developing move.'],
        ['c5', 'Black attacks your d4 pawn before you consolidate.'],
        ['O-O', 'Secure your king in the increasingly open position.'],
      ], 'The pawn was recovered naturally. Complete your queenside development and watch the tension around d4.'),
    ],
  },
  {
    id: 'london', name: 'London System', color: 'w', level: 'First steps', starts: '1.d4 and Bf4',
    description: 'Learn a steady development pattern while still responding to Black’s threats.',
    ideas: ['Develop the c1 bishop before playing e3.', 'Build a solid d4–e3 center.', 'Support the center with c3, but stay alert to ...c5.'],
    watchOut: 'A system is not an automatic script. Check what your opponent threatens before repeating familiar moves.',
    lines: [
      line('london-d5', 'Against a ...d5 setup', [
        ['d4', 'Build a foothold in the center.'], ['d5', 'Black establishes a central pawn too.'],
        ['Nf3', 'Develop and support d4.'], ['Nf6', 'Black develops toward the center.'],
        ['Bf4', 'Bring the bishop outside your pawn chain before playing e3.'],
        ['e6', 'Black prepares development of the f8 bishop.'],
        ['e3', 'Support d4 and open your light-squared bishop’s diagonal.'],
        ['c5', 'Black challenges d4 from the flank.'],
        ['c3', 'Reinforce d4 rather than ignoring the central tension.'],
        ['Nc6', 'Black develops with more pressure on d4.'],
        ['Nbd2', 'Develop the queenside knight while keeping your center supported.'],
      ], 'Next develop the f1 bishop and castle. Watch the center instead of assuming every London position is the same.'),
      line('london-indian', 'Against a kingside fianchetto', [
        ['d4', 'Take space in the center.'], ['Nf6', 'Black controls e4 with a knight instead of a pawn.'],
        ['Nf3', 'Develop and support d4.'], ['g6', 'Black prepares a bishop on the long diagonal.'],
        ['Bf4', 'Develop the bishop before closing its diagonal with e3.'],
        ['Bg7', 'Black’s bishop pressures the center from a distance.'],
        ['e3', 'Open the f1 bishop’s diagonal and reinforce d4.'], ['O-O', 'Black castles early.'],
        ['Be2', 'Develop safely without committing the bishop to a target.'],
        ['d6', 'Black prepares a later ...e5 break.'], ['O-O', 'Complete king safety before choosing a central plan.'],
      ], 'Be ready for ...e5. The familiar bishop setup does not remove the need to contest the center.'),
    ],
  },
  {
    id: 'english', name: 'English Opening', color: 'w', level: 'Build on the basics', starts: '1.c4',
    description: 'Control d5 from the flank, then choose when to occupy the center.',
    ideas: ['The c4 pawn controls d5 without committing your d-pawn.', 'A bishop on g2 can pressure the long diagonal.', 'Choose central breaks after seeing Black’s setup.'],
    watchOut: 'Flank development still needs central control. Do not let Black take the whole center for free.',
    lines: [
      line('english-e5', 'Against ...e5', [
        ['c4', 'Control d5 from the flank and keep your central pawn options open.'],
        ['e5', 'Black occupies the center immediately.'],
        ['Nc3', 'Develop and reinforce your control of d5.'], ['Nf6', 'Black develops and eyes d5 too.'],
        ['g3', 'Prepare a bishop on the a8–h1 diagonal.'],
        ['d5', 'Black challenges your c4 pawn and opens the center.'],
        ['cxd5', 'Exchange the flank pawn for a central pawn.'],
        ['Nxd5', 'Black recaptures with a central knight.'],
        ['Bg2', 'Develop the bishop to its long diagonal.'],
        ['Nb6', 'Black moves the knight away from the center and clears d5.'],
        ['Nf3', 'Develop toward the center and prepare castling.'],
      ], 'Finish king safety and consider d3 or d4 according to Black’s pieces. This is a reversed-Sicilian type structure.'),
      line('english-symmetrical', 'The symmetrical structure', [
        ['c4', 'Control d5 without fixing your d-pawn.'], ['c5', 'Black mirrors your flank control of the center.'],
        ['Nc3', 'Develop and support the central squares.'], ['Nc6', 'Black develops in the same way.'],
        ['g3', 'Prepare the kingside fianchetto.'], ['g6', 'Black prepares the corresponding bishop.'],
        ['Bg2', 'Bring the bishop to its long diagonal.'], ['Bg7', 'Black completes the fianchetto.'],
        ['Nf3', 'Develop the knight and get ready to castle.'],
        ['Nf6', 'Black also completes kingside development.'], ['O-O', 'Secure the king before choosing a central break.'],
      ], 'Symmetry will eventually break. Look for a well-supported d4 push instead of copying indefinitely.'),
    ],
  },
  {
    id: 'sicilian', name: 'Sicilian Defense', color: 'b', level: 'Build on the basics', starts: 'Against 1.e4 · 1...c5',
    description: 'Create an unbalanced center and active counterplay with the c-pawn.',
    ideas: ['Use ...c5 to control d4 from the flank.', 'In the Open Sicilian, exchange a flank pawn for White’s d-pawn.', 'Develop quickly; asymmetry gives both sides chances.'],
    watchOut: 'The Sicilian is a family of defenses. The correct plan depends on whether White opens the center or plays a quieter setup.',
    lines: [
      line('sicilian-open', 'The Open Sicilian foundation', [
        ['e4', 'White takes the center and opens development lines.'],
        ['c5', 'Challenge d4 asymmetrically instead of mirroring with ...e5.'],
        ['Nf3', 'White develops and prepares d4.'],
        ['d6', 'Control e5 and open a route for the c8 bishop.'],
        ['d4', 'White opens the center.'], ['cxd4', 'Trade your c-pawn for White’s central d-pawn.'],
        ['Nxd4', 'White recaptures with an active central knight.'],
        ['Nf6', 'Develop and attack e4.'], ['Nc3', 'White defends the e-pawn with a developing move.'],
        ['Nc6', 'Develop another piece and increase control of d4 and e5.'],
      ], 'You have a half-open c-file and central counterplay. Choose your bishop development and king safety before starting a pawn storm.'),
      line('sicilian-closed', 'When White keeps the center closed', [
        ['e4', 'White occupies the center.'], ['c5', 'Choose Sicilian counterplay.'],
        ['Nc3', 'White develops without immediately preparing the Open Sicilian.'],
        ['Nc6', 'Develop and control d4.'], ['g3', 'White plans a bishop on g2.'],
        ['g6', 'Prepare your own bishop for the long diagonal.'],
        ['Bg2', 'White completes the fianchetto.'], ['Bg7', 'Develop the bishop and add pressure to the center.'],
        ['d3', 'White keeps a compact center.'],
        ['d6', 'Support the c5 pawn and keep the e-pawn flexible.'],
      ], 'This is not the same pawn structure as the Open Sicilian. Develop, castle, then choose a central or queenside break.'),
    ],
  },
  {
    id: 'caro-kann', name: 'Caro–Kann Defense', color: 'b', level: 'First steps', starts: 'Against 1.e4 · 1...c6',
    description: 'Build a solid center while developing your light-squared bishop outside the pawn chain.',
    ideas: ['Prepare ...d5 with ...c6.', 'Develop the c8 bishop before ...e6 when the position allows.', 'Challenge White’s center instead of defending passively.'],
    watchOut: 'Solid does not mean slow. Look for ...c5 or ...e5 breaks once your pieces are ready.',
    lines: [
      line('caro-advance', 'Against the Advance Variation', [
        ['e4', 'White occupies the center.'], ['c6', 'Support a central ...d5 advance.'],
        ['d4', 'White adds a second central pawn.'], ['d5', 'Challenge e4 with a supported pawn.'],
        ['e5', 'White gains space and closes the center.'],
        ['Bf5', 'Develop your light-squared bishop before playing ...e6.'],
        ['Nf3', 'White develops and supports d4.'], ['e6', 'Reinforce d5 now that the bishop is outside the chain.'],
        ['Be2', 'White prepares to castle.'], ['c5', 'Strike at the base of White’s pawn chain on d4.'],
      ], 'The key habit is bishop first, then ...e6. Follow with normal development and pressure on d4.'),
      line('caro-classical', 'Against 3.Nc3', [
        ['e4', 'White claims central space.'], ['c6', 'Prepare ...d5.'],
        ['d4', 'White builds a two-pawn center.'], ['d5', 'Challenge the e4 pawn.'],
        ['Nc3', 'White defends e4 with a knight.'],
        ['dxe4', 'Resolve the central tension before developing the bishop.'],
        ['Nxe4', 'White recaptures with the knight.'],
        ['Bf5', 'Develop outside the pawn chain and attack the centralized knight.'],
        ['Ng3', 'White retreats the knight while attacking your bishop.'],
        ['Bg6', 'Keep the bishop on its active diagonal and out of the knight’s attack.'],
      ], 'Continue with ...Nd7 and ...e6 when appropriate. Your light-squared bishop has escaped the pawn chain.'),
    ],
  },
  {
    id: 'french', name: 'French Defense', color: 'b', level: 'First steps', starts: 'Against 1.e4 · 1...e6',
    description: 'Challenge White’s center with a strong pawn chain and timely pawn breaks.',
    ideas: ['Build the e6–d5 pawn chain.', 'Attack the base of White’s chain with ...c5.', 'Find a future role for the c8 bishop behind your pawns.'],
    watchOut: 'The c8 bishop can become cramped. Pawn breaks and piece activity matter more than keeping the center permanently closed.',
    lines: [
      line('french-advance', 'Against the Advance Variation', [
        ['e4', 'White takes central space.'], ['e6', 'Prepare ...d5 and open your f8 bishop’s diagonal.'],
        ['d4', 'White builds a broad center.'], ['d5', 'Challenge the e4 pawn.'],
        ['e5', 'White gains space with a pawn chain pointing toward your kingside.'],
        ['c5', 'Attack d4, the base supporting White’s e5 pawn.'],
        ['c3', 'White reinforces d4.'], ['Nc6', 'Add another attacker to d4 with a developing move.'],
        ['Nf3', 'White develops and reinforces d4.'],
        ['Qb6', 'Increase pressure on d4 and make White watch b2 as well.'],
      ], 'Your pawn breaks are the source of activity. Continue developing instead of rushing to capture d4 without calculation.'),
      line('french-exchange', 'Against the Exchange Variation', [
        ['e4', 'White occupies the center.'], ['e6', 'Prepare your central challenge.'],
        ['d4', 'White adds a second central pawn.'], ['d5', 'Attack e4.'],
        ['exd5', 'White exchanges rather than gaining space with e5.'],
        ['exd5', 'Recapture and open the c8 bishop’s diagonal.'],
        ['Nf3', 'White develops.'], ['Nf6', 'Develop your knight toward the center.'],
        ['Bd3', 'White puts the bishop on an active diagonal.'],
        ['Bd6', 'Develop actively in the now-symmetrical pawn structure.'],
        ['O-O', 'White secures the king.'], ['O-O', 'Match king safety and prepare to develop the remaining pieces.'],
      ], 'The Exchange opens your light-squared bishop. Symmetrical pawns still leave plenty of scope for active play.'),
    ],
  },
  {
    id: 'scandinavian', name: 'Scandinavian Defense', color: 'b', level: 'First steps', starts: 'Against 1.e4 · 1...d5',
    description: 'Challenge the center immediately, then place the queen safely and catch up in development.',
    ideas: ['Use ...d5 to ask White an immediate central question.', 'Expect Nc3 to attack your queen after ...Qxd5.', 'Use the queen retreat to reach a sensible development setup.'],
    watchOut: 'Your queen moves early. Avoid more queen trips when you can develop a minor piece instead.',
    lines: [
      line('scandi-qa5', 'The ...Qa5 retreat', [
        ['e4', 'White occupies the center.'], ['d5', 'Challenge e4 immediately.'],
        ['exd5', 'White accepts the central exchange.'], ['Qxd5', 'Recover the pawn, knowing the queen can be attacked.'],
        ['Nc3', 'White develops with tempo against your queen.'],
        ['Qa5', 'Move the queen off the central file while keeping pressure along the fifth rank.'],
        ['d4', 'White takes more central space.'], ['Nf6', 'Develop and contest e4 and d5.'],
        ['Nf3', 'White develops toward the center.'],
        ['c6', 'Control d5 and create a retreat route for the queen through c7.'],
      ], 'Develop the bishops and castle. The queen has done its early job; do not let it delay the rest of your army.'),
      line('scandi-qd6', 'The ...Qd6 retreat', [
        ['e4', 'White claims the center.'], ['d5', 'Challenge that pawn directly.'],
        ['exd5', 'White opens the center by capturing.'], ['Qxd5', 'Recover the pawn with the queen.'],
        ['Nc3', 'White attacks the queen while developing.'],
        ['Qd6', 'Keep the queen centrally placed, but leave d5 available for other pieces.'],
        ['d4', 'White builds a central foothold.'], ['Nf6', 'Develop the knight and contest central squares.'],
        ['Nf3', 'White develops a second knight.'],
        ['c6', 'Control d5 and prepare a compact position before developing the bishops.'],
      ], 'Your queen is less exposed than on d5, but watch developing attacks against it. Prioritize minor pieces and king safety.'),
    ],
  },
  {
    id: 'qgd', name: 'Queen’s Gambit Declined', color: 'b', level: 'First steps', starts: 'Against 1.d4 · ...d5 and ...e6',
    description: 'Hold a sound central pawn on d5 and develop toward a safe king.',
    ideas: ['Support d5 with ...e6.', 'Develop Nf6 and Be7 before castling.', 'Plan how to free the c8 bishop with a later pawn break.'],
    watchOut: 'The c8 bishop can be restricted by e6. Do not forget to create activity for it later.',
    lines: [
      line('qgd-development', 'Classical development', [
        ['d4', 'White occupies the center.'], ['d5', 'Meet the pawn with your own central claim.'],
        ['c4', 'White challenges d5 with a flank pawn.'], ['e6', 'Support d5 and open the f8 bishop’s diagonal.'],
        ['Nc3', 'White develops and increases pressure on d5.'],
        ['Nf6', 'Develop and defend d5.'], ['Bg5', 'White pins the knight against the queen.'],
        ['Be7', 'Break the pin to the queen and prepare to castle.'],
        ['e3', 'White reinforces the center and opens the other bishop’s diagonal.'],
        ['O-O', 'Secure the king and bring the rook closer to the center.'],
      ], 'Next develop the queenside and prepare ...c5 when supported. The solid center is a base for activity, not a reason to stop developing.'),
      line('qgd-exchange', 'When White exchanges on d5', [
        ['d4', 'White takes central space.'], ['d5', 'Contest the center immediately.'],
        ['c4', 'White challenges your d-pawn.'], ['e6', 'Keep the central pawn supported.'],
        ['Nc3', 'White develops.'], ['Nf6', 'Develop and defend d5.'],
        ['cxd5', 'White resolves the tension and changes the pawn structure.'],
        ['exd5', 'Recapture and open your light-squared bishop’s diagonal.'],
        ['Bg5', 'White pins your knight against the queen.'], ['Be7', 'Break the pin to the queen and prepare to castle.'],
        ['e3', 'White opens development for the f1 bishop.'], ['O-O', 'Finish king safety before choosing a central plan.'],
      ], 'The exchange freed your c8 bishop. Keep an eye on central play and possible queenside pawn pressure from White.'),
    ],
  },
  {
    id: 'kings-indian', name: 'King’s Indian Defense', color: 'b', level: 'Build on the basics', starts: 'Against 1.d4 · ...Nf6, ...g6, ...Bg7',
    description: 'Let White build a center, then challenge it with well-prepared pawn breaks.',
    ideas: ['Control the center with pieces before committing pawns.', 'Fianchetto the bishop on g7 and castle.', 'Strike with ...e5 or ...c5 rather than accepting a passive position.'],
    watchOut: 'Allowing White central space is a commitment. You must challenge that center when your development is ready.',
    lines: [
      line('kings-indian-classical', 'Against a broad pawn center', [
        ['d4', 'White occupies the center.'], ['Nf6', 'Control e4 with a developing knight.'],
        ['c4', 'White gains more central influence.'], ['g6', 'Prepare the bishop for the long diagonal.'],
        ['Nc3', 'White develops and supports an e4 advance.'],
        ['Bg7', 'Develop the bishop toward the center from a distance.'],
        ['e4', 'White establishes a broad pawn center.'],
        ['d6', 'Control e5 and prepare a supported central break.'],
        ['Nf3', 'White develops and reinforces central control.'],
        ['O-O', 'Secure the king before opening the center.'],
        ['Be2', 'White prepares to castle.'],
        ['e5', 'Challenge White’s center now that your king and pieces are ready.'],
      ], 'The center may close or exchange. Choose your next plan from the pawn structure, not from an automatic kingside attack.'),
      line('kings-indian-fianchetto', 'Against White’s fianchetto', [
        ['d4', 'White occupies the center.'], ['Nf6', 'Develop and control e4.'],
        ['c4', 'White increases central influence.'], ['g6', 'Prepare your kingside fianchetto.'],
        ['Nf3', 'White develops before choosing a central pawn setup.'],
        ['Bg7', 'Develop the bishop along the long diagonal.'],
        ['g3', 'White chooses a fianchetto rather than an immediate e4 center.'],
        ['O-O', 'Castle early while your center remains flexible.'],
        ['Bg2', 'White brings the bishop to g2.'],
        ['d6', 'Support a future ...e5 advance and control the central dark squares.'],
        ['O-O', 'White castles too.'], ['Nbd7', 'Develop the queenside knight and prepare ...e5.'],
      ], 'White’s bishop changes the character of the position. Prepare your central break rather than copying a plan from the Classical line.'),
    ],
  },
];

export function openingLessons(opening: Opening) { return opening.lines.flatMap(line => [line, ...(line.variations || [])]); }
export const openingLines = openings.flatMap(opening => openingLessons(opening).map(line => ({ opening, line })));
export function findOpeningLine(id: string) { return openingLines.find(entry => entry.line.id === id); }
