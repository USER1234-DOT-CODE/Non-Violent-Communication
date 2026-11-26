# Gamification and Habit Formation in Learning Apps

Research date: 2026-11-26. Sources are dated where the date is known. Most Duolingo figures come from 2017 to 2020 company blog posts and are old relative to the 2026 date. Figures are relative lifts unless noted. Where a claim rests only on a search snippet or a secondary blog, that is stated. Items I could not verify are in Gaps.

## 1. How streaks, freezes, XP, leagues, goals, hearts/energy, badges and quests affect retention

### Takeaway
The best public evidence is Duolingo's own A/B results on streak design: a streak wager, a weekend amulet, and separating the streak from the daily goal. Each reported a retention lift of roughly 1 to 14 percent, relative. Almost all of it is company-reported with no sample sizes or confidence intervals. Streak Freeze retention numbers were not found in any source I could open.

### Cited Findings
- Streak Wager A/B test (Duolingo growth, Kai Herng Loh, 2017-05-10): an end-of-lesson store item let learners spend in-game currency to bet on keeping their streak for 7 more days, with double the investment returned on success. Wager-offered learners returned more often and completed more lessons. Retention improved significantly at Day 1, Day 7 and Day 14; Day-7 retention rose +14%, the largest gain. The article gives no figures for Day 1, Day 14 or lessons completed. — [Duolingo blog, "how streaks keep Duolingo learners committed"](https://blog.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals) (redirected from making.duolingo.com; fetched via redirect)
- Weekend Amulet A/B test (same 2017 post): a Friday-equipped item preserved the streak through the weekend without activity. Targeted because DAU fell 5 to 10 percent on weekends versus midweek peaks. Amulet-offered learners were 4% more likely to return a week later and 5% less likely to lose their streak. — [Duolingo blog, same post](https://blog.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals)
- Streak vs. daily goal A/B test (Anton Yu, Duolingo, 2020-11-19): separating the streak from the daily goal produced Day-14 retention +3.3%, overall daily active learners +1%, and share of daily learners on a streak +10.5% within 20 days. New learners' streak share rose 19%. Results are relative. — [Duolingo blog, "Improving the streak"](https://blog.duolingo.com/improving-the-streak)
- Same post, correlational: learners who reached a 7-day streak were "2.4 times more likely" to use Duolingo the next day than those without one. This is not causal. Streak work raised the share of 7+ day streak learners by "over 40%." By 2020, "just over half" of daily learners had a 7+ day streak, up from about a third a year earlier. — [Duolingo blog, "Improving the streak"](https://blog.duolingo.com/improving-the-streak)
- Lenny's Newsletter interview with a Duolingo retention PM (undated in the fetched text; podcast about 600+ streak-related experiments): a copy change from "continue" to "commit to my goal" "significantly increased retention" (no figure). An opt-out choice of streak duration "gave users a sense of ownership and significantly increased retention" (no figure). Retention is "most fragile in the first seven days." — [Lenny's Newsletter, "Behind the product: Duolingo streaks"](https://www.lennysnewsletter.com/p/behind-the-product-duolingo-streaks)
- Streak Freeze: the Lenny's episode has a chapter titled "Developing the Streak Freeze feature" with no retention claim. The Duolingo "Improving the streak" post does not mention Streak Freeze. A search snippet said Duolingo let users equip up to two Freezes, but I could not confirm this in the fetched text. — [Duolingo blog, "Improving the streak"](https://blog.duolingo.com/improving-the-streak); search snippet only
- Leaderboards and XP rebalancing (Duolingo blog "Time spent learning well", undated, probably 2023 or later): a partial XP rebalancing for leaderboards added about +1.1M minutes/day; full rebalancing added about +1.8M minutes/day. — [Duolingo blog, "Time spent learning well"](https://blog.duolingo.com/time-spent-learning-well)
- Hearts to Energy (Duolingo, 2025): Energy testing began July 3, 2025, per a fan wiki (secondary). Duolingo says "our data shows it helps more learners complete lessons" (quoted in the wiki; primary blog not fetched). On the Q2 2025 earnings call, DAU growth was about 40% year over year, down from about 60% in each of the two prior Q2 periods and at the low end of guidance. The call attributed this mainly to a shift in user behavior. A secondary summary says more than half of iOS DAU had moved to energy pacing by Q2 2025. That summary does not show energy caused the slowdown. Petitions to restore hearts and public quitting accounts exist (anecdotal). — [Duolingo wiki, Energy](https://duolingo.fandom.com/wiki/Energy); [Fool.com transcript, Q2 2025 call](https://fool.com/earnings/call-transcripts/2025/08/06/duolingo-duol-q2-2025-earnings-call-transcript); [change.org petition](https://www.change.org/p/restore-the-hearts-feature-in-duolingo-and-remove-energy)
- Practitioner framing (Yu-kai Chou, Octalysis, a gamification consultant who sells analysis work): long streaks shift the emotional driver from accomplishment to loss avoidance, most strongly for long streaks; recovery items should be earned, not sold. — [Yu-kai Chou, "Streak design, gamification, motivation, burnout"](https://yukaichou.com/gamification-analysis/streak-design-gamification-motivation-burnout/); [recovery-first streak design](https://yukaichou.com/gamification-analysis/recovery-first-streak-design/). Opinion, not evidence.
- Smashing Magazine (2026-02) and UX Magazine articles describe streak mechanics as loss-aversion driven, with anxiety as a known side effect. These are design commentary, not experiments. — [Smashing Magazine, "Designing a streak system"](https://smashingmagazine.com/2026/02/designing-streak-system-ux-psychology/); [UX Magazine, "The psychology of hot streak game design"](https://uxmag.com/articles/the-psychology-of-hot-streak-game-design)

### Inferences
- Duolingo's published streak tests show the strongest effects from forgiveness and commitment mechanics (wager, amulet, user-chosen duration), not from the streak counter itself. The one clearly positive streak-framing lift is "commit to my goal" copy.
- The company keeps its own numbers private for most mechanics (including Streak Freeze, leagues and hearts). Public evidence is therefore biased toward experiments that look good in a blog.
- Energy (2025) shows that changing a punishment mechanic can be tested by the company, and the DAU slowdown in the same year is not isolated by any public experiment.

### Gaps
- No public retention figures for Streak Freeze or Streak Repair. Search returned none, and the Duolingo blog I opened does not mention Freeze. Next step: search Duolingo "streak freeze" posts or Duolingo investor letters for 2021-2025.
- No public, isolated leaderboard A/B result with retention. The 2018 leaderboard test cited in a search snippet is unverified.
- No A/B data on badges or quests found for Duolingo, Khan, Brilliant, Headspace, Mimo or Elevate.
- No controlled result for hearts/energy on DAU. The 2025 DAU slowdown has no isolated cause in public sources.

## 2. Evidence that these mechanics improve learning, not only engagement; when they create anxiety, shallow XP-farming or burnout

### Takeaway
The best meta-analysis (Sailer and Hommer, 2020) finds small positive effects on cognitive, motivational and behavioral outcomes. Its cognitive effect holds only in high-rigor studies, and its motivational and behavioral effects are less stable. Duolingo's own evidence links lesson volume to learning gains, but the study it cites is not verified. Qualitative and survey evidence describes misuse, anxiety and shallow engagement, but no controlled study.

### Cited Findings
- Sailer and Hommer (2020), Educational Psychology Review, 32(1), 77-112 (DOI 10.1007/s10648-019-09498-w). Random-effects results: cognitive g = .49 (k = 19, N = 1686); motivational g = .36 (k = 16, N = 2246). The cognitive effect held in a subset of methodologically rigorous studies; motivational and behavioral effects were less stable. Game fiction and social interaction moderated behavioral outcomes; combined competition and collaboration was particularly effective. The authors call the work a stopgap, with too few studies for some gamification types. — [Authors' summary blog](https://gamification-research.org/2019/08/does-gamification-of-learning-work/); [bib record with effect sizes](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_journals_2273607100); [Augsburg repository record](https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/index/index/docId/109056). Springer full text was not accessible (login redirect), so the numbers come from secondary records.
- A separate r = .31 (95% CI [0.11, 0.47]) figure appears in search results. I could not confirm that it comes from Sailer and Hommer, so I do not attribute it to them.
- Duolingo "Time spent learning well" (undated): the company argues time spent is a proxy for learning and says that "the number of completed lessons was the strongest predictor of learning gains" in an independent study by Northern Arizona University and East Carolina University. The citation is not confirmed (no journal, year or sample in the blog). The blog concedes that its Efficacy Lab studies are too slow for daily A/B tests and that TSLW "does not directly show" outcomes. It recommends at least 15 minutes/day; the target was set by engagement and expert judgment, not an outcome study. Shorter sessions hurt TSLW. — [Duolingo blog, "Time spent learning well"](https://blog.duolingo.com/time-spent-learning-well)
- Duolingo Efficacy research framework and results posts exist (search results, not fetched): [results of Duolingo efficacy studies](https://blog.duolingo.com/results-duolingo-efficacy-studies). Not reviewed.
- Misuse: "When Gamification Spoils Your Learning" (arXiv 2203.16175, a qualitative case study of a language-learning app) is the most direct study of gamification misuse. The PDF could not be read by my tool (binary return). Its title alone supports that misuse is documented in this app category. Details not verified. — [arXiv 2203.16175](https://arxiv.org/pdf/2203.16175)
- A Utrecht student thesis (search snippet, not fetched) reports qualitative analysis of about 23,000 Reddit comments, concluding gamification can foster engagement but also create pressure that harms users. Unverified details; treat as qualitative, not evidence of causation.
- "Streak creep" (The Decision Lab commentary, undated): describes streak mechanics backfiring when over-applied. Commentary, not a study. — [The Decision Lab, "Streak creep"](https://thedecisionlab.com/insights/consumer-insights/streak-creep-the-perils-of-too-much-gamification)
- Chou (practitioner) cites a 2023 Silverman and Barasch study claiming broken long streaks depress engagement below baseline. Not verified.
- A 2026 Northwestern working paper, "Streaks to Success? The Effects of Highlighting Streaks on Student Effort and Learning," studies streak highlighting among 4th to 6th graders in Peru on an online math platform. The snippet gives no findings, so no result is reported here. — [Northwestern IPR WP-26-05 (PDF)](https://www.ipr.northwestern.edu/documents/working-papers/2026/wp-26-05.pdf). This is the most relevant recent causal study for kids; the full text needs to be read.
- An LMU economics paper randomly assigned different lesson counts on an online language platform to test returns to effort. Findings not reviewed. — [LMU, "Returns to Effort"](https://digitalcommons.lmu.edu/econ_fac/69)

### Inferences
- The best-supported claim is that gamification has small positive effects on learning, mainly where it is designed well and studied rigorously. Engagement effects are larger in company data than in peer-reviewed data.
- Lesson completion is plausibly linked to learning when content is new, but Duolingo's own argument that completion predicts learning would make XP farming a real risk. Completion can be gamed (short sessions, repeated easy lessons), and Duolingo's TSLW design tries to weight new-content lessons more heavily to address this.
- Anxiety risk concentrates in loss-based mechanics (streak loss, lost hearts, leaderboard demotion). Burnout and misuse are documented in qualitative work and community complaints, not measured.

### Gaps
- No controlled study shows streaks or leagues raise learning outcomes (not just activity) in a language app.
- The NAU/ECU study cited by Duolingo is unverified (no authors or journal found).
- Full texts of the arXiv misuse study, the Utrecht thesis and the Northwestern paper were not accessible to me; findings are described only from abstracts or titles.
- No reliable evidence on burnout rates tied to specific mechanics.

## 3. Making mechanics forgiving or humane

### Takeaway
Duolingo's most-tested humane mechanics are the weekend amulet, streak freeze (no published numbers found), user-chosen streak duration and an earned or non-punitive wager. Their public results show that forgiveness, not punishment, is what keeps learners returning, though the numbers are small and self-reported.

### Cited Findings
- Weekend Amulet: +4% return-after-one-week, -5% streak-loss (2017). — [Duolingo blog](https://blog.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals)
- Streak duration opt-out "gave users a sense of ownership and significantly increased retention" (Lenny's, no figure). — [Lenny's Newsletter](https://www.lennysnewsletter.com/p/behind-the-product-duolingo-streaks)
- Chou recommends streak shields "earned, never purchased," arguing that inventory alone reduces anxiety, and criticizes selling streak protection as "monetizing streak anxiety." Practitioner opinion. — [Yu-kai Chou, recovery-first streak design](https://yukaichou.com/gamification-analysis/recovery-first-streak-design/)
- Duolingo's Energy system is presented by the company as "more balanced"; the public backlash suggests the change was not received as humane by all users. — [Duolingo wiki](https://duolingo.fandom.com/wiki/Energy)

### Inferences
- Forgiveness mechanics (amulets, shields, opt-outs) are the lowest-risk option and have the clearest company evidence.
- Charging for forgiveness is high-risk for trust. This is opinion, not measured.

### Gaps
- No published data on Duolingo Streak Freeze or weekend-amulet effects after 2017.
- No independent study on whether shields reduce anxiety in learners.

## 4. Mascots, celebrations, sound and notifications (Duo, push experiments)

### Takeaway
Duolingo runs many notification and character experiments, but almost none of the published results are quantified. The best-documented mechanism is a bandit system that picks notification timing and copy, with lesson completion as the payoff. Duo's role in tests is reported qualitatively.

### Cited Findings
- Duolingo's bandit notifications: the bandit's "payout" is a learner completing a lesson, and spacing between repeated notifications follows the same forgetting curve the company uses to model word learning (per Duolingo's blog as summarized in search; primary post not opened). — [Vicki Boykis, "Duo, the Push, and the Bandits" (2022, third-party)](https://vicki.substack.com/p/duo-the-push-and-the-bandits); [Duolingo blog](https://blog.duolingo.com/improving-duolingo-one-experiment-at-a-time) (not fetched)
- Notification copy: the growth lead tested notification copy from humorous to more imperative wording and tested using Duo and making Duo cute and personalized (per a First Round Review interview; not fetched). — [First Round Review, Duolingo A/B testing tenets](https://review.firstround.com/the-tenets-of-a-b-testing-from-duolingos-master-growth-hacker)
- Scale: Duolingo says it often has a few hundred experiments running at once; Lenny's cites 600+ experiments. — [Lenny's Newsletter](https://www.lennysnewsletter.com/p/behind-the-product-duolingo-streaks)
- Super Bowl push campaign: a QCon London talk described three rounds of push delivery, starting with 1 million users to validate the pipeline at scale (per InfoQ; not fetched). — [InfoQ, QCon London](https://www.infoq.com/news/2024/04/qcon-london-duolingo-super-bowl/)
- Character and brand: a Duolingo post on Duo as "the AI behind the meme" and LBB coverage of Duolingo's experience design describe mascot-driven marketing; no retention numbers in the sources I saw. — [Duolingo blog, "Hi, it's Duo"](https://blog.duolingo.com/hi-its-duo-the-ai-behind-the-meme/)

### Inferences
- Notification effects are largely optimized for lesson completion, which raises the risk of pressure or guilt copy. The public record does not show which copy styles were kept.
- Mascot effects are likely strongest for acquisition and brand, not proven for habit retention.

### Gaps
- No public A/B numbers for Duo characters, sound, or celebration animations.
- The Duolingo bandit engineering post and Efficacy Lab results were not opened; findings are from summaries.

## 5. Self-determination theory (autonomy, competence, relatedness) in learning apps

### Takeaway
SDT is the most common framework in gamified-learning research, and the findings are mixed. Autonomy-supportive designs (user-chosen goals, opt-outs) fit Duolingo's best-tested changes. Competence-based feedback and relatedness (social features) show the most positive effects, but leaderboard results are contradictory.

### Cited Findings
- A 2022 review concluded that gamification designed around SDT can raise learner motivation (search summary, not fetched). — [Springer, s11528-024-00968-9 and related](https://link.springer.com/article/10.1007/s11528-024-00968-9) (the 2024 article is listed in results; abstract not read)
- A language-learning-app study says gamification "promotes" autonomy, competence and relatedness, but this is a theoretical prediction, not a measured finding. — [Investigating the influence of gamification on motivation and learning outcomes in online language learning (PMC11163042)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11163042/) (abstract only)
- Leaderboard math practice: contradictory outcomes across leaderboard studies, with competence, autonomy and relatedness each tested against enjoyment (search summary). — [Gamification and leaderboard study, par.nsf.gov 10591267](https://par.nsf.gov/servlets/purl/10591267) (abstract only)
- Language-app survey (n = 85): lack of time and motivation were the main reasons users stopped; the authors say the effect of reward systems on long-term retention "is still not clear." — [Motivation in language learning and fitness apps (AAU)](https://projekter.aau.dk/projekter/files/334482387/Motivation_in_language_learning_and_fitness_apps.pdf) (abstract/summary only)
- Critique: SDT has mostly been applied superficially in gamification research (search summary of an SDT-focused paper). — [Springer, s11423-023-10337-7](https://link.springer.com/10.1007/s11423-023-10337-7)

### Inferences
- The strongest SDT-consistent evidence in this set is Duolingo's own choice-based changes (streak duration opt-out, commitment copy). These support autonomy but lack published figures.
- Leaderboards map to relatedness and competence but can undermine autonomy if they push users to compete rather than learn.

### Gaps
- Most SDT studies are small, cross-sectional or self-reported; I did not verify effect sizes.
- No SDT-based A/B test from a learning app with published numbers.

## 6. Other apps (Khan Academy, Brilliant, Headspace, Mimo, Elevate)

### Takeaway
Little public evidence exists for these apps' streak or gamification effects. Khan Academy has conflicting public statements about its streak feature. Nothing on Brilliant, Headspace, Mimo or Elevate was found in usable form.

### Cited Findings
- Khan Academy blog, "Keeping your streak alive: insights + tips from the last 6 months": describes streak tracking as a motivational tool and cites internal research, without figures in the snippet I saw. — [Khan Academy blog](https://blog.khanacademy.org/keeping-your-streak-alive-insights-tips-from-the-last-6-months/) (not fetched)
- The Northwestern WP-26-05 paper states that Khan retired its streak feature over worries about motivation. This conflicts with the Khan blog post above. I could not resolve which is current. — [Northwestern IPR WP-26-05](https://www.ipr.northwestern.edu/documents/working-papers/2026/wp-26-05.pdf)
- A Journal of Consumer Research summary (as quoted in search) says users who break a streak are more likely to stop using the platform, and that knowing a streak can be repaired lowers motivation to keep it. Not verified against the original paper.
- Headspace: a ustwo critique argues wellness apps "hack" rather than help habits. Opinion. — [ustwo, "Time to dispel the habit myth"](https://ustwo.com/blog/time-to-dispel-the-habit-myth-wellness-apps-are-not-helping-you-but-hacking-you/). A secondhand claim about a mental-health app found no significant depression-symptom improvement over a non-gamified version; not verified.
- Yu-kai Chou's education-gamification listings name Brilliant, Mimo and Elevate, but these are vendor-style listicles, not evidence. — [Yu-kai Chou, best gamification education apps](https://yukaichou.com/gamification-examples/10-best-gamification-education-apps/)

### Inferences
- Streak-based retention claims are mostly Duolingo-specific. Other apps' designs cannot be assumed to have the same effects.

### Gaps
- No public retention or DAU data for Khan Academy, Brilliant, Headspace, Mimo or Elevate.
- The Khan streak status conflict needs checking against Khan's current product.
- Headspace habit and streak research was not found in peer-reviewed form.
- Mimo and Elevate: nothing found.

## Implications for a nonviolent-communication learning app for kids and adults

- Use forgiveness mechanics as the default: weekend or rest-day protection and user-chosen streak length have the clearest public results (Duolingo amulet: +4% return, -5% streak loss; opt-out "significantly increased retention," no figure). Avoid streak-loss penalties, especially for kids.
- Reward reflection and practice of NVC skills (observation, feeling, need, request) rather than raw completions. Duolingo's own TSLW argument shows completion counts can be gamed by short or repetitive sessions, so score quality (for example, a rubric check or a reflection prompt) and weight new content more.
- Set a gentle daily goal but do not make it a streak trigger. Duolingo's separated streak-vs-goal test lifted Day-14 retention 3.3%, showing the two can be decoupled.
- Be cautious with leaderboards and competition for an empathy-focused app. The evidence is contradictory, and competition can undermine the cooperative spirit of NVC. If used, consider collaboration-plus-competition formats, which the meta-analysis found effective for behavioral outcomes.
- Build choice into the experience (autonomy): let learners choose scenarios, goals and reminder times. Choice-based changes are the best-supported SDT-consistent evidence in this set.
- Keep notifications warm and non-shaming. Duolingo optimizes notifications for lesson completion via bandits, and copy tests moved from humorous to imperative. For an NVC app, avoid guilt-based copy and test tone against retention and well-being rather than only clicks.
- Treat a mascot or character as a relationship and modeling device (kind, curious, non-judging) rather than a streak-guilt device. Duo's role is documented qualitatively only, so test it with kids before assuming it helps.
- Build measurement in from day one: pre-register retention and learning outcomes (for example, can a learner apply NVC in a role-play), and run a controlled test. Most public gamification evidence is company-reported with no sample sizes, and the strongest meta-analysis effect for learning is small and less stable for motivation.
- Watch for shallow-engagement and anxiety signals (skipped sessions, quit rates after streak loss, complaints) as explicit product health metrics, since the research on misuse is qualitative.
