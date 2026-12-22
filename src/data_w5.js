/* ===================== WEEK 5 — Repeated games & evolutionary game theory ===================== */
WEEKS.push({ n: 5, short: 'Repeated & ESS', title: 'Repeated Games & Evolutionary Game Theory', blurb: 'What changes when the same game is played again and again: backward induction in finite repetition, the “shadow of the future” with several stage equilibria, discounting, grim trigger and tit-for-tat, the folk theorem — then evolution: symmetric games, fitness, evolutionarily stable strategies and the Hawk–Dove polymorphism.',
  topics: [
    { title: '5.1 Finitely repeated games', cs: ['rep-finite', 'rep-multi'] },
    { title: '5.2 Infinitely repeated games', cs: ['discount', 'grim', 'tft-folk'] },
    { title: '5.3 Evolutionary game theory', cs: ['egt-sym', 'ess', 'hawk-dove'] }] });

/* Payoff-stream picture: rows = [{lab, vals:[..], c}] → bars per period. */
const STREAM = (rows, o = {}) => {
  const n = Math.max(...rows.map(r => r.vals.length)), bw = o.bw || 34, gap = 10, L = 120, H = 46, top = 14;
  const mx = Math.max(...rows.flatMap(r => r.vals.map(Math.abs)), 1);
  const W = L + n * (bw + gap) + 40, Ht = top + rows.length * (H + 26) + 18;
  let s = `<svg viewBox="0 0 ${W} ${Ht}" width="${W}" role="img" aria-label="payoff streams">`;
  for (let t = 0; t < n; t++) s += `<text x="${L + t * (bw + gap) + bw / 2}" y="${Ht - 4}" font-size="11" text-anchor="middle" fill="var(--muted)">t=${t + (o.t0 ?? 0)}</text>`;
  rows.forEach((r, k) => {
    const base = top + k * (H + 26) + H;
    s += `<text x="${L - 8}" y="${base - H / 2 + 4}" font-size="12.5" text-anchor="end" font-weight="600" fill="${r.c || 'var(--ink)'}">${r.lab}</text>`;
    s += `<line x1="${L - 4}" y1="${base}" x2="${L + n * (bw + gap)}" y2="${base}" stroke="var(--ink2)"/>`;
    r.vals.forEach((v, t) => {
      const h = Math.abs(v) / mx * (H - 6), x = L + t * (bw + gap);
      s += `<rect x="${x}" y="${v >= 0 ? base - h : base}" width="${bw}" height="${h}" rx="3" fill="${r.c || 'var(--acc)'}" opacity="${o.fade ? Math.max(0.25, Math.pow(o.fade, t)) : 0.85}"/>`;
      s += `<text x="${x + bw / 2}" y="${v >= 0 ? base - h - 3 : base + h + 11}" font-size="11.5" text-anchor="middle">${v}</text>`;
    });
    if (r.tail) s += `<text x="${L + n * (bw + gap) + 4}" y="${base - 6}" font-size="13" fill="var(--muted)">…</text>`;
  });
  return `<div class="fig">${s}</svg></div>` + (o.cap ? `<div class="mcap">${o.cap}</div>` : '');
};
const PD5 = (cap, ne) => M.mat({ rows: ['C', 'D'], cols: ['C', 'D'], cells: [['2, 2', '0, 3'], ['3, 0', '1, 1']], br: true, ne: ne || 'auto', cap });

/* ---------------- 5.1 Finitely repeated games, unique stage NE ---------------- */
C({ id: 'rep-finite', week: 5, title: 'Finitely repeated games with a unique stage equilibrium', pri: 'High',
  src: { notes: '✓ W5 §3.1–3.3, §4.1', text: '✓ repeated games chapter', lec: '✓ W5_L1' }, prereq: ['backward', 'spe', 'pd'],
  misShort: 'Thinking that “we will meet again” makes cooperation rational even when the last round is known and the stage NE is unique.',
  intu: R`<p>Two shopkeepers on the same street play the prisoners’ dilemma every week.</p>
<p>Each week each can keep prices high (cooperate, C) or undercut (defect, D).</p>
<p>In one meeting, undercutting is always better for each of them — that is what makes it a prisoners’ dilemma.</p>
<p>But they meet every week. Surely the fear of being punished next week keeps prices high?</p>
<p>Suppose both know the street will be demolished after exactly 10 weeks.</p>
<p>Think about week 10. There is no week 11. Nothing you do can be rewarded or punished later.</p>
<p>So week 10 is just a one-shot prisoners’ dilemma: both undercut.</p>
<p>Now week 9. Both already know week 10 will be (D, D) whatever happens in week 9.</p>
<p>So week 9 cannot be rewarded or punished either. It too is a one-shot game: both undercut.</p>
<p>The same logic walks backwards, week by week, to week 1.</p>
<p><b>The surprise:</b> with a known last round and a unique stage equilibrium, repetition changes nothing. Cooperation unravels from the end.</p>`,
  why: R`<ul><li>Every Quiz 2 paper (2024 T2, 2025 T3, 2026 T2) opens a block with “Unique NE of this game is…” and “Suppose this game is repeatedly played finite times…”.</li><li>2026 T2 added four numeric items: build the second-period payoff matrix (add the first-period payoff to every cell).</li><li>The logic (last period first) is the backward induction of Week 4, applied to a repeated game.</li></ul>`,
  formal: R`${M.def(R`<p>Start with one ordinary game. Call it the <b>stage game</b> $G$.</p>
<p>$T$ = the number of times $G$ is played. $T$ is finite and known to everyone.</p>
<p>Each play is a <b>round</b> (or period), $t=1,2,\dots,T$.</p>
<p>Before round $t$, every player sees everything played in rounds $1,\dots,t-1$ (the <b>history</b>).</p>
<p>A strategy says what to play in every round <em>after every possible history</em>.</p>
<p>Total payoff = the sum of stage payoffs: $U_i=\sum_{t=1}^{T}u_i(a^t)$.</p>
<p>The repeated game is called $G(T)$.</p>`)}
<p><b>In words:</b> a repeated game is one long sequential game. Each round is a stage; the history is what you have seen; your strategy is a complete plan that can react to it.</p>`,
  math: R`<p><b>The theorem.</b></p>
${M.box('note', 'Result', R`<p>If the stage game $G$ has a <b>unique</b> Nash equilibrium $s^*$, then $G(T)$ has a unique subgame-perfect equilibrium: play $s^*$ in every round, after every history.</p><p>$$\boxed{\text{unique stage NE}\;\Rightarrow\;\text{play it in all }T\text{ rounds}}$$</p>`)}
<p><b>Why? (the backward-induction check)</b></p>
<ol><li><b>Round $T$.</b> No future. The round-$T$ subgame is exactly $G$. Its only NE is $s^*$. So $s^*$ is played whatever happened before.</li>
<li><b>Round $T-1$.</b> Your total from here = (round $T-1$ payoff) + $u(s^*)$. The second part is a constant you cannot change. Maximising the total is the same as maximising the round-$(T-1)$ payoff. So round $T-1$ is just $G$ again ⇒ $s^*$.</li>
<li><b>Repeat</b> for $T-2,\dots,1$.</li></ol>
<p><b>The “add a constant” trick (2026 T2 items).</b> When round 2 will be $(D,D)$ for sure, the round-1 matrix is the stage matrix <em>plus the round-2 payoff in every cell</em>. Adding the same constant to all of a player’s payoffs never changes their best responses.</p>
<p><b>Counting subgames.</b> With a $2\times2$ stage game there are 4 possible round-1 outcomes. $T=2$: 1 (whole game) + 4 (one round-2 subgame per history) = <b>5 subgames</b>. $T=3$: $1+4+16=21$.</p>`,
  vis: R`${STREAM([{ lab: 'Plan “always C”', vals: [2, 2, 2, 2, 2], c: 'var(--good)' }, { lab: 'Backward-induction play', vals: [1, 1, 1, 1, 1], c: 'var(--bad)' }], { t0: 1, cap: 'PD (C,C)=(2,2), (D,D)=(1,1), T = 5. Cooperation would earn 10 in total; the only SPE earns 5. The last round unravels everything before it.' })}`,
  ex: [
    { lvl: 'Introductory', t: 'T = 2, see the unravelling', q: R`<p>Stage game: the lecture PD below, played twice. Total payoff = sum. Find the SPE.</p>${PD5('Stage game (row = player 1).')}`,
      s: R`<p><b>Round 2.</b> Four histories (CC, CD, DC, DD), four identical subgames. In each, D strictly dominates C (3 > 2 and 1 > 0). So round 2 is (D, D) → (1, 1) after every history.</p>
<p><b>Round 1.</b> Add (1, 1) to every cell:</p>${M.mat({ rows: ['C', 'D'], cols: ['C', 'D'], cells: [['3, 3', '1, 4'], ['4, 1', '2, 2']], br: true, ne: 'auto', cap: 'Round-1 matrix = stage + (1,1).' })}
<p>D still strictly dominates (4 > 3, 2 > 1). Round 1 is (D, D).</p><p><b>Now suppose</b> the round-2 payoff of (D, D) were (100, 100). Every round-1 cell rises by 100 — still a constant — and D still dominates. The <em>size</em> of the future payoff does not matter; only whether it can depend on today’s play.</p>` },
    { lvl: 'Standard', t: '2026 T2 numbers', q: R`<p>Stage PD (player 2 on rows, player 1 on columns): (C,C) 4,4; (P2 C, P1 D) 1,5; (P2 D, P1 C) 5,1; (D,D) 3,3. Played twice; both play their dominant strategy in period 1. Write the payoffs at the end of period 2 for each period-2 cell.</p>`,
      s: R`<p>Period 1 was (D, D), worth (3, 3). Add 3 to every entry of the stage matrix:</p>${M.mat({ rows: ['Cooperate', 'Defect'], cols: ['Cooperate', 'Defect'], cells: [['7, 7', '4, 8'], ['8, 4', '6, 6']], rp: 'Player 2', cp: 'Player 1', cap: 'Labels in the paper: j,k | l,m / p,q | r,s ⇒ j = 7, l = 4, m = 8, r = 6.' })}<p>Read the labels cell by cell: first cell (j, k) = (7, 7); second (l, m) = (4, 8); bottom-right (r, s) = (6, 6).</p>` },
    { lvl: 'Exam-level', t: 'T = 1000', q: R`<p>The PD above is played 1000 times. A friend says: “With so many rounds, cooperating early must pay — the punishment later is huge.” Is cooperation in round 1 part of any SPE?</p>`,
      s: R`<p>No. Round 1000 is (D,D) whatever the history; given that, round 999 is a one-shot PD; and so on back to round 1. The SPE is (D,D) in all 1000 rounds. The number of rounds is irrelevant — what matters is that the last round is <b>known</b> and the stage NE is <b>unique</b>. (Experiments show people do cooperate early; that is evidence that real players are not fully rational or not sure the other is.)</p>` }],
  conn: R`<p>Same tool as <a href="#/c/backward">backward induction</a> and <a href="#/c/spe">SPE</a> in Week 4. Breaks down in two ways: several stage equilibria (<a href="#/c/rep-multi">shadow of the future</a>) or no last round (<a href="#/c/grim">infinitely repeated games</a>). Real-world reading: fixed-term contracts and “end-game” behaviour — a firm about to exit stops caring about its reputation.</p>`,
  mis: R`<ul><li>“Last period: cooperate is dominant for a particular history” — wrong. In the last period <b>defect is dominant irrespective of history</b> (the PYQ key).</li><li>Adding the first-period payoff only to the (D,D) cell. Every cell gets the same constant.</li><li>Counting subgames as 4 for $T=2$: you forgot the whole game itself (answer 5).</li></ul>`,
  exam: R`${M.exam(R`<p>Asked as: (1) unique NE of the stage PD; (2) the four “last period” statements — pick “Defect is a dominant strategy irrespective of history”; (3) numeric cells of the period-2 matrix. Fast method: stage NE payoff + stage cell.</p>`)}` });

