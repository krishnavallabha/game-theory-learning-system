/* ===================== WEEK 7 — Matching (Gale–Shapley) ===================== */
WEEKS.push({ n: 7, short: 'Matching', title: 'Two-Sided Matching: the Gale–Shapley Algorithm', blurb: 'Who ends up with whom when both sides have preferences: matchings, blocking pairs and stability, the deferred-acceptance algorithm step by step (including unequal sides and unacceptable partners), why the proposing side wins (proposer-optimal, receiver-pessimal), and real market design — college admissions, the NRMP and Roth–Peranson, school choice and kidney exchange.',
  topics: [
    { title: '7.1 Stability', cs: ['matching'] },
    { title: '7.2 The deferred-acceptance algorithm', cs: ['gale-shapley', 'gs-optimal'] },
    { title: '7.3 Market design', cs: ['market-design'] }] });

/* ---------- Gale–Shapley engine (also used to verify every PYQ key) ----------
   Paper tables: "Women" table = rows men, columns women, entry = that WOMAN's rank of the man (0 = unacceptable);
                 "Men" table   = rows men, columns women, entry = that MAN's rank of the woman (0 = unacceptable). */
function gsPrefs(men, women, Wt, Mt) {
  const mp = {}, wp = {};
  men.forEach((m, i) => { mp[m] = women.map((w, j) => [w, Mt[i][j]]).filter(x => x[1] > 0).sort((a, b) => a[1] - b[1]).map(x => x[0]); });
  women.forEach((w, j) => { wp[w] = men.map((m, i) => [m, Wt[i][j]]).filter(x => x[1] > 0).sort((a, b) => a[1] - b[1]).map(x => x[0]); });
  return { mp, wp };
}
/* prop: {p:[list]} proposer prefs; recv: {r:[list]} receiver prefs. Mutual acceptability enforced. */
function gsRun(prop, recv) {
  const P = Object.keys(prop), held = {}, next = {}, free = P.slice(), trace = [];
  P.forEach(p => next[p] = 0);
  const rank = (r, p) => recv[r].indexOf(p);
  let round = 0;
  while (true) {
    const movers = P.filter(p => !Object.values(held).includes(p) && next[p] < prop[p].length);
    if (!movers.length) break;
    round++; const props = {};
    movers.forEach(p => { const r = prop[p][next[p]++]; (props[r] = props[r] || []).push(p); });
    const row = { round, props: movers.map(p => `${p}→${prop[p][next[p] - 1]}`).join(', '), notes: [] };
    Object.entries(props).forEach(([r, ps]) => {
      const cand = ps.filter(p => rank(r, p) >= 0).concat(held[r] ? [held[r]] : []);
      ps.filter(p => rank(r, p) < 0).forEach(p => row.notes.push(`${r} rejects ${p} (unacceptable)`));
      if (!cand.length) return;
      cand.sort((a, b) => rank(r, a) - rank(r, b));
      const keep = cand[0], rej = cand.slice(1);
      if (held[r] !== keep) row.notes.push(`${r} holds ${keep}` + (rej.length ? `, rejects ${rej.join(', ')}` : ''));
      else if (rej.length) row.notes.push(`${r} keeps ${keep}, rejects ${rej.join(', ')}`);
      held[r] = keep;
    });
    row.held = Object.entries(held).map(([r, p]) => `${r}–${p}`).sort().join(', ');
    trace.push(row);
    if (round > 200) break;
  }
  const match = {}; Object.keys(recv).forEach(r => match[r] = held[r] || 'None');
  P.forEach(p => { if (!Object.values(held).includes(p)) match[p] = 'None'; else match[p] = Object.keys(held).find(r => held[r] === p); });
  return { match, trace };
}
const GSTRACE = (res, cap) => `<div class="fig"><table class="t"><tr><th>Round</th><th>Proposals</th><th>Decisions</th><th>Held after the round</th></tr>${res.trace.map(r => `<tr><td>${r.round}</td><td>${r.props}</td><td>${r.notes.join('; ') || '—'}</td><td>${r.held}</td></tr>`).join('')}</table></div>${cap ? `<div class="mcap">${cap}</div>` : ''}`;
const PREFLIST = (o, lab) => `<div class="small"><b>${lab}</b><br>${Object.entries(o).map(([k, v]) => `${k}: ${v.join(' ≻ ')}`).join('<br>')}</div>`;
/* Paper-style rank tables */
const RTAB = (title, rows, cols, T) => `<div><div class="small" style="font-weight:650">${title}</div><table class="mtx"><tr><td class="pl"></td>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map((r, i) => `<tr><th>${r}</th>${T[i].map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table></div>`;
const RTABS = (men, women, Wt, Mt) => `<div class="grid g2">${RTAB('Women: ' + women.join(', ') + '.', men, women, Wt)}${RTAB('Men: ' + men.join(', ') + '.', men, women, Mt)}</div>`;
/* Find all blocking pairs of a matching mu (object person→partner|'None'). */
function blocking(mp, wp, mu) {
  const out = [];
  Object.keys(mp).forEach(m => mp[m].forEach(w => {
    if (mu[m] === w || wp[w].indexOf(m) < 0) return;
    const mBetter = mu[m] === 'None' || mp[m].indexOf(w) < mp[m].indexOf(mu[m]);
    const wBetter = mu[w] === 'None' || wp[w].indexOf(m) < wp[w].indexOf(mu[w]);
    if (mBetter && wBetter) out.push(`(${m}, ${w})`);
  }));
  return out;
}

/* Lecture 4×4 example */
const LEC_MP = { a: ['A', 'B', 'C', 'D'], b: ['B', 'A', 'C', 'D'], c: ['B', 'A', 'C', 'D'], d: ['C', 'A', 'B', 'D'] };
const LEC_WP = { A: ['d', 'c', 'a', 'b'], B: ['c', 'a', 'd', 'b'], C: ['c', 'b', 'a', 'd'], D: ['b', 'c', 'a', 'd'] };
const LEC_M = gsRun(LEC_MP, LEC_WP), LEC_W = gsRun(LEC_WP, LEC_MP);

/* ---------------- stability ---------------- */
C({ id: 'matching', week: 7, title: 'Matchings, blocking pairs and stability', pri: 'High',
  src: { notes: '✓ W7 §L1–L2, §4.2', text: '✓ Gale & Shapley (1962)', lec: '✓ W7_L1, L2' }, prereq: ['coop'],
  misShort: 'Calling a pair blocking when only ONE of the two prefers the other.',
  intu: R`<p>Four students and four project guides must be paired.</p>
<p>Each student ranks the guides. Each guide ranks the students.</p>
<p>The department announces a pairing. Is it any good?</p>
<p>Here is the danger. Suppose Ravi prefers Prof. A to his assigned guide, and Prof. A also prefers Ravi to her assigned student.</p>
<p>The two of them will quietly walk off together. The department’s pairing collapses.</p>
<p>Such a pair is a <b>blocking pair</b>.</p>
<p>A pairing with no blocking pair is <b>stable</b>: nobody has both the wish and a willing partner to break it.</p>
<p><b>The surprise:</b> a stable pairing always exists when the two sides are separate (students vs guides) — but not when everyone ranks everyone (the roommates problem).</p>`,
  why: R`<ul><li>All five Quiz 2 papers have a 4–5 item matching block (2–5 marks).</li><li>“Is this matching stable? Which pair blocks?” is a natural new-pattern twist.</li></ul>`,
  formal: R`<p>$M$ = men (or proposers), $W$ = women (or receivers).</p>
<p>Each person has a <b>strict ranking</b> of the other side; partners ranked below “stay single” are <b>unacceptable</b>.</p>
<p>A <b>matching</b> $\mu$ pairs some men with some women, one-to-one; $\mu(x)$ = $x$’s partner (or $x$ alone).</p>
${M.box('note', 'Definitions', R`<ul><li><b>Individually rational</b>: nobody is matched to an unacceptable partner.</li><li><b>Blocking pair</b> $(m,w)$: not matched together, $m$ prefers $w$ to $\mu(m)$, <b>and</b> $w$ prefers $m$ to $\mu(w)$.</li><li><b>Stable</b>: individually rational and no blocking pair.</li></ul>`)}
<p>In words: a matching is stable if no two people would both rather be with each other.</p>`,
  math: R`<p><b>Checking a matching</b> — for each man, look only at women he prefers to his partner; ask each of them whether she prefers him to her partner.</p>
<p><b>Example.</b> Lecture preferences:</p><div class="grid g2">${PREFLIST(LEC_MP, 'Men')}${PREFLIST(LEC_WP, 'Women')}</div>
<p>Take $\mu$ = {a–A, b–B, c–C, d–D}. Blocking pairs: ${blocking(LEC_MP, LEC_WP, { a: 'A', b: 'B', c: 'C', d: 'D', A: 'a', B: 'b', C: 'c', D: 'd' }).join(', ')}. E.g. (c, B): c ranks B first (above C), and B ranks c first (above b). Unstable.</p>
<p>The Gale–Shapley output {${Object.entries(LEC_M.match).filter(([k]) => /[a-d]/.test(k)).map(([k, v]) => k + '–' + v).join(', ')}} has blocking pairs: ${blocking(LEC_MP, LEC_WP, LEC_M.match).length ? blocking(LEC_MP, LEC_WP, LEC_M.match).join(', ') : '<b>none</b>'}.</p>
${M.box('note', 'Result (Gale & Shapley 1962)', R`<p>$$\boxed{\text{every two-sided market with strict preferences has a stable matching}}$$</p><p>Why? The <a href="#/c/gale-shapley">deferred-acceptance algorithm</a> always ends at one.</p>`)}`,
  vis: R`<div class="fig"><svg viewBox="0 0 360 170" width="360" role="img" aria-label="blocking pair">${[['m', 70, 40], ['m′', 70, 130]].map(([l, x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="var(--panel)" stroke="var(--acc)" stroke-width="2"/><text x="${x}" y="${y + 5}" font-size="13" text-anchor="middle" font-weight="700">${l}</text>`).join('')}${[['w', 290, 40], ['w′', 290, 130]].map(([l, x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="var(--panel)" stroke="var(--bad)" stroke-width="2"/><text x="${x}" y="${y + 5}" font-size="13" text-anchor="middle" font-weight="700">${l}</text>`).join('')}<line x1="86" y1="44" x2="274" y2="126" stroke="var(--muted)" stroke-width="2"/><line x1="86" y1="126" x2="274" y2="44" stroke="var(--muted)" stroke-width="2"/><line x1="86" y1="40" x2="274" y2="40" stroke="var(--bad)" stroke-width="3" stroke-dasharray="7 5"/><text x="180" y="30" font-size="12" text-anchor="middle" fill="var(--bad)">both prefer each other ⇒ block</text><text x="180" y="160" font-size="11.5" text-anchor="middle" fill="var(--muted)">grey = current matching (m–w′, m′–w)</text></svg></div>`,
  ex: [
    { lvl: 'Introductory', t: 'Spot the block', q: R`<p>Men: x: P ≻ Q; y: P ≻ Q. Women: P: y ≻ x; Q: x ≻ y. Is {x–P, y–Q} stable?</p>`, s: R`<p>(y, P): y prefers P to Q ✓ and P prefers y to x ✓ ⇒ blocking. Unstable. {x–Q, y–P} has no block ⇒ stable.</p>` },
    { lvl: 'Standard', t: 'Two stable matchings', q: R`<p>Men: x: P ≻ Q; y: Q ≻ P. Women: P: y ≻ x; Q: x ≻ y. Find all stable matchings.</p>`, s: R`<p>{x–P, y–Q}: men both get their first choice ⇒ no man wants to move ⇒ stable. {x–Q, y–P}: women both get their first choice ⇒ stable. Two stable matchings — one best for the men, one for the women.</p>` },
    { lvl: 'Exam-level', t: 'Roommates (no stable matching)', q: R`<p>Four people 1–4 pair up as roommates. 1: 2≻3≻4; 2: 3≻1≻4; 3: 1≻2≻4; everyone ranks 4 last. Is there a stable pairing?</p>`, s: R`<p>Whoever is paired with 4 (say 1) is ranked first by someone who prefers him to her own roommate: e.g. {1–4, 2–3}: 3 prefers 1 to 2, and 1 prefers 3 to 4 ⇒ (1,3) blocks. By symmetry every pairing is blocked. <b>No stable matching</b> — one-sided markets lack the guarantee.</p>` }],
  conn: R`<p>A cooperative-game idea (no coalition of two can improve — compare the <a href="#/c/coop-core">core</a>). Found by the <a href="#/c/gale-shapley">Gale–Shapley algorithm</a>. Real life: why markets “unravel” when matchings are unstable — blocking pairs strike side deals.</p>`,
  mis: R`<ul><li>One-sided preference is not a block — both must gain.</li><li>A single person matched to an unacceptable partner also makes a matching unstable (individual rationality).</li></ul>`,
  exam: R`${M.exam(R`<p>New-pattern risk: “Which of these matchings is stable?” — test each with the two-sided check; don’t rerun the algorithm blindly (there may be several stable matchings).</p>`)}` });

/* ---------------- deferred acceptance ---------------- */
C({ id: 'gale-shapley', week: 7, title: 'The Gale–Shapley deferred-acceptance algorithm', pri: 'High',
  src: { notes: '✓ W7 §L3–L4, §4.3, worked example 1', text: '✓', lec: '✓ W7_L3, L4' }, prereq: ['matching'],
  misShort: 'Letting a receiver accept the first proposal for good — acceptance is only tentative (deferred).',
  intu: R`<p>Picture a hall. Men walk up to women; women can say “maybe”.</p>
<p><b>Round 1.</b> Every man goes to his favourite woman.</p>
<p>A woman with several suitors keeps the one she likes best — on a “maybe” — and sends the rest away.</p>
<p><b>Round 2.</b> Every rejected man goes to his next choice.</p>
<p>A woman compares the newcomers with the man she is holding. She keeps the best of them, rejects the rest. She can trade up any time.</p>
<p>Repeat until no man is rejected (or rejected men have nobody left to ask).</p>
<p>That’s it. Acceptance is <b>deferred</b> — nothing is final until the end.</p>
<p>Two facts make it work: men only move <em>down</em> their lists; women only move <em>up</em>.</p>`,
  why: R`<ul><li>Every matching block in every paper is “run GS when men (or women) propose”.</li><li>Variants seen: equal sides (4×4), unequal sides (5 women / 3 men ⇒ two “None”), unacceptable partners (0 in the table ⇒ “None”), women proposing.</li></ul>`,
  formal: R`<p><b>Input</b>: ranking lists of both sides. One side is named the <b>proposers</b>.</p>
<ol><li>Each free proposer proposes to the highest-ranked receiver he has not yet proposed to (and who is acceptable to him).</li><li>Each receiver looks at her new proposals plus the one she holds; she holds her favourite <b>acceptable</b> proposer and rejects the others.</li><li>Stop when no free proposer has anyone left to propose to.</li></ol>
<p><b>Reading the paper tables</b>: the “Women” table gives each <b>woman’s</b> rank of each man (read down a column); the “Men” table gives each <b>man’s</b> rank of each woman (read along a row). 0 = unacceptable.</p>`,
  math: R`<p><b>Lecture example, men propose</b>:</p><div class="grid g2">${PREFLIST(LEC_MP, 'Men')}${PREFLIST(LEC_WP, 'Women')}</div>${GSTRACE(LEC_M, 'Men-proposing trace (computed live by the dashboard).')}
${M.box('note', 'Result', R`<p>$$\boxed{${Object.entries(LEC_M.match).filter(([k]) => /[a-d]/.test(k)).map(([k, v]) => k + '\\text{–}' + v).join(',\\ ')}}$$</p>`)}
<p><b>Why does it end?</b> Each man proposes to each woman at most once: at most $n^2$ proposals.</p>
<p><b>Why is the result stable?</b> Suppose $m$ prefers $w$ to his final partner. Then he proposed to $w$ earlier and she rejected him for someone better. Women only trade up, so she ends with someone she prefers to $m$. So $(m,w)$ cannot block. ✓</p>
<p><b>Unequal sides / unacceptable partners</b>: the extra people end up with “None”. A proposer whose list runs out stays single.</p>`,
  vis: R`${GSTRACE(LEC_W, 'Same market, WOMEN propose — compare the outcome with the men-proposing one.')}`,
  ex: [
    { lvl: 'Introductory', t: '3×3', q: R`<p>Men: x: A≻B≻C; y: A≻C≻B; z: B≻A≻C. Women: A: z≻y≻x; B: x≻z≻y; C: y≻x≻z. Men propose.</p>`, s: (() => { const r = gsRun({ x: ['A', 'B', 'C'], y: ['A', 'C', 'B'], z: ['B', 'A', 'C'] }, { A: ['z', 'y', 'x'], B: ['x', 'z', 'y'], C: ['y', 'x', 'z'] }); return GSTRACE(r) + `<p>Final: ${['x', 'y', 'z'].map(m => m + '–' + r.match[m]).join(', ')}.</p>`; })() },
    { lvl: 'Standard', t: 'More women than men (2025 T2)', q: R`<p>Women A–E, men a, b, c; tables as in 2025 T2; men propose. Who stays single?</p>`, s: R`<p>Only 3 men ⇒ at most 3 couples ⇒ two women get “None”. Running DA (see the PYQ solution) gives B–a, C–b, E–c; <b>A and D</b> stay single.</p>` },
    { lvl: 'Exam-level', t: 'Unacceptable partners (2024 T3)', q: R`<p>Women A, B, C propose to men a–d. Man a finds only C acceptable; woman C finds a unacceptable. What happens to a?</p>`, s: R`<p>Women A and B may propose to a, but he rejects them (unacceptable to him); C never proposes to a (unacceptable to her). So a ends <b>single (None)</b> — mutual acceptability is required.</p>` }],
  conn: R`<p>Proves existence of <a href="#/c/matching">stable matchings</a>; the side that proposes matters — see <a href="#/c/gs-optimal">optimality</a>. Real life: NRMP, school choice, Indian JoSAA counselling (a many-to-one DA variant).</p>`,
  mis: R`<ul><li>Reading the “Women” table along rows (that gives a man’s ranking by different women — not a preference list).</li><li>Letting a rejected man re-propose to the same woman.</li><li>Forgetting that a woman can drop her held man for a better newcomer.</li></ul>`,
  exam: R`${M.exam(R`<p>Write each preference list first (2 minutes), then a round table like the one above. Answer “None” only when someone is unmatched at the end.</p>`)}` });

/* ---------------- optimality ---------------- */
C({ id: 'gs-optimal', week: 7, title: 'Who wins? Proposer-optimal, receiver-pessimal', pri: 'Medium',
  src: { notes: '✓ W7 §L5, Theorem 2', text: '✓', lec: '✓ W7_L5' }, prereq: ['gale-shapley'],
  misShort: 'Assuming the men-proposing and women-proposing outcomes are always the same.',
  intu: R`<p>Run the algorithm twice on the same people: once with men proposing, once with women proposing.</p>
<p>Often you get two different stable matchings.</p>
<p>Who is happier? The side that proposes.</p>
<p>Proposers start at the top of their lists and only move down when forced. Receivers just pick from whoever shows up.</p>
<p>In fact the proposing side gets the <b>best</b> partner it can have in <em>any</em> stable matching, and the receiving side gets the <b>worst</b>.</p>
<p>So choosing who proposes is a political decision — exactly what the US medical match argued about.</p>`,
  why: R`<ul><li>Explains why the 2024 T3 paper (women propose) and men-proposing papers can differ.</li><li>Statement items: optimality, pessimality, strategy-proofness.</li></ul>`,
  formal: R`<p>$\mu_M$ = outcome when men propose; $\mu_W$ = when women propose.</p>
${M.box('note', 'Theorems', R`<ul><li><b>Man-optimal</b>: every man weakly prefers $\mu_M$ to any other stable matching.</li><li><b>Woman-pessimal</b>: every woman weakly prefers any stable matching to $\mu_M$.</li><li>Symmetric statements for $\mu_W$.</li><li>If $\mu_M=\mu_W$, the stable matching is <b>unique</b>.</li><li>Truth-telling is a dominant strategy for the <b>proposers</b> (not for receivers).</li></ul>`)}`,
  math: R`<p><b>Lecture market.</b> Men propose: ${Object.entries(LEC_M.match).filter(([k]) => /[a-d]/.test(k)).map(([k, v]) => k + '–' + v).join(', ')}. Women propose: ${Object.entries(LEC_W.match).filter(([k]) => /[A-D]/.test(k)).map(([k, v]) => v + '–' + k).sort().join(', ')}.</p>
<p>${JSON.stringify(Object.keys(LEC_MP).map(m => LEC_M.match[m])) === JSON.stringify(Object.keys(LEC_MP).map(m => LEC_W.match[m])) ? 'The two coincide ⇒ this market has a <b>unique</b> stable matching.' : 'They differ ⇒ more than one stable matching exists; men prefer the first, women the second.'}</p>
<p><b>Why proposers win (sketch):</b> no man is ever rejected by a woman who could be his partner in some stable matching. So each man ends at the best such woman.</p>`,
  vis: R`<div class="fig"><svg viewBox="0 0 380 120" width="380" role="img" aria-label="lattice"><line x1="40" y1="60" x2="340" y2="60" stroke="var(--ink2)" stroke-width="2"/>${[[40, 'μ_M', 'best for men,\nworst for women'], [190, 'other stable', ''], [340, 'μ_W', 'best for women,\nworst for men']].map(([x, l, d]) => `<circle cx="${x}" cy="60" r="7" fill="var(--acc)"/><text x="${x}" y="45" font-size="12.5" text-anchor="middle" font-weight="700">${l}</text>${d.split('\n').map((t, k) => `<text x="${x}" y="${82 + k * 14}" font-size="11" text-anchor="middle" fill="var(--muted)">${t}</text>`).join('')}`).join('')}</svg></div><div class="mcap">All stable matchings lie between the two extremes; men and women have opposite rankings of them.</div>`,
  ex: [
    { lvl: 'Introductory', t: 'Two extremes', q: R`<p>Men: x: P≻Q; y: Q≻P. Women: P: y≻x; Q: x≻y. Run both versions.</p>`, s: R`<p>Men propose: x–P, y–Q (men’s favourites). Women propose: P–y, Q–x (women’s favourites). Both stable; each side prefers its own proposing outcome.</p>` },
    { lvl: 'Standard', t: 'Unique?', q: R`<p>If both runs give the same matching, what can you say?</p>`, s: R`<p>Every man gets his best and worst stable partner at once ⇒ the stable matching is unique.</p>` },
    { lvl: 'Exam-level', t: 'Lying receivers', q: R`<p>In the 2-by-2 market above with men proposing, can woman P gain by lying?</p>`, s: R`<p>Truthful: P gets x (her 2nd). If P claims “x unacceptable”: x is rejected, goes to Q, Q drops y, y proposes to P ⇒ P gets y (her 1st). Receivers can gain by lying; proposers cannot.</p>` }],
  conn: R`<p>Why the NRMP switched to applicant-proposing (<a href="#/c/market-design">market design</a>). Compare: in <a href="#/c/coop-core">the core</a> too, many outcomes are stable and sides disagree about them.</p>`,
  mis: R`<ul><li>“Optimal” means best among <b>stable</b> matchings, not best overall.</li><li>Receivers are not protected from manipulation.</li></ul>`,
  exam: R`${M.exam(R`<p>If the paper switches to women proposing (2024 T3), rerun from scratch — do not invert the men-proposing answer.</p>`)}` });

/* ---------------- market design ---------------- */
C({ id: 'market-design', week: 7, title: 'Market design: college admissions, NRMP, school choice, kidneys', pri: 'Supporting',
  src: { notes: '✓ W7 §L6–L8', text: '✓ Roth', lec: '✓ W7_L6, L7, L8' }, prereq: ['gs-optimal'],
  misShort: 'Thinking the NRMP copied Gale–Shapley — it used deferred acceptance from 1952, ten years earlier.',
  intu: R`<p>Before 1950, US hospitals competed for medical students by making offers earlier and earlier — two years before graduation, with 24-hour deadlines.</p>
<p>That is <b>unraveling</b>: a market collapsing because of blocking pairs and panic.</p>
<p>In 1952 a central clearinghouse (the NRMP) started collecting rank lists and running an algorithm.</p>
<p>Decades later, Alvin Roth showed it was deferred acceptance — and it worked <b>because it was stable</b>. British regions using unstable algorithms saw their clearinghouses abandoned.</p>
<p>Roth later redesigned it (Roth–Peranson, 1990s): applicants propose (so applicants get their best stable outcome), and married couples can apply jointly.</p>`,
  why: R`<ul><li>Lecture facts appear as statement items (who proposes, why stability matters, couples, school choice).</li></ul>`,
  formal: R`<p><b>Many-to-one</b> (college admissions): college $j$ has quota $q_j$; it holds its top $q_j$ applicants each round and rejects the rest. Otherwise identical to DA.</p>
<p><b>Stable</b> here: no student–college pair where the student prefers the college and the college would take her over someone it admitted (or has a free seat).</p>`,
  math: R`${M.box('note', 'Key facts', R`<ul><li>NRMP (1952): deferred acceptance before Gale–Shapley (1962).</li><li>Roth (1984): its success is explained by stability.</li><li>Roth–Peranson (1995–97): applicant-proposing; handles couples.</li><li>School choice (NYC, Boston): student-proposing DA; NYC unassigned students fell sharply.</li><li>Kidney exchange: matching without money — incompatible donor pairs swap.</li></ul>`)}
<p>$$\boxed{\text{stable clearinghouses survive; unstable ones get bypassed}}$$</p>`,
  vis: R`<div class="fig"><table class="t"><tr><th>Round</th><th>Applications</th><th>X (1 seat) holds</th><th>Y (2 seats) holds</th></tr><tr><td>1</td><td>s1→X, s2→X, s3→X</td><td>s3 (rejects s1, s2)</td><td>—</td></tr><tr><td>2</td><td>s1→Y, s2→Y</td><td>s3</td><td>s1, s2</td></tr></table></div><div class="mcap">Many-to-one DA: all three students apply to X first; X (ranking s3 ≻ s1 ≻ s2) keeps one, Y keeps up to two.</div>`,
  ex: [
    { lvl: 'Introductory', t: 'Unraveling', q: R`<p>What is market unraveling?</p>`, s: R`<p>Offers made earlier and earlier (and with tight deadlines) as participants try to beat rivals — leading to poor, uninformed matches.</p>` },
    { lvl: 'Standard', t: 'Why switch the proposing side?', q: R`<p>Why did the NRMP redesign make applicants the proposers?</p>`, s: R`<p>Hospital-proposing DA is hospital-optimal and applicant-pessimal; applicant-proposing gives applicants their best stable outcome and makes truthful ranking safe for them.</p>` },
    { lvl: 'Exam-level', t: 'Couples', q: R`<p>Why do couples complicate matching?</p>`, s: R`<p>Couples have joint preferences over pairs of positions; with such complementarities a stable matching may not exist, so Roth–Peranson uses an adjustment heuristic.</p>` }],
  conn: R`<p>Applications of <a href="#/c/gale-shapley">deferred acceptance</a> and <a href="#/c/gs-optimal">proposer optimality</a>. Roth and Shapley shared the 2012 Nobel prize for this work.</p>`,
  mis: R`<ul><li>NRMP pre-dates the 1962 paper.</li><li>Kidney exchange uses no prices.</li></ul>`,
  exam: R`${M.exam(R`<p>Expect 1-mark statements: who proposes in the redesigned NRMP (applicants), what unraveling is, why stability matters.</p>`)}` });

/* ---------------- Week 7 checkpoints ---------------- */
Q({ id: 'cp-matching-1', cp: 'matching', week: 7, diff: 'Moderate', cat: 'Matching', type: 'mcq', stem: R`Men: x: P≻Q; y: P≻Q. Women: P: y≻x; Q: x≻y. Which matching is stable?`, opts: ['{x–P, y–Q}', '{x–Q, y–P}', 'Both', 'Neither'], ans: 1, sol: R`<p>{x–P, y–Q} is blocked by (y, P). {x–Q, y–P}: x would like P, but P prefers y ⇒ no block.</p>`, why: ['(y,P) blocks.', 'Correct.', 'Only one is stable.', 'One is stable.'] });
Q({ id: 'cp-matching-2', cp: 'matching', week: 7, diff: 'Moderate', cat: 'Matching', type: 'num', stem: R`Lecture preferences (men a: A≻B≻C≻D; b: B≻A≻C≻D; c: B≻A≻C≻D; d: C≻A≻B≻D; women A: d≻c≻a≻b; B: c≻a≻d≻b; C: c≻b≻a≻d; D: b≻c≻a≻d). How many blocking pairs does {a–A, b–B, c–C, d–D} have?`, ans: blocking(LEC_MP, LEC_WP, { a: 'A', b: 'B', c: 'C', d: 'D', A: 'a', B: 'b', C: 'c', D: 'd' }).length, sol: R`<p>Blocking pairs: ${blocking(LEC_MP, LEC_WP, { a: 'A', b: 'B', c: 'C', d: 'D', A: 'a', B: 'b', C: 'c', D: 'd' }).join(', ')}.</p>` });
Q({ id: 'cp-matching-3', cp: 'matching', week: 7, diff: 'Easy', cat: 'Matching', type: 'mcq', stem: R`A pair (m, w) blocks a matching if`, opts: ['m prefers w to his partner', 'w prefers m to her partner', 'both m prefers w to his partner and w prefers m to hers', 'they are both unmatched'], ans: 2, sol: R`<p>Both must strictly gain.</p>`, why: ['Only one side.', 'Only one side.', 'Correct.', 'Only if mutually acceptable.'] });
Q({ id: 'cp-matching-4', cp: 'matching', week: 7, diff: 'Moderate', cat: 'Matching', type: 'short', stem: R`Why may the roommates problem have no stable matching while the marriage problem always does?`, sol: R`<p>In one-sided markets preferences can form cycles (1 wants 2, 2 wants 3, 3 wants 1) so any pairing is blocked; in two-sided markets deferred acceptance always produces a matching without blocking pairs.</p>` });
Q({ id: 'cp-gale-shapley-1', cp: 'gale-shapley', week: 7, diff: 'Moderate', cat: 'Matching', type: 'mcq', stem: R`Lecture market (above), men propose. Woman A ends with`, opts: ['a', 'b', 'c', 'd'], ans: ['a', 'b', 'c', 'd'].indexOf(LEC_M.match.A), sol: GSTRACE(LEC_M), why: ['', '', '', ''].map((_, i) => ['a', 'b', 'c', 'd'][i] === LEC_M.match.A ? 'Correct.' : 'Not the DA outcome.') });
Q({ id: 'cp-gale-shapley-2', cp: 'gale-shapley', week: 7, diff: 'Difficult', cat: 'Matching', type: 'mcq', stem: R`Lecture market, WOMEN propose. Man b ends with`, opts: ['A', 'B', 'C', 'D'], ans: ['A', 'B', 'C', 'D'].indexOf(LEC_W.match.b), sol: GSTRACE(LEC_W), why: ['A', 'B', 'C', 'D'].map(x => x === LEC_W.match.b ? 'Correct.' : 'Not the women-proposing outcome.') });
Q({ id: 'cp-gale-shapley-3', cp: 'gale-shapley', week: 7, diff: 'Moderate', cat: 'Matching', type: 'num', stem: R`With n men and n women and complete lists, what is the maximum possible number of proposals before men-proposing DA stops? (Use the bound $n^2$ for n = 5.)`, ans: 25, sol: R`<p>Each man proposes to each woman at most once: $5\times5=25$ (a sharper bound is $n^2-n+1$).</p>` });
Q({ id: 'cp-gale-shapley-4', cp: 'gale-shapley', week: 7, diff: 'Moderate', cat: 'Matching', type: 'short', stem: R`Prove in three lines that the deferred-acceptance outcome has no blocking pair.`, sol: R`<p>If m prefers w to his final partner, he proposed to w earlier and was rejected (now or later) for someone w prefers. A woman’s held partner only improves, so her final partner is better than m for her. Hence w does not prefer m ⇒ no block.</p>` });
Q({ id: 'cp-gs-optimal-1', cp: 'gs-optimal', week: 7, diff: 'Moderate', cat: 'Matching', type: 'mcq', stem: R`Men-proposing DA gives every woman`, opts: ['Her best stable partner', 'Her worst stable partner', 'Her first choice', 'A random stable partner'], ans: 1, sol: R`<p>Receiver-pessimal.</p>`, why: ['That is women-proposing.', 'Correct.', 'Not guaranteed.', 'Deterministic.'] });
Q({ id: 'cp-gs-optimal-2', cp: 'gs-optimal', week: 7, diff: 'Difficult', cat: 'Matching', type: 'mcq', stem: R`Choose the INCORRECT statement.`, opts: ['Men-proposing DA is man-optimal among stable matchings', 'Truth-telling is dominant for proposers', 'Truth-telling is dominant for receivers', 'If both versions give the same matching, the stable matching is unique'], ans: 2, sol: R`<p>Receivers can gain by misreporting (truncating lists).</p>`, why: ['True.', 'True.', 'Incorrect — the answer.', 'True.'] });
Q({ id: 'cp-gs-optimal-3', cp: 'gs-optimal', week: 7, diff: 'Moderate', cat: 'Matching', type: 'short', stem: R`Why does it matter which side proposes in a centralised match?`, sol: R`<p>DA is optimal for proposers and pessimal for receivers among stable matchings, so the choice redistributes welfare; it also makes truthful reporting safe only for proposers.</p>` });
Q({ id: 'cp-market-design-1', cp: 'market-design', week: 7, diff: 'Easy', cat: 'Matching', type: 'mcq', stem: R`In the Roth–Peranson redesign of the NRMP, who proposes?`, opts: ['Hospitals', 'Applicants', 'Alternately', 'A lottery decides'], ans: 1, sol: R`<p>Applicant-proposing.</p>`, why: ['The old design.', 'Correct.', 'No.', 'No.'] });
Q({ id: 'cp-market-design-2', cp: 'market-design', week: 7, diff: 'Moderate', cat: 'Matching', type: 'mcq', stem: R`According to Roth, the NRMP survived for decades mainly because`, opts: ['It was legally mandatory', 'It produced stable matchings', 'It used prices', 'Hospitals proposed'], ans: 1, sol: R`<p>Unstable clearinghouses were bypassed by side deals.</p>`, why: ['Not the reason.', 'Correct.', 'No prices.', 'Not the reason.'] });
Q({ id: 'cp-market-design-3', cp: 'market-design', week: 7, diff: 'Moderate', cat: 'Matching', type: 'short', stem: R`Describe how deferred acceptance changes when a college has 3 seats.`, sol: R`<p>Each round the college holds its top 3 applicants among those currently applying plus those held, and rejects the rest; rejected students apply to their next choice.</p>` });
