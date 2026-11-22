/* ===================== QUIZ 2 PREVIOUS-YEAR QUESTIONS (Weeks 5–8) =====================
   Original Quiz 2 items from the supplied papers (folder "quiz 2 lecture notes and pyqs"):
   ms4023 2024 T2, 2024 T3, 2025 T2, 2025 T3, 2026 T2 — game-theory section only.
   Stems/options are transcribed verbatim from the text layer; tables and figures (images in the paper)
   were transcribed from the rendered pages. Official keys = green ticks (MCQ) / "Possible Answers" (SA).
   Every key was re-derived independently below. Nothing generated is labelled PYQ. */
const PQ2 = (paper, qno, marks, otype, o) => Q(Object.assign({ src: 'PYQ', key: 'official', paper: 'Q2 ' + paper, qno, marks, otype,
  id: 'Q2-' + paper.replace(' ', '') + '-' + qno }, o));
const fam2 = re => QUESTIONS.filter(q => q.src === 'PYQ' && /^Q2 /.test(q.paper) && re(q)).map(q => q.id);
const TBL = 'The table/figure is an image in the paper; transcribed from the rendered page.';

/* ---------- Week 5: finitely repeated PD ---------- */
const PD_STD = M.mat({ rows: ['Cooperate', 'Defect'], cols: ['Cooperate', 'Defect'], cells: [['2, 2', '0, 3'], ['3, 0', '1, 1']], cap: 'Table shown as an image in the paper.' });
const PD_26 = M.mat({ rows: ['Cooperate', 'Defect'], cols: ['Cooperate', 'Defect'], cells: [['4,4', '1,5'], ['5,1', '3,3']], rp: 'Player 2', cp: 'Player 1', cap: 'Table shown as an image in the paper (player 2 on rows).' });
const PD_CTX = t => R`<p>Consider the following prisoners’ dilemma game and answer the given subquestions</p>${t}`;
const PD_LAST = ['In the last period Cooperate is a dominant strategy irrespective of history of the game', 'In the last period Defect is a dominant strategy irrespective of history of the game', 'In the last period Cooperate is a dominant strategy for a particular game history', 'In the last period Defect is a dominant strategy for a particular game history'];
const pdCommon = { week: 5, cs: ['rep-finite', 'pd'], cat: 'Repeated games', keyNote: TBL };
function pdPair(paper, q1, m1, q2, m2, t, lastOpts) {
  PQ2(paper, q1, m1, 'MCQ', Object.assign({}, pdCommon, { diff: 'Easy', type: 'mcq', ctx: PD_CTX(t), stem: 'Unique NE of this game is',
    opts: paper === '2026 T2' ? ['(Defect, Defect )', '(Cooperate, Cooperate )', 'Both', 'None'] : paper === '2024 T2' ? ['(Defect, Defect)', '(Cooperate, Cooperate)', '(Defect, Defect) and (Cooperate, Cooperate)', 'None of these'] : ['(Defect, Defect)', '(Cooperate, Cooperate)', 'Both (Defect, Defect) & (Cooperate, Cooperate)', 'None of these'], ans: 0,
    sol: R`<p>Defect strictly dominates Cooperate for each player (against Cooperate: temptation > reward; against Defect: punishment > sucker). Both play Defect ⇒ the unique NE is (Defect, Defect).</p>`,
    why: ['Correct — mutual best responses; strict dominance makes it unique.', 'Each player gains by switching to Defect.', '(Cooperate, Cooperate) is not an NE.', 'An NE exists.'] }));
  PQ2(paper, q2, m2, 'MCQ', Object.assign({}, pdCommon, { diff: 'Moderate', type: 'mcq', ctx: PD_CTX(t), stem: 'Suppose, this game is repeatedly played finite times', opts: lastOpts, ans: 1,
    sol: R`<p>The last period has no future, so it is the one-shot PD. Defect strictly dominates there <b>whatever happened before</b> — history cannot change last-period payoffs. Backward induction then gives Defect in every period.</p>`,
    trap: R`<p>“…for a particular game history” sounds sophisticated; it is wrong because last-period payoffs do not depend on history.</p>`,
    why: ['Cooperate is dominated.', 'Correct.', 'Cooperate is never dominant here.', 'Defect is dominant for every history, not just one.'] }));
}
pdPair('2024 T2', 237, 1, 238, 1, PD_STD, PD_LAST.map(s => s.replace('In the last', 'In the Last').replace('In the Last period', 'In the Last Period')));
pdPair('2025 T3', 338, 1, 339, 2, PD_STD, PD_LAST.map(s => s.replace('In the last period', 'In the Last Period')));
pdPair('2026 T2', 2, 1, 3, 1, PD_26, PD_LAST);
const PD26_STEM = v => R`Suppose, this game is repeatedly played for 2 times and in the first period, if both players choose their dominant strategy. Derive the payoff matrix for second period and find out the value of following unknowns that represent payoff at the end of second period: ${v}= ____________`;
const PD26_SOL = R`<p>Period 1 = (Defect, Defect) = (3, 3). Payoff at the end of period 2 = 3 + stage payoff in every cell:</p>${M.mat({ rows: ['Cooperate', 'Defect'], cols: ['Cooperate', 'Defect'], cells: [['j,k = 7,7', 'l,m = 4,8'], ['p,q = 8,4', 'r,s = 6,6']], rp: 'Player 2', cp: 'Player 1' })}`;
const PD26_CTX = PD_CTX(PD_26) + M.mat({ rows: ['Cooperate', 'Defect'], cols: ['Cooperate', 'Defect'], cells: [['j,k', 'l,m'], ['p,q', 'r,s']], rp: 'Player 2', cp: 'Player 1', cap: 'Second-period table (image in the paper).' });
[[4, 'j', 7], [5, 'l', 4], [6, 'm', 8], [7, 'r', 6]].forEach(([qn, v, a]) => PQ2('2026 T2', qn, 0.5, 'SA (numeric)', Object.assign({}, pdCommon, { diff: 'Moderate', type: 'num', ctx: PD26_CTX, stem: PD26_STEM(v), ans: a, sol: PD26_SOL + R`<p>${v} = <b>${a}</b>.</p>`, trap: R`<p>Adding 3 only to the (Defect, Defect) cell, or adding the period-1 payoff of the <em>other</em> player.</p>` })));

/* ---------- Week 5: ESS ---------- */
const SF = (a) => M.mat({ rows: ['Slow', 'Fast'], cols: ['Slow', 'Fast'], cells: a, cap: 'Matrix shown as an image in the paper.' });
const SF26 = SF([['4,4', '2,1'], ['1,2', '5,5']]), SF25 = SF([['6,6', '0,2'], ['2,0', '1,1']]);
const essCommon = { week: 5, cs: ['ess', 'egt-sym'], cat: 'Evolutionary games', keyNote: TBL };
function sfPair(paper, q1, q2, mtx, oNE, oESS) {
  const ctx = R`<p>Consider the following game matrix:</p>${mtx}`;
  const s = mtx === SF26 ? ['vs Slow: Slow 4 > Fast 1', 'vs Fast: Fast 5 > Slow 2'] : ['vs Slow: Slow 6 > Fast 2', 'vs Fast: Fast 1 > Slow 0'];
  PQ2(paper, q1, 1, 'MCQ', Object.assign({}, essCommon, { diff: 'Easy', type: 'mcq', ctx, stem: paper === '2025 T2' ? 'Choose the correct alternative(s)' : 'Choose the correct alternative', opts: oNE, ans: 0,
    sol: R`<p>Best responses: ${s[0]}; ${s[1]}. So (Slow, Slow) and (Fast, Fast) are NE. At (Slow, Fast) the Slow player would switch to Fast ⇒ not an NE.</p>`,
    why: ['Correct.', 'Not mutual best responses.', '(Slow, Fast) is not an NE.', '(Slow, Slow) is an NE.'] }));
  PQ2(paper, q2, 1, 'MCQ', Object.assign({}, essCommon, { diff: 'Moderate', type: 'mcq', ctx, stem: paper === '2025 T2' ? 'ESS in this game is (are)' : 'ESS in this game is', opts: oESS, ans: 2,
    sol: R`<p>Both diagonal NE are <b>strict</b> (${s[0]}; ${s[1]}). A strict symmetric NE satisfies the first ESS condition $u(S,S)>u(T,S)$. Hence both Slow and Fast are ESS.</p>`,
    trap: R`<p>Picking only the Pareto-better strategy. Stability is about invasion, not efficiency.</p>`,
    why: ['Fast is also ESS.', 'Slow is also ESS.', 'Correct.', 'Both strict NE are ESS.'] }));
}
sfPair('2026 T2', 18, 19, SF26, ['(Slow, Slow) is an NE', '(Slow, Fast) is an NE', 'Both', 'None'], ['Slow', 'Fast', 'Both', 'None']);
sfPair('2025 T3', 322, 323, SF25, ['(Slow, Slow) is an NE', '(Slow, Fast) is an NE', 'Both (Slow, Slow) is an NE & (Slow, Fast) is an NE', 'None of these'], ['Slow', 'Fast', 'Both Slow & Fast', 'None of these']);
sfPair('2025 T2', 131, 132, SF25, ['(Slow, Slow) is an NE', '(Slow, Fast) is an NE', 'Both (Slow, Slow) is an NE & (Slow, Fast) is an NE', 'None'], ['Slow', 'Fast', 'Both Slow & Fast', 'None']);
const XY_CTX = R`<p>Consider the following strategic games and answer the given subquestions.</p><p><i>Table 1: Game 1</i></p>${M.mat({ rows: ['X', 'Y'], cols: ['X', 'Y'], cells: [['3, 3', '0, 0'], ['0, 0', '0, 0']] })}<p><i>Table 2: Game 2</i></p>${M.mat({ rows: ['X', 'Y'], cols: ['X', 'Y'], cells: [['3, 3', '0, 0'], ['0, 0', '2, 2']] })}`;
const XY_O = ['(X, X)', '(Y, Y)', '(X, X) and (Y,Y)', 'None of these'], XY_E = ['X', 'Y', 'X and Y', 'None of these'];
PQ2('2024 T2', 248, 1, 'MCQ', Object.assign({}, essCommon, { diff: 'Moderate', type: 'mcq', ctx: XY_CTX, stem: 'NE of the Game 1 is (are)', opts: XY_O, ans: 2,
  sol: R`<p>(X,X): 3 > 0 for each ⇒ NE (strict). (Y,Y): against Y, X and Y both give 0 ⇒ Y is a (weak) best response ⇒ NE. Both are NE.</p>`, trap: R`<p>Missing the weak NE (Y,Y) because it pays 0.</p>`, why: ['(Y,Y) is also an NE (weak).', '(X,X) is also an NE.', 'Correct.', 'Two NE exist.'] }));
