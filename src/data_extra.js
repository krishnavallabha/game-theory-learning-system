/* ===================== REFERENCE MODULES ===================== */
const G = (term, week, rel, def, intu, key) => ({ term, week, rel, def, intu, key: !!key });
const GLOSSARY = [
  G('Game', 1, ['game-elements'], 'A situation of strategic interdependence: each player’s payoff depends on the actions of all players.', 'Your best move depends on what others do, and theirs on yours.', 1),
  G('Decision problem', 1, ['decision'], 'Choice by a single agent whose payoff depends only on her own action (and nature).', 'Optimising against a fixed environment.'),
  G('Player', 1, ['game-elements'], 'A decision-maker whose choices affect payoffs; must make a strategic choice in the model.', 'Inspector Vinod sets rules but is not a player.'),
  G('Action', 2, ['action-strategy'], 'A single move available to a player at a decision point.', 'One step, e.g. “bid 2”.'),
  G('Strategy (pure)', 2, ['action-strategy', 'ef-strategy'], 'A complete plan assigning an action to every information set of the player.', 'An instruction book covering every contingency, even unreached ones.', 1),
  G('Mixed strategy', 3, ['mixed-strategy'], 'A probability distribution over a player’s pure strategies.', 'Deliberate unpredictability.', 1),
  G('Support', 3, ['mixed-strategy', 'indifference'], 'The set of pure actions played with positive probability by a mixed strategy.', 'What you actually randomise over.'),
  G('Action profile', 1, ['game-elements'], 'A list $a=(a_1,\\dots,a_n)$ with one action per player.', 'One cell of the matrix.'),
  G('Deleted profile $a_{-i}$', 1, ['game-elements'], 'The profile of everyone’s actions except player $i$’s.', 'What “the others” do.', 1),
  G('Payoff function', 1, ['game-elements'], '$u_i:A\\to\\mathbb R$, giving player $i$’s utility for every action profile.', 'A number for every cell.'),
  G('Completeness', 1, ['prefs'], 'Any two outcomes can be compared: $x\\succsim y$ or $y\\succsim x$.', 'You are never stuck unable to rank.', 1),
  G('Transitivity', 1, ['prefs'], '$x\\succsim y$ and $y\\succsim z$ imply $x\\succsim z$.', 'No preference cycles (no money pump).', 1),
  G('Utility function', 1, ['prefs'], 'A function $u$ with $x\\succsim y\\iff u(x)\\ge u(y)$.', 'Numbers that encode a ranking.'),
  G('Ordinal payoff', 1, ['prefs'], 'Payoffs whose only meaning is the ranking; any increasing transformation is equivalent.', 'Enough for pure-strategy analysis.'),
  G('Expected (vNM) utility', 3, ['mixed-strategy', 'prefs'], 'Value of a lottery = probability-weighted average of utilities.', 'Needed once players randomise.'),
  G('Rationality', 1, ['assumptions'], 'Consistent (complete, transitive) preferences and choice that maximises (expected) utility given beliefs.', 'Doing the best for yourself given what you believe.', 1),
  G('Common knowledge', 1, ['assumptions'], 'Everyone knows X, everyone knows that everyone knows X, and so on ad infinitum.', 'Infinitely deep shared knowledge — the SMS story shows it is hard to reach.', 1),
  G('Mutual knowledge', 1, ['assumptions'], 'Everyone knows X (first level only).', 'Necessary but weaker than common knowledge.'),
  G('Perfect recall', 1, ['assumptions'], 'Players never forget their own past moves or information.', 'No amnesia.'),
  G('Static (simultaneous) game', 1, ['classify'], 'Players choose without observing each other’s choices.', 'Sealed envelopes.'),
  G('Dynamic (sequential) game', 1, ['classify', 'tree'], 'Some players observe earlier moves before choosing.', 'Chess.'),
  G('Complete information', 1, ['classify'], 'Players, actions and payoffs are common knowledge.', 'Everyone knows the rules and stakes.', 1),
  G('Perfect information', 4, ['info-sets', 'classify'], 'Every information set is a singleton: each mover knows the whole history.', 'You always see what happened before.', 1),
  G('Imperfect information', 4, ['info-sets'], 'Some information set contains two or more nodes.', 'You can’t tell where in the tree you are.'),
  G('Cooperative game', 1, ['coop'], 'Binding agreements are possible; analysis of coalitions and value division via $v(S)$.', 'Who teams up and how the pie is split.'),
  G('Non-cooperative game', 1, ['coop'], 'Individual players choose; agreements are not externally enforced.', 'Every player for herself — though interests may align.', 1),
  G('Characteristic function', 1, ['coop'], '$v(S)$: the total payoff coalition $S$ can secure.', 'Value of each team.'),
  G('Zero-sum game', 3, ['zero-sum'], '$u_1+u_2=0$ in every cell.', 'My gain is your loss.', 1),
  G('Constant-sum game', 3, ['zero-sum'], '$u_1+u_2=c$ in every cell; strategically equivalent to zero-sum.', 'The pie size is fixed (drug-dealer game: 100 trades).'),
  G('Strategic (normal) form', 1, ['normal-form'], 'Representation by players, strategy sets and payoff functions — a matrix for two players.', 'The table view.', 1),
  G('Extensive form', 4, ['tree'], 'Tree representation with order of moves, information and payoffs at terminal nodes.', 'The story view.', 1),
  G('Prisoner’s Dilemma', 1, ['pd'], 'Symmetric 2×2 game with $T>R>P>S$: defection strictly dominant, mutual defection inefficient.', 'Individually rational, collectively bad.', 1),
  G('Strict dominance', 1, ['dominance'], '$a_i$ strictly dominates $a_i\'$ if it gives a strictly higher payoff against every $a_{-i}$.', 'Always better.', 1),
  G('Weak dominance', 1, ['dominance', 'iewds'], 'Never worse against any $a_{-i}$ and strictly better against at least one.', 'Never worse, sometimes better.', 1),
  G('Dominant strategy', 1, ['dominance', 'dse'], 'A strategy that dominates every other strategy of the player.', 'Best no matter what.', 1),
  G('Dominant-strategy equilibrium', 2, ['dse'], 'Profile in which every player plays a dominant strategy (strict or weak).', 'Needs no predictions at all.', 1),
  G('IESDS', 2, ['iesds'], 'Iterated elimination of strictly dominated strategies; order-independent; never removes an NE.', 'Peel away what no rational player would do, repeatedly.', 1),
  G('IEWDS', 2, ['iewds'], 'Iterated elimination of weakly dominated strategies; may be order-dependent and may remove NE.', 'A more aggressive but less reliable peeling.'),
  G('Dominance solvable', 2, ['iesds'], 'Iterated elimination leaves a single profile.', 'The game “solves itself”.'),
  G('Best response', 2, ['best-response'], 'An action maximising a player’s payoff given the others’ actions (or beliefs).', 'Your optimal reply.', 1),
  G('Best-response correspondence', 3, ['br-graph'], 'The set-valued map from opponents’ (mixed) strategies to one’s best responses.', 'Can be a whole interval at indifference.'),
  G('Nash equilibrium', 2, ['nash'], 'A profile in which each player’s strategy is a best response to the others’.', 'No one regrets their choice given the others’.', 1),
  G('Strict Nash equilibrium', 2, ['nash'], 'Each player’s equilibrium action is the unique best response.', 'Every deviation strictly loses.'),
  G('Mixed-strategy Nash equilibrium', 3, ['mixed-strategy', 'indifference'], 'An NE in which some player randomises; each mix makes opponents indifferent over their supports.', 'Keep the other side guessing.', 1),
  G('Indifference principle', 3, ['indifference'], 'In an MSNE every action in a player’s support yields the same expected payoff.', 'You only randomise if you don’t care which.', 1),
  G('Exclusion rule', 3, ['indifference'], 'Actions outside the support yield no more than the equilibrium payoff.', 'Unused actions must not be better.'),
  G('Nash’s existence theorem', 3, ['nash-existence'], 'Every finite game has at least one mixed-strategy NE.', 'There is always somewhere to rest.', 1),
  G('Belief', 3, ['nbr'], 'A probability distribution over opponents’ action profiles.', 'Your forecast of others.'),
  G('Never a best response (NBR)', 3, ['nbr'], 'An action that is a best response to no belief; equivalent to strict domination by a (mixed) strategy.', 'Never sensible under any forecast.', 1),
  G('Battle of the Sexes', 2, ['classic-games'], 'Coordination game with conflicting preferences over which equilibrium.', 'Meet — but where?'),
  G('Stag Hunt', 2, ['classic-games'], 'Coordination between a payoff-dominant (risky) and a risk-dominant (safe) equilibrium.', 'Trust vs safety.'),
  G('Matching Pennies', 2, ['classic-games', 'zero-sum'], 'Zero-sum 2×2 game with cyclic best responses; unique MSNE (½,½).', 'Pure guessing game.'),
  G('Hawk–Dove (Chicken)', 2, ['classic-games'], 'Anti-coordination game: each wants the other to back down; two asymmetric pure NE and a symmetric mixed NE.', 'Who blinks first?', 1),
  G('Focal point', 2, ['ne-interpret'], 'An equilibrium that stands out by salience, convention or symmetry.', 'Meet at the clock tower.'),
  G('Braess’s paradox', 2, ['braess'], 'Adding capacity to a congestible network can raise everyone’s equilibrium travel time.', 'A new road makes everyone slower.', 1),
  G('Congestion game', 2, ['braess'], 'Players choose resources whose cost depends on how many use them.', 'Traffic.'),
  G('Hotelling model', 2, ['hotelling'], 'Location game on a line; with two sellers both locate at the median.', 'Ice-cream sellers in the middle of the beach.'),
  G('Cournot competition', 2, ['cournot'], 'Firms choose quantities simultaneously; price from inverse demand.', 'Quantity war.'),
  G('Bertrand competition', 2, ['continuous-ne'], 'Firms choose prices simultaneously.', 'Price war (here with differentiated products).'),
  G('Strategic complements / substitutes', 2, ['best-response', 'cournot'], 'Complements: BR increasing in rival’s action (Bertrand, Synergies). Substitutes: decreasing (Cournot).', 'Do you move with or against your rival?'),
  G('Bystander effect', 3, ['bystander'], 'In the symmetric MSNE of the crime-reporting game, reporting probability falls as witnesses increase.', 'Everyone waits for someone else.'),
  G('Game tree', 4, ['tree'], 'Graph with a root, decision nodes (labelled by mover), branches (actions) and terminal nodes (payoffs).', 'The storyboard of a game.', 1),
  G('Decision node', 4, ['tree'], 'A node at which a player chooses.', 'A fork in the road.'),
  G('Terminal node', 4, ['tree'], 'A node ending the game, carrying a payoff vector.', 'A leaf.', 1),
  G('History', 4, ['tree'], 'A sequence of actions from the root; terminal histories end the game.', 'A path in the tree.'),
  G('Information set', 4, ['info-sets'], 'A set of a player’s decision nodes she cannot distinguish; same actions at each.', 'Dotted lines join nodes you can’t tell apart.', 1),
  G('Backward induction', 4, ['backward'], 'Solving a finite perfect-information game from the last moves to the first.', 'Look forward, reason backward.', 1),
  G('Rollback equilibrium', 4, ['backward'], 'The strategy profile produced by backward induction.', 'Same as the SPE in perfect-information games.'),
  G('Subgame', 4, ['subgame'], 'Part of a tree starting at a singleton information set, containing all successors and no broken information sets.', 'A game within the game.', 1),
  G('Subgame-perfect equilibrium', 4, ['spe'], 'A profile inducing a Nash equilibrium in every subgame.', 'Rational even off the equilibrium path.', 1),
  G('Non-credible threat', 4, ['spe'], 'A threatened action that would not be optimal if the situation arose.', '“I’ll fight” — but fighting would hurt you too.', 1),
  G('Commitment (burning bridges)', 4, ['ef-apps', 'tree'], 'Removing one’s own options to change rivals’ expectations.', 'Fewer options can mean more power.'),
  G('Stackelberg model', 4, ['ef-apps'], 'Leader picks quantity first; follower observes and responds.', 'First-mover advantage in quantities.'),
  G('Ultimatum game', 4, ['ef-apps'], 'Proposer offers a split; responder accepts or rejects (both get 0).', 'Take it or leave it.'),
  G('Agenda setting', 4, ['ef-apps'], 'Choosing the order of pairwise votes to influence the outcome under cyclic majorities.', 'Whoever sets the order picks the winner.'),
  G('Condorcet paradox', 4, ['ef-apps'], 'Majority preferences can be cyclic even if each voter is transitive.', 'A beats B beats C beats A.'),
  G('Mechanism design', 1, ['game-elements'], 'Designing rules so that equilibrium play yields desired outcomes.', 'Reverse game theory.'),
  G('Stage game', 5, ['rep-finite'], 'The one-shot game that is played in every period of a repeated game.', 'One round of the tournament.', 1),
  G('Discount factor (δ)', 5, ['discount'], 'Weight on next period’s payoff relative to today, 0 < δ < 1; a stream x every period is worth x/(1−δ).', 'How much you care about tomorrow.', 1),
  G('Grim trigger', 5, ['grim'], 'Cooperate until anyone defects; then defect forever.', 'One betrayal ends the friendship for good.', 1),
  G('Tit-for-tat', 5, ['tft-folk'], 'Cooperate first; afterwards copy the opponent’s last move.', 'Nice, retaliatory, forgiving.'),
  G('Folk theorem', 5, ['tft-folk'], 'In infinitely repeated games with patient players, any feasible payoff above each player’s minmax can be sustained in equilibrium.', 'Patience makes almost anything self-enforcing.'),
  G('Evolutionarily stable strategy (ESS)', 5, ['ess'], 'A strategy that, once common, cannot be invaded by a small group of mutants: strict NE, or tie with u(s,m) > u(m,m).', 'A population habit that resists newcomers.', 1),
  G('Bayesian game', 6, ['incomplete', 'bne'], 'A game in which players have private types drawn from a common prior.', 'You know your own card, not theirs.', 1),
  G('Type', 6, ['incomplete'], 'A player’s private information (e.g. preferences or valuation) in a Bayesian game.', 'Who you really are, which only you know.'),
  G('Bayesian Nash equilibrium (BNE)', 6, ['bne'], 'A strategy for every type of every player such that each type maximises expected payoff given beliefs about others’ types.', 'NE where every type plays a best response on average.', 1),
  G('Posterior', 6, ['bayes'], 'Probability after observing evidence: P(A|E) = P(E|A)P(A)/P(E).', 'Your updated belief.', 1),
  G('Core', 6, ['coop-core'], 'Allocations that no coalition can improve upon by acting alone.', 'Nobody can walk away with a better deal.'),
  G('Coopetition', 6, ['coopetition'], 'Firms cooperating to grow the pie while competing to divide it.', 'Partners and rivals at once.'),
  G('Stable matching', 7, ['matching'], 'A matching with no blocking pair (no man and woman who both prefer each other to their partners).', 'No couple wants to elope.', 1),
  G('Blocking pair', 7, ['matching'], 'A pair who are not matched to each other but each prefers the other to their current partner (or to being single).', 'The reason a matching falls apart.', 1),
  G('Deferred acceptance (Gale–Shapley)', 7, ['gale-shapley'], 'Proposers propose in preference order; receivers hold their best offer so far and reject the rest; repeat until no rejections.', '“Maybe” until something better comes along.', 1),
  G('Proposer-optimal', 7, ['gs-optimal'], 'The proposing side gets its best partner among all stable matchings; the receiving side gets its worst.', 'It pays to propose.', 1),
  G('Information cascade', 8, ['cascade'], 'A situation where people rationally ignore their own private signal and follow the public history of actions.', 'Two blues in a row and everyone says blue.', 1),
  G('Condorcet winner', 8, ['majority'], 'An alternative that beats every other alternative in a pairwise majority vote.', 'The head-to-head champion (may not exist).'),
  G('Borda count', 8, ['positional'], 'With K alternatives, a voter’s 1st choice gets K−1 points, 2nd K−2, …, last 0; highest total wins.', 'Points for every rank, not just the top.', 1),
  G('Independence of irrelevant alternatives (IIA)', 8, ['positional', 'arrow'], 'The group’s ranking of x vs y depends only on individuals’ rankings of x vs y.', 'A loser’s entry should not flip the winners.', 1),
  G('Arrow’s impossibility theorem', 8, ['arrow'], 'With ≥ 3 alternatives, any rule satisfying unanimity and IIA is a dictatorship.', 'No perfect voting rule.', 1),
  G('Condorcet jury theorem', 8, ['jury'], 'If each voter is independently right with probability q > ½, majority accuracy → 1 as the number of voters grows.', 'Many noisy clues add up — if independent.'),
  G('Network effect', 9, ['network-effects'], 'The value of a product to one user rises with the number of other users.', 'A phone is useless if nobody else has one.', 1),
  G('Lock-in', 9, ['network-effects'], 'Staying with a product because of your own past investments (switching costs).', 'My files and habits, not other people.'),
  G('Fulfilled expectations', 9, ['net-demand', 'tipping'], R`The expected network size equals the size that actually results: $n^e=n$.`, 'Everybody guessed right.', 1),
  G('Critical mass', 9, ['tipping'], 'The unstable equilibrium size: below it the network shrinks to zero, above it grows to the high equilibrium.', 'The edge of a cliff.', 1),
  G('Standalone benefit', 9, ['net-demand'], R`The value $a$ of a product even without any other user.`, 'What you would have if you were alone.'),
  G('Private value', 10, ['auction-formats'], 'Each bidder knows what the object is worth to them, independently of the others.', 'A painting for your own wall.'),
  G('Common value', 10, ['winners-curse'], 'The object is worth the same to everybody, but nobody knows exactly how much.', 'An oil field.'),
  G('Vickrey auction', 10, ['vickrey'], 'Sealed bids; the highest wins and pays the second-highest bid.', 'Your bid decides whether, not how much.', 1),
  G('Bid shading', 10, ['fpsb-n'], R`Bidding less than your value in a first-price auction; with uniform values $\frac{N-1}Nv$.`, 'Leave yourself something.', 1),
  G('Order statistic', 10, ['rev-equiv'], R`The $k$-th smallest of $N$ draws; for uniform values its mean is $\frac{k}{N+1}$.`, 'N points cut the interval into N+1 equal parts on average.', 1),
  G('Revenue equivalence', 10, ['rev-equiv'], R`Under standard assumptions all common formats give the seller the same expected revenue, $\frac{N-1}{N+1}$ for uniform values.`, 'Bidders adapt to the rules.', 1),
  G('Reserve price', 10, ['reserve'], 'The lowest price at which the seller is willing to sell.', 'Risk no sale to get more in a sale.'),
  G('Winner’s curse', 10, ['winners-curse'], 'With common values, the winner tends to be the one who overestimated most.', 'Winning is bad news about the value.'),
  G('Coalition function', 11, ['coalition-fn'], R`$v(S)$: the worth that the members of $S$ can secure on their own; $v(\varnothing)=0$.`, 'What could you do without the rest?', 1),
  G('Marginal contribution', 11, ['shapley'], R`$v(S\cup i)-v(S)$: what player $i$ adds on arrival.`, 'The difference between before and after you.', 1),
  G('Shapley value', 11, ['shapley'], 'The average marginal contribution over all arrival orders; the only rule satisfying the four axioms.', 'Average what you add.', 1),
  G('Null player', 11, ['axioms'], R`A player who adds nothing to <b>any</b> coalition. (Some papers use “dummy” for one who adds only $v(i)$.)`, 'Nobody notices whether they are there.', 1),
  G('Symmetric players', 11, ['axioms'], 'Two players who can be exchanged in every coalition without changing its worth.', 'Interchangeable.', 1),
  G('Weighted majority game', 11, ['power-index'], R`$[q;w_1,\dots,w_n]$: a coalition wins (worth 1) if its weights reach the quota $q$.`, 'Votes in parliament.', 1),
  G('Shapley–Shubik index', 11, ['power-index'], 'The Shapley value of a weighted majority game: the share of orders in which a player is pivotal.', 'How often do you turn losing into winning?', 1),
  G('Pivotal player', 11, ['power-index'], 'The player whose arrival makes the coalition reach the quota.', 'The one who tips the scales.'),
  G('Dividend', 12, ['partnership'], 'What is new in a coalition after all its smaller groups have taken their claims.', 'Value that exists only because exactly these people came together.', 1),
  G('Cost game', 12, ['cost-share'], R`A game in which $c(S)$ is the cost of serving $S$; the Shapley value shares it.`, 'Pay for what you use.'),
  G('Contested garment rule', 12, ['bankruptcy'], 'Each creditor first receives what the other does not claim; the disputed rest is split equally.', 'Only fight about what both want.', 1),
  G('Consistency (Talmud)', 12, ['bankruptcy'], 'A division among many creditors in which every pair shares its joint amount by the contested garment rule.', 'Every pair is content with how it stands to each other.'),
  G('Click-through rate', 12, ['vcg', 'gsp'], 'The number of clicks per hour that a slot receives.', 'The size of the slot.'),
  G('VCG price', 12, ['vcg'], 'The harm a participant causes the others: their best total without the participant minus their total with the participant.', 'Pay for whom you push down.', 1),
  G('Generalized second-price auction (GSP)', 12, ['gsp'], 'Slots go in order of the bids; each pays per click the next lower bid. Not truthful with several slots.', 'Second price, slot by slot.', 1)

];