/* ---------------- multiple stage equilibria ---------------- */
const L2G = (cap, ne) => M.mat({ rows: ['U', 'D'], cols: ['L', 'C', 'R'], cells: [['3, 3', '4, 4', '0, 0'], ['0, 0', '0, 0', '1, 1']], br: true, ne: ne || 'auto', cap });
C({ id: 'rep-multi', week: 5, title: 'Several stage equilibria: the shadow of the future', pri: 'Medium',
  src: { notes: '✓ W5 §3.4, §5.2', text: '✓', lec: '✓ W5_L2' }, prereq: ['rep-finite'],
  misShort: 'Believing finite repetition can never support a non-equilibrium action.',
  intu: R`<p>Two flatmates cook dinner twice: tonight and tomorrow.</p>
<p>Tomorrow there are two “stable” ways to share the kitchen: a friendly one (both happy) and a sulky one (both unhappy). Each is a Nash equilibrium of tomorrow’s game.</p>
<p>Tonight, one flatmate could grab a little extra for herself.</p>
<p>The other says: “If you behave tonight, tomorrow we go friendly. If you grab, tomorrow we go sulky.”</p>
<p>Is that threat believable? Yes! Sulky is an equilibrium — nobody has a reason to break it tomorrow.</p>
<p>So tomorrow’s choice of equilibrium works as a <b>reward or a punishment</b> for tonight.</p>
<p>If the reward–punishment gap is bigger than what grabbing gains tonight, nobody grabs.</p>
<p><b>The surprise:</b> even with a known last round, repetition can sustain behaviour that is <em>not</em> a stage equilibrium — as long as the stage game has more than one equilibrium.</p>`,
  why: R`<ul><li>Explains exactly which half of the PYQ statement “finite repetition cannot sustain cooperation” is true (unique NE) and when it fails (multiple NE).</li><li>New-pattern papers use “choose the incorrect statement” — this distinction is the classic trap.</li></ul>`,
  formal: R`<p>Stage game with two NE: a <b>good</b> one $s^G$ and a <b>bad</b> one $s^B$, with $u_i(s^G)>u_i(s^B)$.</p>
<p>Target: play some profile $a$ in round 1 that is <em>not</em> a stage NE.</p>
<p>Plan: round 1 play $a$. Round 2: if round 1 was $a$, play $s^G$; otherwise play $s^B$.</p>
<p>$g_i$ = player $i$’s best one-round gain from deviating from $a$.</p>
${M.box('note', 'Condition', R`<p>$$\boxed{g_i\;\le\;u_i(s^G)-u_i(s^B)\quad\text{for every player } i}$$</p><p>In words: what you grab today must be no more than what you lose tomorrow.</p>`)}`,
  math: R`<p><b>Lecture game</b> (cells as reconstructed in the lecture notes):</p>${L2G('Stage NE: (U,C) → (4,4) and (D,R) → (1,1). (U,L) → (3,3) is not an NE: P2 would switch to C.')}
<p><b>Plan.</b> Round 1: (U, L). Round 2: (U, C) if round 1 was (U, L); otherwise (D, R).</p>
<p><b>Why it works — check every deviation:</b></p>
<ul><li>Follow the plan: P2 gets $3+4=7$.</li><li>P2 deviates to C in round 1: $4+1=5<7$. ✗ no gain.</li><li>P2 deviates to R: $0+1=1$. ✗</li><li>P1 deviates to D: $0+1=1<7$. ✗</li><li>Round 2 after any history: the prescribed profile is a stage NE ⇒ no one deviates (credible).</li></ul>
<p>Gap check: $g_2=4-3=1\le 4-1=3$. ✓ So (U, L) in round 1, then (U, C), is an SPE outcome.</p>`,
  vis: R`${STREAM([{ lab: 'P2 follows', vals: [3, 4], c: 'var(--good)' }, { lab: 'P2 grabs (C)', vals: [4, 1], c: 'var(--bad)' }], { t0: 1, cap: 'Grabbing earns +1 today and costs −3 tomorrow. Totals: 7 vs 5.' })}`,
  ex: [
    { lvl: 'Introductory', t: 'Totals', q: R`<p>In the lecture game, what is P2’s total payoff from following the plan, and from deviating to C in round 1?</p>`, s: R`<p>Follow: 3 + 4 = 7. Deviate: 4 + 1 = 5. Following is better.</p>` },
    { lvl: 'Standard', t: 'Shrink the reward', q: R`<p><b>Now suppose</b> the good NE paid only (2, 2) instead of (4, 4) (and (U,C) stays an NE). Can (U, L) still be sustained in round 1?</p>`, s: R`<p>Gap = 2 − 1 = 1; gain = 4 − 3 = 1. $1\le1$ ✓ — just barely (P2 is indifferent: 3 + 2 = 5 = 4 + 1). Any smaller reward and the plan fails.</p>` },
    { lvl: 'Exam-level', t: 'Which games allow it?', q: R`<p>Stage game A has a unique NE. Stage game B has two NE with payoffs (5,5) and (2,2). Both played twice. In which can a non-NE profile appear in round 1 of an SPE?</p>`, s: R`<p>Only B. In A, round 2 is fixed whatever happens, so round 1 cannot be rewarded or punished. In B, the 3-point gap is a lever: any round-1 profile whose one-shot gains are at most 3 for each player can be sustained.</p>` }],
  conn: R`<p>Contrast with <a href="#/c/rep-finite">unique stage NE</a>. In infinite games the lever is the whole future instead of a second equilibrium — see <a href="#/c/grim">grim trigger</a>. Real life: a referee’s threat to send a team to a worse (but still stable) tournament bracket.</p>`,
  mis: R`<ul><li>Using a non-equilibrium punishment in the last round — not credible. Round-2 play must be a stage NE after every history.</li><li>Comparing only round-1 payoffs (4 > 3 “so P2 deviates”) and forgetting round 2.</li></ul>`,
  exam: R`${M.exam(R`<p>Statement items: “With a unique stage NE, finite repetition cannot sustain cooperation” — TRUE. “Finite repetition never sustains non-NE play” — FALSE (multiple NE).</p>`)}` });