PQ2('2024 T2', 249, 1, 'MCQ', Object.assign({}, essCommon, { diff: 'Easy', type: 'mcq', ctx: XY_CTX, stem: 'NE of the Game 2 is (are)', opts: XY_O, ans: 2,
  sol: R`<p>(X,X): 3 > 0; (Y,Y): 2 > 0. Both strict NE.</p>`, why: ['Also (Y,Y).', 'Also (X,X).', 'Correct.', 'Two NE exist.'] }));
PQ2('2024 T2', 250, 1, 'MCQ', Object.assign({}, essCommon, { diff: 'Difficult', type: 'mcq', ctx: XY_CTX, stem: 'Evolutionary Stable Strategy (ESS) in Game 1 is (are)', opts: XY_E, ans: 0,
  sol: R`<ol><li>X: $u(X,X)=3>u(Y,X)=0$ ⇒ ESS (first condition).</li><li>Y: $u(Y,Y)=0=u(X,Y)$ — a tie, so check the second condition: need $u(Y,X)>u(X,X)$, i.e. $0>3$ ✗. Y is not an ESS.</li></ol><p>Answer: <b>X</b> only.</p>`,
  trap: R`<p>“(Y,Y) is an NE, so Y is an ESS” — the converse of ESS ⇒ NE is false.</p>`, why: ['Correct.', 'Y fails the second condition.', 'Only X.', 'X is an ESS.'] }));
PQ2('2024 T2', 251, 1, 'MCQ', Object.assign({}, essCommon, { diff: 'Moderate', type: 'mcq', ctx: XY_CTX, stem: 'Evolutionary Stable Strategy (ESS) in Game 2 is (are)', opts: XY_E, ans: 2,
  sol: R`<p>Both NE strict (3 > 0, 2 > 0) ⇒ both X and Y are ESS.</p>`, why: ['Y also.', 'X also.', 'Correct.', 'Both are ESS.'] }));

/* ---------- Week 5: grim trigger 3×3 (2026 T2) ---------- */
const GT_CTX = R`<p>Grim Trigger: Consider the infinitely repeated game with discount factor δ<1 of the following variant of the Prisoner’s Dilemma:</p>${M.mat({ rows: ['T', 'M', 'B'], cols: ['L', 'C', 'R'], cells: [['6, 6', '−1, 7', '−2, 8'], ['7, −1', '4, 4', '−1, 5'], ['8, −2', '5, −1', '0, 0']], cap: 'Matrix shown as an image in the paper.' })}`;
const gtCommon = { week: 5, cs: ['grim', 'discount'], cat: 'Repeated games', keyNote: TBL, ctx: GT_CTX };
PQ2('2026 T2', 30, 1, 'MCQ', Object.assign({}, gtCommon, { cs: ['grim', 'nash'], diff: 'Easy', type: 'mcq', stem: 'Unique NE of this game is', opts: ['(T,L)', '(B,R)', '(M,C)', 'None'], ans: 1,
  sol: R`<p>B strictly dominates T and M for player 1 (8 > 7 > 6; 5 > 4 > −1; 0 > −1 > −2); by symmetry R dominates for player 2. Unique NE (B, R) with (0, 0).</p>`, why: ['T is dominated.', 'Correct.', 'Each would switch to B / R.', 'An NE exists.'] }));
PQ2('2026 T2', 31, 1, 'MCQ', Object.assign({}, gtCommon, { diff: 'Moderate', type: 'mcq', stem: 'For which values of the discount factor δ can the players support the pair of actions (M,C) played in every period?', opts: ['(δ ≥ 1/5)', '(δ ≥ 1/3)', '(δ ≥ 3/7)', '(δ ≥ 1/2)'], ans: 0,
  sol: R`<p>Cooperate: $\frac{4}{1-\delta}$. Best deviation against C is B (5), then (B,R) forever (0): $5+\frac{\delta\cdot0}{1-\delta}=5$. Need $\frac4{1-\delta}\ge5$ ⇒ $4\ge5-5\delta$ ⇒ $\delta\ge\frac15$. (Formula $\frac{T-R}{T-P}=\frac{5-4}{5-0}$.)</p>`,
  trap: R`<p>Using T (−1) or the payoff 7 of the other player as the temptation.</p>`, why: ['Correct.', 'Wrong temptation.', 'Wrong numbers.', 'Lecture PD value.'] }));
PQ2('2026 T2', 32, 1, 'MCQ', Object.assign({}, gtCommon, { diff: 'Moderate', type: 'mcq', stem: 'For which values of the discount factor δ can the players support the pair of actions (T,L) played in every period?', opts: ['(δ ≥ 1/7)', '(δ ≥ 0)', '(δ ≥ 1/4)', '(δ ≥ 1/2)'], ans: 2,
  sol: R`<p>$\frac6{1-\delta}\ge8$ (best deviation vs L is B = 8; punishment 0) ⇒ $6\ge8-8\delta$ ⇒ $\delta\ge\frac14$.</p>`,
  trap: R`<p>Using M (7) as the deviation gives $\frac{7-6}{7}=\frac17$ — a decoy. The best deviation is B.</p>`, why: ['Uses deviation M (not the best).', 'Deviation is profitable at δ = 0.', 'Correct.', 'Wrong.'] }));

/* ---------- Week 5: campaign game (2025 T2, 2024 T3) ---------- */
const CAMP = R`<p>Each one of two political parties can choose to buy time on commercial radio shows to broadcast negative ad campaigns against their rival. These choices are made simultaneously. Due to government regulation, it is forbidden to buy more than 2 hours of negative campaign time, so that each party cannot choose an amount of negative campaigning above 2 hours. Given a pair of choices $(a_1,a_2)$, the payoff of party $i$ is given by the following function: $v_i(a_1,a_2)=a_i-2a_j+a_ia_j-(a_i)^2$. Write the normal form representation of this game and answer the given sub-questions.</p>`;
const campCommon = { week: 5, cs: ['grim', 'continuous-ne'], cat: 'Repeated games', ctx: CAMP };
const CAMP_BR = R`<p>$\frac{\partial v_i}{\partial a_i}=1+a_j-2a_i=0$ ⇒ $BR_i(a_j)=\frac{1+a_j}{2}$ (second derivative −2 < 0, a maximum).</p>`;
const AO = ['1.5', '1', '1.25', '0'], PO = ['-1.5', '1', '-1', '0'];
PQ2('2025 T2', 123, 1, 'MCQ', Object.assign({}, campCommon, { cs: ['continuous-ne'], diff: 'Easy', type: 'mcq', stem: 'If player 1 chooses 2 hours as his action, the best response of player 2 will be', opts: AO, ans: 0, sol: CAMP_BR + R`<p>$BR(2)=3/2=1.5$.</p>`, why: ['Correct.', 'That is the NE level.', 'That is BR(1.5).', 'BR is never 0 here.'] }));
PQ2('2024 T3', 301, 1, 'MCQ', Object.assign({}, campCommon, { cs: ['continuous-ne'], diff: 'Easy', type: 'mcq', stem: 'If player 1 chooses 1.5 hour as his action, the best response of player 2 will be', opts: AO, ans: 2, sol: CAMP_BR + R`<p>$BR(1.5)=2.5/2=1.25$.</p>`, why: ['BR(2).', 'NE level.', 'Correct.', 'No.'] }));
[['2025 T2', 124, 'How much negative campaign time will each player choose under a symmetric and unique Nash equilibrium?'], ['2024 T3', 302, 'How much negative campaign time each player will choose under a symmetric and unique Nash equilibrium?']].forEach(([p, q, st]) =>
  PQ2(p, q, 1, 'MCQ', Object.assign({}, campCommon, { cs: ['continuous-ne'], diff: 'Moderate', type: 'mcq', stem: st, opts: AO, ans: 1, sol: CAMP_BR + R`<p>Symmetric: $a=\frac{1+a}{2}$ ⇒ $a=1$ (inside [0, 2]).</p>`, why: ['BR(2).', 'Correct.', 'BR(1.5).', 'That is the cooperative level.'] })));
[['2025 T2', 125], ['2024 T3', 303]].forEach(([p, q]) => PQ2(p, q, 1, 'MCQ', Object.assign({}, campCommon, { cs: ['continuous-ne'], diff: 'Moderate', type: 'mcq', stem: 'Equilibrium payoff of each player will be', opts: PO, ans: 2, sol: R`<p>$v=1-2+1-1=-1$.</p>`, why: ['Arithmetic slip.', 'Sign error.', 'Correct.', 'That is the cooperative payoff.'] })));
['126:a1', '127:a2'].forEach(s => { const [q, v] = s.split(':'); PQ2('2025 T2', +q, 1, 'SA (numeric)', Object.assign({}, campCommon, { diff: 'Moderate', type: 'num', stem: R`If the parties could sign a binding agreement on how much to campaign, what levels would they choose? $${v[0]}_${v[1]}$ = _____________`, ans: 0,
  sol: R`<p>Joint payoff $v_1+v_2=(a_1+a_2)-2(a_1+a_2)+2a_1a_2-a_1^2-a_2^2=-(a_1+a_2)-(a_1-a_2)^2$. Maximised at $a_1=a_2=0$ (joint payoff 0). Negative campaigning only destroys value.</p>` })); });