const F = (name, week, cs, tex, sym, cond, note, ex, key) => ({ name, week, cs, tex, sym, cond, note, ex, key: !!key });
const FORMULAS = [
  F('Number of action profiles', 1, ['game-elements'], R`$$|A|=\prod_{i=1}^n|A_i|$$`, R`$|A_i|$ = number of actions of player $i$.`, 'Finite games.', '', '2×3×4 = 24 profiles.'),
  F('Non-empty coalitions', 1, ['coop'], R`$$2^n-1$$`, '$n$ players.', 'Cooperative games.', '$2^n$ counts the empty set too.', '4 players → 15.', 1),
  F('Prisoner’s Dilemma condition', 1, ['pd'], R`$$T>R>P>S$$`, 'Temptation, Reward, Punishment, Sucker (row payoffs).', 'Symmetric 2×2 games.', 'Lecture letters: b > a > d > c.', '(4,3,1,0) traffic game.', 1),
  F('Strict dominance', 1, ['dominance'], R`$$u_i(a_i,a_{-i})>u_i(a_i',a_{-i})\ \ \forall a_{-i}$$`, '', 'Compare two strategies of the same player.', 'Weak: ≥ everywhere, > somewhere.', 'Auction: b₂=2 vs b₂=0.', 1),
  F('Mixed strategy payoff vs pure profile', 1, ['mixed-dom'], R`$$U_i(\sigma_i,a_{-i})=\sum_{a}\sigma_i(a)\,u_i(a,a_{-i})$$`, R`$\sigma_i$ = mixed strategy.`, 'Testing domination by a mixture.', 'Need strict inequality in every column.', '½(3,0)+½(0,3)=(1.5,1.5)>(1,1).'),
  F('Nash equilibrium', 2, ['nash'], R`$$u_i(a_i^*,a_{-i}^*)\ge u_i(a_i,a_{-i}^*)\ \ \forall a_i,\forall i$$`, '', 'Any strategic game.', 'Equivalently $a_i^*\\in B_i(a_{-i}^*)$.', '', 1),
  F('Best response via FOC', 2, ['best-response'], R`$$\frac{\partial u_i(a_i,a_{-i})}{\partial a_i}=0,\quad \frac{\partial^2u_i}{\partial a_i^2}<0$$`, '', 'Continuous, concave payoffs; check corners.', 'Differentiate before imposing symmetry.', 'Synergies: $a+e_j-2e_i=0$.', 1),
  F('Synergies best response & NE', 2, ['continuous-ne'], R`$$v_i=(a+e_j)e_i-ce_i^2\ \Rightarrow\ BR_i=\frac{a+e_j}{2c},\quad e^*=\frac{a}{2c-1}$$`, R`$c$ = cost coefficient.`, '$2c>1$.', 'c = 1: e* = a, payoff a²; c = 2: e* = a/3.', 'PYQs 2024 T3, 2025 T2, 2026 T2.', 1),
  F('Bertrand (differentiated) BR & NE', 2, ['continuous-ne'], R`$$q_i=10-P_i+P_j\Rightarrow BR_i=5+\frac{P_j}{2},\ P^*=10,\ \pi^*=100$$`, '', 'Zero cost.', 'With unit cost c: BR = (10+c)/2 + P_j/2.', 'PYQs 2025 T3, 2026 T2.', 1),
  F('Linear BR fixed point', 2, ['continuous-ne'], R`$$x=\alpha+\beta x\Rightarrow x^*=\frac{\alpha}{1-\beta}\quad(|\beta|<1)$$`, '', 'Symmetric games with linear BRs.', 'Unique when |β| < 1.', 'α=5, β=½ → 10.'),
  F('Cournot duopoly', 2, ['cournot'], R`$$b_i(q_j)=\frac{a-c-q_j}{2},\quad q^*=\frac{a-c}{3},\quad P^*=\frac{a+2c}{3},\quad \pi^*=\frac{(a-c)^2}{9}$$`, '$P=a-Q$, marginal cost $c$.', 'Interior solution.', 'Monopoly Q = (a−c)/2.', 'a=12, c=0: q=4, P=4, π=16.', 1),
  F('Hawk–Dove mixed NE', 2, ['classic-games'], R`$$p_H=\frac{v/2+d}{k+d}$$`, '$v$ resource, $k$ injury cost, $d$ display cost.', '$k>v/2$, $d< v/2$.', '', 'v=10, k=6, d=4 → 0.9.', 1),
  F('Hotelling shares', 2, ['hotelling'], R`$$x_1< x_2:\ u_1=\frac{x_1+x_2}{2},\ u_2=1-\frac{x_1+x_2}{2}$$`, '', 'Uniform consumers on [0,1].', 'NE: both at ½.', ''),
  F('Braess link times (PYQ)', 2, ['braess'], R`$$t_{AX}=t_{YB}=3+3n,\ t_{AY}=19+n,\ t_{XB}=19.1+0.9n,\ t_{XY}=6+n$$`, '$n$ = cars on the link.', 'PYQ network.', 'Before: 29.9/30; after: 32 for all.', '', 1),
  F('Expected payoff (2×2)', 3, ['mixed-strategy'], R`$$U_1=pq\,u_{TL}+p(1-q)u_{TR}+(1-p)q\,u_{BL}+(1-p)(1-q)u_{BR}$$`, R`$p=\Pr(T)$, $q=\Pr(L)$.`, 'Independent mixing.', '', ''),
  F('2×2 indifference', 3, ['indifference'], R`$$q^*=\frac{d-b}{(a-c)+(d-b)}\ \text{ for P1 payoffs }\begin{pmatrix}a&b\\c&d\end{pmatrix}$$`, R`$q$ = P2’s prob. of Left.`, 'Interior MSNE (no dominance).', 'P1’s own p uses P2’s payoffs.', '2025 T3: q = 3/8.', 1),
  F('Bystander model', 3, ['bystander'], R`$$p^*_{\text{not call}}=\Big(\frac CV\Big)^{\frac1{n-1}},\quad \Pr(\text{reported})=1-\Big(\frac CV\Big)^{\frac n{n-1}}\to1-\frac CV$$`, '$n$ witnesses, cost $C$, benefit $V$.', '$V>C>0$.', '', 'n=2, C/V=¼: 15/16.', 1),
  F('4×2 continuum condition', 3, ['nbr'], R`$$3p+r=1,\quad q^*=\tfrac23$$`, '$p=\\Pr(A)$, $r=\\Pr(C)$.', 'Lecture 4×2 game.', 'B is NBR (dominated by ¾A+¼D).', ''),
  F('Number of pure strategies (tree)', 4, ['ef-strategy'], R`$$|S_i|=\prod_{I\in\mathcal H_i}|A(I)|$$`, R`$\mathcal H_i$ = player $i$’s information sets.`, 'Extensive-form games.', 'Include unreached information sets.', 'PYQ P1: 2×2 = 4.', 1),
  F('Subgames in perfect information', 4, ['subgame'], R`$$\#\text{subgames}=\#\text{decision nodes}$$`, '', 'Perfect information only.', 'Includes the whole game.', 'PYQ tree: 3.', 1),
  F('Stackelberg', 4, ['ef-apps'], R`$$q_1=\frac{a-c}{2},\ q_2=\frac{a-c}{4},\ \pi_1=\frac{(a-c)^2}{8}$$`, '$P=a-Q$, cost $c$.', 'Leader commits first.', 'Follower π = (a−c)²/16.', 'a=12: 6 and 3.'),
  F('Present value of a constant stream', 5, ['discount'], R`$$x+\delta x+\delta^2x+\dots=\frac{x}{1-\delta}$$`, '$\\delta$ discount factor.', 'Infinite horizon, $0<\\delta<1$.', 'Probability of continuation acts like δ.', 'x = 2, δ = 0.5: 4.', 1),
  F('Grim-trigger threshold', 5, ['grim'], R`$$\frac{R}{1-\delta}\ge T+\frac{\delta P}{1-\delta}\iff\delta\ge\frac{T-R}{T-P}$$`, 'T temptation, R reward, P punishment.', 'PD with grim trigger.', 'Check the deviation once; the rest is punishment.', 'T=3, R=2, P=1: δ ≥ ½.', 1),
  F('ESS test', 5, ['ess'], R`$$u(s,s)>u(m,s)\ \text{or}\ [u(s,s)=u(m,s)\ \text{and}\ u(s,m)>u(m,m)]$$`, 's incumbent, m mutant.', 'Symmetric 2-player game.', 'Strict NE ⇒ ESS.', 'Slow/Fast: both strict NE ⇒ both ESS.', 1),
  F('Hawk–Dove mixed ESS', 5, ['hawk-dove'], R`$$p^*=\frac{V}{C}\quad(C>V)$$`, 'V prize, C fight cost.', 'C > V.', 'If V ≥ C, Hawk is the ESS.', 'V=2, C=6: 1/3 hawks.'),
  F('Bayes’ rule', 6, ['bayes'], R`$$P(A\mid E)=\frac{P(E\mid A)P(A)}{P(E\mid A)P(A)+P(E\mid A^c)P(A^c)}$$`, 'Prior P(A), likelihood P(E|A).', 'Any update.', 'Equal priors cancel.', 'Urn 2:1, one blue: 2/3.', 1),
  F('Expected payoff over types', 6, ['bne'], R`$$EU_i(a_i)=\sum_{t}\pi(t)\,u_i(a_i,s_{-i}(t))$$`, 'π type probabilities.', 'Bayesian games.', 'Compute row by row, type by type.', 'BoS meet/avoid with π: a, π·a, (1−π)·a.', 1),
  F('Cascade posterior (symmetric urns)', 8, ['cascade'], R`$$\frac{P(U_R\mid\cdot)}{P(U_B\mid\cdot)}=\left(\frac{k}{m}\right)^{\#\text{red}-\#\text{blue}}$$`, 'k majority, m minority balls.', 'Equal priors, draws with replacement.', 'Only the net count matters.', '4:2, (R,R,B): odds 2 ⇒ 2/3.', 1),
  F('Sequence total probability', 8, ['cascade'], R`$$P(\text{seq})=\tfrac12P(\text{seq}\mid U_B)+\tfrac12P(\text{seq}\mid U_R)$$`, '', 'Equal priors.', 'Do not forget the ½.', '4:2 (R,R,B): ½(2/27 + 4/27) = 1/9.', 1),
  F('Borda score', 8, ['positional'], R`$$\text{score}(x)=\sum_{\text{voters}}(K-\text{rank}(x))$$`, 'K alternatives; rank 1 = top.', 'Full rankings.', 'Constant shifts (4/3/2/1) give the same ranking.', '2024 T2: D 6, C 5, B 4, A 3.', 1),
  F('Jury theorem, N = 3', 8, ['jury'], R`$$P=q^3+3q^2(1-q)$$`, 'q individual accuracy.', 'Independent, sincere, simultaneous.', 'Rises with N if q > ½.', 'q = 0.6: 0.648.'),
  F('Network good: fulfilled demand', 9, ['net-demand'], R`$$p=(a+vn)(1-n)$$`, R`$a$ standalone, $v$ network strength, $n$ share of buyers.`, R`$U=\theta(a+vn^e)$, $\theta$ uniform, $n^e=n$.`, R`Lecture model $U=a+\theta vn^e$: $p=a+vn(1-n)$. Read $U$ first.`, R`$a=2,v=4,n=\frac12$: $p=2$.`, 1),
  F('Network good: indifferent consumer', 9, ['net-demand'], R`$$\hat\theta=\frac{p}{a+vn^e},\qquad n=1-\hat\theta$$`, '', R`$U=\theta(a+vn^e)$.`, 'Set utility equal to price and solve for θ.', R`$p=3,a=2,v=4,n^e=1$: $\hat\theta=\frac12$.`, 1),
  F('Language learning: private limit', 9, ['language'], R`$$C_A\le N_B$$`, R`$N_B$: people who do not speak my language.`, 'Nobody else learns; value 1 per person.', R`Socially efficient up to $2N_B$: each new pair helps two people.`, R`1000 people, $N_A=300$: A learns if $C_A\le700$.`, 1),
  F('First-price bid (uniform)', 10, ['fpsb-n'], R`$$s(v)=\frac{N-1}{N}v$$`, 'N bidders.', 'Values uniform on [0,1], symmetric equilibrium.', R`Values on $[0,M]$: the same fraction.`, R`$N=5,v=0.75$: 0.6.`, 1),
  F('Order statistics (uniform)', 10, ['rev-equiv'], R`$$E[\text{k-th smallest of }N]=\frac{k}{N+1}$$`, '', 'Independent uniform on [0,1].', R`On $[0,M]$: times $M$. The k-th <b>largest</b> is $\frac{N+1-k}{N+1}$.`, R`$N=6$, second largest: $\frac57$.`, 1),
  F('Expected revenue', 10, ['rev-equiv'], R`$$\frac{N-1}{N+1}$$`, '', 'Uniform values, no reserve, risk-neutral.', 'The same in first-price, second-price, English, Dutch and all-pay.', R`$N=5$: $\frac23$; $N=6$: $\frac57$.`, 1),
  F('All-pay bid (uniform)', 10, ['allpay'], R`$$s(v)=\frac{N-1}{N}v^N$$`, '', 'Uniform values, symmetric.', 'Bids are lost even if you lose.', R`$N=2,v=0.8$: 0.32.`),
  F('Optimal reserve price', 10, ['reserve'], R`$$r^*=\frac{1+v_0}{2}$$`, R`$v_0$: the seller’s own value.`, 'Uniform values.', 'Does not depend on N.', R`$v_0=0$: $\frac12$.`),
  F('Shapley value', 11, ['shapley'], R`$$\phi_i=\frac1{n!}\sum_{\text{orders}}\big[v(P\cup i)-v(P)\big]$$`, R`$P$: those who arrived before $i$.`, '', R`Three players: $\phi_1=\frac{2v(1)+[v(12)-v(2)]+[v(13)-v(3)]+2[v(123)-v(23)]}{6}$.`, R`Check: the values add up to $v(N)$.`, 1),
  F('Shapley value from dividends', 11, ['shapley-add', 'partnership'], R`$$\phi_i=\sum_{T\ni i}\frac{d(T)}{|T|},\quad d(T)=v(T)-\sum_{S\subsetneq T}d(S)$$`, R`$d(T)$: what is new in $T$.`, '', 'The procedure for dissolving a partnership.', R`(20,30,10;40,0,30;60) gives 16.67, 36.67, 6.67.`, 1),
  F('Splitting a game', 11, ['shapley-add'], R`$$v=v'+v''\Rightarrow v(S)=v'(S)+v''(S)$$`, '', 'For every single coalition.', 'So every missing number is one subtraction.', '30 = 10 + f gives f = 20.', 1),
  F('Shapley–Shubik index', 11, ['power-index'], R`$$s_i=\frac{\#\text{orders in which }i\text{ is pivotal}}{n!}$$`, '', 'Weighted majority game.', 'Symmetric players share equally; null players get 0.', R`[61; 40,40,30,10]: $(\frac13,\frac13,\frac13,0)$.`, 1),
  F('Cost share in a tree network', 12, ['cost-share'], R`$$\text{share}_i=\sum_{\text{cables on }i\text{'s path}}\frac{\text{cost}}{\text{users}}$$`, 'Users: customers behind the cable.', 'Tree network.', 'A junction is not a customer.', 'Cable 42 used by six: 7 each.', 1),
  F('Contested garment', 12, ['bankruptcy'], R`$$x_1=(E-c_2)^++\frac{E-(E-c_1)^+-(E-c_2)^+}{2}$$`, R`$(\cdot)^+$: not below 0.`, 'Two creditors.', R`Both claims $\le E$: both lose $\frac{c_1+c_2-E}{2}$.`, R`500; 400, 300: 300 and 200.`, 1),
  F('VCG price for ad slots', 12, ['vcg'], R`$$p_i=\sum_{j>i}v_j\,(r_{j-1}-r_j)$$`, R`Values sorted downwards, $r$ click rates, $r=0$ after the last slot.`, 'Total per slot, not per click.', 'Everybody below moves up one place.', R`Rates 10, 5; values 3, 2, 1: 15 and 5.`, 1),
  F('GSP price', 12, ['gsp'], R`$$\text{per click: }b_{i+1}$$`, '', 'Bids sorted downwards.', 'Not truthful with two or more slots.', R`Rates 10, 5; bids 3, 2, 1: totals 20 and 5.`),
  F('Core test (three players)', 12, ['core-empty'], R`$$v(12)+v(13)+v(23)\le2v(N)$$`, '', R`Single worths 0, no pair worth more than $v(N)$.`, 'If it fails, the core is empty.', 'Pairs 4, total 5: 12 > 10, empty.')

];