/* ---------------- discounting ---------------- */
C({ id: 'discount', week: 5, title: 'Infinite horizon: discounting and present value', pri: 'High',
  src: { notes: '✓ W5 §3.5, §4.2', text: '✓', lec: '✓ W5_L3' }, prereq: ['rep-finite'],
  misShort: 'Writing PV = v/(1−δ) for a stream that starts tomorrow (it is δv/(1−δ)).',
  intu: R`<p>₹100 today or ₹100 next year? Today, of course.</p>
<p>So a rupee tomorrow is worth a bit less than a rupee today — say 90 paise. That 0.9 is the <b>discount factor</b> δ.</p>
<p>A rupee two years away is worth $0.9\times0.9=0.81$ today. Three years: $0.729$. And so on.</p>
<p>Now imagine the game never has a final round. Without a last round, backward induction has nowhere to start.</p>
<p>And adding up ₹2 forever gives infinity — useless for comparisons.</p>
<p>Discounting fixes this: the far future shrinks, so an endless stream adds up to a finite number.</p>
<p>Another reading: after each round, the relationship continues with probability $p$. A payoff $t$ rounds away counts only if we are still playing — probability $p^t$. So $p$ acts exactly like δ.</p>`,
  why: R`<ul><li>Every grim-trigger question (2024 T3, 2025 T2, 2026 T2) is a comparison of two present values.</li><li>The single formula you must not get wrong: $v/(1-\delta)$.</li></ul>`,
  formal: R`<p>$\delta\in(0,1)$ = discount factor (how much 1 unit next round is worth today).</p>
<p>$v_t$ = payoff in round $t$, with $t=0$ = today.</p>
<p>Present value: $PV=\sum_{t=0}^{\infty}\delta^t v_t$.</p>
<p>Three meanings of δ:</p><ul><li>patience (time preference);</li><li>interest: $\delta=\frac1{1+r}$;</li><li>continuation probability: $\delta=p$.</li></ul>`,
  math: R`${M.box('note', 'Key sums', R`<p>$$\boxed{v+\delta v+\delta^2v+\dots=\frac{v}{1-\delta}}$$</p><p>Starting tomorrow: $\delta v+\delta^2v+\dots=\dfrac{\delta v}{1-\delta}$.</p><p>“$x$ today, then $y$ forever after”: $x+\dfrac{\delta y}{1-\delta}$.</p>`)}
<p><b>Why $\frac{v}{1-\delta}$?</b> Call the sum $S=v+\delta v+\delta^2v+\dots$. Then $\delta S=\delta v+\delta^2v+\dots$. Subtract: $S-\delta S=v$, so $S=\frac v{1-\delta}$.</p>
<p><b>Average (per-round) payoff:</b> $(1-\delta)\,PV$. For a constant stream it equals $v$ — handy for the folk theorem.</p>`,
  vis: R`${STREAM([{ lab: '2 every round', vals: [2, 1.8, 1.62, 1.46, 1.31, 1.18], c: 'var(--acc)', tail: true }], { fade: 0.9, cap: 'Value today of 2 per round at δ = 0.9: 2, 1.8, 1.62, … The bars shrink geometrically and add up to 2/(1−0.9) = 20.' })}`,
  ex: [
    { lvl: 'Introductory', t: 'Constant stream', q: R`<p>Payoff 2 every round forever, δ = 0.9. Present value?</p>`, s: R`<p>$2/(1-0.9)=20$. <b>Now suppose</b> δ = 0.5: $2/0.5=4$. Impatient players value the future much less.</p>` },
    { lvl: 'Standard', t: 'Today vs forever after', q: R`<p>3 today, then 1 every round forever, δ = 0.5.</p>`, s: R`<p>$3+\frac{0.5\times1}{0.5}=3+1=4$. Compare cooperation at 2 forever: $2/0.5=4$. Equal! — δ = 1/2 is exactly the lecture threshold.</p>` },
    { lvl: 'Exam-level', t: 'Interest + continuation', q: R`<p>Interest rate 25% per round, and the relationship survives each round with probability 0.9. Effective δ?</p>`, s: R`<p>Both effects multiply: $\delta=\frac1{1.25}\times0.9=0.8\times0.9=0.72$.</p>` }],
  conn: R`<p>Feeds directly into <a href="#/c/grim">grim trigger</a> and the <a href="#/c/tft-folk">folk theorem</a>. Real life: an annuity’s price is exactly $v/(1-\delta)$; “δ close to 1” = patient players or long-lasting relationships.</p>`,
  mis: R`<ul><li>Mixing up $\frac{v}{1-\delta}$ (starts today) and $\frac{\delta v}{1-\delta}$ (starts tomorrow).</li><li>Using $1-\delta$ as the discount factor.</li></ul>`,
  exam: R`${M.exam(R`<p>Whenever you see “infinitely repeated” and “δ”, write the two streams (follow vs deviate) as present values, then solve the inequality.</p>`)}` });

/* ---------------- grim trigger ---------------- */
const GT3 = M.mat({ rows: ['T', 'M', 'B'], cols: ['L', 'C', 'R'], cells: [['6, 6', '−1, 7', '−2, 8'], ['7, −1', '4, 4', '−1, 5'], ['8, −2', '5, −1', '0, 0']], br: true, ne: 'auto', cap: '2026 T2 stage game. Underlined = best responses. Unique NE (B, R).' });
C({ id: 'grim', week: 5, title: 'Grim trigger and the critical discount factor', pri: 'High',
  src: { notes: '✓ W5 §3.6, §4.3', text: '✓', lec: '✓ W5_L3' }, prereq: ['discount', 'spe'],
  misShort: 'Using the cooperative payoff as the deviation payoff, or the deviator’s worst payoff as the punishment.',
  intu: R`<p>Two cartels agree to keep output low forever.</p>
<p>Each can cheat for one big month. What stops them?</p>
<p>The rule: “I keep the deal as long as you do. The first time you cheat, I flood the market <b>forever</b>.”</p>
<p>That rule is the <b>grim trigger</b>.</p>
<p>Cheating gives a one-time jump. Then you live in the price war for ever.</p>
<p>A patient player (δ near 1) cares a lot about all those future months — the jump is not worth it.</p>
<p>An impatient player (δ near 0) cares only about today — they grab.</p>
<p>So there is a <b>cut-off</b> δ*. Above it, the deal holds.</p>
<p>And the punishment is credible: flooding the market forever is the stage Nash equilibrium played every round, so no one wants to stop punishing.</p>`,
  why: R`<ul><li>2026 T2 Q30–32: unique NE of a 3×3 game; δ for (M,C) and for (T,L).</li><li>2024 T3 and 2025 T2: the campaign game — best deviation, its payoff 1/4, and the δ range where the agreement fails.</li><li>Lecture result δ ≥ 1/2 for the PD (2,2)/(0,3)/(3,0)/(1,1).</li></ul>`,
  formal: R`<p>Target profile $a$ (e.g. (C,C)) with stage payoff $R$ to a player.</p>
<p>$T$ = that player’s <b>best</b> one-round payoff from deviating while the other plays $a$.</p>
<p>$P$ = the player’s payoff in the stage NE used as punishment.</p>
<p><b>Grim trigger:</b> play $a$ while everyone has always played $a$; after any deviation, play the stage NE forever.</p>
${M.box('note', 'Condition (one line)', R`<p>$$\frac{R}{1-\delta}\ \ge\ T+\frac{\delta P}{1-\delta}\quad\Longleftrightarrow\quad \boxed{\delta\ \ge\ \delta^*=\frac{T-R}{T-P}}$$</p><p>In words: (gain from cheating) ÷ (gain from cheating + per-round loss in the punishment).</p>`)}`,
  math: R`<p><b>Derivation.</b> Multiply $\frac{R}{1-\delta}\ge T+\frac{\delta P}{1-\delta}$ by $(1-\delta)>0$: $R\ge T(1-\delta)+\delta P$ ⇒ $\delta(T-P)\ge T-R$ ⇒ $\delta\ge\frac{T-R}{T-P}$.</p>
<p><b>Lecture PD:</b> $R=2,T=3,P=1$ ⇒ $\delta^*=\frac{3-2}{3-1}=\frac12$.</p>
<p><b>Why is it an SPE, not just an NE?</b> Two kinds of subgame:</p><ul><li>No one has deviated yet: the inequality says sticking to $a$ is optimal.</li><li>Someone has deviated: everyone plays the stage NE forever. Repeating a stage NE is an SPE of what remains (no one-round deviation helps). ✓ credible.</li></ul>
<p><b>2026 T2 (3×3).</b></p>${GT3}
<ul><li>(M,C): $R=4$. Best deviation vs C: row B gives 5 ⇒ $T=5$. Punishment (B,R): $P=0$. $\delta^*=\frac{5-4}{5-0}=\boxed{\tfrac15}$.</li><li>(T,L): $R=6$. Best deviation vs L: B gives 8 ⇒ $T=8$. $\delta^*=\frac{8-6}{8-0}=\boxed{\tfrac14}$.</li></ul>
<p>The game is symmetric, so the column player’s numbers are identical.</p>`,
  vis: R`${STREAM([{ lab: 'Keep (C,C)', vals: [2, 2, 2, 2, 2, 2], c: 'var(--good)', tail: true }, { lab: 'Cheat at t=0', vals: [3, 1, 1, 1, 1, 1], c: 'var(--bad)', tail: true }], { cap: 'Cheating: +1 today, then −1 every round forever. Worth it only if the future is discounted heavily (δ < 1/2).' })}${M.plot({ w: 520, xr: [0, 0.8], yr: [0, 11], xt: [[0, '0'], [0.5, '½'], [0.8, '0.8']], yt: [[0, '0'], [4, '4'], [8, '8']], xlab: 'δ', ylab: 'PV', lines: [{ f: d => 2 / (1 - d), lab: 'keep', c: 'var(--good)' }, { f: d => 3 + d / (1 - d), lab: 'cheat', c: 'var(--bad)', dash: 1 }], pts: [{ x: 0.5, y: 4, lab: 'δ* = ½' }], cap: 'Left of ½ cheating pays; right of ½ cooperation pays.' })}`,
  ex: [
    { lvl: 'Introductory', t: 'Lecture PD', q: R`<p>PD (2,2), (0,3), (3,0), (1,1). Grim trigger. Smallest δ that supports (C,C) forever?</p>`, s: R`<p>$\delta^*=\frac{3-2}{3-1}=\frac12$. <b>Now suppose</b> the temptation rises to 5: $\delta^*=\frac{5-2}{5-1}=\frac34$. Bigger temptation ⇒ more patience needed.</p>` },
    { lvl: 'Standard', t: '2026 T2, both targets', q: R`<p>For the 3×3 game above, which target needs more patience: (M,C) or (T,L)?</p>`, s: R`<p>(M,C): 1/5 = 0.20. (T,L): 1/4 = 0.25. (T,L) needs more patience: it pays more (6) but the temptation is larger (jump to 8, i.e. +2 rather than +1).</p>` },
    { lvl: 'Exam-level', t: 'Campaign game (2024 T3 / 2025 T2)', q: R`<p>$v_i=a_i-2a_j+a_ia_j-a_i^2$, $0\le a_i\le2$. Agreement $a_1=a_2=0$, enforced by grim trigger (revert to the stage NE). Find the best deviation, its payoff, and the δ range.</p>`,
      s: R`<ol><li>Best response: $\partial v_i/\partial a_i=1+a_j-2a_i=0$ ⇒ $a_i=\frac{1+a_j}{2}$.</li><li>Stage NE (symmetric): $a=\frac{1+a}{2}$ ⇒ $a=1$; payoff $1-2+1-1=-1=P$.</li><li>Agreement payoff: $R=0$.</li><li>Best deviation vs $a_j=0$: $a_i=\frac12$; payoff $\frac12-0+0-\frac14=\frac14=T$.</li><li>$\delta^*=\frac{T-R}{T-P}=\frac{1/4}{1/4+1}=\frac15$.</li></ol><p>Supported for $\delta\ge\frac15$; <b>not</b> supported for $\delta<\frac15$ (the paper’s key states “δ ≤ 1/5”; at exactly 1/5 the player is indifferent).</p>` }],
  conn: R`<p>Uses <a href="#/c/discount">present value</a>; contrasts with <a href="#/c/tft-folk">tit-for-tat</a>; generalises in the <a href="#/c/tft-folk">folk theorem</a>. Real life: OPEC quotas, price-matching guarantees, long-term supplier relationships.</p>`,
  mis: R`<ul><li>$T$ is the <b>best</b> deviation against the target, not any deviation (in the 3×3, vs L: T row gives 6, M gives 7, B gives 8 — use 8).</li><li>$P$ is the payoff in the punishment NE, not the sucker payoff.</li><li>Writing the inequality the wrong way round: patience must be <b>at least</b> δ*.</li></ul>`,
  exam: R`${M.exam(R`<p>Three numbers, one formula: $\delta^*=(T-R)/(T-P)$. For continuous games, find $T$ by plugging the agreed action into the best-response function. Watch for “can NOT be supported” — that flips the inequality.</p>`)}` });