[['2025 T2', 128, 'Now assume that this game is repeated infinitely and the parties cooperate and sign a binding agreement on how much to campaign. What will be the payoff of each player in each stage game if they stick to this agreement'], ['2024 T3', 304, 'Now assume that this game is repeated infinitely. If the parties cooperate and sign a binding agreement on how much to campaign, they choose a1 = a2 = 0. What will be the payoff of each player in each stage game if they stick to this agreement']].forEach(([p, q, st]) =>
  PQ2(p, q, 1, 'MCQ', Object.assign({}, campCommon, { diff: 'Easy', type: 'mcq', stem: st, opts: PO, ans: 3, sol: R`<p>$v_i(0,0)=0$.</p>`, why: ['No.', 'No.', 'That is the NE payoff.', 'Correct.'] })));
const DEV_SOL = R`<p>Rival keeps $a_j=0$: $BR(0)=\frac12$. Payoff $\frac12-0+0-\frac14=\frac14$.</p>`;
PQ2('2024 T3', 305, 2, 'MCQ', Object.assign({}, campCommon, { diff: 'Moderate', type: 'mcq', keyNote: 'The question sentence is an image in the paper: “What should be the level of campaign a player should choose if wants to deviate from the agreement to get the payoff of 1/4”.', stem: R`Now assume that this game is repeated infinitely. If the parties cooperate and sign a binding agreement on how much to campaign, they choose a1 = a2 = 0. What should be the level of campaign a player should choose if wants to deviate from the agreement to get the payoff of $\frac14$`, opts: ['1', '1/2', '1/3', '1/4'], ans: 1, sol: DEV_SOL, why: ['Payoff 1 − 1 = 0.', 'Correct.', 'Payoff 1/3 − 1/9 = 2/9.', 'Payoff 1/4 − 1/16 = 3/16.'] }));
PQ2('2025 T2', 129, 1, 'MCQ', Object.assign({}, campCommon, { diff: 'Moderate', type: 'mcq', keyNote: 'The question sentence is an image and the options are fraction glyphs lost in the text layer; both transcribed from the rendered page (options 1, ½, ⅓, ¼; green tick on ½).', stem: R`Now assume that this game is repeated infinitely and the parties cooperate and sign a binding agreement on how much to campaign according to the Q8 & Q9. What should be the level of campaign a player should choose if wants to deviate from the agreement to get the payoff of $\frac14$`, opts: ['1', '1/2', '1/3', '1/4'], ans: 1, sol: DEV_SOL, why: ['Payoff 0.', 'Correct.', 'Payoff 2/9.', 'Payoff 3/16.'] }));
const DELTA_SOL = R`<p>Grim trigger: cooperate $\frac{0}{1-\delta}=0$; deviate $\frac14+\frac{\delta(-1)}{1-\delta}$. Agreement holds iff $0\ge\frac14(1-\delta)-\delta$ ⇔ $\delta\ge\frac15$ (formula $\frac{T-R}{T-P}=\frac{1/4-0}{1/4+1}$). So it can <b>not</b> be supported for $\delta<\frac15$; the key writes this as $\delta\le\frac15$ (at exactly 1/5 a player is indifferent).</p>`;
[['2024 T3', 306, 2, 'Now assume that this game is repeated infinitely. If the parties cooperate and sign a binding agreement on how much to campaign, they choose a1 = a2 = 0.'], ['2025 T2', 130, 1, 'Now assume that this game is repeated infinitely and the parties cooperate and sign a binding agreement on how much to campaign according to the Q8 & Q9.']].forEach(([p, q, mk, st]) =>
  PQ2(p, q, mk, 'MCQ', Object.assign({}, campCommon, { diff: 'Difficult', type: 'mcq', keyNote: 'The question sentence and options are images in the paper; transcribed from the rendered page.', stem: st + R` For which discount factors $\delta\in(0,1)$ can this agreement not be supported as a subgame perfect equilibrium of the infinitely repeated game?`, opts: ['δ ≥ 1/5', 'δ ≤ 1/5', 'δ ≥ 1/3', 'δ ≤ 1/3'], ans: 1, sol: DELTA_SOL,
    trap: R`<p>“NOT be supported” flips the answer: δ ≥ 1/5 is where it <em>is</em> supported.</p>`, why: ['That is where it IS supported.', 'Correct (official key).', 'Wrong threshold.', 'Wrong threshold.'] })));

/* ---------- Week 5 variations (NEW, harder than the paper) ---------- */
VQ({ id: 'V2-pd-last', week: 5, cs: ['rep-finite'], diff: 'Difficult', cat: 'Repeated games', type: 'mcq', stem: R`Variation (NEW): stage game U (5,5) (0,6); D (6,0) (1,1) is played 3 times (known). Choose the INCORRECT statement.`, opts: ['There are 21 subgames', 'In period 3, D is dominant whatever the history', 'Playing (U,U) in period 1 can be part of an SPE because period 3 can punish defection', 'The SPE total payoff is (3, 3)'], ans: 2, sol: R`<p>Unique stage NE ⇒ no future punishment is credible ⇒ (D,D) every period, total 3. Subgames $1+4+16=21$.</p>`, why: ['True.', 'True.', 'Incorrect — the answer.', 'True.'] }, fam2(q => q.cs[0] === 'rep-finite'));
VQ({ id: 'V2-pd-cells', week: 5, cs: ['rep-finite'], diff: 'Moderate', cat: 'Repeated games', type: 'num', stem: R`Variation (NEW): 2026-T2 PD but played 3 times, both defect in periods 1 and 2. Payoff to player 1 at the end of period 3 in the cell (P2 Cooperate, P1 Defect)?`, ans: 11, sol: R`<p>Two periods of (3,3) ⇒ +6 to every cell; stage (1,5) ⇒ player 1 gets 5 + 6 = 11.</p>` }, fam2(q => q.cs[0] === 'rep-finite' && q.type === 'num'));
VQ({ id: 'V2-ess-weak', week: 5, cs: ['ess'], diff: 'Difficult', cat: 'Evolutionary games', type: 'mcq', stem: R`Variation (NEW): (X,X) 2,2; (X,Y) 1,2; (Y,X) 2,1; (Y,Y) 3,3. ESS?`, opts: ['X only', 'Y only', 'X and Y', 'None'], ans: 1, sol: R`<p>Y: $u(Y,Y)=3>u(X,Y)=1$ ⇒ strict ⇒ ESS. X: $u(X,X)=2=u(Y,X)$ — a tie, so test condition 2: need $u(X,Y)>u(Y,Y)$, i.e. $1>3$ ✗. X is a weak NE but not an ESS. <b>Y only</b>.</p>`, why: ['X fails.', 'Correct.', 'X fails the second condition.', 'Y is strict.'] }, fam2(q => q.cs[0] === 'ess'));
VQ({ id: 'V2-ess-sf', week: 5, cs: ['ess'], diff: 'Moderate', cat: 'Evolutionary games', type: 'mcq', stem: R`Variation (NEW): Slow/Fast with (Slow,Slow) 3,3; (Slow,Fast) 1,4; (Fast,Slow) 4,1; (Fast,Fast) 2,2. ESS?`, opts: ['Slow', 'Fast', 'Both', 'None'], ans: 1, sol: R`<p>A PD: Fast strictly dominant ⇒ (Fast,Fast) strict NE ⇒ Fast ESS; Slow not an NE (4 > 3).</p>`, why: ['Slow is invaded.', 'Correct.', 'Slow not NE.', 'Fast is ESS.'] }, fam2(q => q.cs[0] === 'ess'));
VQ({ id: 'V2-grim3', week: 5, cs: ['grim'], diff: 'Difficult', cat: 'Repeated games', type: 'num', stem: R`Variation (NEW): the 2026-T2 3×3 grim-trigger game, except that cell (B,L) now pays (10, −2) and, by symmetry, (T,R) pays (−2, 10). Punishment is (B,R) forever. Minimum δ to sustain (T,L)?`, ans: 0.4, sol: R`<p>Best deviation vs L now 10: $(10-6)/(10-0)=0.4$.</p>` }, fam2(q => q.cs[0] === 'grim' && q.paper === 'Q2 2026 T2'));
VQ({ id: 'V2-camp', week: 5, cs: ['grim'], diff: 'Advanced', cat: 'Repeated games', type: 'num', stem: R`Variation (NEW): campaign game $v_i=a_i-3a_j+a_ia_j-a_i^2$, $a_i\in[0,3]$. Agreement $a_1=a_2=0$ with grim trigger reverting to the stage NE. Minimum δ?`, ans: 1 / 9, tol: 0.002, sol: R`<p>BR $=(1+a_j)/2$ (unchanged); NE $a=1$, payoff $1-3+1-1=-2$. Deviation vs 0: $a=1/2$, payoff 1/4. $\delta^*=\frac{T-R}{T-P}=\frac{1/4-0}{1/4+2}=\frac19\approx0.111$. A harsher punishment lowers the patience needed.</p>`, ansText: '1/9' }, fam2(q => q.ctx === CAMP));