const COMPARISONS = [
  { title: 'Strict vs weak dominance', a: 'Strict', b: 'Weak', rows: [['Inequality', '> against every $a_{-i}$', '≥ everywhere, > somewhere'], ['Iterated elimination', 'Order-independent; never deletes NE', 'Order-dependent; may delete NE'], ['Dominant strategy', 'Unique if it exists', 'Can be several (payoff-equivalent)'], ['PYQ', 'Auction “strictly dominated”', '—']], tip: 'One tie in any column ⇒ not strict.' },
  { title: 'IESDS vs IEWDS', a: 'IESDS', b: 'IEWDS', rows: [['Deletes', 'Strictly dominated', 'Weakly dominated'], ['Order', 'Irrelevant', 'Can change result'], ['Unique survivor', 'Is the unique NE', 'Is an NE, not necessarily unique']], tip: 'Course true/false items test the right-hand column.' },
  { title: 'Dominant-strategy equilibrium vs Nash equilibrium', a: 'DSE', b: 'NE', rows: [['Requirement', 'Best against every profile', 'Best against the equilibrium profile'], ['Existence', 'Rare', 'Always (mixed, finite games)'], ['Inclusion', 'DSE ⊂ NE', 'NE ⊄ DSE']], tip: '' },
  { title: 'Pure vs mixed Nash equilibrium', a: 'Pure', b: 'Mixed', rows: [['Found by', 'Underlining best responses', 'Indifference conditions'], ['Uses', 'Ordinal payoffs suffice', 'Cardinal (expected) payoffs'], ['Own mix determined by', '—', 'Opponent’s payoffs']], tip: 'Drug-dealer decoys swap the two players’ probabilities.' },
  { title: 'Perfect vs complete information', a: 'Perfect information', b: 'Complete information', rows: [['About', 'Observing past moves', 'Knowing payoffs/rules'], ['Opposite', 'Imperfect (non-singleton info set)', 'Incomplete (private types)'], ['Example', 'Chess, PYQ tree', 'Any matrix game with known payoffs']], tip: 'A simultaneous game is complete but imperfect.' },
  { title: 'Nash equilibrium vs subgame-perfect equilibrium', a: 'NE (of a tree)', b: 'SPE', rows: [['Optimality required', 'Only on the path of play', 'In every subgame'], ['Non-credible threats', 'Allowed', 'Eliminated'], ['PYQ count', '3 (or 4 in 2026)', '1']], tip: 'Check the off-path node (E vs F).' },
  { title: 'Cournot vs Bertrand vs Stackelberg', a: 'Cournot / Bertrand', b: 'Stackelberg', rows: [['Timing', 'Simultaneous', 'Sequential'], ['Choice variable', 'Quantity / price', 'Quantity'], ['BR slope', 'Down (Cournot) / up (Bertrand)', 'Follower BR as in Cournot'], ['Solution', 'Intersect BRs', 'Backward induction']], tip: '' },
  { title: 'Zero-sum vs constant-sum vs general-sum', a: 'Zero / constant-sum', b: 'General-sum', rows: [['Payoff sum', '0 or fixed c', 'Varies'], ['Room for mutual gain', 'None', 'Possible'], ['Pure NE', 'Often none', 'Varies']], tip: 'Drug dealer is constant-sum (100 or 500).' },
  { title: 'Action vs strategy', a: 'Action', b: 'Strategy', rows: [['Definition', 'One move', 'Complete contingent plan'], ['Simultaneous game', 'Same thing', 'Same thing'], ['Tree', 'At one node', 'At every own information set']], tip: 'P1 has 4 strategies in the PYQ tree, not 3.' },
  { title: 'Network effect vs lock-in', a: 'Network effect', b: 'Lock-in', rows: [['Caused by', 'Other people’s choices', 'Your own past choices'], ['Test', 'Everyone else vanishes: the product loses value', 'Everyone else vanishes: you still stay'], ['Example', 'Messenger', 'Files in one format']], tip: 'Both together make a market tip.' },
  { title: 'The two network-good models', a: 'Lecture: $U=a+\\theta vn^e$', b: 'Papers: $U=\\theta(a+vn^e)$', rows: [['Indifferent consumer', '$\\frac{p-a}{vn^e}$', '$\\frac{p}{a+vn^e}$'], ['Fulfilled demand', '$a+vn(1-n)$', '$(a+vn)(1-n)$'], ['Highest price', '$a+vn^e$', '$a+vn^e$']], tip: 'The lecture answer is always offered as a decoy.' },
  { title: 'First-price vs second-price auction', a: 'First-price', b: 'Second-price', rows: [['You pay', 'Your own bid', 'The next bid'], ['Equilibrium bid', '$\\frac{N-1}Nv$', '$v$ (weakly dominant)'], ['Expected revenue (uniform)', '$\\frac{N-1}{N+1}$', '$\\frac{N-1}{N+1}$'], ['Same as', 'Dutch', 'English (private values)']], tip: 'Equal on average, not in every single auction.' },
  { title: 'Null player vs “worth nothing alone”', a: 'Null player', b: '$v(i)=0$ only', rows: [['Adds to coalitions', 'Nothing to any', 'Maybe a lot'], ['Shapley value', '0', 'Can be large'], ['Example', '10 votes in [61; 40,40,30,10]', 'A buyer in the watch market']], tip: 'Check every coalition, not only {i}.' },
  { title: 'Shapley value vs core', a: 'Shapley value', b: 'Core', rows: [['Question', 'What is fair?', 'What is stable?'], ['How many', 'Always exactly one', 'None, one or many'], ['Relation', 'Can lie outside the core', 'Can be empty']], tip: 'Watch market: Shapley pays buyer 2, the core does not.' },
  { title: 'VCG vs GSP', a: 'VCG', b: 'GSP', rows: [['Price', 'Harm to everybody below', 'Next bid × clicks'], ['Truthful', 'Yes', 'No (from two slots on)'], ['Rates 10, 5; values 3, 2, 1', '15 and 5', '20 and 5'], ['Last slot', 'Same', 'Same']], tip: 'The papers ask for the VCG total, not per click.' },
  { title: 'Contested garment vs proportional division', a: 'Contested garment', b: 'Proportional', rows: [['Splits', 'Only the disputed part, equally', 'Everything, by claims'], ['500; 400, 300', '300, 200', '285.7, 214.3'], ['Both claims ≥ estate', 'Half each', 'By claims']], tip: 'Not a round number? Wrong rule.' }

];

