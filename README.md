# Game Theory — Learning & Exam Preparation System

An interactive, single-page study dashboard for **Game Theory and Strategy (ms4023)**, IIT Madras BS programme.
It teaches every syllabus concept from first principles, maps every past-paper question to the concept it tests, and tracks your progress with spaced repetition.

**Current coverage:** the full course, Weeks 1–12: Quiz 1 (Weeks 1–4), Quiz 2 (Weeks 5–8) and the end term (all weeks).
**Focus of the latest update:** end-term preparation from ten complete end-term papers.

---

## Features

| Area | What you get |
|---|---|
| **Concepts** | 86 concepts, each taught with a 10-part framework: intuition, why it matters, formal definition, mathematics, three graded worked examples, visuals, connections, misconceptions, exam perspective and an interactive checkpoint |
| **Past papers** | 699 previous-year questions from 22 papers: 103 from six Quiz 1 papers, 167 from six Quiz 2 papers (2024 T2 – 2026 T3) and 429 from ten end-term papers (2024 T2 – 2026 T2, forenoon and afternoon; 45 of 45 marks each). Each has the original wording, a re-derived key, a step-by-step solution, per-option analysis, traps and at least one labelled harder variation. Matching, cascade, Shapley, cost-sharing, bankruptcy and ad-auction keys are recomputed by code when the page loads. The few official keys that do not hold up are marked *disputed* and explained |
| **Practice** | MCQ, MSQ, numeric (fractions accepted) and self-graded short answers; answers stay hidden until you submit |
| **Mock exams** | Any of the 22 past papers in original order, scored in marks. Random mocks per week, per quiz, for Weeks 9–12 and for the end term (concepts drawn in proportion to their marks in the real papers), plus *Spartan* versions (Moderate and harder, variations included), with configurable length, difficulty and question pool; score, solutions, topic-wise performance and revision advice after submission |
| **Revision** | Leitner spaced repetition (0, 0, 1, 3, 7, 15 days), an error notebook, 237 flashcards and weekly revision sheets |
| **Reference** | Formula handbook, comparison tables, a 127-term glossary and a worked-problem library |
| **Exam intelligence** | Topic, question-type and difficulty frequencies computed live from the mapped papers, recurring Quiz 2 and end-term families with their marks, and an analysis of the harder Sep 2026 Quiz 1 pattern. Past frequency does not guarantee future questions |
| **App** | Global search, light/dark themes, mobile layout and math rendering (MathJax). Progress is saved in your browser and can be reset |

## Quick start

No install is needed to *use* it: open `public/index.html` in any browser.

To edit content and rebuild:

```bash
python build.py          # src/  ->  public/index.html
node scripts/check.js    # validate content (exits 1 on any error)
```

To preview locally:

```bash
python -m http.server 8000 --directory public
```

Then open http://localhost:8000.

## Project structure

```
.
├── build.py              # concatenates src/ into one self-contained HTML file
├── render.yaml           # Render static-site blueprint
├── public/
│   └── index.html        # built dashboard (committed, served by Render)
├── scripts/
│   └── check.js          # content validator
└── src/
    ├── index.tpl.html    # page shell (CSS/JS are injected here)
    ├── styles.css        # light/dark theme and layout
    ├── helpers.js        # rendering helpers (payoff matrices, trees, math)
    ├── data_core.js      # registries + WEEKS syllabus structure
    ├── data_w1.js … data_w12.js  # concepts and checkpoints, one file per week
    ├── data_pyq.js       # Quiz 1 past-paper questions and variations
    ├── data_pyq2.js      # Quiz 2 past-paper questions and variations
    ├── data_pyq3.js      # end-term past-paper questions and variations
    ├── data_extra.js     # glossary, formulas, comparisons, flashcards, sheets, reports
    └── app.js            # routing, question engine, mocks, tracking
```

## Adding more content

1. **Content:** create `src/data_w13.js`. Start it with `WEEKS.push({n: 13, ...})` (topics and concept ids), then register concepts with `C({...})` and checkpoints with `Q({...})`. Copy the shape of `data_w12.js`; the theory style is described in `docs/THEORY_STYLE.md`.
2. **Build list:** add it after `'data_w12.js'` in the `JS` list in `build.py`.
3. **Past papers:** add questions with `PQ(...)` (Quiz 1, `data_pyq.js`) `PQ2(...)` (Quiz 2, `data_pyq2.js`) or `PQ3(...)` (end term, `data_pyq3.js`), and give every family a variation with `VQ(...)`.
4. **Reference data:** add glossary, formulas and flashcards in `src/data_extra.js`.
5. **Check and rebuild:** run `node scripts/check.js && python build.py`.
6. **Commit and push.** Render redeploys automatically.

## Content rules

- **Source priority:** course material, then personal notes, then the prescribed textbook (Dixit, Skeath & Reiley, *Games of Strategy*), then lecture notes, then general knowledge. Disagreements are listed on the in-app **Sources** page.
- **Labels:** generated questions are never labelled as past-paper questions. Each question carries one of `PYQ`, `ASSIGNMENT`, `NEW` or `VARIATION`.
- **Keys:** every answer key is re-derived independently, and keys that could not be checked against the paper are marked *derived*.
- **Citations:** no page numbers or timestamps are cited unless they appear in the source.


## Roadmap

- [x] Quiz 1: Weeks 1–4 (simultaneous and sequential games, pure and mixed strategies)
- [x] Quiz 2: Weeks 5–8 (repeated games and ESS, Bayesian and cooperative games, matching, cascades and voting)
- [x] End term: Weeks 9–12 (network effects, auctions, Shapley value, fair division and ad auctions)
- [x] End-term mode: complete past papers, weighted mocks and revision across all 12 weeks
- [x] Quiz 1 / Quiz 2 scope in mocks
- [x] Sep 2026 Quiz 1 paper mapped as PYQs (2026 T3)

## Known limitations

- MathJax and the fonts load from CDNs; offline, formulas show as raw TeX.
- Progress lives in each browser's `localStorage`, so it does not sync across devices.
- Short-answer questions are self-assessed.
- Random mocks sample questions one at a time across concepts. To keep comprehension blocks together, sit a complete past paper.

## License

Personal study project. Textbooks and official question papers are **not** included in this repository.