/* ---------- Week 6: Bayesian BoS blocks ---------- */
const BOS_TXT = (pm, pa, name) => R`<p>(Bayesian Game) Consider a variant of the situation modelled by ${name || 'Battle of Sexes (BoS)'} (as discussed in lectures) in which player 1 is unsure whether player 2 prefers to go out with her or prefers to avoid her, whereas player 2, as before, knows player 1’s preferences. Specifically, suppose player 1 thinks that with probability ${pm} player 2 wants to go out with her, and with probability ${pa} player 2 wants to avoid her. The situation is depicted in the following matrix of a static game with incomplete information:</p>`;
const BOS_TAIL = ETAB(['B', 'S'], ['(B, B)', '(B, S)', '(S, B)', '(S, S)'], [['a', 'b', 'c', 'd'], ['p', 'q', 'r', 't']], 'Player 1 (rows) vs Player 2 (both types) — image in the paper.');
const BOS_MID = R`<p>With the help of this game matrix, we may come up with the following table depicting expected payoff of player 1 corresponding to different actions of both types of player 2.</p>`;
const MEET26 = [['1,2', '0,0'], ['0,0', '2,1']], AVOID26 = [['1,0', '0,1'], ['0,2', '2,0']];
const BOS_CTX = {
  '2024 T2': BOS_TXT('1/2', '1/2') + BAYES2([{ p: '½', lab: '2 wishes to meet 1', cells: BOS_MEET }, { p: '½', lab: '2 wishes to avoid 1', cells: BOS_AVOID }]) + BOS_MID + BOS_TAIL,
  '2024 T3': BOS_TXT('1/3', '2/3') + BAYES2([{ p: '1/3', lab: '2 wishes to meet 1', cells: BOS_MEET }, { p: '2/3', lab: '2 wishes to avoid 1', cells: BOS_AVOID }]) + BOS_MID + BOS_TAIL,
  '2025 T3': BOS_TXT('1/2', '1/2') + BAYES2([{ p: '½', lab: '2 wishes to meet 1', cells: BOS_MEET }, { p: '½', lab: '2 wishes to avoid 1', cells: BOS_AVOID }]) + BOS_MID + BOS_TAIL,
  '2026 T2': BOS_TXT('1/2', '1/2', 'Battle of sexes (BOS)') + BAYES2([{ p: '1/2', lab: '2 wishes to meet 1', cells: MEET26 }, { p: '1/2', lab: '2 wishes to avoid 1', cells: AVOID26 }]) + BOS_MID + BOS_TAIL + R`<p>Based on the above data, answer the given subquestions.</p>`
};
/* P1 payoff: hiB at B–B, hiS at S–S; pm = P(meet). */
const bosVals = (pm, hiB, hiS) => ({ a: hiB, b: pm * hiB, c: (1 - pm) * hiB, d: 0, p: 0, q: (1 - pm) * hiS, r: pm * hiS, t: hiS });
const BOS_SOLTXT = { a: 'P2 plays B as both types ⇒ B always meets', b: 'B meets only the meet type (who plays B)', c: 'B meets only the avoid type (who plays B)', d: 'nobody plays B ⇒ 0', p: 'S never meets ⇒ 0', q: 'S meets only the avoid type (who plays S)', r: 'S meets only the meet type (who plays S)', t: 'both types play S ⇒ S always meets' };
const fmt = x => Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)) : Math.abs(x * 3 - Math.round(x * 3)) < 1e-9 ? `${Math.round(x * 3)}/3` : String(+x.toFixed(2));
function bosSA(paper, q0, pm, hiB, hiS, stemF, ranges) {
  const V = bosVals(pm, hiB, hiS);
  ['a', 'b', 'c', 'd', 'p', 'q', 'r', 't'].forEach((k, i) => {
    const rg = ranges && ranges[k];
    PQ2(paper, q0 + i, 0.5, 'SA (numeric)', { week: 6, cs: ['bne', 'incomplete'], diff: k === 'a' || k === 'd' || k === 'p' || k === 't' ? 'Easy' : 'Moderate', cat: 'Bayesian games', type: 'num', ctx: BOS_CTX[paper], keyNote: TBL + (rg ? ` Official answer is a range (${rg[0]} to ${rg[1]}).` : ''),
      stem: stemF(k), ans: rg ? (rg[0] + rg[1]) / 2 : V[k], tol: rg ? (rg[1] - rg[0]) / 2 + 1e-9 : 0.005, ansText: rg ? `${fmt(V[k])} (accepted ${rg[0]}–${rg[1]})` : fmt(V[k]),
      sol: R`<p>P1 earns ${hiB} when both are at B and ${hiS} when both are at S (in both tables); otherwise 0. P(meet type) = ${fmt(pm)}.</p><p>${k} : ${BOS_SOLTXT[k]} ⇒ ${k} = <b>${fmt(V[k])}</b>.</p>${ETAB(['B', 'S'], ['(B,B)', '(B,S)', '(S,B)', '(S,S)'], [[V.a, V.b, V.c, V.d].map(fmt), [V.p, V.q, V.r, V.t].map(fmt)])}`,
      trap: R`<p>Swapping $b$ and $c$: in column (B,S) only the <b>meet</b> type plays B.</p>` });
  });
}
const BNE_SOL = (pm, hiB, hiS) => { const V = bosVals(pm, hiB, hiS); return R`<ol><li>If P1 plays B: meet type plays B, avoid type plays S ⇒ (B,S). P1 compares $b=${fmt(V.b)}$ (B) with $q=${fmt(V.q)}$ (S) ⇒ ${V.b >= V.q ? 'B ✓ — a BNE' : 'S, so B is not a best reply ✗'}.</li><li>If P1 plays S: meet type S, avoid type B ⇒ (S,B). P1 compares $c=${fmt(V.c)}$ (B) with $r=${fmt(V.r)}$ (S) ⇒ ${V.r >= V.c ? 'S ✓ — a BNE' : 'B, so S is not a best reply ✗'}.</li></ol>`; };
const st24T2 = k => R`Find out the value of ${k} = ………….` + (['b', 'c', 'q', 'r'].includes(k) ? R` NOTE: Enter your answer in one decimal place.` : '');
const stStd = k => R`Find out the value of ${k} = ___________`;
const st26 = k => R`Find out the value of following unknown: ${k} = __________`;
bosSA('2024 T2', 239, 0.5, 3, 1, st24T2);
PQ2('2024 T2', 247, 1, 'MCQ', { week: 6, cs: ['bne'], diff: 'Moderate', cat: 'Bayesian games', type: 'mcq', ctx: BOS_CTX['2024 T2'], keyNote: TBL, stem: 'What is the Bayesian Nash equilibrium in this game?', opts: ['(S, (S, B))', '(B, (B, S))', '(S, (B, S))', '(B, (B, B))'], ans: 1, sol: BNE_SOL(0.5, 3, 1), why: ['P1 would switch to B (1.5 > 0.5).', 'Correct.', 'Against (B,S) P1 prefers B.', 'The avoid type would not play B against B.'] });
bosSA('2024 T3', 311, 1 / 3, 3, 1, stStd, { q: [0.66, 0.68], r: [0.33, 0.34] });
bosSA('2025 T3', 328, 0.5, 3, 1, stStd);
PQ2('2025 T3', 336, 2, 'MCQ', { week: 6, cs: ['bne'], diff: 'Moderate', cat: 'Bayesian games', type: 'mcq', ctx: BOS_CTX['2025 T3'], keyNote: TBL, stem: 'What is the Bayesian Nash equilibrium Strategy of player 1 in this game?', opts: ['B', 'S', 'Either of the two', 'None of the two'], ans: 0, sol: BNE_SOL(0.5, 3, 1), why: ['Correct.', 'S is not a best reply in any equilibrium.', 'Only B works.', 'A pure BNE exists.'] });
PQ2('2025 T3', 337, 2, 'MCQ', { week: 6, cs: ['bne'], diff: 'Moderate', cat: 'Bayesian games', type: 'mcq', ctx: BOS_CTX['2025 T3'], keyNote: TBL, stem: 'What is the Bayesian Nash equilibrium Strategy of both types of player 2 in this game?', opts: ['(S, B)', '(B, S)', '(S, S)', '(B, B)'], ans: 1, sol: BNE_SOL(0.5, 3, 1) + R`<p>Given P1 plays B: meet type B, avoid type S.</p>`, why: ['Replies to S, not to B.', 'Correct.', 'Meet type wants B.', 'Avoid type wants S.'] });
bosSA('2026 T2', 8, 0.5, 1, 2, st26);
PQ2('2026 T2', 16, 1, 'MCQ', { week: 6, cs: ['bne'], diff: 'Moderate', cat: 'Bayesian games', type: 'mcq', ctx: BOS_CTX['2026 T2'], keyNote: TBL, stem: 'What is the Bayesian Nash equilibrium Strategy of player 1 in this game?', opts: ['B', 'S', 'Either of the two', 'None'], ans: 1, sol: BNE_SOL(0.5, 1, 2), trap: R`<p>Copying the 2024/25 answer (B). Here P1 prefers S–S (2 > 1), which flips the BNE.</p>`, why: ['B is not a best reply (0.5 < 1).', 'Correct.', 'Only S.', 'A pure BNE exists.'] });
PQ2('2026 T2', 17, 1, 'MCQ', { week: 6, cs: ['bne'], diff: 'Moderate', cat: 'Bayesian games', type: 'mcq', ctx: BOS_CTX['2026 T2'], keyNote: TBL, stem: 'What is the Bayesian Nash equilibrium Strategy of both types of player 2 in this game?', opts: ['(B,S)', '(B,B)', '(S,B)', '(S,S)'], ans: 2, sol: BNE_SOL(0.5, 1, 2) + R`<p>Given P1 plays S: meet type S (1 > 0), avoid type B (2 > 0) ⇒ (S,B).</p>`, why: ['Replies to B.', 'Meet type wants S.', 'Correct.', 'Avoid type wants B.'] });