const TRAPS = [
  { trap: 'Reading the column player’s payoff as the first number in a cell.', fix: 'Row player first, always; label rows and columns before computing.', cs: ['normal-form'] },
  { trap: 'Calling a strategy strictly dominated when it ties in one column.', fix: 'Strict needs > everywhere; a tie means at most weak.', cs: ['dominance', 'iesds'] },
  { trap: 'Answering “which player HAS a dominated strategy” when the question asks which does NOT.', fix: 'Underline the negation in the stem.', cs: ['dominance'] },
  { trap: 'Forgetting the ½ for coin-toss ties in auctions.', fix: 'Tie payoff = ½(v − b) for each player.', cs: ['normal-form'] },
  { trap: 'Stopping IESDS after one round.', fix: 'Re-check both players after every deletion.', cs: ['iesds'] },
  { trap: 'Using a player’s own payoffs to compute her own mixing probability.', fix: 'Your mix makes the OTHER player indifferent.', cs: ['indifference'] },
  { trap: 'Reporting Pr(park) when Pr(street) was asked (“respectively”).', fix: 'Match the order in the stem; probabilities sum to 1.', cs: ['indifference'] },
  { trap: '“No pure NE” ⇒ “no NE”.', fix: 'Finite games always have a mixed NE (Nash).', cs: ['nash-existence'] },
  { trap: 'Reporting a deviator’s travel time (36) as the equilibrium time (32).', fix: 'Compute times at the equilibrium loads.', cs: ['braess'] },
  { trap: 'Forgetting that one car takes 6, so n cars take 6 + 3(n − 1).', fix: 'Tabulate link times for 1–4 cars first.', cs: ['braess'] },
  { trap: 'Imposing symmetry before differentiating.', fix: 'Derive the BR first, then set eᵢ = eⱼ.', cs: ['best-response', 'continuous-ne'] },
  { trap: 'Synergies payoff 2a² (forgets the cost term).', fix: '(a + a)a − a² = a².', cs: ['continuous-ne'] },
  { trap: 'Bertrand NE price 15.', fix: 'P = 5 + P/2 ⇒ P = 10.', cs: ['continuous-ne'] },
  { trap: 'Counting P1’s strategies as A, BE, BF (3).', fix: 'Specify an action at every own information set: AE, AF, BE, BF.', cs: ['ef-strategy'] },
  { trap: 'Missing NE in the tree’s normal form where P2 is indifferent.', fix: 'Underline all tied best responses.', cs: ['ef-to-nf'] },
  { trap: 'Choosing (AE, D) as SPE because it gives the same outcome as (AF, D).', fix: 'Check optimality at the unreached node.', cs: ['spe'] },
  { trap: 'Counting proper subgames only (2 instead of 3).', fix: 'The whole game is a subgame.', cs: ['subgame'] },
  { trap: 'Selecting only one correct option in an MSQ.', fix: 'MSQ: select every correct option (Hawk–Dove: two).', cs: ['classic-games'] },
  { trap: 'Using the lecture’s network model when the paper has changed the utility.', fix: 'Copy U(θ) from the question and set it equal to p.', cs: ['net-demand'] },
  { trap: 'Language: comparing the cost with your own group size.', fix: 'You gain the people you could not talk to before.', cs: ['language'] },
  { trap: 'Order statistics: “4th” counted from the wrong end.', fix: 'Write “smallest = 1” or “largest = 1” next to the question.', cs: ['rev-equiv'] },
  { trap: 'Writing the gain (800) instead of the worth (2800) of a trading pair.', fix: 'v(S) is the total value of the good in the keenest hands.', cs: ['coalition-fn'] },
  { trap: 'In a splitting picture, reading the big arc as v(1,2).', fix: 'Left small arc 12, right small arc 23, big arc 13, point at the bottom 123.', cs: ['shapley-add'] },
  { trap: 'Calling a player null because v(i) = 0.', fix: 'Check whether anything changes in the larger groups.', cs: ['axioms'] },
  { trap: 'Giving the index when 1/s was asked.', fix: 'Read the fraction in the stem again.', cs: ['power-index'] },
  { trap: 'Counting the junction as a customer.', fix: 'Count only numbered circles behind the cable.', cs: ['cost-share'] },
  { trap: 'Setting negative remainders to 0 when dissolving a partnership.', fix: 'A loss is shared like a gain.', cs: ['partnership'] },
  { trap: 'VCG: using next bid × clicks (20).', fix: 'That is GSP. Add up the harm to everybody below: 15.', cs: ['vcg', 'gsp'] },
  { trap: 'Contested garment: creditor 1’s safe part from creditor 1’s own claim.', fix: 'What the OTHER does not claim is yours.', cs: ['bankruptcy'] },
  { trap: 'Answering an old question from memory when one word has changed (“never”, “<”, “not”, swapped labels).', fix: 'Underline negations and signs. The recent papers do this in almost every block.', cs: ['cascade', 'continuous-ne', 'rep-finite'] }

];

