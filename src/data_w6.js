/* ===================== WEEK 6 — Bayesian games & cooperative games ===================== */
WEEKS.push({ n: 6, short: 'Bayesian & coalitions', title: 'Incomplete Information (Bayesian Games) & Cooperative Games', blurb: 'Games where someone does not know the other’s payoffs: types, Nature’s move, Bayes’ rule, Bayesian Nash equilibrium (the BoS “meet or avoid” table every paper asks), the first-price auction b = v/2 — then cooperative (“free-wheeling”) games: characteristic functions, individual rationality, efficiency, the core, marginal contribution and coopetition (PARTS).',
  topics: [
    { title: '6.1 Incomplete information', cs: ['incomplete', 'bayes'] },
    { title: '6.2 Bayesian Nash equilibrium', cs: ['bne', 'fpa'] },
    { title: '6.3 Cooperative games', cs: ['coop-core', 'coopetition'] }] });

/* Two-type Bayesian game figure: [{p, lab, cells}] side by side. */
const BAYES2 = (types, o = {}) => `<div class="grid g2">${types.map(t => `<div><div class="small" style="text-align:center;font-weight:650">prob. ${t.p} — ${t.lab}</div>${M.mat({ rows: o.rows || ['B', 'S'], cols: o.cols || ['B', 'S'], cells: t.cells, rp: 'P1', cp: 'P2' })}</div>`).join('')}</div>`;
/* Expected-payoff table of player 1 against the type-pairs of player 2. */
const ETAB = (rows, cols, vals, cap) => `<div class="fig"><table class="mtx"><tr><td class="pl"></td>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map((r, i) => `<tr><th>${r}</th>${vals[i].map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table></div>${cap ? `<div class="mcap">${cap}</div>` : ''}`;
const BOS_MEET = [['3, 1', '0, 0'], ['0, 0', '1, 3']], BOS_AVOID = [['3, 0', '0, 3'], ['0, 1', '1, 0']];

/* ---------------- incomplete information ---------------- */
C({ id: 'incomplete', week: 6, title: 'Incomplete information: types and Nature’s move', pri: 'High',
  src: { notes: '✓ W6 §3.1–3.2', text: '✓ Bayesian games chapter', lec: '✓ W6_L1a' }, prereq: ['nash', 'info-sets'],
  misShort: 'Confusing incomplete information (unknown payoffs/types) with imperfect information (unseen moves).',
  intu: R`<p>You ask someone out. You do not know if they want to meet you or avoid you.</p>
<p>They know. You don’t.</p>
<p>That is <b>incomplete information</b>: one player does not know the other’s payoffs.</p>
<p>How do you even analyse a game you don’t fully know?</p>
<p>Harsanyi’s trick: pretend that before the game, <b>Nature</b> flips a (possibly biased) coin and decides who the other person is — the “wants to meet” kind or the “wants to avoid” kind.</p>
<p>Each kind is called a <b>type</b>.</p>
<p>The other person sees the coin. You only know the odds.</p>
<p>Now the game is fully specified again: it is a game with a chance move, which we know how to handle.</p>`,
  why: R`<ul><li>Every Quiz 2 paper has a Bayesian-game block (8–10 items, ~6–8 marks).</li><li>“Incomplete vs imperfect” is a standard statement trap.</li></ul>`,
  formal: R`<p><b>Players</b>: $N$.</p><p><b>Types</b>: $T_i$ = the possible “kinds” of player $i$ (e.g. meet, avoid).</p><p><b>Prior</b>: a probability over types, known to everyone (e.g. P(meet) = 1/2).</p><p><b>Actions</b>: $A_i$.</p><p><b>Payoffs</b>: $u_i(a,t)$ — may depend on types.</p>
<p>Each player learns <b>only their own type</b>, then everybody moves.</p>
<p><b>Strategy</b> of player $i$: a rule $s_i(t_i)$ — an action <b>for every type</b>. A player with 2 types and 2 actions has 4 strategies: (B,B), (B,S), (S,B), (S,S).</p>
<p>In words: you must say what you would do as each possible version of yourself — because the other player has to reason about all of them.</p>`,
  math: R`<p><b>Classification</b>:</p><ul><li>Static + complete → Nash equilibrium.</li><li>Dynamic + complete → subgame-perfect equilibrium.</li><li>Static + incomplete → <b>Bayesian Nash equilibrium</b>.</li><li>Dynamic + incomplete → perfect Bayesian equilibrium (beyond this course).</li></ul>
${M.box('note', 'Result', R`<p>$$\boxed{\text{incomplete info game} \;=\; \text{Nature picks types} \;+\; \text{a game of imperfect information}}$$</p>`)}`,
  vis: R`${M.tree({ p: 'Nature', chance: true, ch: [{ a: 'meet (½)', n: { p: 'P2', id: 'm', ch: [{ a: 'B', n: { pay: '…' } }, { a: 'S', n: { pay: '…' } }] } }, { a: 'avoid (½)', n: { p: 'P2', id: 'v', ch: [{ a: 'B', n: { pay: '…' } }, { a: 'S', n: { pay: '…' } }] } }] }, { dx: 80 })}<div class="mcap">Nature moves first. P2 sees the result (two separate nodes). P1 later moves without seeing it — in a full tree P1’s nodes would be joined by one information set.</div>`,
  ex: [
    { lvl: 'Introductory', t: 'Count strategies', q: R`<p>P2 has 2 types and 2 actions. How many pure strategies? P1 has 1 type and 2 actions — how many?</p>`, s: R`<p>P2: $2\times2=4$ — (B,B), (B,S), (S,B), (S,S) — first letter for the meet type, second for the avoid type. P1: 2.</p>` },
    { lvl: 'Standard', t: 'Incomplete or imperfect?', q: R`<p>(a) Bidders don’t know rivals’ valuations. (b) In a simultaneous game, P2 doesn’t see P1’s move.</p>`, s: R`<p>(a) incomplete — unknown payoffs. (b) imperfect — unseen move, payoffs known.</p>` },
    { lvl: 'Exam-level', t: 'Why strategies for every type?', q: R`<p>The meet-type P2 will never be the avoid type. Why must her strategy still say what the avoid type does?</p>`, s: R`<p>Player 1 does not know which type she faces; his expected payoff averages over both types’ actions. A strategy profile must specify both to compute his best reply — and each type must be best-replying for the profile to be an equilibrium.</p>` }],
  conn: R`<p>Uses <a href="#/c/info-sets">information sets</a> (Week 4); solved by <a href="#/c/bne">BNE</a>; beliefs updated by <a href="#/c/bayes">Bayes’ rule</a>. Real life: auctions, job interviews, insurance (each side has private information).</p>`,
  mis: R`<ul><li>Incomplete ≠ imperfect.</li><li>A BNE strategy is a list (one action per type), not a single action.</li></ul>`,
  exam: R`${M.exam(R`<p>Read “(B,S)” for P2 as (meet-type action, avoid-type action) — the column order in every paper’s table.</p>`)}` });

/* ---------------- Bayes ---------------- */
C({ id: 'bayes', week: 6, title: 'Bayes’ rule: prior to posterior', pri: 'High',
  src: { notes: '✓ W6 §4.1', text: '✓', lec: '✓ W6_L1b' }, prereq: ['incomplete'],
  misShort: 'Dividing by the wrong total — the denominator is the total probability of the observed signal.',
  intu: R`<p>A box is either “mostly blue” or “mostly red”, equally likely.</p>
<p>You draw one ball. It is red.</p>
<p>Before drawing you thought 50–50. Now red feels like evidence for “mostly red”. How much?</p>
<p>Imagine 100 repeats of the whole experiment.</p><ul><li>50 times the box is mostly red (say 2/3 red): about 33 red draws.</li><li>50 times mostly blue (1/3 red): about 17 red draws.</li></ul>
<p>So out of ~50 red draws, 33 came from the mostly-red box: $33/50\approx2/3$.</p>
<p>That counting is Bayes’ rule. The <b>prior</b> (1/2) becomes the <b>posterior</b> (2/3).</p>`,
  why: R`<ul><li>The information-cascade block (Week 8) is pure Bayes: 6–7 items in every paper.</li><li>Bayesian games use it to update beliefs about types.</li></ul>`,
  formal: R`<p>$H$ = a hypothesis (e.g. “urn is red-majority”). $P(H)$ = <b>prior</b>.</p>
<p>$E$ = evidence (e.g. “a red ball”). $P(E\mid H)$ = <b>likelihood</b>.</p>
${M.box('note', 'Bayes’ rule', R`<p>$$\boxed{P(H\mid E)=\frac{P(E\mid H)\,P(H)}{P(E\mid H)P(H)+P(E\mid H^c)P(H^c)}}$$</p><p>In words: (ways to get the evidence through $H$) ÷ (all ways to get the evidence).</p>`)}`,
  math: R`<p><b>Derivation.</b> $P(H\cap E)=P(E\mid H)P(H)=P(H\mid E)P(E)$. Divide by $P(E)$. Expand $P(E)$ by total probability.</p>
<p><b>Shortcut with equal priors:</b> priors cancel: $P(H\mid E)=\frac{P(E\mid H)}{P(E\mid H)+P(E\mid H^c)}$.</p>
<p><b>Several independent draws</b> (with replacement, or a large urn): multiply likelihoods. E.g. 4 blue + 2 red urn, sequence (R,R,B) from the blue-majority urn: $\frac13\cdot\frac13\cdot\frac23=\frac2{27}$.</p>`,
  vis: R`<div class="fig"><svg viewBox="0 0 420 170" width="420" role="img" aria-label="Bayes area"><rect x="20" y="20" width="180" height="120" fill="var(--bad)" opacity="0.12" stroke="var(--ink2)"/><rect x="200" y="20" width="180" height="120" fill="var(--acc)" opacity="0.12" stroke="var(--ink2)"/><rect x="20" y="20" width="180" height="80" fill="var(--bad)" opacity="0.55"/><rect x="200" y="20" width="180" height="40" fill="var(--bad)" opacity="0.55"/><text x="110" y="64" font-size="13" text-anchor="middle" fill="#fff" font-weight="700">red | R-urn: 2/3</text><text x="290" y="45" font-size="12" text-anchor="middle" fill="#fff" font-weight="700">red | B-urn: 1/3</text><text x="110" y="158" font-size="12" text-anchor="middle">R-majority (½)</text><text x="290" y="158" font-size="12" text-anchor="middle">B-majority (½)</text></svg></div><div class="mcap">Dark area = all ways to see “red”. Share of it on the left = 2/3 ÷ (2/3 + 1/3) = 2/3 = posterior.</div>`,
  ex: [
    { lvl: 'Introductory', t: 'One red ball', q: R`<p>Urns: 3 blue + 1 red or 3 red + 1 blue, equally likely. First draw red. P(red-majority)?</p>`, s: R`<p>$\frac{3/4}{3/4+1/4}=\frac34$.</p>` },
    { lvl: 'Standard', t: 'Unequal prior', q: R`<p><b>Now suppose</b> the red-majority urn has prior 1/3. Same red draw (3:1 urns).</p>`, s: R`<p>$\frac{(3/4)(1/3)}{(3/4)(1/3)+(1/4)(2/3)}=\frac{1/4}{1/4+1/6}=\frac35$.</p>` },
    { lvl: 'Exam-level', t: 'Sequence', q: R`<p>4 blue + 2 red vs 4 red + 2 blue, equal priors. Draws (R,R,B). P(red-majority)?</p>`, s: R`<p>$P(\cdot\mid R\text{-maj})=\frac23\cdot\frac23\cdot\frac13=\frac4{27}$; $P(\cdot\mid B\text{-maj})=\frac2{27}$. Total $=\frac12(\frac4{27}+\frac2{27})=\frac19$. Posterior $=\frac{4/27}{6/27}=\frac23$.</p>` }],
  conn: R`<p>Engine of <a href="#/c/cascade">information cascades</a> (Week 8) and of belief updating in <a href="#/c/bne">Bayesian games</a>. Real life: medical tests — a positive result for a rare disease is often a false alarm.</p>`,
  mis: R`<ul><li>Reporting the likelihood $P(E\mid H)$ as the posterior.</li><li>Forgetting the prior when priors are unequal.</li></ul>`,
  exam: R`${M.exam(R`<p>Write the two likelihoods first, then the total, then the ratio. The papers ask all three as separate items.</p>`)}` });

/* ---------------- BNE ---------------- */
C({ id: 'bne', week: 6, title: 'Bayesian Nash equilibrium: the “meet or avoid” Battle of the Sexes', pri: 'High',
  src: { notes: '✓ W6 §3.2, §5.1', text: '✓ Osborne Ch. 9 (BoS variant)', lec: '✓ W6_L1b' }, prereq: ['incomplete', 'nash'],
  misShort: 'Filling the expected-payoff table with player 2’s payoffs, or weighting with the wrong type probability.',
  intu: R`<p>Player 1 wants to meet Player 2 and prefers Bach (B) to Stravinsky (S).</p>
<p>Player 2 is one of two types:</p><ul><li><b>Meet type</b>: wants to be where P1 is.</li><li><b>Avoid type</b>: wants to be where P1 is not.</li></ul>
<p>P1 doesn’t know which. He knows the odds.</p>
<p>Think from P2’s side first — she is the easy one: she knows everything except P1’s choice.</p>
<p>If P1 goes to B: the meet type goes to B, the avoid type goes to S.</p>
<p>Now P1: “If I go to B, I meet her only if she is the meet type.” He weighs that chance.</p>
<p>An equilibrium is a plan for P1 and a plan for <b>each</b> type of P2, all best replies at once — a <b>Bayesian Nash equilibrium</b>.</p>`,
  why: R`<ul><li>All five Quiz 2 papers: fill $a,b,c,d,p,q,r,t$ (8 × 0.5 marks) then the BNE (1–4 marks).</li><li>2025 T2 used a different Bayesian game (θ = 0/1) — same method.</li></ul>`,
  formal: R`<p>$\pi$ = probability P2 is the meet type; $1-\pi$ = avoid type.</p>
<p>P2’s strategy $(x,y)$: $x$ = meet type’s action, $y$ = avoid type’s action.</p>
<p>P1’s expected payoff from action $a$: $$U_1(a;(x,y))=\pi\,u_1(a,x)+(1-\pi)\,u_1(a,y).$$</p>
${M.box('note', 'BNE', R`<p>$(s_1^*,s_2^*(\cdot))$ is a BNE if</p><ul><li>$s_1^*$ maximises P1’s <b>expected</b> payoff given $s_2^*$;</li><li>for <b>each type</b> $t$, $s_2^*(t)$ maximises that type’s payoff given $s_1^*$.</li></ul><p>Equivalently: an NE of the game whose players are P1, P2-meet and P2-avoid (“meta-players”).</p>`)}`,
  math: R`<p><b>The 2024 papers (prob. 1/3 meet, 2/3 avoid):</b></p>${BAYES2([{ p: '1/3', lab: '2 wishes to meet 1', cells: BOS_MEET }, { p: '2/3', lab: '2 wishes to avoid 1', cells: BOS_AVOID }])}
<p>P1’s payoff depends only on whether he meets her: B–B gives 3, S–S gives 1, else 0 — in <b>both</b> tables.</p>
<p><b>Fill the table</b>, column by column (first letter = meet type):</p>
<ul><li>(B,B): B always meets ⇒ $a=3$; S never ⇒ $p=0$.</li><li>(B,S): B meets the meet type ⇒ $b=\frac13\cdot3=1$; S meets the avoid type ⇒ $q=\frac23\cdot1=\frac23$.</li><li>(S,B): B meets the avoid type ⇒ $c=\frac23\cdot3=2$; S meets the meet type ⇒ $r=\frac13\cdot1=\frac13$.</li><li>(S,S): $d=0$, $t=1$.</li></ul>
${ETAB(['B', 'S'], ['(B,B)', '(B,S)', '(S,B)', '(S,S)'], [['a = 3', 'b = 1', 'c = 2', 'd = 0'], ['p = 0', 'q = 2/3', 'r = 1/3', 't = 1']], 'Player 1’s expected payoffs (π = 1/3).')}
<p><b>Find the BNE</b> — guess P1’s action, let each type reply, check P1:</p>
<ol><li>P1 plays B ⇒ meet type B (1 > 0), avoid type S (3 > 0) ⇒ P2 plays (B,S). P1: $b=1$ vs $q=\frac23$ ⇒ B ✓.</li><li>P1 plays S ⇒ meet type S, avoid type B ⇒ (S,B). P1: $c=2$ vs $r=\frac13$ ⇒ B, so S is not a best reply ✗.</li></ol>
${M.box('note', 'Result', R`<p>$$\boxed{\text{BNE}=(B,\ (B,S))}$$ for π = 1/3 and for π = 1/2 (b = 1.5 > q = 0.5).</p>`)}`,
  vis: R`${ETAB(['B', 'S'], ['(B,B)', '(B,S)', '(S,B)', '(S,S)'], [['3', '3π', '3(1−π)', '0'], ['0', '1−π', 'π', '1']], 'General formulas for the 3/1 BoS (P1 gets 3 at B–B, 1 at S–S). Plug in π.')}`,
  ex: [
    { lvl: 'Introductory', t: 'π = 1/2', q: R`<p>Same BoS, π = 1/2. Fill $a,\dots,t$.</p>`, s: R`<p>$a=3$, $b=1.5$, $c=1.5$, $d=0$; $p=0$, $q=0.5$, $r=0.5$, $t=1$. BNE (B,(B,S)).</p>` },
    { lvl: 'Standard', t: '2026 T2 payoffs', q: R`<p>Meet: (B,B) 1,2; (S,S) 2,1. Avoid: (B,B) 1,0; (B,S) 0,1; (S,B) 0,2; (S,S) 2,0. π = 1/2. Table and BNE?</p>`, s: R`<p>P1 gets 1 at B–B, 2 at S–S. $a=1$, $b=0.5$, $c=0.5$, $d=0$; $p=0$, $q=1$, $r=1$, $t=2$.</p><p>Try P1 = S: meet type S (1 > 0); avoid type vs S: B (2) > S (0) ⇒ (S,B). P1: $c=0.5$ vs $r=1$ ⇒ S ✓.</p><p>Try P1 = B: (B,S); P1: $b=0.5$ vs $q=1$ ⇒ S ✗.</p><p><b>BNE (S, (S,B)).</b> <b>Now suppose</b> S–S paid P1 only 0.5: then $q=0.25$, $b=0.5$ ⇒ the B guess works instead.</p>` },
    { lvl: 'Exam-level', t: 'θ game (2025 T2)', q: R`<p>θ = 0: U (1,−1) (−1,1); D (−1,1) (1,−1). θ = 1: U (1,1) (−1,−1); D (−1,1) (1,−1). P(θ=0) = 1/2; P2 knows θ. BNE?</p>`, s: R`<p>θ = 1 type: L gives 1 vs R gives −1 if U; 1 vs −1 if D ⇒ <b>L dominant</b>. θ = 0 type: matching pennies — L vs D, R vs U.</p><p>Try P1 = U: θ0 plays R. P1’s payoff: U $=\frac12(-1)+\frac12(1)=0$; D $=\frac12(1)+\frac12(-1)=0$ ⇒ U is a (weak) best reply ✓. BNE: <b>P1 U; θ=0 type R; θ=1 type L</b> (the official keys).</p><p>Try P1 = D: θ0 plays L. U $=\frac12(1)+\frac12(1)=1$ > D $=-1$ ⇒ ✗.</p>` }],
  conn: R`<p>Builds on <a href="#/c/incomplete">types</a>; the continuous version is the <a href="#/c/fpa">first-price auction</a>. Real life: negotiating without knowing whether the other side is keen or reluctant.</p>`,
  mis: R`<ul><li>Using P2’s numbers in P1’s table.</li><li>Swapping the column order: (B,S) means meet type B, avoid type S.</li><li>Stopping after the table — the BNE needs every type to best-reply.</li></ul>`,
  exam: R`${M.exam(R`<p>Speed routine: P1’s payoff from B is (payoff at B–B) × P(the types that play B). Fill 8 cells in under 2 minutes, then test both guesses for P1.</p>`)}` });

/* ---------------- first-price auction ---------------- */
C({ id: 'fpa', week: 6, title: 'First-price sealed-bid auction: bid half your value', pri: 'Medium',
  src: { notes: '✓ W6 §3.3, §4.2', text: '✓', lec: '✓ W6_L1c' }, prereq: ['bne', 'continuous-ne'],
  misShort: 'Bidding your true value in a first-price auction (that guarantees zero profit).',
  intu: R`<p>You and one rival bid in sealed envelopes. Highest bid wins and pays its bid.</p>
<p>Your value is $v$. If you bid $v$ and win, you pay $v$ — profit zero. Pointless.</p>
<p>So you shade: bid less than $v$.</p>
<p>Shade a lot → big profit if you win, but you rarely win.</p>
<p>Shade a little → you win often, but earn little.</p>
<p>The best shading balances these two forces. With two bidders and values uniform on [0,1], the answer is beautifully simple: <b>bid half your value</b>.</p>`,
  why: R`<ul><li>Classic BNE with continuous types; statement items on shading and “why not bid v”.</li><li>Links the Quiz 1 discrete auction to Bayesian reasoning.</li></ul>`,
  formal: R`<p>2 bidders. Values $v_1,v_2$ independent, uniform on $[0,1]$: $F(v)=v$.</p>
<p>Each knows own value only. Bids $b_i\ge0$. Winner pays own bid: payoff $v_i-b_i$; loser 0.</p>
<p><b>Guess</b> the rival bids $b_2=k\,v_2$.</p>`,
  math: R`<ol><li>Win if $b_1>k v_2$ ⇔ $v_2< b_1/k$. Probability $=b_1/k$.</li><li>Expected payoff: $(v_1-b_1)\frac{b_1}{k}$.</li><li>FOC: $\frac1k(v_1-2b_1)=0$ ⇒ $b_1=\frac{v_1}2$.</li><li>Same for player 2 ⇒ $k=\frac12$ is consistent.</li></ol>
${M.box('note', 'Result', R`<p>$$\boxed{b^*(v)=\frac v2}$$ With $n$ bidders: $b^*(v)=\frac{n-1}{n}v$ — more rivals, less shading.</p>`)}
<p><b>Why no profitable deviation?</b> Bid more than $v/2$: win more, but lose margin faster than you gain probability. Bid less: keep margin, lose too much probability. The FOC is exactly the balance point (the payoff is a downward parabola in $b_1$).</p>`,
  vis: R`${M.plot({ xr: [0, 0.8], yr: [0, 0.36], xt: [[0, '0'], [0.4, '0.4'], [0.8, '0.8']], yt: [[0, '0'], [0.16, '0.16'], [0.32, '0.32']], xlab: 'bid b', ylab: 'E[payoff]', lines: [{ f: b => Math.max(0, (0.8 - b) * Math.min(1, b / 0.5)), lab: 'v = 0.8' }], pts: [{ x: 0.4, y: 0.32, lab: 'b* = 0.4' }], cap: 'Value 0.8, rival bids half her value: expected payoff (0.8 − b)·2b peaks at b = 0.4.' })}`,
  ex: [
    { lvl: 'Introductory', t: 'Value 0.6', q: R`<p>Two bidders, uniform [0,1]. Your value is 0.6. Equilibrium bid?</p>`, s: R`<p>0.3.</p>` },
    { lvl: 'Standard', t: 'Probability of winning', q: R`<p>Value 0.6, rival bids half her value. Probability you win with the equilibrium bid; expected payoff?</p>`, s: R`<p>Win if $0.3>v_2/2$ ⇔ $v_2<0.6$: probability 0.6. Expected payoff $(0.6-0.3)(0.6)=0.18$.</p>` },
    { lvl: 'Exam-level', t: 'Three bidders', q: R`<p><b>Now suppose</b> 3 bidders. Value 0.6. Bid?</p>`, s: R`<p>$\frac23\times0.6=0.4$. Win probability $0.6^2=0.36$; payoff $0.2\times0.36=0.072$.</p>` }],
  conn: R`<p>A <a href="#/c/bne">BNE</a> with a continuum of types; best responses by calculus as in <a href="#/c/continuous-ne">continuous games</a> (Week 2). Real life: government procurement, art auctions — bids below valuations are rational, not stingy.</p>`,
  mis: R`<ul><li>Bidding $v$ (zero profit).</li><li>Using $P(\text{win})=b$ without dividing by the rival’s slope $k$.</li></ul>`,
  exam: R`${M.exam(R`<p>Remember the 3-line derivation: P(win) → expected payoff → FOC. Variants change the distribution or $n$.</p>`)}` });

/* ---------------- cooperative games & core ---------------- */
C({ id: 'coop-core', week: 6, title: 'Cooperative games: characteristic function, efficiency and the core', pri: 'Medium',
  src: { notes: '✓ W6 §3.4–3.5, §4.3, §5.2', text: '✓ Maschler et al. (core)', lec: '✓ W6_L2' }, prereq: ['coop'],
  misShort: 'Forgetting a two-player coalition constraint, which is what pins down the core.',
  intu: R`<p>A seller has one painting. It costs her 400 to part with.</p>
<p>Buyer 2 would pay up to 900. Buyer 3 would pay up to 1100.</p>
<p>Forget the rules of bargaining. Ask only: <b>which groups can create how much value?</b></p>
<p>Seller + Buyer 3 together create $1100-400=700$. That is the most anyone can create.</p>
<p>How should 700 be split? Buyer 2 cannot get anything — any deal that pays him leaves Seller + Buyer 3 better off doing it alone.</p>
<p>But Buyer 2 still matters: he guarantees the seller at least 500 (she could always sell to him).</p>
<p>So the seller gets between 500 and 700; Buyer 3 the rest. That range is the <b>core</b>.</p>`,
  why: R`<ul><li>Week 6 lecture content; likely conceptual/numeric items in new-pattern quizzes.</li><li>Marginal contribution = bargaining power: the cleanest “why” in the course.</li></ul>`,
  formal: R`<p>$N$ = the players.</p><p>A <b>coalition</b> $S$ = any non-empty group ($2^n-1$ of them).</p><p>$v(S)$ = the <b>characteristic function</b>: total value $S$ can create alone.</p><p>An <b>allocation</b> $x=(x_1,\dots,x_n)$ = who gets what.</p>
${M.box('note', 'Conditions', R`<ul><li><b>Individual rationality</b>: $x_i\ge v(\{i\})$.</li><li><b>Efficiency</b>: $\sum_i x_i=v(N)$.</li><li><b>Core</b>: efficient and $\sum_{i\in S}x_i\ge v(S)$ for <b>every</b> coalition $S$.</li></ul><p><b>Marginal contribution</b> $MC_i=v(N)-v(N\setminus\{i\})$ — an upper bound on $x_i$ in the core.</p>`)}`,
  math: R`<p><b>Painting game</b>: $v(1)=v(2)=v(3)=0$; $v(12)=500$; $v(13)=700$; $v(23)=0$; $v(123)=700$.</p>
<ol><li>Efficiency: $x_1+x_2+x_3=700$.</li><li>$\{1,3\}$: $x_1+x_3\ge700$ ⇒ $x_2\le0$ ⇒ with IR, $x_2=0$.</li><li>$\{1,2\}$: $x_1+x_2\ge500$ ⇒ $x_1\ge500$.</li><li>So $x_3=700-x_1\le200$.</li></ol>
${M.box('note', 'Result', R`<p>$$\boxed{\text{Core}=\{(x_1,0,700-x_1):500\le x_1\le700\}}$$</p><p>Marginal contributions: $MC_1=700$, $MC_2=0$, $MC_3=200$ — exactly the upper bounds.</p>`)}
<p><b>Why can no group object?</b> Any coalition $S$ already gets at least $v(S)$ — leaving would not help any group.</p>`,
  vis: R`<div class="fig"><svg viewBox="0 0 440 90" width="440" role="img" aria-label="core interval"><line x1="20" y1="45" x2="420" y2="45" stroke="var(--ink2)" stroke-width="2"/><rect x="306" y="35" width="114" height="20" fill="var(--good)" opacity="0.5"/>${[[20, '0'], [306, '500'], [420, '700']].map(([x, l]) => `<line x1="${x}" y1="38" x2="${x}" y2="52" stroke="var(--ink)"/><text x="${x}" y="72" font-size="12" text-anchor="middle">${l}</text>`).join('')}<text x="160" y="28" font-size="12" text-anchor="middle">seller guaranteed (Buyer 2’s threat)</text><text x="363" y="28" font-size="12" text-anchor="middle" fill="var(--good)">bargaining range</text></svg></div><div class="mcap">Seller’s share x₁ in the core: anywhere from 500 to 700.</div>`,
  ex: [
    { lvl: 'Introductory', t: 'Two players', q: R`<p>$v(1)=v(2)=0$, $v(12)=10$. Core?</p>`, s: R`<p>All $(x_1,10-x_1)$ with $0\le x_1\le10$.</p>` },
    { lvl: 'Standard', t: 'Raise Buyer 2’s value', q: R`<p><b>Now suppose</b> Buyer 2 would pay 1000. New core?</p>`, s: R`<p>$v(12)=600$ ⇒ $x_1\ge600$; $x_2=0$; seller gets 600–700; Buyer 3 gets 0–100. A stronger outside option for the seller.</p>` },
    { lvl: 'Exam-level', t: 'Empty core', q: R`<p>Three players; any two together create 1; all three create 1; singletons 0. Is the core non-empty?</p>`, s: R`<p>Need $x_1+x_2\ge1$, $x_1+x_3\ge1$, $x_2+x_3\ge1$. Adding: $2(x_1+x_2+x_3)\ge3$ ⇒ total ≥ 1.5 > 1 = $v(N)$. <b>Empty core</b> — every split is blocked by some pair.</p>` }],
  conn: R`<p>Extends <a href="#/c/coop">cooperative vs non-cooperative</a> (Week 1). Marginal contribution reappears as “added value” in <a href="#/c/coopetition">coopetition</a>. Real life: BATNA in negotiation — your floor is what you can get elsewhere.</p>`,
  mis: R`<ul><li>“Cooperative” does not mean altruistic — players are self-interested; only binding agreements are allowed.</li><li>Ignoring coalitions of size 2 when $n=3$.</li></ul>`,
  exam: R`${M.exam(R`<p>Write all $2^n-1$ constraints, start with the grand coalition, then the tightest two-player one.</p>`)}` });

C({ id: 'coopetition', week: 6, title: 'Coopetition: added value, PARTS and the value net', pri: 'Supporting',
  src: { notes: '✓ W6 §3.6, §5.3–5.4', text: '✓ Brandenburger & Nalebuff', lec: '✓ W6_L3' }, prereq: ['coop-core'],
  misShort: 'Thinking business is zero-sum: complementors expand the pie.',
  intu: R`<p>The professor holds 50 black cards. Each of 50 students holds one red card.</p>
<p>The dean pays ₹1000 for every red–black pair.</p>
<p>Who has the power? Each student’s <b>added value</b> is ₹1000 (without her, one fewer pair). The professor’s is ₹50,000.</p>
<p>Now the professor tears up 3 black cards. Only 47 pairs are possible.</p>
<p>The pie shrinks by ₹3000 — but now any single student is replaceable. Each student’s added value drops to <b>zero</b>.</p>
<p>By making his own side scarce, the professor captures almost everything.</p>
<p><b>Coopetition</b>: cooperate to make the pie big, compete to take your slice.</p>`,
  why: R`<ul><li>Concept/statement items (PARTS, value net, added value).</li></ul>`,
  formal: R`<p><b>Added value</b> of player $i$ = $v(N)-v(N\setminus\{i\})$ (same as marginal contribution).</p>
<p><b>PARTS</b>: Players, Added values, Rules, Tactics, Scope.</p>
<p><b>Value net</b>: Customers and Suppliers (vertical); Substitutors (competitors) and Complementors (horizontal).</p>`,
  math: R`${M.box('note', 'Result', R`<p>$$\boxed{\text{you cannot capture more than your added value}}$$</p><p>Why? If $x_i>v(N)-v(N\setminus\{i\})$, the others get $< v(N\setminus\{i\})$ and do better without you.</p>`)}
<p><b>Card game</b>: 50 pairs: $AV_{\text{student}}=50000-49000=1000$. 47 black cards: $AV_{\text{student}}=47000-47000=0$.</p>
<p><b>Information can hurt</b> (lecture 3): if your opponent knows you are better informed, they adapt — and a player who is known to be informed can end up with a lower payoff than if she were uninformed.</p>`,
  vis: R`<div class="fig"><svg viewBox="0 0 360 200" width="360" role="img" aria-label="value net"><g font-size="12.5" text-anchor="middle">${[[180, 30, 'Customers'], [180, 175, 'Suppliers'], [55, 103, 'Substitutors'], [305, 103, 'Complementors']].map(([x, y, l]) => `<rect x="${x - 55}" y="${y - 16}" width="110" height="26" rx="6" fill="var(--panel)" stroke="var(--ink2)"/><text x="${x}" y="${y + 2}">${l}</text>`).join('')}<rect x="145" y="87" width="70" height="26" rx="6" fill="var(--acc)" opacity="0.25" stroke="var(--acc)"/><text x="180" y="105" font-weight="700">Firm</text></g><g stroke="var(--ink2)"><line x1="180" y1="44" x2="180" y2="87"/><line x1="180" y1="113" x2="180" y2="159"/><line x1="110" y1="100" x2="145" y2="100"/><line x1="215" y1="100" x2="250" y2="100"/></g></svg></div><div class="mcap">The value net. A complementor makes your product more valuable (Airbus orders from two airlines lower everyone’s costs).</div>`,
  ex: [
    { lvl: 'Introductory', t: 'Added value', q: R`<p>50 red, 50 black, ₹1000 per pair. Added value of one student?</p>`, s: R`<p>₹1000.</p>` },
    { lvl: 'Standard', t: 'Scarcity', q: R`<p><b>Now suppose</b> there are 52 students and 50 black cards. Added value of one student?</p>`, s: R`<p>Removing one student still leaves 51 ≥ 50 ⇒ still 50 pairs ⇒ added value 0.</p>` },
    { lvl: 'Exam-level', t: 'PARTS label', q: R`<p>An airline signs a most-favoured-customer clause with its supplier. Which PARTS lever is this?</p>`, s: R`<p><b>Rules</b> (a contract changing the game’s rules).</p>` }],
  conn: R`<p>Added value = <a href="#/c/coop-core">marginal contribution</a> (core upper bound). Real life: Intel + Microsoft (complementors), hotel chains sharing booking platforms.</p>`,
  mis: R`<ul><li>Substitutor vs complementor mix-ups.</li><li>Believing more information always helps.</li></ul>`,
  exam: R`${M.exam(R`<p>Know the five letters of PARTS and the four corners of the value net.</p>`)}` });

/* ---------------- Week 6 checkpoints ---------------- */
Q({ id: 'cp-incomplete-1', cp: 'incomplete', week: 6, diff: 'Easy', cat: 'Bayesian games', type: 'num', stem: R`Player 2 has 3 types and 2 actions. How many pure strategies does she have?`, ans: 8, sol: R`<p>$2^3=8$.</p>` });
Q({ id: 'cp-incomplete-2', cp: 'incomplete', week: 6, diff: 'Moderate', cat: 'Bayesian games', type: 'mcq', stem: R`Which situation is a game of incomplete information?`, opts: ['Chess', 'Simultaneous rock–paper–scissors', 'A sealed-bid auction with private valuations', 'Sequential PD with observed moves'], ans: 2, sol: R`<p>Unknown rival payoffs (values).</p>`, why: ['Perfect and complete.', 'Imperfect but complete.', 'Correct.', 'Complete.'] });
Q({ id: 'cp-incomplete-3', cp: 'incomplete', week: 6, diff: 'Moderate', cat: 'Bayesian games', type: 'short', stem: R`Explain Harsanyi’s transformation in two sentences.`, sol: R`<p>Model uncertainty about payoffs as Nature choosing each player’s type with a commonly known prior. Each player observes only her own type, turning the game into one of imperfect (but complete) information that can be solved as BNE.</p>` });
Q({ id: 'cp-bayes-1', cp: 'bayes', week: 6, diff: 'Moderate', cat: 'Probability & Bayes', type: 'num', stem: R`Urns 4 blue + 1 red or 4 red + 1 blue, equal priors. First draw red. P(blue-majority)?`, ans: 0.2, sol: R`<p>$\frac{1/5}{1/5+4/5}=\frac15$.</p>` });
Q({ id: 'cp-bayes-2', cp: 'bayes', week: 6, diff: 'Difficult', cat: 'Probability & Bayes', type: 'num', stem: R`Urns 3:1 as usual, prior P(red-majority) = 1/4. One red draw. Posterior P(red-majority)?`, ans: 0.5, sol: R`<p>$\frac{(3/4)(1/4)}{(3/4)(1/4)+(1/4)(3/4)}=\frac12$.</p>` });
Q({ id: 'cp-bayes-3', cp: 'bayes', week: 6, diff: 'Moderate', cat: 'Probability & Bayes', type: 'mcq', stem: R`In Bayes’ rule, the denominator is`, opts: ['The prior', 'The likelihood of the evidence under H', 'The total probability of the evidence', 'The posterior'], ans: 2, sol: R`<p>$P(E)=\sum P(E\mid H_k)P(H_k)$.</p>`, why: ['Numerator factor.', 'Numerator factor.', 'Correct.', 'Output.'] });
Q({ id: 'cp-bayes-4', cp: 'bayes', week: 6, diff: 'Moderate', cat: 'Probability & Bayes', type: 'short', stem: R`Why do equal priors cancel in Bayes’ rule?`, sol: R`<p>Every term in numerator and denominator is multiplied by the same prior, so it factors out; the posterior is the likelihood’s share of the total likelihood.</p>` });
Q({ id: 'cp-bne-1', cp: 'bne', week: 6, diff: 'Moderate', cat: 'Bayesian games', type: 'num', stem: R`3/1 BoS (P1 gets 3 at B–B, 1 at S–S), P(meet) = 1/4. Value of $c$ = P1’s expected payoff from B when P2 plays (S,B)?`, ans: 2.25, sol: R`<p>B meets the avoid type (prob 3/4): $3\times\frac34=2.25$.</p>` });
Q({ id: 'cp-bne-2', cp: 'bne', week: 6, diff: 'Moderate', cat: 'Bayesian games', type: 'num', stem: R`Same game, P(meet) = 1/4. Value of $q$ = P1’s expected payoff from S when P2 plays (B,S)?`, ans: 0.75, sol: R`<p>S meets the avoid type: $1\times\frac34$.</p>` });
Q({ id: 'cp-bne-3', cp: 'bne', week: 6, diff: 'Difficult', cat: 'Bayesian games', type: 'mcq', stem: R`Same game with P(meet) = 1/4. BNE?`, opts: ['(B, (B,S))', '(S, (S,B))', '(B, (B,B))', 'No pure BNE'], ans: 0, sol: R`<p>Guess B ⇒ types play (B,S). P1: $b=3\times\frac14=0.75$ vs $q=1\times\frac34=0.75$ — a tie, so B is a (weak) best reply ⇒ (B,(B,S)) is a BNE. Guess S ⇒ (S,B): $c=2.25>r=0.25$ ⇒ P1 switches to B ✗.</p>`, why: ['Correct (P1 is exactly indifferent).', 'P1 prefers B against (S,B).', 'The avoid type would not play B against B.', 'One pure BNE exists.'] });
Q({ id: 'cp-bne-4', cp: 'bne', week: 6, diff: 'Moderate', cat: 'Bayesian games', type: 'short', stem: R`Define a Bayesian Nash equilibrium and explain the meta-player view.`, sol: R`<p>A profile where each player’s strategy (an action for each of her types) maximises each type’s expected payoff given the others’ strategies and the prior. Meta-player view: treat each type as a separate player; a BNE is an NE of that expanded game.</p>` });
Q({ id: 'cp-fpa-1', cp: 'fpa', week: 6, diff: 'Easy', cat: 'Auctions', type: 'num', stem: R`Two bidders, values uniform on [0,1], first-price. Equilibrium bid of a bidder with value 0.9?`, ans: 0.45, sol: R`<p>$v/2$.</p>` });
Q({ id: 'cp-fpa-2', cp: 'fpa', week: 6, diff: 'Moderate', cat: 'Auctions', type: 'num', stem: R`Five bidders, uniform [0,1], first-price. Equilibrium bid for value 0.5?`, ans: 0.4, sol: R`<p>$\frac45\times0.5$.</p>` });
Q({ id: 'cp-fpa-3', cp: 'fpa', week: 6, diff: 'Difficult', cat: 'Auctions', type: 'num', stem: R`Two bidders, uniform [0,1]; the rival bids $v_2/2$. Your value is 0.5 and you bid 0.2. Expected payoff?`, ans: 0.12, sol: R`<p>Win iff $v_2<0.4$: prob 0.4. Payoff $(0.5-0.2)(0.4)=0.12$ (vs 0.125 at the optimal bid 0.25).</p>` });
Q({ id: 'cp-fpa-4', cp: 'fpa', week: 6, diff: 'Moderate', cat: 'Auctions', type: 'short', stem: R`Explain the trade-off behind bid shading.`, sol: R`<p>A higher bid raises the probability of winning but lowers the profit $v-b$ when you win. The optimal bid equates the marginal gain in probability × margin with the marginal loss in margin × probability.</p>` });
Q({ id: 'cp-coop-core-1', cp: 'coop-core', week: 6, diff: 'Moderate', cat: 'Cooperative games', type: 'num', stem: R`Seller cost 400; buyers value 900 and 1100. Minimum core payoff of the seller?`, ans: 500, sol: R`<p>$x_1\ge v(\{1,2\})=500$.</p>` });
Q({ id: 'cp-coop-core-2', cp: 'coop-core', week: 6, diff: 'Moderate', cat: 'Cooperative games', type: 'num', stem: R`Same game. Marginal contribution of the 1100-buyer?`, ans: 200, sol: R`<p>$700-500$.</p>` });
Q({ id: 'cp-coop-core-3', cp: 'coop-core', week: 6, diff: 'Difficult', cat: 'Cooperative games', type: 'mcq', stem: R`3 players, $v(i)=0$, $v(ij)=0.6$ for every pair, $v(123)=1$. Is (1/3, 1/3, 1/3) in the core?`, opts: ['Yes', 'No — a pair gets less than 0.6', 'No — not efficient', 'No — violates IR'], ans: 0, sol: R`<p>Each pair gets 2/3 ≥ 0.6; total 1 ✓.</p>`, why: ['Correct.', '2/3 > 0.6.', 'Sums to 1.', 'All ≥ 0.'] });
Q({ id: 'cp-coop-core-4', cp: 'coop-core', week: 6, diff: 'Moderate', cat: 'Cooperative games', type: 'short', stem: R`Why is a player’s marginal contribution an upper bound on her core payoff?`, sol: R`<p>If $x_i>v(N)-v(N\setminus\{i\})$ then the others together get less than $v(N\setminus\{i\})$, so the coalition $N\setminus\{i\}$ blocks.</p>` });
Q({ id: 'cp-coopetition-1', cp: 'coopetition', week: 6, diff: 'Easy', cat: 'Cooperative games', type: 'mcq', stem: R`In PARTS, the “A” stands for`, opts: ['Actions', 'Added values', 'Alliances', 'Auctions'], ans: 1, sol: R`<p>Players, Added values, Rules, Tactics, Scope.</p>`, why: ['No.', 'Correct.', 'No.', 'No.'] });
Q({ id: 'cp-coopetition-2', cp: 'coopetition', week: 6, diff: 'Moderate', cat: 'Cooperative games', type: 'num', stem: R`Card game: 50 red (students), 48 black (professor), ₹1000 per pair. Added value of one student (₹)?`, ans: 0, sol: R`<p>Without her, still 48 pairs.</p>` });
Q({ id: 'cp-coopetition-3', cp: 'coopetition', week: 6, diff: 'Moderate', cat: 'Cooperative games', type: 'short', stem: R`Give an example of a complementor and explain how it changes the pie.`, sol: R`<p>Hardware and software makers: better software raises the value of hardware (and vice versa), increasing $v(N)$ for both.</p>` });