/* ---------- Week 6: θ game (2025 T2) ---------- */
const TH_CTX = R`<p>(Bayesian Game) Consider a two-player game in which the payoffs, which depend on θ, and actions are as in the following table:</p>${BAYES2([{ p: '½', lab: 'θ = 0', cells: [['1, −1', '−1, 1'], ['−1, 1', '1, −1']] }, { p: '½', lab: 'θ = 1', cells: [['1, 1', '−1, −1'], ['−1, 1', '1, −1']] }], { rows: ['U', 'D'], cols: ['L', 'R'] })}<p>Where Pr(θ = 0) = Pr(θ = 1) = 1/2. Player 2 knows exactly what value θ has, whereas player 1 doesn’t know.</p><p>Based on the above data, answer the given subquestions.</p>`;
const TH_SOL = R`<ol><li>θ = 1 type: L gives 1 vs R −1 (against U) and 1 vs −1 (against D) ⇒ <b>L strictly dominant</b>.</li><li>θ = 0 type (matching pennies for P2): best reply to U is R, to D is L.</li><li>Guess P1 = U ⇒ P2 plays (R if θ=0, L if θ=1). P1: U ⇒ ½(−1)+½(1) = 0; D ⇒ ½(1)+½(−1) = 0. U is a (weak) best reply ✓.</li><li>Guess P1 = D ⇒ (L, L). P1: U ⇒ 1 > D ⇒ −1 ✗.</li></ol><p>Pure BNE: <b>P1 U; θ=0 type R; θ=1 type L</b>.</p>`;
const thC = { week: 6, cs: ['bne', 'incomplete'], cat: 'Bayesian games', type: 'mcq', ctx: TH_CTX, keyNote: TBL, sol: TH_SOL };
PQ2('2025 T2', 120, 1, 'MCQ', Object.assign({}, thC, { diff: 'Difficult', stem: 'Under Bayesian Nash Eq., player 1 will play', opts: ['U', 'D'], ans: 0, why: ['Correct.', 'Against (L, L) D earns −1 < 1.'] }));
PQ2('2025 T2', 121, 1, 'MCQ', Object.assign({}, thC, { diff: 'Moderate', stem: 'Under Bayesian Nash Eq., player 2, who knows that θ = 0 will play', opts: ['L', 'R'], ans: 1, why: ['L is the reply to D.', 'Correct — reply to U.'] }));
PQ2('2025 T2', 122, 1, 'MCQ', Object.assign({}, thC, { diff: 'Easy', stem: 'Under Bayesian Nash Eq., player 2, who knows that θ = 1 will play', opts: ['L', 'R'], ans: 0, why: ['Correct — dominant.', 'Dominated.'] }));

/* ---------- Week 6 variations ---------- */
VQ({ id: 'V2-bos-quarter', week: 6, cs: ['bne'], diff: 'Difficult', cat: 'Bayesian games', type: 'num', stem: R`Variation (NEW): 3/1 BoS (meet/avoid tables as in 2024), but P(meet) = 1/5. Value of $c$ − value of $r$?`, ans: 2.2, sol: R`<p>$c=3\times\frac45=2.4$; $r=1\times\frac15=0.2$; difference 2.2.</p>` }, fam2(q => q.cs[0] === 'bne' && q.type === 'num'));
VQ({ id: 'V2-bos-flip', week: 6, cs: ['bne'], diff: 'Advanced', cat: 'Bayesian games', type: 'mcq', stem: R`Variation (NEW): BoS where P1 gets 1 at B–B and 4 at S–S (both tables), P(meet) = 0.8. BNE?`, opts: ['(B,(B,S))', '(S,(S,B))', 'Both', 'Neither'], ans: 2, sol: R`<p>Guess B: (B,S); $b=0.8$, $q=0.2\times4=0.8$ — tie ⇒ B weakly best ⇒ BNE. Guess S: (S,B); $c=0.2$, $r=0.8\times4=3.2$ ⇒ S ✓ ⇒ BNE. Both.</p>`, why: ['Also (S,(S,B)).', 'Also (B,(B,S)) (tie).', 'Correct.', 'Both work.'] }, fam2(q => q.cs[0] === 'bne' && q.type === 'mcq'));
VQ({ id: 'V2-theta', week: 6, cs: ['bne'], diff: 'Difficult', cat: 'Bayesian games', type: 'mcq', stem: R`Variation (NEW): the 2025-T2 θ game but Pr(θ=0) = 3/4. Pure BNE for player 1?`, opts: ['U', 'D', 'Both U and D', 'None'], ans: 3, sol: R`<p>θ1 always L. Guess U ⇒ θ0 R: U ⇒ $\frac34(-1)+\frac14(1)=-\frac12$, D ⇒ $\frac34(1)+\frac14(-1)=\frac12$ ⇒ switch ✗. Guess D ⇒ θ0 L: U ⇒ 1, D ⇒ −1 ⇒ switch ✗. No pure BNE (only mixed).</p>`, why: ['P1 would switch to D.', 'P1 would switch to U.', 'Neither works.', 'Correct.'] }, fam2(q => q.ctx === TH_CTX));

/* ---------- Week 7: Gale–Shapley blocks (every key re-computed by gsRun; a mismatch throws) ---------- */
const MEN4 = ['a', 'b', 'c', 'd'], WOM4 = ['A', 'B', 'C', 'D'];
const GS_T = {
  t24: { men: MEN4, women: WOM4, W: [[1, 2, 4, 2], [2, 4, 2, 1], [3, 1, 1, 3], [4, 3, 3, 4]], M: [[4, 2, 1, 3], [2, 1, 3, 4], [3, 1, 4, 2], [2, 4, 1, 3]] },
  t26: { men: MEN4, women: WOM4, W: [[2, 2, 4, 1], [4, 1, 2, 2], [1, 3, 1, 4], [3, 4, 3, 3]], M: [[3, 1, 4, 2], [1, 3, 2, 4], [1, 2, 3, 4], [2, 4, 1, 3]] },
  t25b: { men: ['a', 'b', 'c'], women: ['A', 'B', 'C', 'D', 'E'], W: [[1, 2, 1, 2, 1], [3, 3, 2, 1, 2], [2, 1, 3, 3, 3]], M: [[5, 1, 2, 3, 4], [4, 1, 2, 5, 3], [5, 4, 1, 3, 2]] },
  t24c: { men: MEN4, women: ['A', 'B', 'C'], W: [[1, 1, 0], [2, 0, 1], [3, 2, 3], [4, 0, 2]], M: [[0, 0, 1], [3, 1, 2], [2, 1, 0], [2, 3, 1]] }
};
function gsSolve(T, menPropose) {
  const { mp, wp } = gsPrefs(T.men, T.women, T.W, T.M);
  const res = menPropose ? gsRun(mp, wp) : gsRun(wp, mp);
  return { mp, wp, res };
}
const gsCtx = (lead, T, tail) => R`<p>${lead}</p>${RTABS(T.men, T.women, T.W, T.M)}${tail ? `<p>${tail}</p>` : ''}`;
const gsSol = (S, menPropose, who) => R`<p>Preference lists (from the tables; 0 = unacceptable):</p><div class="grid g2">${PREFLIST(S.mp, 'Men (read rows of the Men table)')}${PREFLIST(S.wp, 'Women (read columns of the Women table)')}</div>${GSTRACE(S.res, (menPropose ? 'Men' : 'Women') + ' propose — computed by the dashboard’s solver.')}<p>Final matching: ${Object.keys(menPropose ? S.wp : S.mp).map(r => `${r}–${S.res.match[r]}`).join(', ')}. So <b>${who} → ${S.res.match[who]}</b>. Blocking pairs: ${blocking(S.mp, S.wp, Object.assign({}, S.res.match)).length ? blocking(S.mp, S.wp, S.res.match).join(', ') : 'none (stable ✓)'}.</p>`;
const gsCheck = (S, who, key, id) => { if (S.res.match[who] !== key) throw new Error(`GS key mismatch ${id}: solver ${S.res.match[who]} vs key ${key}`); };
const gsC = { week: 7, cs: ['gale-shapley', 'matching'], cat: 'Matching', keyNote: TBL };
/* 2024 T2 (SA 0.5) and 2025 T3 (SA 1): same tables, men propose */
const S24 = gsSolve(GS_T.t24, true);
[['2024 T2', 233, 0.5, '…………………', 'Find a stable matching system for the given preference structure using the Gale–Shapley algorithm, when the men propose to the women:', 'In a stable matching when men propose to women Based on the above data, answer the given subquestions.'],
 ['2025 T3', 324, 1, '________________', 'Find a stable matching system for the following preference structure using the Gale–Shapley algorithm, when the men propose to the women:', 'In a stable matching when men propose to women, answer is case sensitive. Based on the data, answer the given subquestions']].forEach(([paper, q0, mk, blank, lead, tail]) => {
  const ctx = gsCtx(lead, GS_T.t24, tail);
  [['A', 'b'], ['B', 'c'], ['C', 'd'], ['D', 'a']].forEach(([w, key], i) => {
    gsCheck(S24, w, key, paper + q0);
    PQ2(paper, q0 + i, mk, 'SA (alphanumeric, case-sensitive)', Object.assign({}, gsC, { diff: 'Moderate', type: 'text', ctx, stem: R`${w} will be matched with ${blank}`, ans: key, sol: gsSol(S24, true, w), trap: R`<p>Typing an upper-case letter (the answer is case-sensitive), or reading the Women table along rows.</p>` }));
  });
});
/* 2026 T2 MCQ 0.5 */
const S26 = gsSolve(GS_T.t26, true);
const CTX26 = gsCtx('Given the following preference structure, find a stable matching system using the Gale- Shapley algorithm when the men propose.', GS_T.t26, 'Based on the above data, answer the given subquestions.');
[['A', ['a', 'c', 'd', 'b'], 1], ['B', ['b', 'c', 'a', 'd'], 2], ['C', ['b', 'd', 'c', 'a'], 0], ['D', ['a', 'd', 'b', 'c'], 1]].forEach(([w, opts, k], i) => {
  gsCheck(S26, w, opts[k], '2026 T2 ' + (20 + i));
  PQ2('2026 T2', 20 + i, 0.5, 'MCQ', Object.assign({}, gsC, { diff: 'Moderate', type: 'mcq', ctx: CTX26, stem: `Ms. ${w} will be paired with`, opts, ans: k, sol: gsSol(S26, true, w), why: opts.map((o, j) => j === k ? 'Correct.' : `${o} is matched elsewhere in the men-optimal stable matching.`) }));
});
/* 2025 T2: 5 women, 3 men, men propose */
const S25 = gsSolve(GS_T.t25b, true);
const CTX25 = gsCtx('Given the following preference structure, find a stable matching system using the Gale–Shapley algorithm when the men propose', GS_T.t25b, 'Based on the above data, answer the given subquestions.');
[['A', 3], ['B', 0], ['C', 1], ['D', 3], ['E', 2]].forEach(([w, k], i) => {
  const opts = ['a', 'b', 'c', 'None'];
  gsCheck(S25, w, opts[k], '2025 T2 ' + (139 + i));
  PQ2('2025 T2', 139 + i, 1, 'MCQ', Object.assign({}, gsC, { diff: k === 3 ? 'Difficult' : 'Moderate', type: 'mcq', ctx: CTX25, stem: `Ms. ${w} will be paired with`, opts, ans: k, sol: gsSol(S25, true, w), trap: R`<p>Only three men for five women: two women must be “None”.</p>`, why: opts.map((o, j) => j === k ? 'Correct.' : o === 'None' ? `${w} is matched.` : `${o} is matched to someone else.`) }));
});
/* 2024 T3: women propose, unacceptable partners */
const S24c = gsSolve(GS_T.t24c, false);
const CTX24c = gsCtx('Given the following preference structure, find a stable matching system using the Gale–Shapley algorithm, when the women propose:', GS_T.t24c, 'Based on the above data answer the given subquestions.');
[['a', 3], ['b', 2], ['c', 1], ['d', 0]].forEach(([m, k], i) => {
  const opts = ['A', 'B', 'C', 'None'];
  gsCheck(S24c, m, opts[k], '2024 T3 ' + (307 + i));
  PQ2('2024 T3', 307 + i, 1, 'MCQ', Object.assign({}, gsC, { diff: 'Difficult', type: 'mcq', ctx: CTX24c, stem: `Mr. ${m} will be paired with`, opts, ans: k, sol: gsSol(S24c, false, m), trap: R`<p>0 means “unacceptable”. A pair is possible only if <b>both</b> find each other acceptable.</p>`, why: opts.map((o, j) => j === k ? 'Correct.' : o === 'None' ? `${m} is matched.` : `${o} is not ${m}’s final partner.`) }));
});

