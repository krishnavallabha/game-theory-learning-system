/* ===================== WEEK 8 — Information cascades & social choice ===================== */
WEEKS.push({ n: 8, short: 'Cascades & voting', title: 'Information Cascades, Rational Herding & Social Choice', blurb: 'Why sensible people copy the crowd: the urn experiment, Bayes’ rule at every step, the cascade that starts at the third student, false and fragile cascades — then how groups decide: preferences, majority rule and Condorcet cycles, agenda setting, plurality and Borda (and their paradoxes), Arrow’s impossibility theorem and the Condorcet jury theorem.',
  topics: [
    { title: '8.1 Information cascades', cs: ['cascade'] },
    { title: '8.2 Voting rules', cs: ['majority', 'positional'] },
    { title: '8.3 Impossibility and information aggregation', cs: ['arrow', 'jury'] }] });

/* Fractions + urn arithmetic (used by content and PYQ solutions). */
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const FR = (n, d) => { const g = gcd(n, d); return `${n / g}/${d / g}`; };
/* urn: majority colour count k, minority m. seq: array of 'B'/'R'. Returns likelihoods under blue-majority / red-majority (fractions). */
function urnSeq(k, m, seq) {
  const N = k + m; let nb = 1, nr = 1, d = 1;
  seq.forEach(c => { d *= N; nb *= c === 'B' ? k : m; nr *= c === 'R' ? k : m; });
  return { pB: [nb, d], pR: [nr, d], tot: [nb + nr, 2 * d], postB: [nb, nb + nr], postR: [nr, nb + nr] };
}
const URN_SVG = (k, m) => { const ball = (x, y, c) => `<circle cx="${x}" cy="${y}" r="9" fill="var(--${c === 'B' ? 'acc' : 'bad'})"/>`; const box = (x, lab, nb, nr) => { let s = `<rect x="${x}" y="20" width="130" height="70" rx="10" fill="none" stroke="var(--ink2)" stroke-width="1.5"/><text x="${x + 65}" y="108" font-size="12" text-anchor="middle">${lab}</text>`; const cols = [...Array(nb).fill('B'), ...Array(nr).fill('R')]; cols.forEach((c, i) => { s += ball(x + 20 + (i % 5) * 22, 40 + Math.floor(i / 5) * 24, c); }); return s; }; return `<div class="fig"><svg viewBox="0 0 330 120" width="330" role="img" aria-label="urns">${box(20, 'blue-majority (½)', k, m)}${box(180, 'red-majority (½)', m, k)}</svg></div>`; };