/* ---------------- TFT & folk theorem ---------------- */
C({ id: 'tft-folk', week: 5, title: 'Tit-for-tat and the folk theorem', pri: 'Medium',
  src: { notes: '✓ W5 §3.6–3.7', text: '✓', lec: '✓ W5_L3' }, prereq: ['grim'],
  misShort: 'Thinking the folk theorem says cooperation is the only equilibrium (it says almost anything individually rational can be one).',
  intu: R`<p>Grim trigger never forgives. One mistake and the relationship is ruined forever.</p>
<p><b>Tit-for-tat (TFT)</b> is gentler: start nice; then copy whatever the other player did last round.</p>
<p>Cheat me once → I cheat you once. Go back to being nice → so do I.</p>
<p>Deterrence vs credibility:</p><ul><li>Grim: huge punishment (maximum deterrence), but it also hurts the punisher for ever.</li><li>TFT: short punishment, easy to believe, quick to forgive — but weaker deterrence, and it can get stuck in echoes (I punish you, you punish me back, …).</li></ul>
<p>Now step back. If grim trigger can support (C,C), could it support other deals too — say, I get 2.5 and you get 1.5?</p>
<p>The <b>folk theorem</b> says: yes, almost any deal, as long as everybody gets more than what they could guarantee themselves, and players are patient enough.</p>
<p><b>The surprise:</b> repetition does not give one prediction. It gives a huge set of possible equilibria.</p>`,
  why: R`<ul><li>Conceptual items: which strategy is SPE, which payoff vectors are sustainable, what “minimax” means.</li><li>“Choose the incorrect statement” items love this topic.</li></ul>`,
  formal: R`<p><b>TFT:</b> play C in round 0; in round $t$ play what the opponent played in round $t-1$.</p>
<p><b>Feasible payoffs:</b> any weighted average (convex combination) of the stage payoff vectors.</p>
<p><b>Minimax (reservation) payoff</b> $\underline v_i$: the lowest payoff the others can hold player $i$ down to, when $i$ best-responds. In the PD, $\underline v_i=1$ (play D against D).</p>
${M.box('note', 'Folk theorem', R`<p>Any <b>feasible</b> payoff vector with $v_i>\underline v_i$ for every player can be the average payoff of an SPE of the infinitely repeated game, if δ is close enough to 1.</p>`)}`,
  math: R`<p><b>PD (2,2), (0,3), (3,0), (1,1).</b> Feasible set = the quadrilateral with corners (1,1), (0,3), (2,2), (3,0). Individually rational = both coordinates above 1.</p>
${(() => { const sx = x => 40 + x * 80, sy = y => 270 - y * 80; return R`<div class="fig"><svg viewBox="0 0 330 300" width="330" role="img" aria-label="feasible payoffs"><line x1="40" y1="270" x2="310" y2="270" stroke="var(--ink2)"/><line x1="40" y1="270" x2="40" y2="20" stroke="var(--ink2)"/><polygon points="${sx(1)},${sy(1)} ${sx(0)},${sy(3)} ${sx(2)},${sy(2)} ${sx(3)},${sy(0)}" fill="var(--acc)" opacity="0.15" stroke="var(--acc)"/><polygon points="${sx(1)},${sy(1)} ${sx(1)},${sy(2.5)} ${sx(2)},${sy(2)} ${sx(2.5)},${sy(1)}" fill="var(--good)" opacity="0.35"/><line x1="${sx(1)}" y1="${sy(0)}" x2="${sx(1)}" y2="${sy(3.2)}" stroke="var(--bad)" stroke-dasharray="5 4"/><line x1="${sx(0)}" y1="${sy(1)}" x2="${sx(3.2)}" y2="${sy(1)}" stroke="var(--bad)" stroke-dasharray="5 4"/>${[[1, 1, '(1,1)'], [0, 3, '(0,3)'], [2, 2, '(2,2)'], [3, 0, '(3,0)']].map(([x, y, l]) => `<circle cx="${sx(x)}" cy="${sy(y)}" r="4" fill="var(--ink)"/><text x="${sx(x) + 6}" y="${sy(y) - 6}" font-size="12">${l}</text>`).join('')}<text x="${sx(1.35)}" y="${sy(1.45)}" font-size="11.5" fill="var(--good)" font-weight="700">sustainable</text><text x="300" y="285" font-size="12">v₁</text><text x="46" y="24" font-size="12">v₂</text></svg></div><div class="mcap">Blue: feasible. Green: feasible and above the minimax (1,1) — every point here is an SPE average payoff for δ near 1.</div>`; })()}
<p><b>TFT as an equilibrium.</b> Against TFT, “cooperate forever” beats “defect once, then return” if $R(1+\delta)\ge T+\delta S$; for the lecture PD: $2+2\delta\ge3$ ⇒ $\delta\ge\frac12$. So TFT vs TFT is a Nash equilibrium for $\delta\ge\frac12$.</p>
<p><b>But not (generally) subgame perfect.</b> After a single slip, TFT prescribes an alternating echo (D,C),(C,D),… Checking all subgames, TFT is SPE only on a knife-edge value of δ (for this PD exactly δ = 1/2). Grim trigger has no such problem: its punishment phase is a stage NE.</p>`,
  ex: [
    { lvl: 'Introductory', t: 'Minimax', q: R`<p>Minimax payoff of player 1 in the PD (2,2), (0,3), (3,0), (1,1)?</p>`, s: R`<p>Player 2 plays D; player 1’s best reply is D ⇒ 1. Player 2 cannot push player 1 lower. $\underline v_1=1$.</p>` },
    { lvl: 'Standard', t: 'Which vectors?', q: R`<p>Which are sustainable average payoffs (δ near 1): (1.5, 1.5), (2.5, 1.2), (0.8, 2.6), (2, 2)?</p>`, s: R`<p>(1.5,1.5) ✓; (2.5,1.2) ✓ — feasible (on/inside the hull) and both > 1; (0.8, 2.6) ✗ — player 1 below 1; (2,2) ✓.</p>` },
    { lvl: 'Exam-level', t: 'Grim vs TFT', q: R`<p>Give one reason grim trigger is an SPE for δ ≥ 1/2 but TFT is generally not.</p>`, s: R`<p>Grim’s punishment is to play the stage NE forever — optimal in every punishment subgame. TFT’s punishment depends on the last move only; after a deviation it asks a player to cooperate while being punished (or to punish a cooperator), which is not a best reply for most δ.</p>` }],
  conn: R`<p>Built on <a href="#/c/grim">grim trigger</a> and <a href="#/c/discount">discounting</a>. Axelrod’s tournaments: TFT did well because it is nice, retaliatory, forgiving and clear. Folk theorem = repetition explains cooperation but cannot predict which deal is chosen.</p>`,
  mis: R`<ul><li>“TFT is always an SPE” — false.</li><li>Folk theorem payoffs must be <b>strictly</b> above minimax and feasible; (1,1) itself is sustained trivially by repeating the NE.</li></ul>`,
  exam: R`${M.exam(R`<p>Expect statement items: grim = max deterrence, low credibility of mercy; TFT = credible, forgiving, short memory; folk theorem = feasibility + enforceability (above minimax) + δ → 1.</p>`)}` });