/* ---------- Week 7 variations ---------- */
const VT = { men: MEN4, women: WOM4, W: [[2, 1, 3, 1], [1, 3, 2, 4], [4, 2, 1, 2], [3, 4, 4, 3]], M: [[1, 2, 3, 4], [1, 3, 2, 4], [2, 1, 4, 3], [1, 4, 3, 2]] };
const SVm = gsSolve(VT, true), SVw = gsSolve(VT, false);
VQ({ id: 'V2-gs-flip', week: 7, cs: ['gs-optimal'], diff: 'Advanced', cat: 'Matching', type: 'text', ctx: RTABS(VT.men, VT.women, VT.W, VT.M), stem: R`Variation (NEW): same table format as the papers. Run Gale–Shapley with the WOMEN proposing. Who is man b matched with? (type the capital letter)`, ans: SVw.res.match.b, sol: gsSol(SVw, false, 'b') + R`<p>With men proposing, b gets ${SVm.res.match.b}.</p>` }, fam2(q => q.cs[0] === 'gale-shapley' && q.type === 'text'));
VQ({ id: 'V2-gs-stable', week: 7, cs: ['matching'], diff: 'Difficult', cat: 'Matching', type: 'mcq', ctx: RTABS(GS_T.t26.men, GS_T.t26.women, GS_T.t26.W, GS_T.t26.M), stem: R`Variation (NEW): 2026-T2 tables. Is the matching {a–A, b–B, c–C, d–D} stable? If not, which pair blocks it?`, opts: (() => { const b = blocking(S26.mp, S26.wp, { a: 'A', b: 'B', c: 'C', d: 'D', A: 'a', B: 'b', C: 'c', D: 'd' }); return ['Stable', `Unstable — ${b[0] || '(none)'} blocks`, 'Unstable — (d, D) blocks', 'Unstable — (b, B) blocks']; })(), ans: blocking(S26.mp, S26.wp, { a: 'A', b: 'B', c: 'C', d: 'D', A: 'a', B: 'b', C: 'c', D: 'd' }).length ? 1 : 0, sol: R`<p>Blocking pairs of {a–A, b–B, c–C, d–D}: ${blocking(S26.mp, S26.wp, { a: 'A', b: 'B', c: 'C', d: 'D', A: 'a', B: 'b', C: 'c', D: 'd' }).join(', ') || 'none'}.</p>`, why: ['Check the blocking pairs.', 'Correct.', 'They are matched to each other already.', 'They are matched to each other already.'] }, fam2(q => q.cs[0] === 'gale-shapley' && q.paper === 'Q2 2026 T2'));
VQ({ id: 'V2-gs-none', week: 7, cs: ['gale-shapley'], diff: 'Difficult', cat: 'Matching', type: 'mcq', ctx: RTABS(GS_T.t25b.men, GS_T.t25b.women, GS_T.t25b.W, GS_T.t25b.M), stem: R`Variation (NEW): 2025-T2 tables, but now the WOMEN propose. Which women end up unmatched?`, opts: (() => { const S = gsSolve(GS_T.t25b, false); const u = S.res.match; const none = ['A', 'B', 'C', 'D', 'E'].filter(w => u[w] === 'None').join(' and '); return [none, 'A and D', 'B and E', 'Nobody'].filter((v, i, a) => a.indexOf(v) === i).concat(['C and D']).slice(0, 4); })(), ans: 0, sol: (() => { const S = gsSolve(GS_T.t25b, false); return gsSol(S, false, 'a'); })(), why: ['Correct (computed).', 'Check the women-proposing run.', 'Check the run.', 'Only three men.'] }, fam2(q => q.paper === 'Q2 2025 T2' && q.cs[0] === 'gale-shapley'));
const S24cM = gsSolve(GS_T.t24c, true);
VQ({ id: 'V2-gs-women', week: 7, cs: ['gs-optimal', 'gale-shapley'], diff: 'Difficult', cat: 'Matching', type: 'mcq', ctx: RTABS(GS_T.t24c.men, GS_T.t24c.women, GS_T.t24c.W, GS_T.t24c.M), stem: R`Variation (NEW): 2024-T3 tables (0 = unacceptable), but now the MEN propose. Mr. d will be paired with`, opts: ['A', 'B', 'C', 'None'], ans: ['A', 'B', 'C', 'None'].indexOf(S24cM.res.match.d), sol: gsSol(S24cM, true, 'd') + R`<p>Women-proposing gave d–A. ${S24cM.res.match.d === 'A' ? 'Same partner — compare the other men to see whether the two stable matchings differ.' : 'Different partner: the proposing side matters here.'}</p>`, why: ['A', 'B', 'C', 'None'].map(x => x === S24cM.res.match.d ? 'Correct (computed).' : 'Not the men-proposing outcome.') }, fam2(q => q.paper === 'Q2 2024 T3' && q.cs[0] === 'gale-shapley'));