/* ---------------- cascades ---------------- */
C({ id: 'cascade', week: 8, title: 'Information cascades and rational herding', pri: 'High',
  src: { notes: '✓ W8 §3.1, §4.1–4.3, §5.1–5.2', text: '✓ Easley & Kleinberg Ch. 16', lec: '✓ W8_L1–L4' }, prereq: ['bayes'],
  misShort: 'Thinking the third student is irrational when she ignores her own red ball — she is doing correct Bayesian updating.',
  intu: R`<p>You arrive in a new town and see two restaurants. One is packed, the other is empty.</p>
<p>You had read a good review of the empty one. Still, you walk into the packed one.</p>
<p>Are you being a sheep? Not necessarily. All those diners might know something you don’t.</p>
<p>The classroom version: an urn is either <b>mostly blue</b> or <b>mostly red</b>. Students come up one at a time.</p>
<p>Each draws a ball privately (her <b>signal</b>), puts it back, and announces aloud her guess about the urn.</p>
<p>Student 1 draws blue → says “blue”. Her announcement reveals her ball.</p>
<p>Student 2 draws blue → says “blue”. Also revealing.</p>
<p>Student 3 draws <b>red</b>. She knows of two blue balls and holds one red. Two beats one: she says “blue”.</p>
<p>And now the twist: her “blue” tells the room <b>nothing</b> — she would have said blue whatever she drew.</p>
<p>So student 4 is in exactly student 3’s position, and says blue. And student 5. And everyone.</p>
<p>That is an <b>information cascade</b>: rational people ignoring their own information, because the public history outweighs it.</p>
<p><b>The surprise:</b> a whole class can lock into the wrong answer after just two unlucky draws.</p>`,
  why: R`<ul><li>The single most reliable Quiz 2 block: 6–7 items (7–9 marks) in <b>every</b> paper.</li><li>Asked items: one-ball probability, posterior after one draw, “should the first student guess…”, sequence likelihood under each urn, total probability, posterior after the sequence.</li><li>Urn sizes change (3:1, 4:1, 4:2) — the method does not.</li></ul>`,
  formal: R`<p>Two states: $U_B$ (blue-majority) and $U_R$ (red-majority), prior ½ each.</p>
<p>Blue-majority urn has $k$ blue and $m$ red balls ($k>m$); the red-majority urn is the mirror image.</p>
<p>Signal accuracy: $P(\text{blue}\mid U_B)=\frac{k}{k+m}=P(\text{red}\mid U_R)$.</p>
<p>Draws are with replacement (independent given the urn).</p>
<p>Each student announces the urn she thinks is more likely (ties: follow your own ball).</p>
${M.box('note', 'Four conditions for a cascade', R`<ol><li>Sequential decisions.</li><li>Private, noisy signals.</li><li>Only <b>actions</b> are observed, not signals.</li><li>Few (discrete) actions.</li></ol>`)}`,
  math: R`<p><b>The lecture urn (2:1).</b></p>${URN_SVG(2, 1)}
<ul><li>Student 1, blue: $P(U_B\mid B)=\frac{2/3}{2/3+1/3}=\frac23$ ⇒ says blue (signal revealed).</li><li>Student 2, blue: $P(U_B\mid B,B)=\frac{4/9}{4/9+1/9}=\frac45$ ⇒ blue. (If she draws red: $\frac12$, tie ⇒ follow own ball ⇒ red.)</li><li>Student 3, red, after B, B: likelihoods $\frac23\cdot\frac23\cdot\frac13=\frac4{27}$ vs $\frac13\cdot\frac13\cdot\frac23=\frac2{27}$; posterior $\frac{4/27}{6/27}=\frac23>\frac12$ ⇒ says <b>blue</b>.</li></ul>
${M.box('note', 'Result', R`<p>$$\boxed{\text{cascade starts when the announced signals of one colour lead by 2}}$$</p><p>Why? With symmetric urns, the posterior depends only on (#blue − #red) among <em>revealed</em> signals. A lead of 2 cannot be overturned by one private ball, so later announcements reveal nothing.</p>`)}
<p><b>False cascade.</b> If the urn is really red-majority, the first two both draw blue with probability $\frac13\cdot\frac13=\frac19$ — and then <em>everyone</em> says blue, however large the class.</p>
<p><b>Fragility.</b> Cascades rest on just two signals. Public release of two contrary signals (e.g. two students show their red balls) cancels them; the next student uses her own ball again.</p>
<p><b>PYQ arithmetic</b> (4 blue + 2 red / 4 red + 2 blue, sequence R, R, B): $P(\cdot\mid U_B)=\frac13\cdot\frac13\cdot\frac23=\frac2{27}$; $P(\cdot\mid U_R)=\frac23\cdot\frac23\cdot\frac13=\frac4{27}$; total $=\frac12(\frac2{27}+\frac4{27})=\frac19$; $P(U_R\mid\cdot)=\frac{4/27}{6/27}=\frac23$.</p>`,
  vis: R`${(() => { const W = 460, H = 150, xs = i => 30 + i * 52; const seq = ['B', 'B', 'R', 'R', 'B', 'R', 'R', 'B']; let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="cascade">`; seq.forEach((c, i) => { const say = 'blue'; s += `<circle cx="${xs(i) + 20}" cy="40" r="11" fill="var(--${c === 'B' ? 'acc' : 'bad'})"/><text x="${xs(i) + 20}" y="20" font-size="11" text-anchor="middle">S${i + 1}</text><rect x="${xs(i) + 2}" y="70" width="36" height="22" rx="5" fill="var(--acc)" opacity="${i < 2 ? 0.9 : 0.35}"/><text x="${xs(i) + 20}" y="85" font-size="11" text-anchor="middle" fill="#fff">${say}</text>`; }); s += `<text x="${xs(0)}" y="118" font-size="11.5" fill="var(--good)">signals revealed</text><text x="${xs(2)}" y="118" font-size="11.5" fill="var(--muted)">cascade: announcements carry no information, whatever the ball</text></svg>`; return `<div class="fig">${s}</div><div class="mcap">Private balls (top) vs public announcements (bottom). After two blues, every student says blue.</div>`; })()}`,
  ex: [
    { lvl: 'Introductory', t: '3 blue + 1 red urns', q: R`<p>Urns 3B+1R or 3R+1B, equal priors. One ball from the red-majority urn: P(blue)? First student draws red: P(red-majority)? Should she guess blue?</p>`, s: R`<p>P(blue | red-maj) = 1/4. Posterior $\frac{3/4}{3/4+1/4}=\frac34$. She should guess red — <b>No</b> to “blue”.</p>` },
    { lvl: 'Standard', t: 'Sequence (R, R, B), 3:1 urns', q: R`<p>Likelihood under each urn, total, posterior P(red-majority).</p>`, s: (() => { const u = urnSeq(3, 1, ['R', 'R', 'B']); return R`<p>Blue-maj: $\frac14\cdot\frac14\cdot\frac34=${FR(...u.pB)}$. Red-maj: $\frac34\cdot\frac34\cdot\frac14=${FR(...u.pR)}$. Total: $\frac12(\frac{3}{64}+\frac{9}{64})=${FR(...u.tot)}$. Posterior red: $${FR(...u.postR)}$.</p><p><b>Now suppose</b> the third ball were R too: posterior red $=\frac{27}{27+1}=\frac{27}{28}$.</p>`; })() },
    { lvl: 'Exam-level', t: 'Does the cascade start?', q: R`<p>4B+1R urns. Students 1 and 2 announced blue (and followed their balls). Student 3 draws red. What does she announce, and why does student 4 learn nothing from it?</p>`, s: R`<p>Posterior blue $=\frac{(4/5)^2(1/5)}{(4/5)^2(1/5)+(1/5)^2(4/5)}=\frac{16}{16+4}=\frac45$ ⇒ “blue”. She would say blue with either ball, so her announcement is uninformative; student 4 faces the same two revealed blues and also says blue.</p>` }],
  conn: R`<p>Pure <a href="#/c/bayes">Bayes’ rule</a> (Week 6). Breaks the <a href="#/c/jury">Condorcet jury theorem</a> under sequential voting. Real life: bestseller lists, bank runs, viral products, fashion — and why releasing raw data (not just choices) can break a bad cascade.</p>`,
  mis: R`<ul><li>Herding ≠ irrationality: each step is Bayes-optimal.</li><li>Multiplying likelihoods but forgetting the ½ prior in the <b>total</b> probability (2025 T2 key 1/9, not 2/9).</li><li>“P(blue | red-majority)” vs “P(red-majority | blue)” — read which way the bar goes.</li></ul>`,
  exam: R`${M.exam(R`<p>Template: (1) $\frac{m}{k+m}$ or $\frac{k}{k+m}$; (2) posterior after one ball = signal accuracy; (3) multiply three likelihoods per urn; (4) total = average of the two; (5) posterior = own likelihood ÷ sum. Five items, two formulas.</p>`)}` });

/* ---------------- majority & agenda ---------------- */
C({ id: 'majority', week: 8, title: 'Preferences, majority rule, Condorcet cycles and agenda setting', pri: 'Medium',
  src: { notes: '✓ W8 §3.2–3.3, §5.3', text: '✓ Easley & Kleinberg Ch. 23', lec: '✓ W8_L5–L7' }, prereq: ['prefs'],
  misShort: 'Assuming the group preference is transitive because each voter’s is.',
  intu: R`<p>Three friends choose a film: Action (A), Bollywood (B), Comedy (C).</p><ul><li>Friend 1: A ≻ B ≻ C.</li><li>Friend 2: B ≻ C ≻ A.</li><li>Friend 3: C ≻ A ≻ B.</li></ul>
<p>Vote A vs B: friends 1 and 3 prefer A. A wins.</p><p>B vs C: friends 1 and 2 prefer B. B wins.</p><p>C vs A: friends 2 and 3 prefer C. C wins.</p>
<p>So the group says A ≻ B, B ≻ C, and C ≻ A. A cycle!</p>
<p>Each friend is perfectly consistent. The group is not.</p>
<p>This is the <b>Condorcet paradox</b>. And it hands enormous power to whoever decides the <b>order</b> of votes.</p>`,
  why: R`<ul><li>Lecture content and natural new-pattern items (“who wins under this agenda?”).</li></ul>`,
  formal: R`<p>A preference $\succsim$ is <b>complete</b> (any two options can be compared) and <b>transitive</b> ($x\succsim y$, $y\succsim z$ ⇒ $x\succsim z$).</p>
<p><b>Majority rule</b> (2 options, odd number of voters): the option preferred by more voters wins.</p>
<p><b>Condorcet winner</b>: beats every other option head-to-head (may not exist).</p>
<p><b>Agenda</b>: an order of pairwise votes; the winner of each vote faces the next option.</p>`,
  math: R`<table class="t"><tr><th>Agenda</th><th>First vote</th><th>Final</th><th>Winner</th></tr><tr><td>(A vs B), then C</td><td>A beats B</td><td>C vs A</td><td><b>C</b></td></tr><tr><td>(A vs C), then B</td><td>C beats A</td><td>B vs C</td><td><b>B</b></td></tr><tr><td>(B vs C), then A</td><td>B beats C</td><td>A vs B</td><td><b>A</b></td></tr></table>
${M.box('note', 'Result', R`<p>$$\boxed{\text{with a cycle, the agenda setter can make any option win}}$$</p><p>Rule: the option introduced <b>last</b> wins — it only has to beat one survivor.</p>`)}`,
  vis: R`<div class="fig"><svg viewBox="0 0 240 190" width="240" role="img" aria-label="cycle"><defs><marker id="arw8" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--acc)"/></marker></defs>${[['A', 120, 30], ['B', 200, 160], ['C', 40, 160]].map(([l, x, y]) => `<circle cx="${x}" cy="${y}" r="18" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.5"/><text x="${x}" y="${y + 5}" font-size="14" text-anchor="middle" font-weight="700">${l}</text>`).join('')}<line x1="132" y1="46" x2="188" y2="142" stroke="var(--acc)" stroke-width="2" marker-end="url(#arw8)"/><line x1="180" y1="160" x2="60" y2="160" stroke="var(--acc)" stroke-width="2" marker-end="url(#arw8)"/><line x1="50" y1="144" x2="108" y2="46" stroke="var(--acc)" stroke-width="2" marker-end="url(#arw8)"/></svg></div><div class="mcap">Arrows point from winner to loser: A beats B, B beats C, C beats A.</div>`,
  ex: [
    { lvl: 'Introductory', t: 'Condorcet winner', q: R`<p>Voters: A≻B≻C, A≻C≻B, B≻A≻C. Condorcet winner?</p>`, s: R`<p>A beats B (2–1) and C (3–0) ⇒ A.</p>` },
    { lvl: 'Standard', t: 'Agenda', q: R`<p>In the cycle above, you want B to win. Which agenda?</p>`, s: R`<p>Introduce B last: first A vs C (C wins), then C vs B (B wins).</p>` },
    { lvl: 'Exam-level', t: 'Two options are safe', q: R`<p>Why does majority rule with two options and an odd number of voters never cycle?</p>`, s: R`<p>With two options there is a single comparison; the majority side is unique (odd voters, strict preferences). Cycles need at least three options.</p>` }],
  conn: R`<p>Uses <a href="#/c/prefs">preferences</a> (Week 1) and the agenda-setting tree of <a href="#/c/ef-apps">Week 4</a>. Arrow (next) shows this is not a quirk of majority rule. Real life: committee chairs, legislative amendment order.</p>`,
  mis: R`<ul><li>Individual transitivity does not imply group transitivity.</li><li>The first option voted on is the <em>weakest</em> position, not the strongest.</li></ul>`,
  exam: R`${M.exam(R`<p>Draw the tournament (who beats whom) first; agenda questions then take seconds.</p>`)}` });

/* ---------------- positional ---------------- */
C({ id: 'positional', week: 8, title: 'Positional voting: plurality and Borda count (and their paradoxes)', pri: 'High',
  src: { notes: '✓ W8 §3.4, §5.4', text: '✓ Easley & Kleinberg Ch. 23', lec: '✓ W8_L8, L9' }, prereq: ['majority'],
  misShort: 'Believing Borda satisfies independence of irrelevant alternatives (it does not).',
  intu: R`<p>Instead of head-to-head votes, rank everything and hand out points.</p>
<p><b>Plurality</b>: only your top choice gets a point. Simple — but it ignores everything below the top.</p>
<p><b>Borda count</b>: with $K$ options, your top gets $K-1$ points, the next $K-2$, …, the last 0.</p>
<p>Add the points. Highest total wins, and the totals give a full ranking.</p>
<p>Sounds fair. But watch: add or drop a candidate who has no chance, and the order of the <em>serious</em> candidates can flip.</p>
<p>That is a violation of <b>independence of irrelevant alternatives (IIA)</b>. It also invites lying: bury your favourite’s main rival at the bottom of your ballot.</p>`,
  why: R`<ul><li>2024 T2: plurality winner (Q230), Borda group ranking (Q231, 2 marks), two statements about Borda (Q232).</li><li>2024 T3 Q319: the same statements with II negated.</li></ul>`,
  formal: R`<p>$K$ alternatives; each voter submits a full ranking.</p>
<p><b>Plurality</b>: score = number of first places.</p>
<p><b>Borda</b>: position $j$ (1 = top) earns $K-j$ points; score = sum over voters.</p>
<p><b>IIA</b>: the group’s ranking of $x$ vs $y$ should depend only on how voters rank $x$ vs $y$.</p>`,
  math: R`<p><b>2024 T2 Borda</b>: voters B≻C≻D≻A, C≻D≻A≻B, D≻A≻B≻C; points 3/2/1/0.</p>
<table class="t"><tr><th></th><th>Voter 1</th><th>Voter 2</th><th>Voter 3</th><th>Total</th></tr><tr><td>A</td><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><td>B</td><td>3</td><td>0</td><td>1</td><td>4</td></tr><tr><td>C</td><td>2</td><td>3</td><td>0</td><td>5</td></tr><tr><td>D</td><td>1</td><td>2</td><td>3</td><td><b>6</b></td></tr></table>
${M.box('note', 'Result', R`<p>$$\boxed{D\succ C\succ B\succ A}$$ Borda always gives a complete, transitive ranking (ties aside) — but it <b>depends on irrelevant alternatives</b>.</p>`)}
<p><b>IIA failure (lecture).</b> Voters 1: A≻B≻C≻D, 2: B≻C≻A≻D. Borda: B 5, A 4. Voter 1 misreports A≻C≻D≻B: now A 4, C 4, B 3 — B drops below A although nobody changed their A-vs-B opinion.</p>`,
  vis: R`<div class="fig"><svg viewBox="0 0 360 150" width="360" role="img" aria-label="borda bars">${[['A', 3], ['B', 4], ['C', 5], ['D', 6]].map(([l, v], i) => `<rect x="${40 + i * 80}" y="${130 - v * 18}" width="46" height="${v * 18}" rx="4" fill="var(--acc)" opacity="${0.35 + v * 0.1}"/><text x="${63 + i * 80}" y="${124 - v * 18}" font-size="12" text-anchor="middle">${v}</text><text x="${63 + i * 80}" y="146" font-size="13" text-anchor="middle" font-weight="700">${l}</text>`).join('')}</svg></div><div class="mcap">2024 T2 Borda totals.</div>`,
  ex: [
    { lvl: 'Introductory', t: 'Plurality (2024 T2)', q: R`<p>Votes (thousands): 44 G≻M≻B; 14 G≻B≻M; 20 G only; 70 M≻G≻B; 22 M≻B≻G; 80 B≻M≻G; 39 B only. Plurality winner?</p>`, s: R`<p>Firsts: G 44+14+20 = 78; M 70+22 = 92; B 80+39 = <b>119</b> ⇒ B.</p>` },
    { lvl: 'Standard', t: 'Borda on the same data', q: R`<p>Use 2/1/0 points; for “G only” / “B only” give the named sweet 2 and the other two 0.</p>`, s: R`<p>G: 2(44+14+20) + 1(70) = 226. M: 2(92) + 1(44+80) = 308. B: 2(119) + 1(14+22) = 274. Borda winner <b>M</b> — a different winner from plurality (B). (Partial ballots are an assumption here.)</p>` },
    { lvl: 'Exam-level', t: 'Spoiler', q: R`<p>Show with 5 voters that adding a third candidate can change the plurality winner between two others.</p>`, s: R`<p>A vs B: 3 voters A≻B, 2 voters B≻A ⇒ A wins. Add C, ranked first by 2 of the A-voters: firsts A 1, B 2, C 2 ⇒ A no longer wins, though no one changed A-vs-B. Classic spoiler.</p>` }],
  conn: R`<p>IIA is one of <a href="#/c/arrow">Arrow’s</a> axioms. Real life: Olympic judging, sports MVP votes, Eurovision; plurality spoilers in first-past-the-post elections.</p>`,
  mis: R`<ul><li>Q232 vs Q319: statement II is phrased “depends” in one paper (true) and “does not depend” in the other (false). Read the verb.</li><li>Using 4/3/2/1 instead of 3/2/1/0 changes nothing in the ranking (constant shift) — but the totals asked as numbers would differ.</li></ul>`,
  exam: R`${M.exam(R`<p>Build a table candidates × voters with points; sum rows. For statements: Borda ⇒ complete & transitive ✓; independent of irrelevant alternatives ✗.</p>`)}` });

/* ---------------- Arrow ---------------- */
C({ id: 'arrow', week: 8, title: 'Arrow’s impossibility theorem', pri: 'Medium',
  src: { notes: '✓ W8 §3.5, §4.4', text: '✓', lec: '✓ W8_L10' }, prereq: ['positional'],
  misShort: 'Saying Arrow proves “voting is impossible” — it says no rule meets ALL the axioms with ≥ 3 options.',
  intu: R`<p>Majority rule cycles. Borda breaks IIA. Plurality has spoilers. Is there <em>any</em> perfect rule?</p>
<p>Arrow listed a few modest wishes for turning individual rankings into a group ranking:</p><ul><li>If everybody prefers x to y, so should the group (<b>unanimity</b>).</li><li>The group’s x-vs-y ranking should depend only on people’s x-vs-y opinions (<b>IIA</b>).</li><li>No single voter always gets their way (<b>no dictator</b>).</li></ul>
<p>His answer, with three or more options: <b>no rule satisfies all of them</b>. Any rule with the first two is a dictatorship.</p>`,
  why: R`<ul><li>Conceptual MCQ/statement items; explains why every rule above has a flaw.</li></ul>`,
  formal: R`<p>Alternatives $A$, $|A|\ge3$. Voters $1,\dots,K$ with complete, transitive rankings.</p><p>A <b>social welfare function</b> $F$ maps every profile of rankings to a group ranking.</p>
${M.box('note', 'Arrow’s theorem', R`<p>If $|A|\ge3$ and $F$ satisfies <b>Unanimity</b> and <b>IIA</b>, then $F$ is a <b>dictatorship</b>.</p>`)}`,
  math: R`<p>$$\boxed{\text{Unanimity}+\text{IIA}+|A|\ge3\;\Rightarrow\;\text{Dictator}}$$</p><p>How the familiar rules fail:</p><ul><li>Pairwise majority: unanimity ✓, IIA ✓, no dictator ✓ — but the output may cycle (not a ranking).</li><li>Borda / plurality: give rankings, unanimity ✓, no dictator ✓ — IIA ✗.</li><li>Dictatorship: all three hold formally — but nobody wants it.</li></ul><p>With only <b>two</b> options, majority rule satisfies everything (May’s theorem).</p>`,
  vis: R`<div class="fig"><table class="t"><tr><th>Rule</th><th>Always a ranking</th><th>Unanimity</th><th>IIA</th><th>No dictator</th></tr><tr><td>Pairwise majority</td><td>✗</td><td>✓</td><td>✓</td><td>✓</td></tr><tr><td>Borda</td><td>✓</td><td>✓</td><td>✗</td><td>✓</td></tr><tr><td>Plurality</td><td>✓</td><td>✓</td><td>✗</td><td>✓</td></tr><tr><td>Dictatorship</td><td>✓</td><td>✓</td><td>✓</td><td>✗</td></tr></table></div><div class="mcap">Every row has a ✗ — that is Arrow’s theorem in one table.</div>`,
  ex: [
    { lvl: 'Introductory', t: 'Which axiom?', q: R`<p>Borda ranks B above A; a losing candidate C is removed and now A is above B. Which axiom fails?</p>`, s: R`<p>IIA.</p>` },
    { lvl: 'Standard', t: 'Two options', q: R`<p>Does Arrow’s theorem apply to a yes/no referendum?</p>`, s: R`<p>No — it needs at least three alternatives; simple majority works fine with two.</p>` },
    { lvl: 'Exam-level', t: 'Statement', q: R`<p>“Arrow shows that majority rule is a dictatorship.” True?</p>`, s: R`<p>False. Majority rule is not a dictatorship; it fails to always produce a transitive ranking. Arrow says no rule can have all properties at once.</p>` }],
  conn: R`<p>Formalises the problems seen in <a href="#/c/majority">majority voting</a> and <a href="#/c/positional">Borda</a>. Nobel prize 1972.</p>`,
  mis: R`<ul><li>Forgetting the “at least three alternatives” condition.</li><li>Listing transitivity of individuals as one of Arrow’s conclusions — it is an assumption.</li></ul>`,
  exam: R`${M.exam(R`<p>Memorise the three axioms by name and the conclusion (dictatorship).</p>`)}` });

/* ---------------- jury theorem ---------------- */
C({ id: 'jury', week: 8, title: 'Condorcet jury theorem and when it breaks', pri: 'Supporting',
  src: { notes: '✓ W8 §3.6, §4.5, §5.5', text: '✓ Easley & Kleinberg Ch. 23', lec: '✓ W8_L11, L12' }, prereq: ['bayes', 'cascade'],
  misShort: 'Assuming sincere voting is always an equilibrium (pivotal reasoning can make voters ignore their signal).',
  intu: R`<p>Now voters agree on the goal — say, convict only the guilty — but each has only a noisy clue.</p>
<p>Each juror is right with probability $q$, a bit more than ½.</p>
<p>One juror alone: right 60% of the time. Three jurors voting by majority: right more often. A hundred: almost always.</p>
<p>That is the <b>Condorcet jury theorem</b>: majority voting aggregates information.</p>
<p>But two things break it:</p><ul><li><b>Strategic voting</b>: my vote matters only when the others are split. Thinking about <em>that</em> case can make me vote against my own clue.</li><li><b>Sequential voting</b>: voting one after another re-creates an <a href="#/c/cascade">information cascade</a>.</li></ul>`,
  why: R`<ul><li>Statement items linking cascades, Bayes and voting.</li></ul>`,
  formal: R`<p>State $X$ or $Y$, prior ½. Each voter’s signal is correct with probability $q>\frac12$, independently. $N$ odd voters vote sincerely and simultaneously; majority decides.</p>
${M.box('note', 'Theorem', R`<p>$P(\text{majority correct})=\sum_{k=(N+1)/2}^{N}\binom Nk q^k(1-q)^{N-k}$, which increases to 1 as $N\to\infty$.</p>`)}`,
  math: R`<p><b>N = 3, q = 0.6:</b> $q^3+3q^2(1-q)=0.216+0.432=0.648>0.6$.</p><p><b>N = 5, q = 0.6:</b> $0.6^5+5(0.6^4)(0.4)+10(0.6^3)(0.4^2)=0.078+0.259+0.346=0.683$.</p>
<p>$$\boxed{\text{more independent sincere voters}\Rightarrow\text{more likely correct}}$$</p>
<p><b>Pivotal breakdown (lecture urn):</b> pure urn (10 white) or mixed (1 white, 9 green). A green draw proves “mixed”. If I draw white, my vote matters only if one other voter says pure and one says mixed — but “mixed” means that voter saw green, which proves mixed. So when pivotal I should vote <b>mixed</b> even holding white. Sincere voting is not an equilibrium.</p>`,
  vis: R`${M.plot({ xr: [1, 21], yr: [0.5, 1], xt: [[1, '1'], [5, '5'], [11, '11'], [21, '21']], yt: [[0.5, '0.5'], [0.75, '0.75'], [1, '1']], xlab: 'N', ylab: 'P(correct)', lines: [{ f: n => { const N = Math.max(1, Math.round(n) | 1); let s = 0, c = 1; const q = 0.6; const C2 = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }; for (let k = (N + 1) / 2; k <= N; k++) s += C2(N, k) * Math.pow(q, k) * Math.pow(1 - q, N - k); return s; }, lab: 'q = 0.6' }], cap: 'Majority accuracy rises with the number of voters (odd N, q = 0.6).' })}`,
  ex: [
    { lvl: 'Introductory', t: 'Three jurors', q: R`<p>q = 0.7, N = 3. P(majority correct)?</p>`, s: R`<p>$0.343+3(0.49)(0.3)=0.343+0.441=0.784$.</p>` },
    { lvl: 'Standard', t: 'Single-voter posterior', q: R`<p>Prior ½, signal accuracy q. Posterior after one signal?</p>`, s: R`<p>$\frac{q\cdot\frac12}{q\cdot\frac12+(1-q)\frac12}=q$.</p>` },
    { lvl: 'Exam-level', t: 'Sequential juries', q: R`<p>Why can sequential public voting make a large jury no better than two jurors?</p>`, s: R`<p>After two matching votes a cascade can start; later voters ignore their signals, so only two signals are ever aggregated.</p>` }],
  conn: R`<p>Combines <a href="#/c/bayes">Bayes</a> and <a href="#/c/cascade">cascades</a>; contrasts preference aggregation (<a href="#/c/arrow">Arrow</a>) with information aggregation. Real life: wisdom of crowds — and its failure when people see each other’s answers first.</p>`,
  mis: R`<ul><li>The theorem needs independence and sincere, simultaneous voting.</li></ul>`,
  exam: R`${M.exam(R`<p>Know the binomial sum for N = 3 and the two breakdowns by name.</p>`)}` });

/* ---------------- Week 8 checkpoints ---------------- */
Q({ id: 'cp-cascade-1', cp: 'cascade', week: 8, diff: 'Easy', cat: 'Information cascades', type: 'num', stem: R`Urns 5 blue + 1 red or 5 red + 1 blue, equal priors. One ball from the blue-majority urn: P(red)?`, ans: 1 / 6, tol: 0.002, ansText: '1/6', sol: R`<p>1 red of 6.</p>` });
Q({ id: 'cp-cascade-2', cp: 'cascade', week: 8, diff: 'Moderate', cat: 'Information cascades', type: 'num', stem: R`Same 5:1 urns. Sequence (B, R, R). P(sequence | blue-majority)?`, ans: 5 / 216, tol: 0.0005, ansText: '5/216', sol: R`<p>$\frac56\cdot\frac16\cdot\frac16=\frac5{216}$.</p>` });
Q({ id: 'cp-cascade-3', cp: 'cascade', week: 8, diff: 'Difficult', cat: 'Information cascades', type: 'num', stem: R`Same 5:1 urns, sequence (B, R, R). Posterior P(red-majority)?`, ans: 5 / 6, tol: 0.002, ansText: '5/6', sol: R`<p>Under red-maj: $\frac16\cdot\frac56\cdot\frac56=\frac{25}{216}$. Posterior $\frac{25}{25+5}=\frac56$.</p>` });
Q({ id: 'cp-cascade-4', cp: 'cascade', week: 8, diff: 'Moderate', cat: 'Information cascades', type: 'num', stem: R`2:1 urns (lecture). True urn is red-majority. Probability the first two students both draw blue (a false cascade to blue)?`, ans: 1 / 9, tol: 0.002, ansText: '1/9', sol: R`<p>$\frac13\cdot\frac13$.</p>` });
Q({ id: 'cp-cascade-5', cp: 'cascade', week: 8, diff: 'Moderate', cat: 'Information cascades', type: 'mcq', stem: R`Which is NOT a condition for an information cascade?`, opts: ['Sequential decisions', 'Private signals', 'Others’ signals are observed directly', 'Discrete actions'], ans: 2, sol: R`<p>Only actions are observed; if signals were public, no information would be lost.</p>`, why: ['Required.', 'Required.', 'Correct — this prevents cascades.', 'Required.'] });
Q({ id: 'cp-cascade-6', cp: 'cascade', week: 8, diff: 'Moderate', cat: 'Information cascades', type: 'short', stem: R`Explain why the third student’s announcement in a cascade carries no information, and why cascades are fragile.`, sol: R`<p>She announces the cascade colour whatever her ball, so the announcement is independent of her signal. Cascades rest on only two revealed signals, so a small amount of public contrary information (two revealed opposite balls) cancels them.</p>` });
Q({ id: 'cp-majority-1', cp: 'majority', week: 8, diff: 'Moderate', cat: 'Social choice', type: 'mcq', stem: R`Voters A≻B≻C, B≻C≻A, C≻A≻B. Agenda: first B vs C, winner vs A. Winner?`, opts: ['A', 'B', 'C', 'Tie'], ans: 0, sol: R`<p>B beats C; A beats B.</p>`, why: ['Correct.', 'Loses the final.', 'Out in round 1.', 'No ties with 3 voters.'] });
Q({ id: 'cp-majority-2', cp: 'majority', week: 8, diff: 'Moderate', cat: 'Social choice', type: 'mcq', stem: R`A Condorcet winner is`, opts: ['The plurality winner', 'An option that beats every other option in pairwise majority votes', 'The Borda winner', 'The option ranked last by nobody'], ans: 1, sol: R`<p>Definition.</p>`, why: ['Not necessarily.', 'Correct.', 'Not necessarily.', 'No.'] });
Q({ id: 'cp-majority-3', cp: 'majority', week: 8, diff: 'Moderate', cat: 'Social choice', type: 'short', stem: R`Why does the option introduced last in a sequential agenda have an advantage when preferences cycle?`, sol: R`<p>It needs to beat only the survivor of earlier rounds; with a cycle, some option beats any given survivor, so the setter can place the desired option last against an option it beats.</p>` });
Q({ id: 'cp-positional-1', cp: 'positional', week: 8, diff: 'Moderate', cat: 'Social choice', type: 'num', stem: R`Borda (2/1/0) with voters A≻B≻C (4 voters), B≻C≻A (3 voters), C≻A≻B (2 voters). Score of A?`, ans: 10, sol: R`<p>A: 4×2 + 3×0 + 2×1 = 10. (B: 4+6 = 10; C: 3+4 = 7.)</p>` });
Q({ id: 'cp-positional-2', cp: 'positional', week: 8, diff: 'Moderate', cat: 'Social choice', type: 'mcq', stem: R`Same profile. Plurality winner?`, opts: ['A', 'B', 'C', 'Tie A–B'], ans: 0, sol: R`<p>Firsts A 4, B 3, C 2.</p>`, why: ['Correct.', '3 firsts.', '2 firsts.', 'Borda ties, plurality does not.'] });
Q({ id: 'cp-positional-3', cp: 'positional', week: 8, diff: 'Difficult', cat: 'Social choice', type: 'mcq', stem: R`Statements: I. Borda (ignoring ties) always gives a complete, transitive ranking. II. Plurality satisfies IIA.`, opts: ['Only I', 'Only II', 'Both', 'Neither'], ans: 0, sol: R`<p>Plurality has spoiler effects ⇒ IIA fails.</p>`, why: ['Correct.', 'II false.', 'II false.', 'I true.'] });
Q({ id: 'cp-positional-4', cp: 'positional', week: 8, diff: 'Moderate', cat: 'Social choice', type: 'short', stem: R`Give an example of strategic misreporting under Borda.`, sol: R`<p>A voter who prefers A≻B≻C≻D reports A≻C≻D≻B, pushing the main rival B to the bottom to reduce B’s total and help A win.</p>` });
Q({ id: 'cp-arrow-1', cp: 'arrow', week: 8, diff: 'Moderate', cat: 'Social choice', type: 'mcq', stem: R`Arrow’s theorem: with at least three alternatives, any social welfare function satisfying unanimity and IIA is`, opts: ['Majority rule', 'Borda count', 'A dictatorship', 'Impossible to define'], ans: 2, sol: R`<p>Dictatorship.</p>`, why: ['Majority may cycle.', 'Violates IIA.', 'Correct.', 'Dictatorship exists.'] });
Q({ id: 'cp-arrow-2', cp: 'arrow', week: 8, diff: 'Moderate', cat: 'Social choice', type: 'mcq', stem: R`Which is NOT one of Arrow’s conditions?`, opts: ['Unanimity', 'Independence of irrelevant alternatives', 'Non-dictatorship', 'Strategy-proofness'], ans: 3, sol: R`<p>Strategy-proofness belongs to the Gibbard–Satterthwaite theorem.</p>`, why: ['Arrow.', 'Arrow.', 'Arrow.', 'Correct.'] });
Q({ id: 'cp-arrow-3', cp: 'arrow', week: 8, diff: 'Moderate', cat: 'Social choice', type: 'short', stem: R`State Arrow’s theorem in one sentence and say why it does not apply to two-option referendums.`, sol: R`<p>With three or more alternatives, every rule turning individual rankings into a group ranking that respects unanimity and IIA is a dictatorship. With two options, simple majority satisfies all conditions.</p>` });
Q({ id: 'cp-jury-1', cp: 'jury', week: 8, diff: 'Moderate', cat: 'Social choice', type: 'num', stem: R`Condorcet jury: N = 3, q = 0.8. P(majority correct)?`, ans: 0.896, sol: R`<p>$0.512+3(0.64)(0.2)=0.896$.</p>` });
Q({ id: 'cp-jury-2', cp: 'jury', week: 8, diff: 'Moderate', cat: 'Social choice', type: 'mcq', stem: R`Which breaks the Condorcet jury theorem?`, opts: ['Adding more independent sincere voters', 'Sequential public voting', 'Raising q', 'Equal priors'], ans: 1, sol: R`<p>Sequential voting creates cascades.</p>`, why: ['Helps.', 'Correct.', 'Helps.', 'Standard assumption.'] });
Q({ id: 'cp-jury-3', cp: 'jury', week: 8, diff: 'Difficult', cat: 'Social choice', type: 'short', stem: R`Explain pivotal reasoning and why it can make sincere voting fail.`, sol: R`<p>A vote matters only when it is decisive (others split). Conditioning on that event changes beliefs — e.g. if a split implies someone saw conclusive evidence, a voter should vote with that evidence even against her own signal.</p>` });