const FLASHCARDS = [
  ...GLOSSARY.map((g, i) => ({ id: 'fg' + i, kind: 'Definition', week: g.week, front: R`<b>Define:</b> ${g.term}`, back: g.def + R`<div class="small muted">Intuition: ${g.intu}</div>` })),
  ...FORMULAS.map((f, i) => ({ id: 'ff' + i, kind: 'Formula', week: f.week, front: R`<b>Formula:</b> ${f.name}`, back: f.tex + R`<div class="small">${f.cond}</div>` })),
  ...[
    [1, 'Which axiom does a preference cycle violate?', 'Transitivity.'],
    [1, 'Inability to compare two goods violates…', 'Completeness.'],
    [1, 'Auction (3, 5): which player has no strictly dominated pure strategy?', 'Player 1 (Player 2’s bid 0 is dominated by bid 2).'],
    [1, 'Can a mixture of a and b strictly dominate both a and b?', 'No — an average cannot exceed both components.'],
    [2, 'IESDS survivor in every auction PYQ?', '(2, 2).'],
    [2, 'Hawk–Dove (10, 6, 4): outcomes that cannot be pure NE?', '(H,H) and (D,D).'],
    [2, 'Braess PYQ: equilibrium times before and after the new road?', '29.9/30 before; 32 for everyone after.'],
    [2, 'Synergies (−e²): NE effort and payoff?', 'e = a; payoff a².'],
    [2, 'Synergies (−2e²): BR and NE?', 'BR = (a + eⱼ)/4; e = a/3.'],
    [2, 'Bertrand q = 10 − Pᵢ + Pⱼ: BR and NE?', 'Pᵢ = 5 + Pⱼ/2; P = 10, profit 100.'],
    [3, 'Drug dealer (100): police probabilities (street, park)?', '5/13, 8/13.'],
    [3, 'Drug dealer (100): dealer probabilities (street, park)?', '6/13, 7/13.'],
    [3, 'Drug dealer (500): police street probability; dealer street probability?', '1/3; 1/2.'],
    [3, '2025 T3 2×2: p, q and 1/(p − q)?', 'p = 1/2, q = 3/8, value 8.'],
    [3, '2026 T2 2×2: pure NE and 1/(p − q)?', '(T,L), (B,R); p = 5/6, q = 1/3, value 2.'],
    [3, 'Bystander: Pr(not calling) formula?', '(C/V)^{1/(n−1)}.'],
    [4, 'PYQ tree: terminal nodes / information sets / subgames?', '4 / 3 / 3.'],
    [4, 'PYQ tree: strategies of P1 and P2?', '4 (AE, AF, BE, BF) and 2.'],
    [4, 'PYQ tree (2024–25 payoffs): # pure NE and SPE?', '3; (AF, D).'],
    [4, 'PYQ tree (2026 payoffs): # pure NE and SPE?', '4; (BE, C).'],
    [4, 'Entry game SPE?', '(E, A) — fighting is a non-credible threat.'],
    [5, 'Finitely repeated PD: last period?', 'Defect is dominant whatever the history; backward induction ⇒ defect always.'],
    [5, '2026 T2 PD repeated twice after (D,D): j, l, m, r?', '7, 4, 8, 6 — add 3 to every stage payoff.'],
    [5, 'Grim trigger in PD: condition?', 'δ ≥ (T − R)/(T − P).'],
    [5, 'Both pure NE strict in Slow/Fast — ESS?', 'Both are ESS.'],
    [6, 'Prior ½, signal accuracy q: posterior after one signal?', 'q.'],
    [6, 'BNE = ?', 'A strategy for every type; each type best-responds in expectation.'],
    [7, 'Gale–Shapley, men propose — who gains?', 'Men get their best stable partner; women their worst.'],
    [7, 'Lecture GS example (men propose)?', 'A–d, B–c, C–b, D–a.'],
    [7, '0 in a preference table means…', 'Unacceptable: that pair can never be matched.'],
    [8, 'When does a cascade start (symmetric urns)?', 'When revealed signals of one colour lead by 2.'],
    [8, 'Lecture 2:1 urn: false cascade probability?', '1/9 (first two draw the minority colour).'],
    [8, '3:1 urns, (R,R,B): P(red-majority)?', '3/4.'],
    [8, '4:1 urns, (B,B,R): total probability?', '2/25.'],
    [8, '2024 T2 Borda ranking?', 'D ≻ C ≻ B ≻ A.'],
    [8, 'Does Borda satisfy IIA?', 'No — 2024 T2 Q232 “depends” = true; 2024 T3 Q319 “does not depend” = false.'],
    [8, 'Arrow: unanimity + IIA + ≥3 options ⇒ ?', 'Dictatorship.'],
    [5, 'Sept 2026 PD (4,4 / 8,2 / 2,8 / 6,6): which action is dominant?', 'Cooperate! The labels were swapped. 4 > 2 and 8 > 6.'],
    [6, 'Spam (40%, 1%, 0.4%): total and posterior?', '0.0064 and 0.625.'],
    [6, 'Machines 50/30/20 with 3/4/5% defects: total and P(A | defective)?', '0.037 and 0.405.'],
    [6, 'Machine good 90%, defects 1% / 10%: total and P(good | defective)?', '0.019 and 0.47.'],
    [3, 'Entry 150/n, cost 62, three firms: pure NE and symmetric p?', '3 and 4/5.'],
    [3, 'Exit game: indifference between E and N?', 'β/α = 2 (alone-payoff 2). In general N/E = alone-payoff.'],
    [4, 'Three voters, open sequential vote: subgames and strategies?', '7 subgames; 2, 4, 16 strategies. With hidden votes: 1 subgame.'],
    [9, 'U = θ(a + vnᵉ): indifferent consumer and fulfilled demand?', 'θ̂ = p/(a + vnᵉ); p = (a + vn)(1 − n).'],
    [9, 'Is p(nᵉ, n) increasing or decreasing?', 'Decreasing in n, increasing in nᵉ.'],
    [9, '300 A, 700 B speakers: nobody learns is an NE if?', 'C_A ≥ 700 and C_B ≥ 300.'],
    [9, 'Three groups 500/300/200: nobody learns is an NE if?', 'C ≥ 500 (the largest group is the biggest temptation).'],
    [10, 'Five bidders, value 0.75, first-price: bid and seller’s revenue?', '0.6 and 2/3.'],
    [10, 'Six bidders: expected revenue?', '5/7.'],
    [10, 'Truthful bidding in a second-price auction is …', 'weakly dominant, not strictly.'],
    [11, 'Watch market 2000; 2800, 3000: v(1), v(12), v(13), v(23), v(123)?', '2000, 2800, 3000, 0, 3000.'],
    [11, '[61; 61, 19, 20, 20]: Shapley value?', '(1, 0, 0, 0): player 1 is a dictator.'],
    [11, '[61; 40, 40, 30, 10]: power index?', '(1/3, 1/3, 1/3, 0).'],
    [11, 'Shapley: the quickest check?', 'The values must add up to v(N).'],
    [12, 'Cable: who pays for a piece?', 'Everybody whose connection runs through it, equally.'],
    [12, 'Partnership (20,30,10; 40,0,30; 60)?', '16.67, 36.67, 6.67.'],
    [12, 'Contested garment 500; 400, 300?', '300 and 200.'],
    [12, 'Contested garment 300; 250, 130?', '210 and 90.'],
    [12, 'Ad slots 10, 5 and values 3, 2, 1: total, VCG a, VCG b?', '40, 15, 5.'],
    [12, 'GSP totals for the same bids?', '20 and 5.'],
    [12, 'Three players, each pair can earn 4, all three 5: core?', 'Empty: 4 + 4 + 4 > 2 · 5.']
  ].map(([w, f, b], i) => ({ id: 'fq' + i, kind: 'Exam fact', week: w, front: f, back: b }))
];