/* ---------------- 5.3 Evolutionary game theory ---------------- */
const BEETLE = (cap) => M.mat({ rows: ['Small', 'Large'], cols: ['Small', 'Large'], cells: [['6, 6', '1, 10'], ['10, 1', '4, 4']], br: true, ne: 'auto', rp: 'Beetle 1', cp: 'Beetle 2', cap });
C({ id: 'egt-sym', week: 5, title: 'Evolutionary game theory: fitness and symmetric games', pri: 'Medium',
  src: { notes: '✓ W5 §3.8–3.9, §5.3', text: '✓', lec: '✓ W5_L4' }, prereq: ['nash', 'pd'],
  misShort: 'Assuming natural selection maximises the population’s average fitness.',
  intu: R`<p>Beetles do not think. They do not compute best responses.</p>
<p>A beetle is born Small or Large — it is in its genes. That is its “strategy”.</p>
<p>Beetles meet at random and compete for food. Food = <b>fitness</b> = how many offspring you leave.</p>
<p>Types that earn more food leave more offspring. Next generation, there are more of them.</p>
<p>No one chooses. Selection does the “optimising”.</p>
<p>Large beetles win fights against Small ones, but being large costs energy.</p>
<p>Start with all Small beetles. Each eats 6. A Large mutant appears. Against Small beetles it eats 10.</p>
<p>10 > 6, so Large spreads. Eventually everyone is Large and each eats only 4.</p>
<p><b>The surprise:</b> evolution made everybody worse off (6 → 4). It is the prisoners’ dilemma, played by genes.</p>`,
  why: R`<ul><li>Sets up the ESS questions that appear in every Quiz 2 paper (Slow/Fast, Game 1/Game 2).</li><li>ESS conditions only make sense for <b>symmetric</b> games.</li></ul>`,
  formal: R`<p><b>Population</b>: very large; individuals are matched in random pairs.</p>
<p><b>Strategy</b>: an inherited type (not chosen).</p>
<p><b>Payoff</b> $u(s,s')$: fitness of an $s$-type meeting an $s'$-type.</p>
<p><b>Symmetric game</b>: both players have the same strategy set and $u_1(s,s')=u_2(s',s)$ — the payoff depends on <em>what you play and what you meet</em>, not on being “row” or “column”. In a matrix: cell $(s,s')$ reads $(a,b)$ ⇔ cell $(s',s)$ reads $(b,a)$.</p>
<p><b>Selection</b>: a type with above-average fitness grows in share.</p>`,
  math: R`${BEETLE('Beetle game. Same structure as the PD: Large strictly dominates Small.')}
<p>Mutant share $x$. Fitness of each type in a mostly-Small population:</p>
<p>$W(S)=(1-x)6+x\cdot1$, $W(L)=(1-x)10+x\cdot4$. For small $x$: $W(L)\approx10>6\approx W(S)$ ⇒ Large invades.</p>
<p>In an all-Large population: $W(L)\approx4>1\approx W(S)$ ⇒ Small cannot invade.</p>
${M.box('note', 'Result', R`<p>$$\boxed{\text{Large takes over; average fitness falls } 6\to4}$$</p><p>Why? Each step is “a type that does better spreads” — selection rewards relative, not group, performance.</p>`)}`,
  ex: [
    { lvl: 'Introductory', t: 'Is it symmetric?', q: R`<p>Is the Slow/Fast game (Slow,Slow) 4,4; (Slow,Fast) 2,1; (Fast,Slow) 1,2; (Fast,Fast) 5,5 symmetric?</p>`, s: R`<p>Yes: diagonal cells have equal entries; (Slow,Fast) = (2,1) and (Fast,Slow) = (1,2) are mirror images.</p>` },
    { lvl: 'Standard', t: 'Invasion arithmetic', q: R`<p>All-Small population, Large mutants at $x=0.1$. Compute both fitnesses.</p>`, s: R`<p>$W(S)=0.9(6)+0.1(1)=5.5$; $W(L)=0.9(10)+0.1(4)=9.4$. Large grows.</p>` },
    { lvl: 'Exam-level', t: 'Not symmetric', q: R`<p>Battle of the Sexes (B,B) 2,1; (S,S) 1,2; off-diagonal 0,0. Can we ask “is B an ESS” directly?</p>`, s: R`<p>No — it is not symmetric (the diagonal cells give the two players different payoffs: row gets 2 at (B,B) but column gets 1). ESS conditions need $u(s,s')$ to depend only on the two types.</p>` }],
  vis: R`${BEETLE('Large strictly dominates: the all-Large population is the only stable state.')}`,
  conn: R`<p>Same matrix logic as the <a href="#/c/pd">prisoners’ dilemma</a>; stability is formalised by <a href="#/c/ess">ESS</a>. Real life: arms races in antlers and tree height (trees grow tall to beat neighbours to light — all would be fine shorter).</p>`,
  mis: R`<ul><li>“Evolution maximises fitness” — it maximises <em>relative</em> success, which can lower everyone’s fitness.</li><li>Treating organisms as choosing strategies — they inherit them.</li></ul>`,
  exam: R`${M.exam(R`<p>Before checking any ESS, verify symmetry; then use the incumbent-vs-mutant comparison.</p>`)}` });