/* ---------- Week 8: information cascades (urn experiment) ---------- */
/* Every key is re-derived from urnSeq() at load; a mismatch throws. */
const casC = { week: 8, cs: ['cascade', 'bayes'], cat: 'Information cascades', keyNote: 'Options are fractions in the text layer; key = green tick in the paper, re-derived by urnSeq() at load.' };
const casCtx = (k, m, ballsWord, tail) => R`<p>Consider the example of cascade discussed in the lecture but with a modification that now the urn is containing either ${k} blue balls and ${m} red ${ballsWord} or ${k} red balls and ${m} blue ${ballsWord} with equal probability. That simply means that the urn is equally likely to be blue-majority urn or red-majority urn. We assume everyone hears what the previous individuals report and get their own private signal by randomly drawing one ball from the urn.</p><p>${tail}</p>${URN_SVG(k, m)}`;
const fval = s => { const p = String(s).split('/'); return p.length === 2 ? +p[0] / +p[1] : NaN; };
/* d: {t:'one', urn, col} P(col | urn) | {t:'post', urn, col} P(urn | col) | {t:'guess'} | {t:'lik', urn} | {t:'tot'} | {t:'postR'} */
function casVal(k, m, seq, d) {
  const N = k + m, u = urnSeq(k, m, seq);
  if (d.t === 'one' || d.t === 'post') { const maj = d.urn === d.col; return maj ? [k, N] : [m, N]; }
  if (d.t === 'lik') return d.urn === 'B' ? u.pB : u.pR;
  if (d.t === 'tot') return u.tot;
  if (d.t === 'postR') return u.postR;
}
const cn = c => c === 'B' ? 'blue' : 'red';
function casSol(k, m, seq, d) {
  const N = k + m, u = urnSeq(k, m, seq), A = FR(k, N), B = FR(m, N), sq = seq.map(cn).join(', ');
  const fB = seq.map(c => c === 'B' ? A : B).join('\\cdot'), fR = seq.map(c => c === 'R' ? A : B).join('\\cdot');
  if (d.t === 'one') return R`<p>The ${cn(d.urn)}-majority urn holds ${d.urn === d.col ? k : m} ${cn(d.col)} of ${N} balls ⇒ $${FR(...casVal(k, m, seq, d))}$.</p>`;
  if (d.t === 'post') { const l = casVal(k, m, seq, d); return R`<p>Bayes with equal priors: $P=\frac{P(\text{${cn(d.col)}}\mid U)\cdot\frac12}{\frac{${k}}{${N}}\cdot\frac12+\frac{${m}}{${N}}\cdot\frac12}=${FR(...l)}$. With a ½–½ prior the posterior after one ball equals the probability of that ball under the urn.</p>`; }
  if (d.t === 'lik') return R`<p>Draws are with replacement, so multiply: $P(${sq}\mid U_${d.urn})=${d.urn === 'B' ? fB : fR}=${FR(...casVal(k, m, seq, d))}$.</p>`;
  if (d.t === 'tot') return R`<p>$P=\tfrac12\cdot${FR(...u.pB)}+\tfrac12\cdot${FR(...u.pR)}=${FR(...u.tot)}$.</p>`;
  if (d.t === 'postR') return R`<p>$P(U_R\mid ${sq})=\frac{${FR(...u.pR)}}{${FR(...u.pB)}+${FR(...u.pR)}}=${FR(...u.postR)}$ (the ½ priors cancel).</p>`;
}
function casBlock(paper, k, m, seq, ballsWord, tail, items) {
  const ctx = casCtx(k, m, ballsWord, tail);
  items.forEach(([qno, marks, stem, opts, key, d, diff]) => {
    let sol;
    if (d.t === 'guess') { if (key !== 1 || opts[1] !== 'No') throw new Error('cascade guess key ' + paper + qno); sol = R`<p>After a red ball, P(red-majority) = ${FR(k, k + m)} > ½, so she should guess <b>red</b>: the answer is <b>No</b>. The first student has no history — she simply follows her own ball.</p>`; }
    else {
      const v = casVal(k, m, seq, d), want = v[0] / v[1];
      if (Math.abs(fval(opts[key]) - want) > 1e-9) throw new Error('cascade key mismatch ' + paper + ' ' + qno + ': ' + opts[key] + ' vs ' + FR(...v));
      sol = casSol(k, m, seq, d);
    }
    PQ2(paper, qno, marks, 'MCQ', Object.assign({}, casC, { diff: diff || 'Easy', type: 'mcq', ctx, stem, opts, ans: key, sol,
      trap: d.t === 'tot' ? R`<p>Forgetting the ½ priors: the sum of the two likelihoods is not a probability of the sequence.</p>` : d.t === 'one' || d.t === 'post' ? R`<p>Read the bar: P(ball | urn) and P(urn | ball) are different questions (here equal numbers only because the prior is ½–½).</p>` : undefined,
      why: opts.map((o, j) => j === key ? 'Correct.' : 'Does not match the computation.') }));
  });
}
const SQ = (s, q) => R`Now suppose, ${s}first three students draw the ball in the sequence (${q}). ` ;
const RRB = 'Red, Red, Blue', BBR = 'Blue, Blue, Red';
const casStd = (paper, q0, tail, mk) => casBlock(paper, 3, 1, ['R', 'R', 'B'], 'ball', tail, [
  [q0, mk[0], 'Suppose one ball is picked from the red majority urn. What is the probability that the ball is blue?', ['1/4', '3/4', '1/5', '3/5'], 0, { t: 'one', urn: 'R', col: 'B' }],
  [q0 + 1, mk[1], 'What is the probability that the urn is red-majority if the first student draws a red ball?', ['2/5', '3/5', '3/4', '1/4'], 2, { t: 'post', urn: 'R', col: 'R' }],
  [q0 + 2, mk[2], 'Should the first student guess the urn to be blue majority (in continuation to the previous question)?', ['Yes', 'No'], 1, { t: 'guess' }],
  [q0 + 3, mk[3], SQ('', RRB) + 'What is the probability of getting this sequence if the urn is a blue-majority urn?', ['3/64', '9/64', '3/16', '9/16'], 0, { t: 'lik', urn: 'B' }, 'Moderate'],
  [q0 + 4, mk[4], SQ('', RRB) + 'What is the probability of getting this sequence if the urn is a red-majority urn?', ['3/64', '9/64', '3/16', '9/16'], 1, { t: 'lik', urn: 'R' }, 'Moderate'],
  [q0 + 5, mk[5], SQ('', RRB) + 'What is the total probability of getting this sequence?', ['3/16', '9/32', '9/16', '3/32'], 3, { t: 'tot' }, 'Moderate'],
  [q0 + 6, mk[6], SQ('', RRB) + 'What is the probability of urn being red-majority in this scenario?', ['3/16', '1/4', '3/64', '3/4'], 3, { t: 'postR' }, 'Moderate']]);
casStd('2024 T2', 223, 'Based on the above data, answer the given subquestions.', [1, 2, 1, 1, 1, 1, 1]);
casStd('2025 T3', 315, 'Based on the data,answer the given subquestions', [1, 2, 1, 1, 1, 1, 1]);
casBlock('2024 T3', 4, 1, ['B', 'B', 'R'], 'ball', 'Based on the above data answer the given subquestions.', [
  [295, 1, 'Suppose one ball is picked from the blue majority urn. What is the probability that the ball is blue?', ['1/4', '3/4', '1/5', '4/5'], 3, { t: 'one', urn: 'B', col: 'B' }],
  [296, 2, 'What is the probability that the urn is blue-majority if the first student draws a red ball?', ['1/5', '4/5', '3/4', '1/4'], 0, { t: 'post', urn: 'B', col: 'R' }],
  [297, 1, SQ('', BBR) + 'What is the probability of getting this sequence if the urn is a blue-majority urn?', ['3/64', '4/125', '16/125', '9/125'], 2, { t: 'lik', urn: 'B' }, 'Moderate'],
  [298, 1, SQ('', BBR) + 'What is the probability of getting this sequence if the urn is a red-majority urn?', ['3/64', '9/125', '16/125', '4/125'], 3, { t: 'lik', urn: 'R' }, 'Moderate'],
  [299, 1, SQ('', BBR) + 'What is the total probability of getting this sequence?', ['2/25', '9/25', '6/125', '3/125'], 0, { t: 'tot' }, 'Moderate'],
  [300, 2, SQ('', BBR) + 'What is the probability of urn being red-majority in this scenario?', ['3/25', '1/5', '4/5', '9/25'], 1, { t: 'postR' }, 'Moderate']]);
casBlock('2025 T2', 4, 2, ['B', 'B', 'R'], 'ball', 'Based on the above data, answer the given subquestions.', [
  [133, 1, 'Suppose one ball is picked from the red majority urn. What is the probability that the ball is blue?', ['1/3', '3/4', '1/4', '2/3'], 0, { t: 'one', urn: 'R', col: 'B' }],
  [134, 1, 'What is the probability that the urn is majority-red if the first student draws a blue ball?', ['1/5', '4/5', '2/3', '1/3'], 3, { t: 'post', urn: 'R', col: 'B' }],
  [135, 1, SQ('', BBR) + 'What is the probability of getting this sequence if the urn is a blue-majority urn?', ['5/27', '4/27', '16/125', '9/125'], 1, { t: 'lik', urn: 'B' }, 'Moderate'],
  [136, 1, SQ('', BBR) + 'What is the probability of getting this sequence if the urn is a red-majority urn?', ['2/27', '5/27', '5/216', '7/216'], 0, { t: 'lik', urn: 'R' }, 'Moderate'],
  [137, 1, SQ('', BBR) + 'What is the total probability of getting this sequence?', ['1/25', '2/25', '1/9', '2/9'], 2, { t: 'tot' }, 'Moderate'],
  [138, 2, SQ('', BBR) + 'What is the probability of urn being red-majority in this scenario?', ['2/3', '1/25', '4/25', '1/3'], 3, { t: 'postR' }, 'Moderate']]);
casBlock('2026 T2', 4, 2, ['R', 'R', 'B'], 'balls', 'Based on the above data, answer the given subquestions.', [
  [24, 1, 'Suppose one ball is picked from the red majority urn. What is the probability that the ball is blue?', ['1/3', '1/4', '1/2', '2/3'], 0, { t: 'one', urn: 'R', col: 'B' }],
  [25, 2, 'What is the probability that the urn is red majority if the first student draws a red ball?', ['2/4', '1/3', '2/3', '1/4'], 2, { t: 'post', urn: 'R', col: 'R' }],
  [26, 1, SQ('the ', RRB) + 'What is the probability of getting this sequence if the urn is a blue majority urn?', ['2/27', '4/27', '1/27', '6/27'], 0, { t: 'lik', urn: 'B' }, 'Moderate'],
  [27, 1, SQ('the ', RRB) + 'What is the probability of getting this sequence if the urn is a red majority urn?', ['1/27', '4/27', '6/27', '2/27'], 1, { t: 'lik', urn: 'R' }, 'Moderate'],
  [28, 2, SQ('the ', RRB) + 'What is the total probability of getting this sequence?', ['1/27', '1/9', '4/27', '4/9'], 1, { t: 'tot' }, 'Moderate'],
  [29, 1, SQ('the ', RRB) + 'What is the probability of the urn being red majority in this scenario?', ['3/6', '1/3', '2/3', '1/6'], 2, { t: 'postR' }, 'Moderate']]);

/* ---------- Week 8: voting ---------- */
const vC = { week: 8, cat: 'Social choice', keyNote: TBL };
const SWEETS = R`<table class="t"><tr><th>Number of voters (thousands)</th><td>44</td><td>14</td><td>20</td><td>70</td><td>22</td><td>80</td><td>39</td></tr><tr><th>1st choice</th><td>G</td><td>G</td><td>G</td><td>M</td><td>M</td><td>B</td><td>B</td></tr><tr><th>2nd choice</th><td>M</td><td>B</td><td>—</td><td>G</td><td>B</td><td>M</td><td>—</td></tr><tr><th>3rd choice</th><td>B</td><td>M</td><td>—</td><td>B</td><td>G</td><td>G</td><td>—</td></tr></table>`;
PQ2('2024 T2', 230, 1, 'MCQ', Object.assign({}, vC, { cs: ['positional'], diff: 'Easy', type: 'mcq', ctx: R`<p>Three sweets are running in an election for the most popular sweet: Gulab jamun (G), Malpua (M), and Balushahi (B). The preference schedule is shown below</p>${SWEETS}`, stem: 'Which candidate wins under the plurality method?', opts: ['M', 'B', 'G', 'Cannot be determined'], ans: 1,
  sol: R`<p>Count first choices only: G = 44 + 14 + 20 = 78; M = 70 + 22 = 92; B = 80 + 39 = <b>119</b>. B wins.</p>`, trap: R`<p>Adding second choices, or reading the largest single column (80) as decisive by itself.</p>`, why: ['92 first choices.', 'Correct — 119 first choices.', '78 first choices.', 'Plurality needs only first choices, which are given.'] }));