const SHEETS = {
  1: R`<h2>Must-know</h2><ul><li>Game = interdependent payoffs; elements: players, actions/strategies, payoffs, timing, information.</li><li>Axioms: completeness (can compare), transitivity (no cycles). Coalitions: $2^n-1$ non-empty.</li><li>Notation $u_i(a_i,a_{-i})$; row payoff first.</li><li>Classification: static/dynamic × complete/incomplete; perfect info = singleton information sets.</li><li>PD: $T>R>P>S$; defect strictly dominant; outcome inefficient.</li><li>Strict dominance: > everywhere. Weak: ≥ everywhere, > somewhere. Dominant = dominates all others.</li><li>Check mixtures: a pure action may be dominated only by a mixture.</li><li>Equilibrium = no profitable unilateral deviation; ≠ efficiency.</li><li>Common knowledge = infinite hierarchy; needed for iterated reasoning.</li></ul><h2>PYQ pattern</h2><p>Auction “which player does not have a strictly dominated strategy” (4 papers): build the matrix with ½-ties; v=(3,5) → Player 1; v=(5,4) → Player 2.</p><h2>Traps</h2><ul><li>Ties kill strictness.</li><li>Negation in the stem.</li><li>Inspector Vinod is not a player.</li></ul>`,
  2: R`<h2>Must-know</h2><ul><li>Strategy = complete plan.</li><li>DSE ⊂ NE. SDSE unique.</li><li>IESDS: order-free, keeps every NE; unique survivor = unique NE. IEWDS: order-dependent, can delete NE.</li><li>NE: mutual best responses; underline method; continuous: solve FOCs simultaneously.</li><li>Classic games: PD (1 NE), BoS & Stag Hunt (2 pure + 1 mixed), Matching Pennies (mixed only), Hawk–Dove (2 asymmetric pure + 1 mixed).</li><li>Braess: equilibrium can worsen with extra capacity.</li><li>Hotelling: both at ½. Cournot: $q^*=(a-c)/3$.</li></ul><h2>PYQ numbers</h2><ul><li>Auction IESDS survivor: (2,2).</li><li>Hawk–Dove (10,6,4): (H,H), (D,D) cannot be NE.</li><li>Braess: before 2–2 (29.9/30); after 1–2–1 (32 each). Decoys: 28, 36, 2–1–1.</li><li>Synergies: BR $(a+e_j)/2$, NE $a$, payoff $a^2$; variant $(a+e_j)/4$, NE $a/3$.</li><li>Bertrand: BR $5+P_j/2$, NE $P=10$.</li><li>2026 2×2: two pure NE (T,L), (B,R).</li></ul>`,
  3: R`<h2>Must-know</h2><ul><li>Solution-concept nesting; NBR ⇔ dominated by a mixed strategy.</li><li>Constant-sum ≡ zero-sum strategically; often no pure NE.</li><li>Expected payoffs need cardinal utility; check only pure deviations.</li><li><b>Indifference:</b> my mix makes YOU indifferent. 2×2: $q^*=\frac{d-b}{(a-c)+(d-b)}$.</li><li>Generic 2×2: 1 or 3 NE. Nash: finite games always have an NE.</li><li>4×2 continuum: $q=2/3$, $3p+r=1$; B is NBR.</li><li>Bystander: $p^*=(C/V)^{1/(n-1)}$; Pr(report) ↓ to $1-C/V$.</li></ul><h2>PYQ numbers</h2><ul><li>Drug (100): police 5/13, 8/13; dealer 6/13, 7/13; no pure NE; unique NE.</li><li>Drug (500): police 1/3, 2/3; dealer 1/2.</li><li>2025 T3: p=1/2, q=3/8 → 8. 2026 T2: p=5/6, q=1/3 → 2.</li></ul>`,
  4: R`<h2>Must-know</h2><ul><li>Tree: root, decision nodes, terminal nodes (payoffs).</li><li>Information sets; perfect info = all singletons.</li><li>Strategies: product over own information sets.</li><li>Backward induction from last mover; record off-path choices.</li><li>Normal form of a tree may have extra NE (non-credible threats).</li><li>Subgame: starts at singleton info set, includes all successors, cuts no info set; whole game counts.</li><li>SPE: NE in every subgame.</li><li>Applications: entry deterrence, ultimatum, divide-and-choose, agenda setting, Stackelberg, burning bridges.</li></ul><h2>PYQ answers (tree)</h2><table class="t"><tr><th>Item</th><th>2024–25 payoffs</th><th>2026 payoffs</th></tr><tr><td>Information type</td><td>Perfect</td><td>Perfect</td></tr><tr><td>Terminal nodes</td><td>4</td><td>4</td></tr><tr><td>Information sets</td><td>3</td><td>3</td></tr><tr><td>Strategies P1 / P2</td><td>4 / 2</td><td>4 / 2</td></tr><tr><td>Pure NE</td><td>3</td><td>4</td></tr><tr><td>SPE</td><td>(AF, D)</td><td>(BE, C)</td></tr><tr><td>Subgames</td><td>3</td><td>3</td></tr></table><p>Entry game SPE: (E, A).</p>`
};

const INTEL = R`<h2>D · Recurring traps (from the PYQ decoys)</h2><ul><li>Swapped mixing probabilities (6/13, 7/13 offered for the police).</li><li>Deviation time offered as equilibrium time (36 vs 32); near-miss times (28).</li><li>Off-by-symmetry continuous answers (P = 15; payoff 2a²).</li><li>“Both / None” options: verify each statement separately.</li><li>Tree: (AE, D) vs (AF, D) — same outcome, different SPE status.</li></ul>
<h2>E · Structural patterns</h2><ul><li>Papers are built from <b>comprehension blocks</b>: one scenario, 2–8 sub-questions. A wrong formulation propagates to every sub-question.</li><li>Five recurring families: auction (dominance/IESDS), drug dealer (pure/mixed NE), Braess routing, continuous BR games (Synergies/Bertrand), A/B–C/D–E/F tree. Since 2025 T3 a 2×2 mixed-strategy block with a numeric $1/(p-q)$ item appears.</li><li>Numbers change between papers (values 3/5 → 5/4; 100 → 500 trades; payoffs of C/E in the tree; cost $e^2$ → $2e^2$); the method does not.</li></ul>
<h2>F · Priority classification (based on frequency and marks in the supplied papers — not a guarantee)</h2><table class="t"><tr><th>Priority</th><th>Concepts</th></tr><tr><td><span class="tag hi">High</span></td><td>Dominance & IESDS (auction); pure NE identification; indifference principle; Braess; continuous BR/NE; trees: strategies, information sets, NE of normal form, SPE, subgames.</td></tr><tr><td><span class="tag med">Medium</span></td><td>Classic games (Hawk–Dove), Nash existence/uniqueness statements, solution-concept relations, IEWDS, Cournot/Stackelberg, bystander model, NBR.</td></tr><tr><td><span class="tag sup">Supporting</span></td><td>Decision theory, preferences, classification, cooperative games, interpretations of NE and mixing, Hotelling.</td></tr></table>
<h2>G · Suggested study order</h2><ol><li>Week 2 dominance + NE (largest share), then the tree block (Week 4).</li><li>Mixed-strategy computations (Week 3).</li><li>Continuous games and Braess arithmetic.</li><li>Remaining Medium concepts; Supporting concepts last.</li></ol>`;