const ESSM = (rows, cells, cap) => M.mat({ rows, cols: rows, cells, br: true, ne: 'auto', cap });
C({ id: 'ess', week: 5, title: 'Evolutionarily stable strategy (ESS) and its link to Nash equilibrium', pri: 'High',
  src: { notes: '✓ W5 §3.10, §4.4–4.5', text: '✓', lec: '✓ W5_L4, L5' }, prereq: ['egt-sym', 'nash'],
  misShort: 'Calling every symmetric NE an ESS — a weak NE (tie) needs the second condition.',
  intu: R`<p>A population all plays strategy S. A tiny group of mutants appears, playing T.</p>
<p>Who does better? Almost everyone a mutant meets is an S-player. Almost everyone an S-player meets is also an S-player.</p>
<p>So the <b>first</b> comparison is: against S, who does better — S itself, or T?</p>
<p>If S does strictly better against S, the mutants lose. Done. S is stable.</p>
<p>If they tie against S, look at the rare meetings with mutants. Who does better against T — S or T?</p>
<p>If S does better there, the mutants still lose (slowly). If not, they creep in.</p>
<p>That two-step test defines an <b>evolutionarily stable strategy</b>.</p>`,
  why: R`<ul><li>Every Quiz 2 paper: “ESS in this game is (Slow / Fast / Both / None)”.</li><li>2024 T2 Game 1 tests the tie-breaking second condition (answer: X only).</li><li>Theorem pair: ESS ⇒ symmetric NE (true); symmetric NE ⇒ ESS (false).</li></ul>`,
  formal: R`<p>Symmetric $2\times2$ game, row player’s payoffs:</p>${M.mat({ rows: ['S', 'T'], cols: ['S', 'T'], cells: [['a, a', 'b, c'], ['c, b', 'd, d']], cap: 'u(S,S)=a, u(S,T)=b, u(T,S)=c, u(T,T)=d.' })}
<p>Incumbent S has share $1-x$; mutant T has share $x$ (tiny).</p>
<p>$W(S)=(1-x)a+xb$, $W(T)=(1-x)c+xd$.</p>
${M.box('note', 'ESS conditions', R`<p>S is an ESS if, for every mutant $T\ne S$:</p><p>(1) $u(S,S)>u(T,S)$ &nbsp; [$a>c$], <b>or</b></p><p>(2) $u(S,S)=u(T,S)$ <b>and</b> $u(S,T)>u(T,T)$ &nbsp; [$a=c$ and $b>d$].</p>`)}`,
  math: R`<p><b>Where the conditions come from.</b> $W(S)-W(T)=(1-x)(a-c)+x(b-d)$. As $x\to0$ the first term rules. If $a>c$ it is positive ⇒ S wins. If $a=c$, only $x(b-d)$ is left ⇒ need $b>d$.</p>
<p><b>Shortcuts.</b></p><ul><li>Strict symmetric NE ($a>c$) ⇒ ESS. Always.</li><li>ESS ⇒ $(S,S)$ is a symmetric NE (both conditions give $a\ge c$).</li><li>Not an NE ($a< c$) ⇒ not an ESS.</li><li>Weak NE ($a=c$) ⇒ ESS only if $b>d$.</li></ul>
<p><b>Counterexample (lecture): NE but not ESS.</b></p>${ESSM(['S', 'T'], [['5, 5', '3, 5'], ['5, 3', '4, 4']], '(S,S) is an NE (5 = 5, a tie) but 3 < 4 ⇒ S is not an ESS. T is a strict NE ⇒ T is the ESS.')}
<p>$W(S)=5-2x$, $W(T)=5-x$ ⇒ mutants T do better for every $x>0$.</p>`,
  vis: R`<div class="grid g2">${ESSM(['Slow', 'Fast'], [['4, 4', '2, 1'], ['1, 2', '5, 5']], '2026 T2: both NE strict ⇒ ESS = Both.')}${ESSM(['X', 'Y'], [['3, 3', '0, 0'], ['0, 0', '0, 0']], '2024 T2 Game 1: Y is a weak NE; 0 > 3 fails ⇒ ESS = X only.')}</div>`,
  ex: [
    { lvl: 'Introductory', t: 'Slow/Fast (2025)', q: R`<p>(Slow,Slow) 6,6; (Slow,Fast) 0,2; (Fast,Slow) 2,0; (Fast,Fast) 1,1. NE and ESS?</p>`, s: R`<p>vs Slow: 6 > 2 ⇒ Slow is a strict BR to Slow. vs Fast: 1 > 0 ⇒ Fast strict BR to Fast. Two strict symmetric NE ⇒ <b>both</b> Slow and Fast are ESS. (Slow,Fast) is not an NE (Slow would switch: 0 < 1).</p>` },
    { lvl: 'Standard', t: 'Game 1 (2024 T2)', q: R`<p>(X,X) 3,3; others 0,0. NE and ESS?</p>`, s: R`<p>NE: (X,X) strict; (Y,Y) weak (vs Y both give 0). ESS: X ✓ (3 > 0). Y: $u(Y,Y)=0=u(X,Y)$ tie ⇒ need $u(Y,X)=0>u(X,X)=3$ ✗. <b>ESS = X only.</b> <b>Now suppose</b> (Y,Y) paid 2,2 (Game 2): Y becomes strict ⇒ ESS = X and Y.</p>` },
    { lvl: 'Exam-level', t: 'None?', q: R`<p>Symmetric game (A,A) 0,0; (A,B) 3,1; (B,A) 1,3; (B,B) 0,0. Any pure ESS?</p>`, s: R`<p>vs A: B gives 1 > 0 ⇒ A not even an NE. vs B: A gives 3 > 0 ⇒ B not an NE. No pure ESS. (Like Hawk–Dove, the stable state is a mix — see <a href="#/c/hawk-dove">next concept</a>.)</p>` }],
  conn: R`<p>ESS refines symmetric <a href="#/c/nash">Nash equilibrium</a>; mixed ESS in <a href="#/c/hawk-dove">Hawk–Dove</a>. Real life: Fisher’s 1:1 sex ratio is an ESS — if males were rarer, sons would leave more grandchildren, so “produce sons” would spread until the ratio is even.</p>`,
  mis: R`<ul><li>Checking the second condition when the first already holds — unnecessary.</li><li>Using $u(T,T)$ vs $u(S,T)$ in the wrong order: the incumbent must do <b>better against the mutant</b> than the mutant does against itself.</li><li>Asymmetric NE like (Slow, Fast) are never relevant for ESS.</li></ul>`,
  exam: R`${M.exam(R`<p>Two-minute routine: underline best responses on the diagonal. Strict diagonal NE ⇒ ESS. Tie ⇒ second condition. Off-diagonal ⇒ ignore.</p>`)}` });

const HD = (V, Cc, cap) => M.mat({ rows: ['Hawk', 'Dove'], cols: ['Hawk', 'Dove'], cells: [[`${(V - Cc) / 2}, ${(V - Cc) / 2}`, `${V}, 0`], [`0, ${V}`, `${V / 2}, ${V / 2}`]], br: true, ne: 'auto', cap });
C({ id: 'hawk-dove', week: 5, title: 'Hawk–Dove: a mixed (polymorphic) ESS', pri: 'Medium',
  src: { notes: '✓ W5 §4.6, §5.4, §6.3', text: '✓', lec: '✓ W5_L5' }, prereq: ['ess', 'indifference'],
  misShort: 'Writing the Hawk share as C/V or (C−V)/C instead of V/C.',
  intu: R`<p>Animals fight over food worth $V$.</p>
<p><b>Hawk</b>: always fight. <b>Dove</b>: display, then back off if the other fights.</p>
<p>Two Hawks fight; one wins $V$, the other is injured (cost $C$). On average each gets $(V-C)/2$.</p>
<p>Hawk vs Dove: Hawk takes all ($V$), Dove gets 0. Two Doves share: $V/2$ each.</p>
<p>In a world of Doves, a Hawk is king — Hawks spread.</p>
<p>In a world of Hawks, everyone is injured; a Dove avoids injury and does better — Doves spread.</p>
<p>So neither pure type is stable. The population settles at a <b>mix</b> where Hawks and Doves do equally well.</p>`,
  why: R`<ul><li>Classic mixed-ESS computation: $p^*=V/C$.</li><li>Quiz 1 already used a Hawk–Dove variant for mixed NE; Quiz 2 frames it as evolution.</li></ul>`,
  formal: R`<p>$V$ = value of the resource. $C$ = injury cost. Assume $C>V$.</p>
<p>$p$ = share of Hawks in the population.</p>
<p>$W(H)=p\frac{V-C}{2}+(1-p)V$; $W(D)=p\cdot0+(1-p)\frac V2$.</p>
${M.box('note', 'Result', R`<p>Set $W(H)=W(D)$: $$\boxed{p^*=\frac VC}$$ In words: the more painful the fight, the fewer the Hawks.</p>`)}`,
  math: R`<p><b>Algebra.</b> $p\frac{V-C}{2}+V-pV=\frac V2-\frac{pV}{2}$. Multiply by 2: $pV-pC+2V-2pV=V-pV$ ⇒ $V=pC$ ⇒ $p^*=V/C$.</p>
<p><b>Why stable?</b> Below $p^*$ Hawks earn more ⇒ $p$ rises. Above $p^*$ Doves earn more ⇒ $p$ falls. The population is pushed back to $p^*$ from both sides.</p>
<p><b>If $V\ge C$:</b> $(V-C)/2\ge0$, so Hawk is a best reply to Hawk ⇒ pure Hawk is the ESS.</p>`,
  vis: R`${HD(10, 14, 'V = 10, C = 14. No pure NE on the diagonal ⇒ no pure ESS.')}${M.plot({ xr: [0, 1], yr: [-3, 10], xt: [[0, '0'], [5 / 7, '5/7'], [1, '1']], yt: [[-2, '−2'], [0, '0'], [5, '5'], [10, '10']], xlab: 'p (Hawks)', ylab: 'fitness', lines: [{ f: p => -2 * p + 10 * (1 - p), lab: 'W(H)', c: 'var(--bad)' }, { f: p => 5 * (1 - p), lab: 'W(D)', c: 'var(--good)' }], pts: [{ x: 5 / 7, y: 10 / 7, lab: 'p* = 5/7' }], cap: 'Left of p*: Hawks fitter (p rises). Right: Doves fitter (p falls).' })}`,
  ex: [
    { lvl: 'Introductory', t: 'V = 10, C = 14', q: R`<p>Find the Hawk share and the common fitness.</p>`, s: R`<p>$p^*=10/14=5/7$. $W(D)=\frac27\times5=\frac{10}7$; $W(H)=\frac57(-2)+\frac27(10)=\frac{10}7$ ✓.</p>` },
    { lvl: 'Standard', t: 'Raise the cost', q: R`<p><b>Now suppose</b> C rises to 20 (V = 10). New Hawk share?</p>`, s: R`<p>$p^*=10/20=1/2$. Costlier fights ⇒ fewer Hawks.</p>` },
    { lvl: 'Exam-level', t: 'Cheap fights', q: R`<p>V = 8, C = 6. ESS?</p>`, s: R`<p>$(V-C)/2=1>0=u(D,H)$ ⇒ Hawk is a strict best reply to Hawk ⇒ pure Hawk is the ESS. ($V/C>1$ is not a valid share.)</p>` }],
  conn: R`<p>Same indifference logic as <a href="#/c/indifference">mixed NE</a> (Week 3), now read as population shares. Real life: why most animal contests are ritual displays, not fights.</p>`,
  mis: R`<ul><li>$p^*=C/V$ (upside down).</li><li>Claiming a pure ESS when $C>V$.</li></ul>`,
  exam: R`${M.exam(R`<p>Set the two fitnesses equal — never memorise without being able to derive; papers change the payoffs (e.g. add a display cost).</p>`)}` });

