export type OpeningVariationPlan = {
  id: string; title: string; afterPly: number; moves: [string, string][]; takeaway: string;
};
function variation(id: string, title: string, afterPly: number, moves: [string, string][], takeaway: string): OpeningVariationPlan {
  return { id, title, afterPly, moves, takeaway };
}

// Each branch reuses its parent lesson's annotated prefix. The released parent
// moves and IDs stay unchanged so existing practice records remain meaningful.
export const openingVariationPlans: Record<string, OpeningVariationPlan[]> = {
  'italian-piano': [
    variation('italian-piano-central', 'Open the center with d4', 6, [
      ['c3', 'Prepare a supported d4 advance instead of keeping the center quiet.'],
      ['Nf6', 'Black develops with pressure on e4.'], ['d4', 'Challenge the center immediately.'],
      ['exd4', 'Black exchanges the central pawn.'], ['cxd4', 'Recapture with a pawn and build a broad center.'],
      ['Bb4+', 'Black develops a check that makes you deal with king safety.'],
      ['Bd2', 'Block the check with a developing bishop.'], ['Bxd2+', 'Black exchanges the blocking bishop with check.'],
      ['Nbxd2', 'Recapture with the b1 knight and keep the f3 knight active.'],
      ['d5', 'Black challenges your central pawns before they advance further.'],
      ['exd5', 'Resolve the central tension while keeping d4 supported.'], ['Nxd5', 'Black recaptures with an active knight.'],
    ], 'An early d4 creates an open, concrete game. Finish development and calculate central exchanges before starting an attack.'),
    variation('italian-piano-nc3', 'Develop with Nc3', 6, [
      ['Nc3', 'Develop the queenside knight instead of reserving c3 for a pawn.'],
      ['Nf6', 'Black attacks e4 while developing.'], ['d3', 'Support e4 and open the c1 bishop’s diagonal.'],
      ['d6', 'Black reinforces e5.'], ['O-O', 'Secure the king before opening files.'], ['O-O', 'Black castles too.'],
      ['Be3', 'Develop the bishop and challenge Black’s active bishop.'], ['Bb6', 'Black keeps the bishop on the long diagonal.'],
    ], 'Nc3 develops quickly but changes your preparation for d4. Bring the remaining pieces into play before choosing a pawn break.'),
  ],
  'italian-two-knights': [
    variation('italian-two-knights-ng5', 'The sharp Ng5 attack', 6, [
      ['Ng5', 'Attack f7 with both knight and bishop; expect a central counterattack.'],
      ['d5', 'Black strikes in the center and blocks the bishop’s diagonal.'], ['exd5', 'Capture the challenging pawn.'],
      ['Na5', 'Black attacks your bishop instead of rushing to recover d5.'],
      ['Bb5+', 'Give check while moving the bishop out of attack.'], ['c6', 'Black blocks the check and challenges d5.'],
      ['dxc6', 'Accept the pawn while the position opens.'], ['bxc6', 'Black gains open lines for the pawn investment.'],
      ['Be2', 'Keep the bishop and avoid another attack on b5.'], ['h6', 'Black asks the advanced knight to retreat.'],
      ['Nf3', 'Return the knight toward the center.'], ['e4', 'Black gains space with another attack on the knight.'],
      ['Ne5', 'Find an active central square rather than retreating to the back rank.'],
    ], 'The extra pawn comes with a development deficit. This sharp line requires concrete calculation and urgent king safety.'),
    variation('italian-two-knights-d4', 'Open play with d4', 6, [
      ['d4', 'Open the center while both sides are still developing.'], ['exd4', 'Black captures and creates central tension.'],
      ['O-O', 'Castle before recovering the central material.'], ['Nxe4', 'Black takes e4 and temporarily gains a pawn.'],
      ['Re1', 'Place a rook opposite the uncastled king and attack the knight.'],
      ['d5', 'Black supports the knight and attacks your bishop.'], ['Bxd5', 'Remove the pawn supporting e4.'],
      ['Qxd5', 'Black recaptures with the queen.'], ['Nc3', 'Develop with an attack on the exposed queen.'],
      ['Qa5', 'Black moves the queen out of attack.'], ['Nxe4', 'Recover the central knight with your developed knight.'],
      ['Be6', 'Black develops and prepares to complete king safety.'],
    ], 'Development creates tactical opportunities in an open center. Follow each threat carefully instead of assuming every sacrifice works.'),
  ],
  'ruy-morphy': [
    variation('ruy-morphy-exchange', 'The Exchange Variation', 6, [
      ['Bxc6', 'Exchange the central defender and change Black’s pawn structure.'], ['dxc6', 'Black recaptures and opens the bishops.'],
      ['O-O', 'Secure the king before pushing the center.'], ['f6', 'Black reinforces e5 with a pawn.'],
      ['d4', 'Challenge the center now that your king is safe.'], ['exd4', 'Black exchanges the central pawn.'],
      ['Nxd4', 'Recapture with a centralized knight.'], ['c5', 'Black gains space with an attack on the knight.'],
      ['Nb3', 'Retreat while keeping pressure on the queenside.'], ['Qxd1', 'Black offers a queen exchange on the open d-file.'],
      ['Rxd1', 'Recapture and place the rook on an open file.'],
    ], 'Doubled pawns are a long-term feature, not an immediate win. Balance your pawn structure against Black’s bishop pair and activity.'),
    variation('ruy-morphy-chigorin', 'The closed center and ...Na5', 13, [
      ['d6', 'Black reinforces e5 before completing king safety.'], ['c3', 'Prepare d4 and a retreat route for the bishop.'],
      ['O-O', 'Black castles.'], ['h3', 'Prevent an immediate bishop or knight arrival on g4.'],
      ['Na5', 'Black attacks your bishop while preparing queenside expansion.'], ['Bc2', 'Keep the bishop on a useful diagonal.'],
      ['c5', 'Black takes queenside space and challenges d4.'], ['d4', 'Occupy the center with your pieces ready to support it.'],
      ['Qc7', 'Black reinforces e5 and supports the queenside.'],
    ], 'The closed Ruy Lopez is a maneuvering battle. Support your center and improve the queenside knight before choosing a pawn exchange.'),
  ],
  'ruy-berlin': [
    variation('ruy-berlin-endgame', 'The Berlin queen exchange', 6, [
      ['O-O', 'Castle while allowing Black to take the e-pawn temporarily.'], ['Nxe4', 'Black accepts the central pawn.'],
      ['d4', 'Open the center and challenge the e5 pawn.'], ['Nd6', 'Black attacks the bishop while moving the knight to safety.'],
      ['Bxc6', 'Exchange the c6 knight before resolving the center.'], ['dxc6', 'Black recaptures and opens the d-file.'],
      ['dxe5', 'Recover the central pawn with a gain of space.'], ['Nf5', 'Black moves the attacked knight to an active square.'],
      ['Qxd8+', 'Exchange queens with check on the open file.'], ['Kxd8', 'Black recaptures with the king and loses castling rights.'],
    ], 'The queen exchange changes the priorities: activate pieces and use your development lead while respecting Black’s bishop pair.'),
    variation('ruy-berlin-fianchetto', 'A quiet Berlin with ...g6', 7, [
      ['d6', 'Black supports e5 rather than developing the bishop to c5.'], ['c3', 'Prepare central expansion.'],
      ['g6', 'Black plans a kingside fianchetto.'], ['O-O', 'Finish king safety before building the center.'],
      ['Bg7', 'Black puts the bishop on the long diagonal.'], ['Re1', 'Support e4 and prepare later central play.'],
      ['O-O', 'Black secures the king.'], ['Nbd2', 'Develop the queenside knight toward the center.'],
    ], 'The fianchetto changes the bishop pressure but not your need for development. Prepare d4 rather than attacking a well-defended king too early.'),
  ],
  'scotch-classical': [
    variation('scotch-classical-bb6', 'When the bishop retreats to b6', 9, [
      ['Bb6', 'Black preserves the bishop instead of adding queen pressure on d4.'], ['c3', 'Give your d4 knight pawn support.'],
      ['Nf6', 'Black develops and attacks e4.'], ['Nd2', 'Develop the b1 knight without moving the supported d4 knight.'],
      ['O-O', 'Black secures the king.'], ['Bd3', 'Develop the remaining bishop and defend e4.'],
      ['d5', 'Black challenges your center.'], ['exd5', 'Exchange before the tension becomes harder to manage.'],
      ['Nxd5', 'Black recaptures with an active central knight.'],
    ], 'The bishop retreat gives you time to support d4. Develop both sides of your army and be ready for Black’s freeing ...d5 break.'),
    variation('scotch-classical-bc4', 'Active development with Bc4', 12, [
      ['Bc4', 'Develop the bishop actively while keeping the d4 knight defended.'], ['Ne5', 'Black centralizes with an attack on your bishop.'],
      ['Be2', 'Retreat the bishop to a safe square and keep castling available.'], ['d5', 'Black challenges the center immediately.'],
      ['O-O', 'Secure the king before deciding how to resolve the central tension.'],
    ], 'An active-looking bishop can be challenged with tempo. Keep the center supported and complete king safety before calculating captures.'),
  ],
  'scotch-schmidt': [
    variation('scotch-schmidt-mieses', 'Gain space with e5', 8, [
      ['Nxc6', 'Exchange the c6 knight before pushing the e-pawn.'], ['bxc6', 'Black recaptures and strengthens central pawn control.'],
      ['e5', 'Gain space and attack the f6 knight.'], ['Qe7', 'Black supports the knight and pins the e5 pawn against your king.'],
      ['Qe2', 'Defend the advanced pawn and prepare to finish development.'], ['Nd5', 'Black establishes the knight centrally.'],
      ['c4', 'Use a pawn to challenge the centralized knight.'], ['Ba6', 'Black develops with pressure along the a6–f1 diagonal.'],
      ['b3', 'Support c4 and give the c1 bishop a future diagonal.'],
    ], 'Space costs time and creates targets. Support the advanced pawns and finish development while watching the pressure on your king.'),
    variation('scotch-schmidt-nc3', 'Develop first with Nc3', 8, [
      ['Nc3', 'Develop another piece before resolving the knight tension.'], ['Bb4', 'Black pins the c3 knight against your king.'],
      ['Nxc6', 'Exchange the d4 knight for Black’s central defender.'], ['bxc6', 'Black recaptures and supports a central break.'],
      ['Bd3', 'Develop the bishop and defend e4.'], ['d5', 'Black challenges your center.'],
      ['exd5', 'Resolve the central tension.'], ['cxd5', 'Black recaptures with a strong central pawn.'],
      ['O-O', 'Get the king out of the open center.'], ['O-O', 'Black matches king safety.'],
    ], 'Black’s central pawns give space, while you have open lines and development. Avoid treating the pawn structure alone as a verdict.'),
  ],
  'queens-declined': [
    variation('queens-declined-b6', 'The ...b6 and ...Bb7 setup', 9, [
      ['h6', 'Black asks your bishop to decide where to stay.'], ['Bh4', 'Keep the bishop on its active diagonal.'],
      ['O-O', 'Black secures the king.'], ['Nf3', 'Develop and reinforce d4.'], ['b6', 'Black prepares to free the c8 bishop.'],
      ['Bd3', 'Develop the kingside bishop toward the center.'], ['Bb7', 'Black adds pressure to the long diagonal.'],
      ['O-O', 'Complete king safety before choosing central exchanges.'], ['Nbd7', 'Black develops while keeping c5 available for a pawn break.'],
    ], 'Black has solved the light-squared bishop’s development. Keep your center supported and calculate captures on d5 rather than exchanging automatically.'),
    variation('queens-declined-dxc4', 'Recovering after ...dxc4', 9, [
      ['Nbd7', 'Black develops the queenside knight before resolving the center.'], ['Nf3', 'Develop and support d4.'],
      ['O-O', 'Black castles.'], ['Bd3', 'Develop actively while offering Black a temporary pawn capture.'],
      ['dxc4', 'Black releases the central tension and attacks your bishop.'], ['Bxc4', 'Recover the pawn with an active bishop.'],
      ['c5', 'Black challenges d4 before you consolidate.'], ['O-O', 'Secure the king before the center opens further.'],
      ['a6', 'Black gains a useful queenside square and prepares possible expansion.'],
    ], 'Recovering c4 develops your bishop naturally. Black’s ...c5 break is the next central question, so bring the rooks into play.'),
  ],
  'queens-accepted': [
    variation('queens-accepted-b5', 'Challenging the ...b5 pawn chain', 7, [
      ['b5', 'Black tries to support the extra c4 pawn from the flank.'], ['a4', 'Challenge the supporting pawn chain immediately.'],
      ['b4', 'Black gains space but stops defending c4 with the b-pawn.'], ['Bxc4', 'Recover the pawn through bishop development.'],
      ['e6', 'Black opens development for the f8 bishop.'], ['O-O', 'Secure the king while Black completes development.'],
      ['Bb7', 'Black develops the c8 bishop to the long diagonal.'], ['Nbd2', 'Develop the remaining knight and keep the center supported.'],
    ], 'Attack the pawn chain’s support instead of chasing the captured pawn with your queen. Recover material while developing useful pieces.'),
    variation('queens-accepted-e4', 'Build a broad center with e4', 11, [
      ['a6', 'Black prepares queenside expansion with ...b5.'], ['e4', 'Take central space while the d4 pawn is supported.'],
      ['b5', 'Black attacks your bishop with a gain of space.'], ['Bb3', 'Preserve the bishop on the a2–g8 diagonal.'],
      ['Bb7', 'Black develops with pressure on e4.'], ['Nc3', 'Develop and reinforce your broad center.'],
    ], 'A broad center gives space and becomes a target. Support e4 and watch for Black’s ...c5 tension before advancing either central pawn.'),
  ],
  'london-d5': [
    variation('london-d5-bd6', 'When ...Bd6 challenges your bishop', 11, [
      ['Bd6', 'Black develops with a direct challenge to your f4 bishop.'], ['Bg3', 'Keep the bishop rather than allowing an automatic exchange.'],
      ['O-O', 'Black castles.'], ['Bd3', 'Develop the f1 bishop toward the kingside and center.'],
      ['b6', 'Black prepares to develop the c8 bishop.'], ['O-O', 'Complete king safety before choosing a central plan.'],
      ['Bb7', 'Black develops the remaining bishop on the long diagonal.'],
    ], 'The familiar London bishop may need a retreat. Finish development and watch the central tension instead of repeating the setup without thinking.'),
    variation('london-d5-qb6', 'Meeting pressure from ...Qb6', 11, [
      ['Qb6', 'Black pressures b2 and d4 with the queen.'], ['Qb3', 'Defend b2 and offer a queen exchange.'],
      ['c4', 'Black gains queenside space and attacks your queen.'], ['Qxb6', 'Resolve the queen tension before choosing a retreat.'],
      ['axb6', 'Black recaptures and opens the a-file.'], ['a3', 'Control b4 before developing the remaining bishop.'],
      ['Bd7', 'Black develops the light-squared bishop.'], ['Be2', 'Finish kingside development and prepare castling.'],
    ], 'Early queen pressure changes the standard setup. Once queens are exchanged, focus on development, open files, and the changed queenside pawns.'),
  ],
  'london-indian': [
    variation('london-indian-e5', 'When Black challenges with ...e5', 9, [
      ['c5', 'Black challenges d4 from the flank before completing the setup.'], ['O-O', 'Secure your king before resolving the center.'],
      ['d6', 'Black supports a future ...e5 advance.'], ['c3', 'Reinforce d4 with a pawn.'], ['Nc6', 'Black develops and increases central pressure.'],
      ['Nbd2', 'Develop while keeping d4 and e4 under observation.'], ['e5', 'Black finally strikes in the center.'],
      ['dxe5', 'Exchange the central pawn rather than leaving the tension unresolved.'], ['dxe5', 'Black recaptures and opens the d-file.'],
    ], 'Respond to the central break in front of you. Exchanging on e5 changes the pawn structure and the role of Black’s g7 bishop.'),
    variation('london-indian-qb6', 'Defend b2 against ...Qb6', 11, [
      ['c5', 'Black questions your d4 center from the flank.'], ['c3', 'Support d4 before developing further.'],
      ['Qb6', 'Black targets b2 and adds central pressure.'], ['Qb3', 'Cover b2 and contest the queen’s diagonal.'],
      ['Nc6', 'Black develops another attacker toward the center.'], ['Nbd2', 'Develop without abandoning the central pawn support.'],
      ['Be6', 'Black develops with pressure along the queenside diagonal.'],
    ], 'Even a familiar setup needs a concrete answer to queen pressure. Keep b2 defended and decide on queen exchanges from the resulting pawn structure.'),
  ],
  'english-e5': [
    variation('english-e5-d4', 'Challenge the center with d4', 9, [
      ['Be6', 'Black develops and supports the centralized d5 knight.'], ['Nf3', 'Develop and prepare king safety.'],
      ['Nc6', 'Black completes queenside knight development.'], ['O-O', 'Secure your king before opening the center.'],
      ['Be7', 'Black prepares to castle.'], ['d4', 'Challenge Black’s central space directly.'],
      ['exd4', 'Black exchanges a central pawn.'], ['Nxd4', 'Recapture with an active knight.'],
      ['Nxd4', 'Black exchanges the c6 knight for your central knight.'], ['Qxd4', 'Recover the knight with an active queen.'],
    ], 'A flank opening can lead to an open center. Time d4 for when your development and king safety can support the resulting exchanges.'),
    variation('english-e5-d3', 'Keep a compact d3 center', 11, [
      ['Nc6', 'Black develops and supports the central squares.'], ['O-O', 'Finish king safety.'],
      ['Be7', 'Black prepares castling.'], ['d3', 'Support a compact center and open the c1 bishop’s diagonal.'],
      ['O-O', 'Black secures the king too.'], ['Be3', 'Develop with influence over d4.'],
      ['Be6', 'Black completes bishop development and supports the center.'],
    ], 'The d3 setup keeps your central options open. Improve the rooks and choose d4 only when it serves the position.'),
  ],
  'english-symmetrical': [
    variation('english-symmetrical-botvinnik', 'A Botvinnik-style e4 center', 8, [
      ['d3', 'Support e4 before committing the king’s knight.'], ['d6', 'Black mirrors your compact setup.'],
      ['e4', 'Take central space and clamp down on d5.'], ['e5', 'Black answers with the same central claim.'],
      ['Nge2', 'Develop without blocking the g2 bishop with a knight on f3.'], ['Nge7', 'Black chooses the corresponding knight setup.'],
      ['O-O', 'Secure your king before preparing a pawn break.'], ['O-O', 'Black castles as well.'],
    ], 'The e4 setup gains space but leaves d4 less protected by pawns. Watch that square and prepare a well-supported kingside or central break.'),
    variation('english-symmetrical-d4', 'Break the symmetry with d4', 11, [
      ['O-O', 'Black matches king safety.'], ['d4', 'Open the center while both kings are secure.'],
      ['cxd4', 'Black exchanges a flank pawn for your central pawn.'], ['Nxd4', 'Recapture with the f3 knight and take a central square.'],
      ['Nxd4', 'Black exchanges the c6 knight for your centralized knight.'], ['Qxd4', 'Recover the piece and keep central activity.'],
      ['d6', 'Black supports the center and opens the c8 bishop’s diagonal.'],
    ], 'Symmetry ends with a central pawn break. After the exchanges, keep developing and avoid moving the active queen without a reason.'),
  ],
  'sicilian-open': [
    variation('sicilian-open-be3', 'Against Be3 and long castling', 10, [
      ['Be3', 'White develops toward a setup with Qd2 and queenside castling.'], ['e6', 'Control d5 and open your f8 bishop’s diagonal.'],
      ['f3', 'White reinforces e4 and restricts a knight arriving on g4.'], ['Be7', 'Develop safely and prepare castling.'],
      ['Qd2', 'White connects the queen and bishop while clearing d1.'], ['O-O', 'Secure your king before launching counterplay.'],
      ['O-O-O', 'White castles on the opposite side.'],
    ], 'Opposite-side castling raises the value of tempi. Develop and seek central or queenside counterplay before advancing pawns near your king.'),
    variation('sicilian-open-bg5', 'Against the Bg5 pin', 10, [
      ['Bg5', 'White pins the f6 knight against the queen.'], ['e6', 'Control d5 and prepare to break the pin with ...Be7.'],
      ['Qd2', 'White prepares queenside castling.'], ['Be7', 'Break the queen pin and complete kingside development.'],
      ['O-O-O', 'White castles long.'], ['O-O', 'Put your king on the other wing before choosing counterplay.'],
      ['f4', 'White gains kingside space and supports e5.'], ['h6', 'Ask the bishop to decide whether to retreat or exchange.'],
    ], 'The pin changes the move order. Finish development, question the advanced bishop, and calculate central breaks rather than attacking automatically.'),
  ],
  'sicilian-closed': [
    variation('sicilian-closed-bh6', 'Against the Bh6 bishop trade', 10, [
      ['Be3', 'White prepares Qd2 and a possible bishop exchange on h6.'], ['e5', 'Take central space and control d4.'],
      ['Qd2', 'White lines up the queen and bishop toward h6.'], ['Nge7', 'Develop without putting the knight in front of the g7 bishop.'],
      ['Bh6', 'White offers to trade your fianchetto bishop.'], ['O-O', 'Secure the king while allowing the bishop exchange.'],
      ['Bxg7', 'White removes the g7 bishop.'], ['Kxg7', 'Recapture and keep the knight available for central play.'],
    ], 'Trading the g7 bishop changes your king’s cover. Use central control and careful piece placement instead of ignoring the newly weakened dark squares.'),
    variation('sicilian-closed-f4', 'Against a kingside f4 setup', 10, [
      ['f4', 'White takes kingside space and prepares a possible f5 advance.'], ['e6', 'Control d5 and keep central pawn breaks flexible.'],
      ['Nf3', 'White develops toward the center.'], ['Nge7', 'Develop the king’s knight while keeping the fianchetto diagonal clear.'],
      ['O-O', 'White secures the king behind the advanced f-pawn.'], ['O-O', 'Match king safety before preparing your counterplay.'],
    ], 'White’s f-pawn suggests a kingside plan. Prepare central or queenside activity and calculate the consequences before matching pawn storms.'),
  ],
  'caro-advance': [
    variation('caro-advance-c5', 'The immediate ...c5 challenge', 5, [
      ['c5', 'Challenge d4 immediately instead of developing the bishop first.'], ['dxc5', 'White captures and temporarily wins a pawn.'],
      ['Nc6', 'Develop with pressure on e5 and d4’s former central squares.'], ['Nf3', 'White develops while holding the advanced pawns.'],
      ['Bg4', 'Develop outside the pawn chain and pin the f3 knight against the queen.'], ['c3', 'White prepares to support a compact center.'],
      ['e6', 'Open the f8 bishop’s diagonal now that c8 is developed.'], ['Be3', 'White develops and supports the c5 pawn.'],
      ['Nge7', 'Develop the remaining knight and keep f5 available.'],
    ], 'The immediate ...c5 invests time and sometimes a pawn for central pressure. Develop actively and calculate recovery of c5 instead of grabbing it too soon.'),
    variation('caro-advance-g4', 'Against the early g4 advance', 6, [
      ['Nc3', 'White develops before launching a pawn advance.'], ['e6', 'Support d5 and open the f8 bishop’s diagonal.'],
      ['g4', 'White gains space and attacks your f5 bishop.'], ['Bg6', 'Preserve the bishop on the long diagonal.'],
      ['Nge2', 'White develops behind the advancing kingside pawns.'], ['c5', 'Counterattack the center rather than waiting on the kingside.'],
      ['h4', 'White prepares to chase your bishop further.'], ['h6', 'Give the bishop a retreat on h7 if h5 arrives.'],
    ], 'A flank pawn attack is a reason to examine the center. Preserve the bishop and build timely counterplay against d4.'),
  ],
  'caro-classical': [
    variation('caro-classical-h4', 'Against the h-pawn advance', 10, [
      ['h4', 'White gains space and threatens to trap the bishop with h5.'], ['h6', 'Make h7 available as a bishop retreat.'],
      ['Nf3', 'White develops while keeping the h-pawn threat ready.'], ['Nd7', 'Develop the b8 knight toward central squares.'],
      ['h5', 'White attacks your g6 bishop.'], ['Bh7', 'Retreat to the square prepared by ...h6.'],
      ['Bd3', 'White challenges the bishop on h7.'], ['Bxd3', 'Exchange the bishop before it becomes restricted.'],
      ['Qxd3', 'White recaptures with the queen.'], ['e6', 'Support central development and open the f8 bishop’s diagonal.'],
    ], 'Bishop safety requires a concrete retreat route. Once the bishops trade, finish development and watch the space created by White’s h-pawn.'),
    variation('caro-classical-bd3', 'The early Bd3 exchange', 10, [
      ['Nf3', 'White develops without pushing the h-pawn.'], ['Nd7', 'Develop the queenside knight before moving the e-pawn.'],
      ['Bd3', 'White offers an exchange of the light-squared bishops.'], ['Bxd3', 'Trade the bishop and remove White’s active counterpart.'],
      ['Qxd3', 'White recaptures with an active queen.'], ['e6', 'Control d5 and open your remaining bishop’s diagonal.'],
      ['O-O', 'White secures the king.'], ['Ngf6', 'Develop the g8 knight while the d7 knight stays in place.'],
    ], 'The bishop exchange simplifies development without deciding the game. Complete king safety and choose a central break once your pieces are ready.'),
  ],
  'french-advance': [
    variation('french-advance-a3', 'Against queenside expansion with a3', 10, [
      ['a3', 'White prepares b4 and more queenside space.'], ['Nh6', 'Develop toward f5 without blocking the f8 bishop.'],
      ['b4', 'White expands before completing king safety.'], ['cxd4', 'Resolve the central tension before the pawn chain advances further.'],
      ['cxd4', 'White recaptures and keeps a central pawn on d4.'], ['Nf5', 'Attack d4 again with the knight.'],
      ['Bb2', 'White develops the bishop along the diagonal opened by b4.'], ['Bd7', 'Develop the restricted c8 bishop and connect the queenside.'],
    ], 'White’s queenside space costs developing moves. Keep pressure on d4 and complete development rather than chasing the b-pawn.'),
    variation('french-advance-be2', 'Against Be2 and a queen chase', 10, [
      ['Be2', 'White develops before deciding how to answer the queen pressure.'], ['cxd4', 'Exchange before White reinforces the center further.'],
      ['cxd4', 'White maintains the central pawn chain.'], ['Nge7', 'Prepare to put the knight on f5.'],
      ['Nc3', 'White develops and adds central support.'], ['Nf5', 'Increase pressure on d4 with a piece.'],
      ['Na4', 'White attacks your b6 queen with the newly developed knight.'], ['Qa5+', 'Move out of attack with a check along the diagonal toward e1.'],
      ['Bd2', 'White blocks the check with the c1 bishop.'], ['Qc7', 'Retreat from the bishop attack while keeping central influence.'],
      ['O-O', 'White completes king safety.'], ['Be7', 'Develop the bishop now that the knight has cleared e7.'],
    ], 'Queen pressure can invite developing attacks. Keep the queen safe while sustaining pressure on the pawn chain’s base.'),
  ],
  'french-exchange': [
    variation('french-exchange-c4', 'Against an early c4 break', 6, [
      ['c4', 'White breaks the symmetry and challenges your d5 pawn.'], ['Nf6', 'Develop and defend the center.'],
      ['Nc3', 'White develops with additional pressure on d5.'], ['Bb4', 'Pin the c3 knight against the king.'],
      ['Bd3', 'White develops actively and prepares castling.'], ['O-O', 'Secure your king before resolving the pawn tension.'],
      ['Ne2', 'White develops the g1 knight without moving the pinned c3 knight.'], ['dxc4', 'Exchange the central pawn for White’s c-pawn.'],
      ['Bxc4', 'White recovers the pawn but is left with an isolated d-pawn.'],
    ], 'The isolated d-pawn gives White activity and creates a long-term target. Develop efficiently and contest the central files.'),
    variation('french-exchange-bf4', 'Active bishops and the open e-file', 12, [
      ['Bf4', 'White develops the c1 bishop actively.'], ['Bg4', 'Develop with a pin on the f3 knight.'],
      ['Nbd2', 'White develops the queenside knight and supports f3.'], ['Nc6', 'Develop with influence over d4 and e5.'],
      ['c3', 'White supports d4.'], ['Re8', 'Put a rook on the open e-file before choosing a pawn break.'],
    ], 'Symmetry does not require passive play. Develop the bishops actively, use the open file, and calculate central breaks from the actual piece placement.'),
  ],
  'scandi-qa5': [
    variation('scandi-qa5-bc4', 'Against active Bc4 development', 10, [
      ['Bc4', 'White develops toward f7 and prepares castling.'], ['Bf5', 'Develop the c8 bishop before closing its diagonal with ...e6.'],
      ['O-O', 'White secures the king.'], ['e6', 'Support the center and open the f8 bishop’s diagonal.'],
      ['Bd2', 'White develops with a possible discovered attack on your queen.'], ['Qc7', 'Move the queen off the bishop’s diagonal.'],
      ['Re1', 'White occupies the open e-file.'], ['Nbd7', 'Develop the remaining knight and prepare king safety.'],
    ], 'The queen retreat should support development, not replace it. Finish the minor pieces and castle before the central files become dangerous.'),
    variation('scandi-qa5-bd2', 'The Bd2 and Ne4 queen chase', 10, [
      ['Bd2', 'White places the bishop on the diagonal toward your queen.'], ['Bf5', 'Develop while the c3 knight still blocks the bishop’s attack.'],
      ['Ne4', 'White uncovers the bishop’s attack on your queen.'], ['Qd8', 'Retreat to safety instead of ignoring the discovered attack.'],
      ['Nxf6+', 'White exchanges a knight with check.'], ['exf6', 'Recapture and open the f8 bishop’s diagonal.'],
      ['Bc4', 'White develops actively toward f7.'], ['Bd6', 'Develop a bishop and prepare castling despite the changed pawn structure.'],
    ], 'Discovered attacks on the queen can dictate the move order. Accept the changed pawn structure, develop actively, and keep the king safe.'),
  ],
  'scandi-qd6': [
    variation('scandi-qd6-fianchetto', 'Against White’s kingside fianchetto', 10, [
      ['g3', 'White prepares a bishop on the long diagonal.'], ['Bf5', 'Develop before the e-pawn closes the diagonal.'],
      ['Bg2', 'White completes the fianchetto.'], ['e6', 'Support central squares and free the f8 bishop.'],
      ['O-O', 'White secures the king.'], ['Be7', 'Develop safely and prepare castling.'],
      ['Bf4', 'White develops with an attack on your queen.'], ['Qd8', 'Retreat while keeping the development already gained.'],
    ], 'White can develop with tempo against the queen. Move it safely and complete castling rather than spending more tempi keeping it active.'),
    variation('scandi-qd6-ne5', 'The Ne5 and Nc4 queen chase', 10, [
      ['Ne5', 'White centralizes the knight and prepares a possible queen attack.'], ['Nbd7', 'Develop and challenge the e5 knight.'],
      ['Nc4', 'White attacks your d6 queen.'], ['Qc7', 'Move the queen onto a safe diagonal.'],
      ['g3', 'White prepares a kingside fianchetto.'], ['Nb6', 'Attack the c4 knight and improve your queenside knight.'],
      ['Bf4', 'White develops with another attack on your queen.'], ['Qd8', 'Return the queen to safety while keeping your active minor pieces.'],
    ], 'The queen’s early activity invites repeated attacks. Make each retreat purposeful and use the opponent’s knight moves to improve your own pieces.'),
  ],
  'qgd-development': [
    variation('qgd-development-orthodox', 'The ...dxc4 and ...c5 plan', 10, [
      ['Nf3', 'White develops and reinforces d4.'], ['Nbd7', 'Develop while keeping c5 free for the pawn break.'],
      ['Bd3', 'White develops the bishop toward the center.'], ['dxc4', 'Release the central tension with an attack on the bishop.'],
      ['Bxc4', 'White recovers the pawn through development.'], ['c5', 'Challenge d4 before White consolidates.'],
      ['O-O', 'White secures the king.'], ['a6', 'Prepare possible queenside expansion and restrict Bb5.'],
    ], 'A supported ...c5 is your freeing move. Time the central exchanges so the c8 bishop and rooks can become active.'),
    variation('qgd-development-tartakower', 'Free the bishop with ...b6', 10, [
      ['Nf3', 'White completes knight development.'], ['h6', 'Ask the bishop to choose a retreat or exchange.'],
      ['Bh4', 'White preserves the bishop.'], ['b6', 'Prepare to develop the c8 bishop on b7.'],
      ['cxd5', 'White exchanges before your bishop reaches the long diagonal.'], ['Nxd5', 'Recapture with the knight and keep the e-pawn in place for now.'],
      ['Bxe7', 'White exchanges the bishop on e7.'], ['Qxe7', 'Recapture with the queen and connect the rooks.'],
      ['Nxd5', 'White trades the c3 knight for your central knight.'], ['exd5', 'Recapture and free the light-squared bishop’s diagonal.'],
    ], 'Central exchanges may change your original bishop plan. Reassess the opened diagonals and develop the c8 bishop according to the new structure.'),
  ],
  'qgd-exchange': [
    variation('qgd-exchange-nge2', 'Against the Nge2 setup', 12, [
      ['Bd3', 'White develops with kingside influence.'], ['Nbd7', 'Develop and connect the queenside to the center.'],
      ['Qc2', 'White supports the bishop and leaves the e-pawn flexible.'], ['Re8', 'Occupy the open e-file before choosing a central break.'],
      ['Nge2', 'White keeps the f-pawn free for possible central expansion.'], ['Nf8', 'Reroute the d7 knight while making room for the c8 bishop.'],
      ['O-O', 'White completes king safety.'],
    ], 'White’s Nge2 keeps an eventual f3 and e4 plan available. Improve your pieces and watch central expansion rather than preparing only for a minority attack.'),
    variation('qgd-exchange-nf3', 'Against the Nf3 setup', 12, [
      ['Bd3', 'White develops the bishop before the king’s knight.'], ['c6', 'Support d5 and build a stable central structure.'],
      ['Nf3', 'White develops and reinforces d4.'], ['Re8', 'Activate the rook on the open file.'],
      ['O-O', 'White secures the king.'], ['Nbd7', 'Develop the queenside knight and support future maneuvers.'],
      ['Qc2', 'White reinforces the bishop and central squares.'], ['h6', 'Question the g5 bishop before improving the remaining pieces.'],
      ['Bh4', 'White keeps the bishop and its diagonal.'],
    ], 'This pawn structure often brings queenside pressure from White. Keep d5 defended and seek active piece play or a timely central break.'),
  ],
  'kings-indian-classical': [
    variation('kings-indian-classical-closed', 'The closed center and ...f5', 12, [
      ['O-O', 'White secures the king before resolving the center.'], ['Nc6', 'Develop with pressure on d4.'],
      ['d5', 'White closes the center and gains space.'], ['Ne7', 'Reroute the attacked knight toward the kingside.'],
      ['Ne1', 'White prepares to bring the f3 knight toward d3.'], ['Nd7', 'Clear f6 so the f-pawn can advance.'],
      ['Nd3', 'White reinforces central and queenside squares.'], ['f5', 'Challenge the closed center from the kingside.'],
    ], 'A closed center allows wing play, but the pawn break still needs preparation. Coordinate the knights before committing to a kingside attack.'),
    variation('kings-indian-classical-exchange', 'When White exchanges in the center', 12, [
      ['dxe5', 'White resolves the central tension immediately.'], ['dxe5', 'Recapture and open the d-file.'],
      ['Qxd8', 'White offers a queen exchange on the open file.'], ['Rxd8', 'Recapture with the rook and take the open file.'],
      ['Bg5', 'White develops actively toward the kingside.'], ['Re8', 'Move the rook onto the central e-file.'],
      ['Nd5', 'White occupies an advanced central square.'], ['Nxd5', 'Exchange the advanced knight.'],
      ['exd5', 'White recaptures and changes the central pawn structure.'],
    ], 'A central exchange removes the usual closed-center attack. Use active rooks and reassess the pawn structure instead of automatically preparing ...f5.'),
  ],
  'kings-indian-fianchetto': [
    variation('kings-indian-fianchetto-e5', 'The ...e5 central challenge', 12, [
      ['Nc3', 'White develops before deciding on the e-pawn.'], ['e5', 'Challenge d4 with a supported central pawn.'],
      ['e4', 'White establishes a broad center.'], ['c6', 'Prepare central support and keep d5 under control.'],
      ['h3', 'White prevents a piece from arriving on g4 immediately.'], ['Re8', 'Activate the rook behind the e-pawn.'],
      ['Be3', 'White develops and reinforces d4.'], ['exd4', 'Resolve the central tension while your pieces are ready.'],
      ['Nxd4', 'White recaptures with the f3 knight.'], ['Nc5', 'Activate the d7 knight with pressure on e4.'],
    ], 'White’s fianchetto changes the kingside targets. Use the central files and active knights rather than copying a closed Classical attacking plan.'),
    variation('kings-indian-fianchetto-panno', 'Queenside counterplay with ...Nc6', 10, [
      ['Nc3', 'White develops before castling.'], ['Nc6', 'Develop actively and invite White to gain space with d5.'],
      ['O-O', 'White secures the king.'], ['a6', 'Control b5 and prepare queenside expansion.'],
      ['d5', 'White gains space with an attack on your c6 knight.'], ['Na5', 'Retreat actively with pressure on c4.'],
      ['Nd2', 'White reinforces c4 and clears the f3 square.'], ['c5', 'Challenge the queenside structure and create counterplay.'],
    ], 'The knight on a5 needs a purpose. Combine pressure on c4 with timely pawn breaks instead of leaving it stranded on the edge.'),
  ],
};