Object.assign(SHEETS, {
  5: R`<h2>Must-know</h2><ul><li>Finite repetition of a game with a unique NE: backward induction ⇒ stage NE every period (last period first).</li><li>Multiple stage NE: threats of switching to the bad NE can sustain cooperation early on.</li><li>Discounting: stream $x$ worth $x/(1-\delta)$.</li><li>Grim trigger: $\delta\ge\frac{T-R}{T-P}$. Tit-for-tat; folk theorem.</li><li>ESS: strict NE, or tie with $u(s,m)>u(m,m)$. Hawk–Dove: $p^*=V/C$ when $C>V$.</li></ul><h2>PYQ pattern</h2><ul><li>PD block every paper: unique NE (D,D); last period ⇒ Defect dominant <b>irrespective of history</b>.</li><li>2026 T2: two-period table after (D,D): j=7, l=4, m=8, r=6.</li><li>Slow/Fast ESS pair; X/Y ESS; campaign repeated game; 3×3 grim threshold.</li></ul>`,
  6: R`<h2>Must-know</h2><ul><li>Incomplete information → types and a common prior (Harsanyi).</li><li>Bayes: posterior = likelihood × prior ÷ total.</li><li>BNE: a plan for every type; each type maximises expected payoff.</li><li>BoS with “meet/avoid” types: build each type’s expected table with weights π, 1−π; tie at the threshold π.</li><li>First-price auction: shade the bid below value.</li><li>Cooperative games: core; coopetition (grow the pie, then split it).</li></ul><h2>PYQ pattern</h2><ul><li>Every paper: Bayesian BoS block — fill expected-payoff cells (SA), then BNE MCQs.</li><li>θ game (2025 T2).</li></ul>`,
  7: R`<h2>Must-know</h2><ul><li>Stable = no blocking pair. Always exists (Gale–Shapley).</li><li>Deferred acceptance: proposers go down their lists; receivers hold the best offer so far.</li><li>Proposer-optimal, receiver-pessimal. Truth-telling is dominant for proposers.</li><li>Unequal sides ⇒ some stay single; 0 = unacceptable.</li><li>Market design: residency match, school choice, kidney exchange.</li></ul><h2>PYQ pattern</h2><ul><li>4×4 tables, men propose (2024 T2, 2025 T3: A–b, B–c, C–d, D–a; type the lower-case letter — case-sensitive).</li><li>2025 T2: 5 women / 3 men — two women “None”.</li><li>2024 T3: women propose with unacceptable partners.</li></ul>`,
  8: R`<h2>Must-know</h2><ul><li>Cascade conditions: sequential, private signals, only actions observed, discrete actions.</li><li>Symmetric urns: posterior odds $=(k/m)^{\#\text{maj}-\#\text{min}}$; cascade once revealed signals lead by 2.</li><li>False cascade (2:1) = 1/9; fragile to public information.</li><li>Majority cycles (Condorcet paradox); agenda setter: the option introduced last wins.</li><li>Plurality (firsts only, spoilers); Borda $K-1,\dots,0$ (complete &amp; transitive, violates IIA).</li><li>Arrow: unanimity + IIA + ≥ 3 options ⇒ dictator.</li><li>Jury theorem; broken by pivotal (strategic) and sequential voting.</li></ul><h2>PYQ answers</h2><table class="t"><tr><th>Paper</th><th>Urns</th><th>Sequence</th><th>Lik. B</th><th>Lik. R</th><th>Total</th><th>P(red-maj)</th></tr><tr><td>2024 T2, 2025 T3</td><td>3:1</td><td>R,R,B</td><td>3/64</td><td>9/64</td><td>3/32</td><td>3/4</td></tr><tr><td>2024 T3</td><td>4:1</td><td>B,B,R</td><td>16/125</td><td>4/125</td><td>2/25</td><td>1/5</td></tr><tr><td>2025 T2</td><td>4:2</td><td>B,B,R</td><td>4/27</td><td>2/27</td><td>1/9</td><td>1/3</td></tr><tr><td>2026 T2</td><td>4:2</td><td>R,R,B</td><td>2/27</td><td>4/27</td><td>1/9</td><td>2/3</td></tr></table><p>Voting: plurality B (119 thousand firsts); Borda D ≻ C ≻ B ≻ A; Borda statements — read whether II says “depends” or “does not depend”.</p>`
});
const INTEL_Q2 = R`<h2>H · Quiz 2 (Weeks 5–8) — recurring families</h2><p class="small muted">From the five supplied Quiz 2 papers (2024 T2 – 2026 T2). Every paper reuses the same families with new numbers.</p><table class="t"><tr><th>Family</th><th>Week</th><th>Appears in</th><th>Typical items</th></tr>
<tr><td>Urn cascade (Bayes)</td><td>8</td><td>all five</td><td>6–7 MCQs: one-ball probability, one-ball posterior, sequence likelihoods, total, posterior</td></tr>
<tr><td>Bayesian game (BoS meet/avoid; θ game in 2025 T2)</td><td>6</td><td>all five (BoS in four)</td><td>Fill expected-payoff cells (SA), then BNE MCQs</td></tr>
<tr><td>Gale–Shapley 4×4</td><td>7</td><td>all five</td><td>Who is matched with whom (text or MCQ); proposer side varies</td></tr>
<tr><td>Prisoners’ dilemma, finitely repeated</td><td>5</td><td>2024 T2, 2025 T3, 2026 T2</td><td>Unique NE; last-period dominance; two-period table (2026)</td></tr>
<tr><td>ESS (Slow/Fast, X/Y)</td><td>5</td><td>2024 T2, 2025 T2, 2025 T3, 2026 T2</td><td>NE and ESS MCQs</td></tr>
<tr><td>Repeated campaign / grim threshold</td><td>5</td><td>2024 T3, 2025 T2, 2026 T2</td><td>δ thresholds, discounting</td></tr>
<tr><td>Voting (plurality, Borda, IIA)</td><td>8</td><td>2024 T2, 2024 T3</td><td>Winner, group ranking, statement pairs</td></tr></table>
<h2>I · The Quiz 1 (Sep 2026) pattern change — what it means for Quiz 2</h2><ul><li>Sep 2026 Quiz 1: 17 items, 25 marks, <b>all MCQ</b>, built from 4 comprehension blocks — and every block was a <b>new scenario</b> (3×3 IESDS, n-firm entry 150/n − 62 with 3 pure NE, a 2-level tree with 6 subgames, differentiated Bertrand at P = 6).</li><li>New item styles: chained sub-questions (one error propagates), counting questions (“how many subgames / pure NE”), and <b>negated stems</b> (“which statement is incorrect”).</li><li>Expect the same in Quiz 2: unfamiliar urn sizes and longer sequences, a 5×5 or 3-sided matching table, a Bayesian game other than BoS, repeated games with a non-PD stage game, voting profiles you have not seen.</li><li>Response: drill the <b>method</b>, not the numbers. Use the “Quiz 2 Spartan” mock — it mixes in the harder-than-exam variations.</li></ul>
<h2>J · Quiz 2 traps</h2><ul><li>Cascade: P(ball | urn) vs P(urn | ball); total probability without the ½.</li><li>Matching: case-sensitive text answers; reading the women’s table along the wrong axis; ignoring 0 = unacceptable.</li><li>PD: “dominant for a particular history” — history never changes last-period payoffs.</li><li>Borda: statement II flips between papers.</li><li>BNE: a strategy must name an action for <b>every</b> type.</li></ul>`;
Object.assign(SHEETS, {
  9: R`<h2>Must-know</h2><ul><li>Network effect = other people’s choices. Lock-in = your own past choices.</li><li>Indifferent consumer: set $U(\hat\theta)=p$. Buyers: $n=1-\hat\theta$.</li><li>Fulfilled expectations: put $n^e=n$ at the <b>end</b>.</li><li>Three equilibria: 0 (stable), critical mass (unstable), high (stable).</li><li>Language: private limit = the people you gain. Social limit = twice that.</li><li>Technology adoption: two equilibria; the worse one can win.</li></ul><h2>PYQ pattern</h2><ul><li>Demand block in 6 of 10 end-term papers: $\hat\theta=\frac p{a+vn^e}$; highest price $a+vn^e$; $n=1-\hat\theta$; $p=(a+vn^e)(1-n)$; monotonicity MSQ; $(a+vn)(1-n)$.</li><li>2025 T3 changed the utility: $U=a+\theta kvn^e$, demand $a+kvn(1-n)$.</li><li>Language block in both 2026 T2 papers: 8 and 12 marks.</li></ul><h2>Last look</h2><ul><li>Copy the utility function from the question. The lecture answer is always among the wrong options.</li></ul>`,
  10: R`<h2>Must-know</h2><ul><li>Dutch ≡ first-price. English ≈ second-price.</li><li>Second-price: bid your value (weakly dominant).</li><li>First-price, uniform values: $\frac{N-1}Nv$. All-pay: $\frac{N-1}Nv^N$.</li><li>Expected revenue in all of them: $\frac{N-1}{N+1}$.</li><li>k-th smallest of N uniform draws: $\frac k{N+1}$.</li><li>Reserve: $\frac{1+v_0}2$, whatever N is.</li><li>Common value: winning is bad news.</li></ul><h2>PYQ pattern</h2><ul><li>Pair “optimal bid / expected revenue” in 8 of 10 papers: five bidders, 0.75 → 0.6, revenue 2/3; six bidders → 5/7.</li><li>Order statistics for 2 marks in 6 of 10.</li><li>2026 T2: second-price auction with concrete values and only a few allowed bids.</li></ul><h2>Last look</h2><ul><li>Count the bidders. Including you.</li></ul>`,
  11: R`<h2>Must-know</h2><ul><li>$v(S)$ = what $S$ achieves alone. Trading group: full worth, not the gain.</li><li>Four axioms: efficiency, symmetry, null player, additivity. Exactly one rule satisfies them.</li><li>Shapley = average contribution over all orders. Three players: divide by 6.</li><li>Splitting a game: add coalition by coalition.</li><li>Power index: how often is a player pivotal? Weights deceive.</li></ul><h2>PYQ pattern</h2><ul><li>The biggest week: about 10 of 45 marks per paper.</li><li>Shapley table with three players (3–6 marks), splitting pictures, coalition function of a market, null and symmetric players.</li><li>2025 T3: the whole coalition function of $[61;40,40,30,10]$ in many 0.2-mark items. Index as $\frac1{s_i}$.</li></ul><h2>Last look</h2><ul><li>Do the values add up to $v(N)$? Then hand it in.</li></ul>`,
  12: R`<h2>Must-know</h2><ul><li>Partnership: each group claims what is still left to it, splits equally, subtract from all larger groups. = Shapley.</li><li>Cable: every piece is paid equally by all who need it.</li><li>Core: no group can do better alone. Can be empty. Shapley need not lie in it.</li><li>Contested garment: concede first, then split the rest.</li><li>VCG: pay the harm to everybody below. GSP: next bid × clicks, not truthful.</li></ul><h2>PYQ pattern</h2><ul><li>Cable network: <b>all ten</b> papers, 3–6 marks. Since 2025 T3 six customers.</li><li>Contested garment: 8 of 10, always 2 marks.</li><li>Ad slots: 6 of 10, always 40, 15, 5.</li><li>Partnership: 3 of 10, but 6 marks.</li></ul><h2>Last look</h2><ul><li>Three free checks: cable shares = total cost; partnership = $v(N)$; garment = estate.</li></ul>`
});
const INTEL_ET = R`<h2>End term · What the ten supplied papers show</h2><p class="small muted">2024 T2, 2024 T3, 2025 T2, 2025 T3, 2026 T2, forenoon and afternoon. Every paper: 45 marks, 35–52 items. The counts describe the past. They do not guarantee the next paper.</p>
<table class="t"><tr><th>Family</th><th>Week</th><th>Papers</th><th>Marks each time</th></tr>
<tr><td><a href="#/c/cost-share">Cable network cost sharing</a></td><td>12</td><td><b>10 / 10</b></td><td>3–6</td></tr>
<tr><td><a href="#/c/bankruptcy">Contested garment</a></td><td>12</td><td>8 / 10</td><td>2</td></tr>
<tr><td><a href="#/c/fpsb-n">First-price bid + expected revenue</a></td><td>10</td><td>8 / 10</td><td>2</td></tr>
<tr><td><a href="#/c/bayes">Bayes: spam or machines</a></td><td>6</td><td>9 / 10</td><td>2–4</td></tr>
<tr><td><a href="#/c/shapley">Shapley table, three players</a></td><td>11</td><td>6 / 10</td><td>3–6</td></tr>
<tr><td><a href="#/c/power-index">Weighted majority / power index</a></td><td>11</td><td>7 / 10</td><td>up to 9</td></tr>
<tr><td><a href="#/c/net-demand">Network-good demand</a></td><td>9</td><td>6 / 10</td><td>6–8</td></tr>
<tr><td><a href="#/c/indifference">Market entry, 3 firms</a></td><td>2–3</td><td>6 / 10</td><td>4–5</td></tr>
<tr><td><a href="#/c/vcg">Ad slots, VCG</a></td><td>12</td><td>6 / 10</td><td>3 or 6</td></tr>
<tr><td><a href="#/c/rev-equiv">Order statistics</a></td><td>10</td><td>6 / 10</td><td>2</td></tr>
<tr><td><a href="#/c/gale-shapley">Gale–Shapley 4×4</a></td><td>7</td><td>4 / 10</td><td>4</td></tr>
<tr><td><a href="#/c/shapley-add">Splitting a game</a></td><td>11</td><td>4 / 10</td><td>3–7</td></tr>
<tr><td><a href="#/c/partnership">Dissolving a partnership</a></td><td>12</td><td>3 / 10</td><td>6</td></tr>
<tr><td><a href="#/c/language">Language learning</a></td><td>9</td><td>2 / 10 (both 2026 T2)</td><td>8 and 12</td></tr></table>
<ul><li><b>Two thirds of the marks come from Weeks 9–12</b>, one third from Weeks 1–8. Weeks 11 and 12 alone carry more than 40%.</li><li><b>The newest papers differ.</b> 2025 T3 changed the numbers and the utility function. 2026 T2 brought language groups, a second-price auction with few allowed bids, a vote drawn as a tree, and new numbers everywhere.</li><li><b>Quiz questions come back.</b> The Bertrand pair and the spam pair appear in quizzes and end terms, sometimes word for word.</li><li><b>Small changes, opposite answers.</b> “&gt; 5” in the forenoon, “&lt; 5” in the afternoon. “Can be wrong” became “can never be wrong”. In the September 2026 quiz Cooperate was the dominant action.</li></ul>
<h3>Order of work, if time is short</h3><ol><li>Cable network, contested garment, first-price pair, Bayes. Four short methods, nearly every paper.</li><li>Shapley table, dividends, power index, coalition functions.</li><li>Network demand and language groups.</li><li>VCG, order statistics, entry game, Gale–Shapley.</li><li>Then complete papers against the clock, starting with 2026 T2.</li></ol>`;
const NPYQ = QUESTIONS.filter(q => q.src === 'PYQ').length;
const SOURCES_HTML = R`<h2>Inventory and processing status</h2><table class="t"><tr><th>Resource</th><th>Type / priority</th><th>Status</th></tr>
<tr><td>q1 pyqs/ms4023_2024T2, 2024T3, 2025T2, 2025T3, 2026T2 (Quiz 1 papers) + quiz 1 sep 2026 (2026 T3, mapped as PYQs P26T3-2 … 18)</td><td>Course material — highest priority</td><td>Fully processed. Text layer extracted; image-only stems/tables/keys read from rendered pages. ${NPYQ} game-theory items mapped. Non–game-theory sections in the same PDFs (Managerial Economics, Market Research) excluded.</td></tr>
<tr><td>quiz 2 lecture notes and pyqs/ms4023_2024T2, 2024T3, 2025T2, 2025T3, 2026T2 (Quiz 2 papers)</td><td>Course material — highest priority</td><td>Game-theory section fully processed (Weeks 5–8). Image-only tables and fraction options read from rendered pages. Every key re-derived; matching and cascade keys are recomputed by code at load and the page refuses to load on a mismatch.</td></tr>
<tr><td>end term pyqs/ (2024 T2, 2024 T3, 2025 T2, 2025 T3, 2026 T2; forenoon and afternoon)</td><td>Course material — highest priority</td><td>Game-theory sections fully processed, 45 of 45 marks in each of the ten papers. Computable keys are recomputed at load; a mismatch stops the page.</td></tr>
<tr><td>Quiz 2, September 2026 term (2026 T3)</td><td>Latest Quiz 2 paper</td><td>Fully mapped, 33 items, with harder variations.</td></tr>
<tr><td>Week 9–12 lecture notes (.md, combined PDF)</td><td>Lecture notes</td><td>Processed; every example recomputed. The combined PDF orders the weeks differently; the dashboard follows the notes.</td></tr>
<tr><td>Week 5–7 lecture notes (.docx), Week 8 lecture notes (.md)</td><td>Lecture notes</td><td>Processed; examples reused after independent verification.</td></tr>
<tr><td>quiz 1 sep 2026 new pattern and difficulty.pdf</td><td>Latest Quiz 1 paper</td><td>Analysed for the pattern change (Examination intelligence §I) and fully mapped: 17 items as paper “2026 T3”, each with a harder variation.</td></tr>
<tr><td>Book2_Quiz2_Preparation_Guide.pdf</td><td>Personal guide</td><td>Present in the folder; not used as a source of keys.</td></tr>
<tr><td>gt quiz 1.pdf (personal Quiz-1 preparation guide, 70 pp.)</td><td>Personal notes</td><td>Processed; used for topic emphasis and cross-checks. Its annuity / production-theory items belong to Managerial Economics and are excluded.</td></tr>
<tr><td>NotebookLM lecture notes — Weeks 1, 3, 4 (.docx), Week 2 (.md)</td><td>Lecture notes (cross-checked, lower priority)</td><td>Processed; examples reused only after independent verification. Disagreements listed below.</td></tr>
<tr><td>Dixit, Skeath & Reiley, <i>Games of Strategy</i> (Ch. 2–5, 7)</td><td>Prescribed textbook</td><td>Used for definitions, classic games, continuous games and mixed strategies. Chapter references are given at chapter level only (no page numbers cited).</td></tr>
<tr><td>Gura & Maschler, <i>Insights into Game Theory</i></td><td>Supplementary</td><td>Cooperative / matching material — outside Quiz-1 scope except coalition basics.</td></tr>
<tr><td>Zip: Quiz1_PYP(_GAs).pdf</td><td>Duplicates of 2024 T2 + annotated graded assignments</td><td>OCR’d; assignment items reused and labelled ASSIGNMENT. Where the scan was illegible, answers are marked as independently derived.</td></tr>
<tr><td>Zip: Week1_withGA, week2_Notes_GAs_annotated, week4Notes, GT_Rev_Q1, subjective assignments</td><td>Scanned notes / assignments</td><td>OCR’d (Tesseract); hand-written annotations partly illegible. Used for coverage only where legible.</td></tr>
<tr><td>Zip: Assignment_1/2_IITGN (CS-329)</td><td>Different course</td><td>Out of scope — not used.</td></tr>
<tr><td>Zip: Narahari, <i>Game Theory and Mechanism Design</i>; <i>Algorithmic Game Theory</i></td><td>Supplementary texts</td><td>Consulted for standard definitions only.</td></tr></table>
<p class="small">Source hierarchy applied: course materials (papers, assignments) &gt; personal notes &gt; textbook &gt; NotebookLM notes &gt; general knowledge. No page numbers or timestamps are cited unless present in the sources.</p>`;