/* ---------------- Week 5 checkpoints ---------------- */
Q({ id: 'cp-rep-finite-1', cp: 'rep-finite', week: 5, diff: 'Easy', cat: 'Repeated games', type: 'num', stem: R`A $2\times2$ stage game is played twice. How many subgames does the repeated game have (count the whole game)?`, ans: 5, sol: R`<p>1 whole game + 4 round-2 subgames (one per round-1 outcome) = 5.</p>` });
Q({ id: 'cp-rep-finite-2', cp: 'rep-finite', week: 5, diff: 'Moderate', cat: 'Repeated games', type: 'num', stem: R`PD (C,C) 2,2; (C,D) 0,3; (D,C) 3,0; (D,D) 1,1 is played twice. In the round-1 matrix that already includes the equilibrium round-2 payoff, what is player 2’s entry in cell (C, D)?`, ans: 4, sol: R`<p>Round 2 is (D,D) → +1 to everything. (C,D) = (0+1, 3+1) = (1, 4).</p>` });
Q({ id: 'cp-rep-finite-3', cp: 'rep-finite', week: 5, diff: 'Moderate', cat: 'Repeated games', type: 'mcq', stem: R`The PD is repeated 500 times (known). Which is the unique SPE outcome?`, opts: ['(C,C) in every round', '(C,C) until round 499, then (D,D)', '(D,D) in every round', 'Any outcome can be supported'], ans: 2, sol: R`<p>Unique stage NE + known end ⇒ unravelling: (D,D) every round.</p>`, why: ['Not credible in the last round.', 'Round 499 unravels too.', 'Correct.', 'That is the infinite-horizon folk theorem.'] });
Q({ id: 'cp-rep-finite-4', cp: 'rep-finite', week: 5, diff: 'Difficult', cat: 'Repeated games', type: 'num', stem: R`A $2\times2$ stage game is played three times. Total number of subgames?`, ans: 21, sol: R`<p>$1+4+16=21$.</p>` });
Q({ id: 'cp-rep-finite-5', cp: 'rep-finite', week: 5, diff: 'Moderate', cat: 'Repeated games', type: 'short', stem: R`Explain in three sentences why a known last round destroys cooperation when the stage game has a unique NE.`, sol: R`<p>In the last round there is no future, so players play the unique stage NE whatever happened. Then the second-last round cannot affect the future either, so it too is a one-shot game with the same NE. The argument repeats back to round 1.</p>` });
Q({ id: 'cp-rep-multi-1', cp: 'rep-multi', week: 5, diff: 'Moderate', cat: 'Repeated games', type: 'num', stem: R`Lecture game: U row (3,3) (4,4) (0,0); D row (0,0) (0,0) (1,1). Plan: (U,L) in round 1; (U,C) next if (U,L) was played, else (D,R). Player 2’s total payoff if she deviates to C in round 1?`, ans: 5, sol: R`<p>4 now + 1 (punishment NE) = 5 < 7.</p>` });
Q({ id: 'cp-rep-multi-2', cp: 'rep-multi', week: 5, diff: 'Moderate', cat: 'Repeated games', type: 'mcq', stem: R`Which feature lets a finitely repeated game sustain a non-NE profile in early rounds?`, opts: ['A large number of rounds', 'A stage game with at least two NE that give different payoffs', 'A discount factor close to 1', 'A strictly dominant strategy'], ans: 1, sol: R`<p>The choice between a good and a bad stage NE later is the reward/punishment.</p>`, why: ['Length alone does not help (unravelling).', 'Correct.', 'Discounting is not the mechanism here.', 'A dominant strategy forces a unique NE.'] });
Q({ id: 'cp-rep-multi-3', cp: 'rep-multi', week: 5, diff: 'Difficult', cat: 'Repeated games', type: 'num', stem: R`A stage game has NE paying player 1 either 6 or 2. Played twice. What is the largest one-round deviation gain for player 1 that a round-1 non-NE profile can tolerate?`, ans: 4, sol: R`<p>Gap $6-2=4$.</p>` });
Q({ id: 'cp-rep-multi-4', cp: 'rep-multi', week: 5, diff: 'Moderate', cat: 'Repeated games', type: 'short', stem: R`Why must the round-2 punishment be a stage Nash equilibrium?`, sol: R`<p>Round 2 is the last round. Any non-NE profile there would be abandoned because some player gains by deviating with nothing left to lose — so the threat would not be credible (not subgame perfect).</p>` });
Q({ id: 'cp-discount-1', cp: 'discount', week: 5, diff: 'Easy', cat: 'Repeated games', type: 'num', stem: R`Present value of 3 per round forever, starting today, at δ = 0.8?`, ans: 15, sol: R`<p>$3/0.2=15$.</p>` });
Q({ id: 'cp-discount-2', cp: 'discount', week: 5, diff: 'Moderate', cat: 'Repeated games', type: 'num', stem: R`5 today, then 1 every round forever after, δ = 0.5. Present value?`, ans: 6, sol: R`<p>$5+\frac{0.5}{0.5}=6$.</p>` });
Q({ id: 'cp-discount-3', cp: 'discount', week: 5, diff: 'Moderate', cat: 'Repeated games', type: 'mcq', stem: R`Interest rate 25% per round, game certain to continue. The discount factor is`, opts: ['0.25', '0.75', '0.8', '1.25'], ans: 2, sol: R`<p>$1/1.25=0.8$.</p>`, why: ['That is r.', '1 − r is not the formula.', 'Correct.', 'δ < 1.'] });
Q({ id: 'cp-discount-4', cp: 'discount', week: 5, diff: 'Difficult', cat: 'Repeated games', type: 'num', stem: R`Payoff 4 per round starting <b>next</b> round, forever, δ = 0.75. Present value today?`, ans: 12, sol: R`<p>$\frac{0.75\times4}{0.25}=12$.</p>` });
Q({ id: 'cp-discount-5', cp: 'discount', week: 5, diff: 'Moderate', cat: 'Repeated games', type: 'short', stem: R`Give two interpretations of the discount factor and explain why discounting is needed in infinitely repeated games.`, sol: R`<p>Patience/interest ($1/(1+r)$) and the probability the game continues. Without it, infinite sums of payoffs diverge and backward induction has no last round to start from, so streams could not be compared.</p>` });
Q({ id: 'cp-grim-1', cp: 'grim', week: 5, diff: 'Moderate', cat: 'Repeated games', type: 'num', stem: R`PD with R = 5 (C,C), T = 7 (temptation), P = 2 (D,D), S = 0. Minimum δ for grim trigger to sustain (C,C)?`, ans: 0.4, sol: R`<p>$(7-5)/(7-2)=2/5$.</p>` });
Q({ id: 'cp-grim-2', cp: 'grim', week: 5, diff: 'Difficult', cat: 'Repeated games', type: 'mcq', stem: R`Stage game rows T,M,B / cols L,C,R: T (6,6)(−1,7)(−2,8); M (7,−1)(4,4)(−1,5); B (8,−2)(5,−1)(0,0). Using grim trigger with (B,R) as punishment, the minimum δ for (M,C) every period is`, opts: ['1/5', '1/4', '1/3', '1/2'], ans: 0, sol: R`<p>R = 4, best deviation vs C = 5 (row B), P = 0: $(5-4)/5=1/5$.</p>`, why: ['Correct.', 'That is (T,L).', 'Wrong T or P.', 'Lecture PD value.'] });
Q({ id: 'cp-grim-3', cp: 'grim', week: 5, diff: 'Difficult', cat: 'Repeated games', type: 'num', stem: R`Campaign game $v_i=a_i-2a_j+a_ia_j-a_i^2$. If the rival keeps the agreement $a_j=0$, what is the best deviation $a_i$?`, ans: 0.5, sol: R`<p>$a_i=(1+0)/2=1/2$, payoff 1/4.</p>` });
Q({ id: 'cp-grim-4', cp: 'grim', week: 5, diff: 'Advanced', cat: 'Repeated games', type: 'num', stem: R`Cournot-like stage game: cooperation pays 9 per round, best one-shot deviation 10, stage NE 8. Minimum δ for grim trigger?`, ans: 0.5, sol: R`<p>$(10-9)/(10-8)=1/2$.</p>` });
Q({ id: 'cp-grim-5', cp: 'grim', week: 5, diff: 'Moderate', cat: 'Repeated games', type: 'short', stem: R`Why is the grim-trigger punishment credible (subgame perfect)?`, sol: R`<p>After a deviation, grim prescribes the stage NE forever. Repeating a stage NE is an equilibrium of every continuation game: given the other plays the NE action every round, no one-round deviation can raise a player’s payoff, and future play does not react to it.</p>` });
Q({ id: 'cp-tft-folk-1', cp: 'tft-folk', week: 5, diff: 'Easy', cat: 'Repeated games', type: 'num', stem: R`Minimax (reservation) payoff of a player in the PD (2,2), (0,3), (3,0), (1,1)?`, ans: 1, sol: R`<p>Opponent plays D; best reply D gives 1.</p>` });
Q({ id: 'cp-tft-folk-2', cp: 'tft-folk', week: 5, diff: 'Moderate', cat: 'Repeated games', type: 'msq', stem: R`For the same PD with δ close to 1, which average payoff vectors can be sustained by some SPE (folk theorem)?`, opts: ['(1.5, 1.5)', '(2.2, 1.4)', '(0.9, 2.5)', '(2, 2)'], ans: [0, 1, 3], sol: R`<p>Need feasibility and both > 1. For (2.2, 1.4): the hull edge from (2,2) to (3,0) passes $v_2=1.4$ at $v_1=2.3$, and $2.2<2.3$ ⇒ inside. ✓</p>`, why: ['Inside and above 1.', 'Inside and above 1.', 'Player 1 below minimax.', 'The cooperative point.'] });
Q({ id: 'cp-tft-folk-3', cp: 'tft-folk', week: 5, diff: 'Moderate', cat: 'Repeated games', type: 'mcq', stem: R`Which statement is INCORRECT?`, opts: ['Grim trigger punishes forever after one deviation', 'Tit-for-tat starts by cooperating and then copies the opponent’s last move', 'Tit-for-tat is a subgame-perfect equilibrium for every δ ≥ 1/2 in the standard PD', 'The folk theorem needs payoffs above each player’s minimax payoff'], ans: 2, sol: R`<p>TFT is an NE for δ ≥ 1/2 but SPE only on a knife edge.</p>`, why: ['True.', 'True.', 'Incorrect — this is the answer.', 'True.'] });
Q({ id: 'cp-tft-folk-4', cp: 'tft-folk', week: 5, diff: 'Moderate', cat: 'Repeated games', type: 'short', stem: R`Contrast grim trigger and tit-for-tat on deterrence and credibility.`, sol: R`<p>Grim: maximal deterrence (infinite punishment) but harsh — it never forgives mistakes. TFT: one-round punishment, forgiving and easy to believe, but weaker deterrence and it can echo retaliation after a mistake.</p>` });
Q({ id: 'cp-egt-sym-1', cp: 'egt-sym', week: 5, diff: 'Easy', cat: 'Evolutionary games', type: 'mcq', stem: R`In evolutionary game theory, a “strategy” is`, opts: ['A plan chosen after computing best responses', 'An inherited type such as body size', 'A probability chosen to make the opponent indifferent', 'A coalition'], ans: 1, sol: R`<p>Hardwired traits; selection, not choice.</p>`, why: ['Classical view.', 'Correct.', 'Mixed NE in classical GT.', 'Cooperative GT.'] });
Q({ id: 'cp-egt-sym-2', cp: 'egt-sym', week: 5, diff: 'Moderate', cat: 'Evolutionary games', type: 'num', stem: R`Beetle game (S,S) 6,6; (S,L) 1,10; (L,S) 10,1; (L,L) 4,4. With Large mutants at x = 0.2 in a Small population, fitness of a Large beetle?`, ans: 8.8, sol: R`<p>$0.8(10)+0.2(4)=8.8$.</p>` });
Q({ id: 'cp-egt-sym-3', cp: 'egt-sym', week: 5, diff: 'Moderate', cat: 'Evolutionary games', type: 'num', stem: R`In the beetle game, by how much does each beetle’s fitness fall when evolution moves the population from all-Small to all-Large?`, ans: 2, sol: R`<p>6 → 4.</p>` });
Q({ id: 'cp-egt-sym-4', cp: 'egt-sym', week: 5, diff: 'Moderate', cat: 'Evolutionary games', type: 'short', stem: R`What makes a two-player game symmetric, and why does ESS analysis require it?`, sol: R`<p>Same strategy sets and $u_1(s,s')=u_2(s',s)$: payoffs depend only on your type and the type you meet. ESS compares the fitness of types in one population; that requires a single payoff function $u(\text{own},\text{other})$.</p>` });
Q({ id: 'cp-ess-1', cp: 'ess', week: 5, diff: 'Moderate', cat: 'Evolutionary games', type: 'mcq', stem: R`(X,X) 3,3; (X,Y) 0,0; (Y,X) 0,0; (Y,Y) 1,1. ESS?`, opts: ['X only', 'Y only', 'X and Y', 'None'], ans: 2, sol: R`<p>Both diagonal NE are strict (3 > 0, 1 > 0).</p>`, why: ['Y is strict too.', 'X is strict.', 'Correct.', 'Both are strict NE.'] });
Q({ id: 'cp-ess-2', cp: 'ess', week: 5, diff: 'Difficult', cat: 'Evolutionary games', type: 'mcq', stem: R`(S,S) 2,2; (S,T) 1,2; (T,S) 2,1; (T,T) 0,0. Is S an ESS?`, opts: ['Yes, by the first condition', 'Yes, by the second condition', 'No: (S,S) is not an NE', 'No: it is a weak NE that fails the second condition'], ans: 1, sol: R`<p>$u(S,S)=2=u(T,S)$ tie; $u(S,T)=1>u(T,T)=0$ ✓ ⇒ ESS by condition 2.</p>`, why: ['Tie, not strict.', 'Correct.', 'It is an NE (2 ≥ 2).', 'Second condition holds.'] });
Q({ id: 'cp-ess-3', cp: 'ess', week: 5, diff: 'Moderate', cat: 'Evolutionary games', type: 'mcq', stem: R`Which is always true?`, opts: ['Every symmetric NE strategy is an ESS', 'Every ESS gives a symmetric NE', 'Every ESS is a strictly dominant strategy', 'An ESS always exists in pure strategies'], ans: 1, sol: R`<p>ESS ⇒ $u(S,S)\ge u(T,S)$ ⇒ NE. Converse fails.</p>`, why: ['Converse fails (lecture counterexample).', 'Correct.', 'No (coordination games).', 'Hawk–Dove has none.'] });
Q({ id: 'cp-ess-4', cp: 'ess', week: 5, diff: 'Moderate', cat: 'Evolutionary games', type: 'short', stem: R`Derive the two ESS conditions from $W(S)-W(T)=(1-x)(a-c)+x(b-d)$.`, sol: R`<p>For tiny $x$ the sign is that of $a-c$ unless $a=c$. So need $a>c$, or $a=c$ and then $b>d$.</p>` });
Q({ id: 'cp-hawk-dove-1', cp: 'hawk-dove', week: 5, diff: 'Moderate', cat: 'Evolutionary games', type: 'num', stem: R`Hawk–Dove with V = 6, C = 10. ESS share of Hawks?`, ans: 0.6, sol: R`<p>$6/10$.</p>` });
Q({ id: 'cp-hawk-dove-2', cp: 'hawk-dove', week: 5, diff: 'Difficult', cat: 'Evolutionary games', type: 'num', stem: R`Hawk–Dove V = 6, C = 10 at the ESS. Average fitness of a Dove?`, ans: 1.2, sol: R`<p>$(1-0.6)\times3=1.2$ (and Hawk: $0.6(-2)+0.4(6)=1.2$ ✓).</p>` });
Q({ id: 'cp-hawk-dove-3', cp: 'hawk-dove', week: 5, diff: 'Moderate', cat: 'Evolutionary games', type: 'mcq', stem: R`If V > C in Hawk–Dove, the ESS is`, opts: ['Pure Hawk', 'Pure Dove', 'Mix with V/C Hawks', 'None'], ans: 0, sol: R`<p>$(V-C)/2>0$ ⇒ Hawk strict BR to Hawk.</p>`, why: ['Correct.', 'Hawk invades Dove.', 'V/C > 1 impossible.', 'Hawk is an ESS.'] });
Q({ id: 'cp-hawk-dove-4', cp: 'hawk-dove', week: 5, diff: 'Moderate', cat: 'Evolutionary games', type: 'short', stem: R`Explain why the Hawk share is pushed back to V/C from both sides.`, sol: R`<p>Below V/C, Hawks meet many Doves and earn more ⇒ Hawks grow. Above V/C, Hawks get injured often and Doves earn more ⇒ Hawks shrink.</p>` });