const BORDA_T = R`<table class="t"><tr><th>Voter 1</th><th>Voter 2</th><th>Voter 3</th></tr><tr><td>B</td><td>C</td><td>D</td></tr><tr><td>C</td><td>D</td><td>A</td></tr><tr><td>D</td><td>A</td><td>B</td></tr><tr><td>A</td><td>B</td><td>C</td></tr></table>`;
const BORDA_CTX = R`<p>Suppose there are four alternatives, named A, B, C, and D. There are three voters who have the following individual rankings:</p>${BORDA_T}<p>Based on the above data, answer the given subquestions.</p>`;
PQ2('2024 T2', 231, 2, 'MCQ', Object.assign({}, vC, { cs: ['positional'], diff: 'Moderate', type: 'mcq', ctx: BORDA_CTX, stem: 'Using Borda count, the group ranking will be', opts: ['B ≻ C ≻ D ≻ A', 'D ≻ C ≻ B ≻ A', 'C ≻ D ≻ A ≻ B', 'D ≻ A ≻ B ≻ C'], ans: 1,
  sol: R`<p>Points 3, 2, 1, 0 by position. A: 0 + 1 + 2 = 3. B: 3 + 0 + 1 = 4. C: 2 + 3 + 0 = 5. D: 1 + 2 + 3 = 6. Ranking D ≻ C ≻ B ≻ A.</p>`, trap: R`<p>The ranking-table columns are voters, read top to bottom. Each option above is one voter’s ranking (or close to it) — a copy of a single voter is never the answer by itself.</p>`, why: ['Voter 1’s own ranking.', 'Correct.', 'Voter 2’s ranking.', 'Voter 3’s ranking.'] }));
const BSTAT = neg => R`Consider two statements about Borda count:<br>I: Borda Count (ignoring ties) always produces a complete, transitive ranking for a set of alternatives.<br>II: Outcome in Borda count ${neg ? 'does not depend' : 'depends'} on the presence of alternatives that seem “irrelevant”.<br>Choose the correct alternative about these statements:`;
PQ2('2024 T2', 232, 1, 'MCQ', Object.assign({}, vC, { cs: ['positional', 'arrow'], diff: 'Easy', type: 'mcq', ctx: BORDA_CTX, stem: BSTAT(false), opts: ['Only I is true', 'Only II is true', 'None is true', 'Both I and II are true'], ans: 3, keyNote: 'Text-layer question; key = green tick.',
  sol: R`<p>I: scores are numbers, and numbers can always be ordered — complete and transitive. ✓</p><p>II: Borda violates IIA — removing or adding a “loser” can reorder the others (try deleting A in this very profile: B, C and D all tie at 3). ✓</p>`, why: ['II is also true.', 'I is also true.', 'Both are true.', 'Correct.'] }));
PQ2('2024 T3', 319, 1, 'MCQ', Object.assign({}, vC, { cs: ['positional', 'arrow'], diff: 'Moderate', type: 'mcq', stem: BSTAT(true), opts: ['Only I is true', 'Only II is true', 'None is true', 'Both are true'], ans: 0, keyNote: 'Text-layer question; key = green tick.',
  sol: R`<p>Same statements as 2024 T2 Q232 with II <b>negated</b>. I ✓. II ✗ — Borda <em>does</em> depend on irrelevant alternatives.</p>`, trap: R`<p>Memorising “both true” from the 2024 T2 paper — read the verb in II.</p>`, why: ['Correct.', 'II is false.', 'I is true.', 'II is false.'] }));

/* ---------- Week 8 variations ---------- */
const casIds = fam2(q => q.cs[0] === 'cascade');
VQ({ id: 'V2-cas-53', week: 8, cs: ['cascade'], diff: 'Difficult', cat: 'Information cascades', type: 'num', ctx: R`<p>Variation (NEW): urns 5 blue + 3 red or 5 red + 3 blue, equal priors. Four students draw (Blue, Red, Red, Blue).</p>`, stem: R`Total probability of this sequence? (decimal)`, ans: (() => { const u = urnSeq(5, 3, ['B', 'R', 'R', 'B']); return u.tot[0] / u.tot[1]; })(), tol: 0.0005, ansText: (() => FR(...urnSeq(5, 3, ['B', 'R', 'R', 'B']).tot))(),
  sol: R`<p>Two blue and two red under either urn: $P(\cdot\mid U_B)=P(\cdot\mid U_R)=\left(\frac58\right)^2\left(\frac38\right)^2=\frac{225}{4096}$. Total $=\frac{225}{4096}\approx0.0549$, and the posterior is back to ½ — balanced evidence cancels.</p>` }, casIds.filter(id => /-(22[6-8]|31[89]|320|29[7-9]|13[5-7]|2[678])$/.test(id)));
VQ({ id: 'V2-cas-post4', week: 8, cs: ['cascade'], diff: 'Difficult', cat: 'Information cascades', type: 'mcq', ctx: R`<p>Variation (NEW): urns 4 blue + 2 red or 4 red + 2 blue, equal priors. Sequence (Red, Blue, Red, Red).</p>`, stem: R`Posterior probability that the urn is red-majority?`, opts: ['2/3', '4/5', '8/9', '16/17'], ans: 1,
  sol: (() => { const u = urnSeq(4, 2, ['R', 'B', 'R', 'R']); return R`<p>Net two more reds than blues ⇒ likelihood ratio $2^2=4$. Directly: $P(\cdot\mid U_R)=${FR(...u.pR)}$, $P(\cdot\mid U_B)=${FR(...u.pB)}$, posterior $=${FR(...u.postR)}$.</p><p><b>Shortcut</b>: with symmetric urns, posterior odds = (k/m)^(#red − #blue).</p>`; })() }, casIds.filter(id => /-(229|321|300|138|29|224|316|296|134|25)$/.test(id)));
VQ({ id: 'V2-cas-start', week: 8, cs: ['cascade'], diff: 'Difficult', cat: 'Information cascades', type: 'mcq', ctx: R`<p>Variation (NEW): urns 4 blue + 2 red or 4 red + 2 blue. Students 1 and 2 both announced “red” (each following her own ball). Student 3 draws <b>blue</b>.</p>`, stem: R`What does student 3 announce, and what does student 4 learn from it?`, opts: ['Blue; student 4 learns her ball was blue', 'Red; student 4 learns nothing about her ball', 'Red; student 4 learns her ball was blue', 'Blue or red with probability ½ each'], ans: 1,
  sol: (() => { const u = urnSeq(4, 2, ['R', 'R', 'B']); return R`<p>Posterior red $=${FR(...u.postR)}>\frac12$ ⇒ “red”. She would also say red with a red ball, so the announcement is uninformative — a cascade has begun after just two signals.</p>`; })(), why: ['Posterior is still 2/3 red.', 'Correct.', 'Her announcement does not depend on her ball.', 'There is no tie (2/3 vs 1/3).'] }, casIds.filter(id => /-(223|225|315|317|295|133|24)$/.test(id)));
VQ({ id: 'V2-plur-runoff', week: 8, cs: ['positional'], diff: 'Difficult', cat: 'Social choice', type: 'mcq', ctx: R`<p>Variation (NEW): the 2024 T2 sweets table.</p>${SWEETS}`, stem: R`Use plurality with a runoff: the top two by first choices face each other; each other ballot transfers to whichever finalist it ranks higher (ballots listing neither are exhausted). Who wins?`, opts: ['B', 'M', 'G', 'Tie'], ans: 1,
  sol: R`<p>Finalists B (119) and M (92). G ballots: 44 G≻M≻B → M; 14 G≻B≻M → B; 20 G-only → exhausted. M = 92 + 44 = <b>136</b>, B = 119 + 14 = 133. <b>M wins</b> — a different rule, a different winner from the same ballots.</p>`, why: ['B leads only on first choices.', 'Correct.', 'G is eliminated.', '136 vs 133.'] }, fam2(q => q.id === 'Q2-2024T2-230'));
VQ({ id: 'V2-borda-iia', week: 8, cs: ['positional', 'arrow'], diff: 'Difficult', cat: 'Social choice', type: 'mcq', ctx: R`<p>Variation (NEW): the 2024 T2 Borda profile.</p>${BORDA_T}`, stem: R`Alternative A (ranked last by the group) withdraws. Recompute Borda (2/1/0) on B, C, D. The group ranking becomes`, opts: ['D ≻ C ≻ B (unchanged)', 'A three-way tie B = C = D', 'B ≻ C ≻ D', 'C ≻ D ≻ B'], ans: 1,
  sol: R`<p>Without A: voter 1 B≻C≻D, voter 2 C≻D≻B, voter 3 D≻B≻C. B: 2 + 0 + 1 = 3; C: 1 + 2 + 0 = 3; D: 0 + 1 + 2 = 3. Nobody changed their view of B, C, D — yet the strict ranking D ≻ C ≻ B collapsed to a tie. That is Borda’s IIA failure (statement II of Q232).</p><p>It is in fact a Condorcet cycle: B beats C, C beats D, D beats B, each 2–1.</p>`, why: ['Removing A changes the scores.', 'Correct.', 'All scores are 3.', 'All scores are 3.'] }, fam2(q => /^Q2-2024T2-23[12]$/.test(q.id)));
VQ({ id: 'V2-vote-stmt', week: 8, cs: ['positional', 'arrow', 'majority'], diff: 'Difficult', cat: 'Social choice', type: 'mcq', stem: R`Variation (NEW): I. Pairwise majority voting over three or more alternatives always produces a transitive group ranking. II. The Borda winner is always the Condorcet winner whenever a Condorcet winner exists.`, opts: ['Only I is true', 'Only II is true', 'None is true', 'Both are true'], ans: 2,
  sol: R`<p>I ✗ — the Condorcet cycle. II ✗ — 3 voters A≻B≻C and 2 voters B≻C≻A: A is the Condorcet winner (3–2 over B and over C), but Borda gives A 6, B 7, C 2 ⇒ B.</p>`, why: ['I false (cycles).', 'II false (counter-example).', 'Correct.', 'Both false.'] }, fam2(q => /^Q2-(2024T2-232|2024T3-319)$/.test(q.id)));