const DISCREPANCIES_HTML = R`<h2>Discrepancies found while cross-checking</h2><table class="t"><tr><th>Where</th><th>Issue</th><th>Resolution used here</th></tr>
<tr><td>NotebookLM W1 vs W2 (Braess)</td><td>W1 uses a 1-minute bridge (→ 81 min); W2 a zero-cost bridge (→ 80 min); segment labels differ.</td><td>Both share the 65-minute baseline; dashboard uses the zero-cost version and notes the variant. Quiz PYQs use a different network (4 drivers) — always use the question’s data.</td></tr>
<tr><td>NotebookLM W2 IESDS 3×3 example</td><td>Claims column C is <em>strictly</em> dominated by L, but they tie (0 = 0) against D.</td><td>Only weak dominance; the game is not solvable by strict dominance with those numbers.</td></tr>
<tr><td>NotebookLM W2 PD condition</td><td>Stated as “c &gt; a &gt; d &gt; b” in one place and “b &gt; a &gt; d &gt; c” in the derivation (labels inconsistent); “Weekly dominated” typo; Cournot diagram intercepts muddled.</td><td>Standard $T&gt;R&gt;P&gt;S$ used; Cournot derived afresh.</td></tr>
<tr><td>NotebookLM W3 War Game</td><td>After deleting weakly dominated C, omits that (D, C) is also a pure NE of the 2×2 residual (P2 indifferent 4 = 4).</td><td>Both (M, R) and (D, C) reported.</td></tr>
<tr><td>NotebookLM W3 support rule</td><td>States a mixture can never strictly dominate an action in its own support.</td><td>Correct version: it cannot dominate <em>all</em> actions in its support at once (it can dominate one if another support action dominates it).</td></tr>
<tr><td>NotebookLM W4 Example 12</td><td>Lists (dy, b) as an NE — P1 would deviate to Uy (3 &gt; 2).</td><td>NE: (Uy, b), (Dx, a), (Dy, a); SPE: (Dx, a), (Uy, b).</td></tr>
<tr><td>NotebookLM metadata</td><td>Faculty name appears as “Vikramaditya Data” — likely an extraction error.</td><td>Not used.</td></tr>
<tr><td>Personal guide</td><td>Contains Managerial-Economics items (annuities, production) labelled as Game Theory.</td><td>Excluded.</td></tr>
<tr><td>Quiz key convention (auction)</td><td>The “no strictly dominated strategy” player’s bid 0 is strictly dominated by a <em>mixed</em> strategy.</td><td>Key follows pure-strategy domination; nuance explained in each solution.</td></tr>
<tr><td>2025 T3 file</td><td>Page cut off: Q107 options missing, Q108 absent.</td><td>Q107 included with options reconstructed from identical items and marked “derived”; Q108 not included.</td></tr>
<tr><td>End term 2024 T2 AN Q421–423, 2024 T3 FN Q355–357, AN Q367–369 (Shapley table)</td><td>The papers print v(1,3) = 12 and give the key 11, 14, 23.</td><td>With the printed numbers the value is (9, 18, 21). The key is exactly right for v(1,3) = 24: a misprint repeated in three papers. Marked disputed, both tables shown.</td></tr>
<tr><td>End term 2025 T3 FN/AN Q9 (network demand)</td><td>Key a + kvm(1 + m) with m = 1 − n.</td><td>Correct is a + kvm(1 − m), which is not offered. Marked disputed.</td></tr>
<tr><td>Exit game: 2025 T3 Q43 against 2026 T2 AN Q21</td><td>Same structure, but one key says T is weakly dominated, the other None.</td><td>T is weakly dominated by ½E + ½N. “None” holds only for pure strategies. Both marked disputed.</td></tr>
<tr><td>End term 2025 T3 Q45 (unique mixed equilibrium)</td><td>Key: True.</td><td>True among symmetric equilibria. An asymmetric one exists too: (0, ⅔, ⅓) against (⅓, 0, ⅔).</td></tr>
<tr><td>Campaign game, δ ≤ 1/5</td><td>At exactly 1/5 the agreement can still be supported.</td><td>Strictly δ &lt; 1/5; the key is the closest option.</td></tr>
<tr><td>End term 2025 T2, P(A | defective)</td><td>Accepted range ends at 0.405; the exact value is 0.4054.</td><td>Type 0.405.</td></tr>
<tr><td>Week 12 notes, partnership example</td><td>(39, 27, 24).</td><td>(41, 29, 20), confirmed by all six arrival orders.</td></tr>
<tr><td>Week 12 notes, cable example 6/18/12/24</td><td>(11, 14, 35).</td><td>(20, 8, 32) when customer 3 is connected through customer 2.</td></tr>
<tr><td>Week 12 notes, seven treasure hunters</td><td>v(N) = 3 with an empty core.</td><td>With v(N) = 3 equal shares are stable. The core is empty for v(N) = 1.</td></tr>
<tr><td>Week 9 notes, tipping</td><td>Welfare is said to rise with every extra user (W′ &gt; 0 everywhere).</td><td>W′(0) = a − c &lt; 0: it first dips, then rises. The conclusion still holds.</td></tr></table>`;

const QA_HTML = R`<h2>Implemented</h2><ul><li>Single self-contained HTML file; all CSS/JS embedded; no backend. Progress persists in <code>localStorage</code> (key <code>gtdash.v1</code>); reset with confirmation.</li><li>${CONCEPTS.length} concepts, each with the 10-part framework (intuition, why it matters, formal definition, mathematics, three graded worked examples, visual where meaningful, connections, misconceptions, exam perspective, interactive checkpoint).</li><li>${NPYQ} PYQ items mapped under their concepts with original wording, type, marks, key status, step-by-step solution, per-option analysis, traps and a labelled variation; searchable repository with week / concept / difficulty / category / paper filters.</li><li>Question engine: MCQ, MSQ, numeric (fractions accepted, tolerance), self-graded short answer; answers hidden until submission; retry.</li><li>Mocks (per week, cumulative, weighted end term, complete past papers), configurable count/difficulty/pool; score, solutions, topic performance, weaknesses and recommendations after submission.</li><li>Error notebook, Leitner spaced repetition (boxes due after 0, 0, 1, 3, 7, 15 days), revision mode, flashcards, glossary, formula and comparison handbooks, worked-problem library, weekly revision sheets, exam intelligence computed live.</li><li>Light/dark themes; responsive layout; MathJax 3 with a visible fallback notice if it cannot load (raw TeX remains readable).</li></ul>
<h2>Limitations (stated explicitly)</h2><ul><li>MathJax and Google Fonts load from CDNs; offline, formulas show as raw TeX and system fonts are used.</li><li>Mocks sample items one by one, round-robin across concepts; comprehension blocks stay together only in the “complete past paper” mode (each item shows its shared passage).</li><li>Short-answer items are self-assessed (no automatic grading of free text).</li><li>Error-notebook entries for MCQs infer the misconception from the chosen option’s explanation; they cannot read your reasoning.</li><li>Textbook references are chapter-level; no page numbers are cited.</li><li>Some PYQ stems were images; transcriptions are faithful but may differ in typography from the original.</li><li>2025 T3 Q108 is absent from the supplied file and is not included.</li></ul>`;
