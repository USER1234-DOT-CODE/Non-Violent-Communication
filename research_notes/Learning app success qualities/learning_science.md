# Learning Science Principles in Effective Learning Apps (for practical interpersonal skills)

Scope note: This pass used about 15 searches. I did not fetch full texts; claims below come from search snippets and secondary summaries unless marked otherwise. Search results were mostly older than late 2026 (dates given per item). Anything marked [background, unverified] is from general knowledge and was not checked against a source in this pass. Where a figure's source is a secondary page, that is noted.

---

## 1. Retrieval practice, spacing, and the core cognitive-science reviews

### Takeaway
The two highest-utility techniques in the best-known review are practice testing (retrieval) and distributed practice (spacing). Interleaving and elaborative interrogation/self-explanation are rated moderate. Rereading, highlighting, and summarization are rated low. The evidence base is the 2013 Dunlosky et al. review (year: 2013).

### Cited Findings
- Dunlosky et al. (2013) rated ten techniques. High utility: practice testing and distributed practice. Moderate: elaborative interrogation, self-explanation, interleaved practice. Low: summarization, highlighting, keyword mnemonic, imagery for text, rereading. Authors stress benefits are mainly for motivated, capable learners and that no technique is a panacea. — [Psychological Science in the Public Interest, Dunlosky et al. 2013](https://www.psychologicalscience.org/publications/journals/pspi/learning-techniques.html)
- Bjork's "desirable difficulties" (varying conditions, interleaving over blocking, spacing over massing, tests as study events) are argued to work because effortful retrieval engages the processes that support memory. — [Bjork & Bjork 2011 chapter (PDF)](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/04/EBjork_RBjork_2011.pdf)
- Restudying looks better during learning; the testing advantage typically appears only after a delay. — same source (Bjork & Kroll vocabulary review as summarized there)
- Massed practice often beats spaced practice when the test comes soon after study (short-term cost that makes spacing feel less effective to learners). Reported from a 2016 APS talk summary (year: 2016). — [APS Observer, Desirable Difficulties](https://www.psychologicalscience.org/observer/desirable-difficulties)
- Interleaving vs. blocking: a systematic review (Firth thesis, year not confirmed) reports high effect sizes that persist across designs and labs, but a null effect for brief presentations of factual information, so the benefit is not universal. — [Firth thesis, not retrieved as a URL; see Gaps]
- Distributed practice meta-analysis: Cepeda et al. (2006) pooled 839 assessments from 317 experiments, as cited in a secondary commentary. — [ATD, Just How Micro Is Microlearning](https://www.td.org/insights/just-how-micro-is-microlearning) (secondary citation; primary not retrieved)

### Inferences
- For a skill app, retrieval (recalling the right phrasing before seeing it) plus spacing across days is the best-supported core loop. Rereading an NVC definition is weak.
- Interleaving across scenario types (e.g., mixing empathy-reflection, requests vs. demands, and repair situations in one session) is plausible but should be treated as moderate-evidence.

### Gaps
- Roediger & Karpicke (2006) testing-effect primary paper was not retrieved in this pass.
- Dunlosky ratings are for academic text and facts; transfer to interpersonal behavior was not tested in that review.

---

## 2. Spaced repetition algorithms and app implementations

### Takeaway
Leitner boxes and SM-2 are the historical baselines. Duolingo's half-life regression (HLR) and the open-source FSRS are the current trainable models. Trained models beat fixed-rule schedulers on recall prediction in reported benchmarks, but the rankings depend on the dataset and metric.

### Cited Findings
- Settles & Meeder (2016, ACL) introduce HLR, which combines memory theory with trainable regression. Reported ~45% error reduction vs. several baselines in predicting recall, and the paper states it is nearly half the error of the Leitner-based approach. — [ACL 2016, P16-1174](https://preview.aclanthology.org/naacl24-info/P16-1174)
- Duolingo reports HLR gave a 12% increase in daily engagement in an operational A/B test (year: ~2016; company-reported). — [Duolingo blog, How we learn how you learn](https://blog.duolingo.com/how-we-learn-how-you-learn)
- Duolingo released HLR code and a ~13M-trace dataset on GitHub (github.com/duolingo/halflife-regression) (company-reported via search summary).
- 2026 follow-up (Ilídio et al., PMLR v339): mixed-effects HLR with random effects fed to a Random Forest, aimed at better performance and explainability. — [PMLR 2026](https://proceedings.mlr.press/v339/ilidio26a.html)
- FSRS: community benchmark (Expertium, open-source) compares algorithms on predicting recall probability; FSRS-5 is reported as the current default in recent Anki versions. A 2022 simulator comparison (older FSRS version) reported ~8% fewer daily repetitions under FSRS than Anki's SM-2 scheduler, and noted Anki retention is too high early on. — [Expertium Benchmark](https://expertium.github.io/Benchmark.html); [FSRS history, LessWrong](https://www.lesswrong.com/posts/G7fpGCi8r7nCKXsQk/the-history-of-fsrs-for-anki)
- A SuperMemo-hosted 35-algorithm comparison claims SM-17 superiority, but it uses SuperMemo's own metric, so it is not an independent test. — [Anki forum thread](https://forums.ankiweb.net/t/has-anyone-done-a-live-comparison-of-fsrs-and-sm2-as-implemented-in-anki-it-looks-like-no-so-can-anyone-help-me-set-it-up/34996.md) (contested claim)
- Birdbrain (Duolingo) estimates both exercise difficulty and learner proficiency and updates both after each answer; a wrong answer lowers the learner estimate and raises exercise difficulty. Secondary source: IEEE Spectrum. — [IEEE Spectrum, Duolingo](https://spectrum.ieee.org/duolingo); [Duolingo, Birdbrain](https://blog.duolingo.com/learning-how-to-help-you-learn-introducing-birdbrain)
- Leitner boxes and SM-2 mechanics (fixed-interval box or ease-factor rules): [background, unverified in this pass].

### Inferences
- A skill app does not need Duolingo-scale modeling. A simple trained or FSRS-style scheduler per scenario/phrasing item is feasible and well-supported for recall of phrasings. Recall of *choosing* the right response in a live situation needs scenario-based items, not flashcards alone.
- Company-reported engagement gains are not outcome evidence.

### Gaps
- No independent, peer-reviewed evaluation of FSRS vs. HLR on learning outcomes was found.
- Exact Leitner and SM-2 parameters not checked against a source.

---

## 3. Duolingo efficacy evidence (2024–2026), relevant as a cautionary benchmark

### Takeaway
Evidence is mixed. Company studies show gains; independent results are narrower and sometimes null.

### Cited Findings
- Duolingo's own efficacy page reports gains; Smith, Jiang & Peters (2024, Language Learning & Technology) found significant gains in all receptive and productive measures after ~27 hours, with 48 learners. — [Duolingo efficacy results](https://blog.duolingo.com/results-duolingo-efficacy-studies) (company summary; primary LLT paper not retrieved)
- Independent, Oct 2025, Language Learning & Technology: 337 Spanish-speaking learners of English over 16 weeks, app vs. classroom. Snippet reports only motivation (Duolingo learners slightly higher interest); proficiency results not seen. — [LLT 2025](https://www.lltjournal.org/item-detail/1221/)
- Independent, March 2026, Cambridge University Press: beginner French learners in Duolingo-only, classroom-only, and combined conditions (~60–65 per group). Full results not retrieved. — [Cambridge core reader](https://www.cambridge.org/core/product/68C0E7E296669798089C84CDC7F3BB9E/core-reader)
- Feb 2025, Frontiers in Education (Duolingo-affiliated authors): authors state there is no experimental evidence yet that the app increases self-efficacy. — [Frontiers 2025](https://www.frontiersin.org/articles/10.3389/feduc.2025.1499497/full)
- An independent Colombian study found gains in speaking, writing, reading, listening for school learners after one semester, but not for university English students. Source not retrieved as a URL. — [Gap]

### Inferences
- Even the most-studied app shows a gap between in-app gains and independent, controlled outcome evidence. Language is a much better-studied domain than interpersonal skill; expect even thinner evidence for NVC.

---

## 4. Microlearning and session length

### Takeaway
No controlled study found establishes an optimal session length. The "2–5 min segments, ~10 min session, max ~13 min" guidance comes from practitioner surveys, not learning outcomes. The stronger evidence is for spacing and retrieval across repeated short sessions.

### Cited Findings
- ATD Research practitioner poll: ideal segment ~10 min, max ~13 min; 2–5 min segments judged most effective. Opinion-based. — [ATD, Just How Micro Is Microlearning](https://www.td.org/insights/just-how-micro-is-microlearning) (year: ~2017)
- Definitions vary; a literature review cites a "no longer than 15 min" definition; academic sources say no agreed maximum (seconds to 10–15 min). — [ATD, What is Microlearning](https://www.td.org/insights/what-is-microlearning)
- Cited but unverified: "80–90% completion for microlearning vs 20–30% for long courses" appears only in a commercial blog. Treat as unverified. — [Preply blog](https://preply.com/en/blog/microlearning-vs-longer-sessions/)
- Commentary: the strongest evidence near microlearning concerns spacing and retrieval, not unit length. — [ATD](https://www.td.org/insights/just-how-micro-is-microlearning)

### Inferences
- A 3–5 minute session with 5–10 items and a spaced return schedule matches the practitioner convention and the retrieval/spacing evidence. Length should be justified by tested outcomes, which the product should measure itself (e.g., time-to-error-reduction, not completion).

### Gaps
- No peer-reviewed comparison of 3 vs. 5 vs. 10 minute sessions for skill learning was found.

---

## 5. Worked examples, elaborative feedback, desirable difficulty in practice

### Takeaway
Elaborative feedback and worked examples are supported in general, but this pass did not retrieve primary effect sizes for them. Feedback quality is the strongest finding in the communication-training literature.

### Cited Findings
- In communication-skills training for medical students, a Cochrane review reports a pooled SMD of 0.92 for overall communication skills vs. usual curricula (18 studies). Programs with personalized feedback probably improve skills more than general or no feedback. — [Cochrane CD012418](https://www.cochrane.org/CD012418) (year: 2021 update not confirmed)
- Pharmacy-education meta-analysis (9 studies): overall ES 0.611 (95% CI 0.327–0.895); larger effects with feedback and video recording. — [Ewha record](https://pure.ewha.ac.kr/en/publications/the-effect-of-communication-skills-training-on-patient-pharmacist/) (year not confirmed)
- Dunlosky (2013) rates self-explanation as moderate utility. — [Dunlosky 2013](https://www.psychologicalscience.org/publications/journals/pspi/learning-techniques.html)

### Inferences
- Feedback should be specific and tied to the behavior (e.g., "you named the feeling but not the need"), and video or self-review amplifies effects. Treat this as a design direction supported by moderate evidence.

### Gaps
- Worked-example effect sizes (Sweller and colleagues) not retrieved.

---

## 6. Interpersonal and soft-skill transfer

### Takeaway
Social-skills and communication training show moderate-to-large effects on trained behavior, smaller effects on real-world outcomes. Implementation intentions show moderate effects on behavior. Transfer outside the app is the weakest link.

### Cited Findings
- Social skills training in schizophrenia (2008, 22 RCTs, 1,521 participants): content-mastery tests d = 1.20; performance-based social/daily living skills d = 0.52; community functioning d = 0.52; negative symptoms d = 0.40; relapse d = 0.23; general symptoms d = 0.15. — [PubMed 18540742](https://pubmed.ncbi.nlm.nih.gov/18540742/)
- Adults with autism (2022 review, 5 RCTs, n = 145): large effects on social responsiveness, but authors caution moderate evidence quality may inflate effects. — [PubMed 33963965](https://pubmed.ncbi.nlm.nih.gov/33963965/)
- Adult psychiatric SST (1991): benefits in skill repertoire, maintenance over months; more effective outpatient than inpatient. No pooled ES in abstract. — [PubMed 1839539](https://pubmed.ncbi.nlm.nih.gov/1839539/)
- Oncology communication training (Barth & Lannen 2011, 13 trials): moderate effect on communication behavior, ES 0.54; effect on patient outcomes only a trend (0.13). — secondary via search summary; primary URL not retrieved.
- Role-play: a 2025 review (Xiao & Fu) found standardized patients improved self-confidence (ES 0.415) vs. role-play; other outcomes similar. Peer role-play vs. simulated patients showed no clear difference (Cochrane, SMD 0.17, very low quality). — [Frontiers 2025 (mapping to Xiao & Fu not confirmed)](https://www.frontiersin.org/journals/medicine/articles/10.3389/fmed.2025.1601116/pdf)
- Implementation intentions: Gollwitzer & Sheeran (2006), 94 studies, ~8,000 participants, d = 0.65. Later health-behavior meta-analyses are smaller: healthy eating d ≈ 0.29–0.51 (Adriaanse et al. 2011), physical activity g ≈ 0.31 (Bélanger-Gravel et al. 2013), alcohol g = 0.31 (Malaguti et al. 2020). — [Academia.edu summary of Gollwitzer & Sheeran 2006](https://www.academia.edu/55735607/Implementation_intentions_Strong_effects_of_simple_plans) (secondary; primary to verify); [NCI implementation intentions construct page](https://cancercontrol.cancer.gov/brp/research/constructs/implementation-intentions)
- Mental contrasting plus implementation intentions: g = 0.336 (Wang et al. 2021), possibly inflated by publication bias. — secondary.

### Inferences
- The most promising mechanisms for "outside the app" behavior change are implementation intentions ("When X happens, I will say Y") combined with real-world missions and reflection. Expected effect sizes in real settings are likely d ≈ 0.3–0.5, not 0.65.
- Role-play with feedback is well-supported for trained communication behavior; simulated patients add little beyond peers in the available data.

### Gaps
- Reflection/journaling effects, mission-based or "in-the-wild" practice for soft skills, and long-term maintenance (>6 months) were not searched in this pass.
- No pooled effect size found for NVC specifically.

---

## 7. Mastery learning and adaptive difficulty (zone of proximal development)

### Takeaway
Adaptive difficulty is well-supported by the Duolingo Birdbrain design rationale (too easy = boredom, too hard = frustration), but the empirical evidence is company-reported. Mastery learning evidence (Bloom 1984; Kulik et al.) is [background, unverified in this pass].

### Cited Findings
- Birdbrain sets exercise difficulty to the learner's estimated ability; A/B tests reported that right-difficulty lessons helped learning (company-reported). — [Duolingo, Birdbrain](https://blog.duolingo.com/learning-how-to-help-you-learn-introducing-birdbrain); [VentureBeat](https://venturebeat.com/ai/how-duolingo-uses-ai-in-every-part-of-its-app)
- Within a lesson, difficulty rises and ends with harder items (Duolingo research director's description, via VentureBeat). — same
- Previously Duolingo used heuristics for difficulty before Birdbrain. — same

### Inferences
- Use a per-learner estimate of scenario difficulty, with a bar of "correct response chosen without prompting" before items are retired. Retire items only after successful delayed recall.

### Gaps
- No ZPD-specific or mastery-learning meta-analysis was retrieved in this pass.

---

## 8. Multimedia learning principles (Mayer), dual coding, storytelling

### Takeaway
Coherence (cut extraneous material) and signaling (highlight essential cues) have support, but effect sizes differ sharply by source. Independent signaling estimates are much smaller than Mayer's medians.

### Cited Findings
- Mayer's latest tally: coherence median d = 0.86 (18 of 19 tests positive); signaling median d = 0.70 (26 of 28 positive). Earlier edition: signaling median d = 0.41. Values shift across editions. — [UNH Mayer summary](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf) (year: edition-dependent)
- Independent signaling meta-analysis (Educational Technology Research and Development, 2020): d = .38, p < .01; effects vary, moderated by study features. — [WSU record](https://rex.libraries.wsu.edu/esploro/outputs/journalArticle/A-meta-analysis-of-signaling-principle-in/99900601052901842)
- Noetel et al. meta-meta-analysis (29 reviews, 1,189 studies): robust support for modality, animation, coherence, and signaling; largest for captioning L2 video, contiguity, signaling. — [NSF PAR record](https://par.nsf.gov/biblio/10637927) (year: ~2021)
- Dual coding (Paivio) and storytelling: not retrieved in this pass. [background, unverified]

### Inferences
- For a skill app: keep visuals and text minimal and aligned to the key cue (e.g., a feelings-needs map highlighted on the one word that matters). Avoid decorative animation and extra narration.
- Use the 0.38 estimate, not 0.86, for planning expected gains.

### Gaps
- Dual-coding and narrative-transportation evidence for interpersonal skill not searched.

---

## 9. Microlearning limits and ages (kids)

### Gaps
- No evidence about children's (K–8) session length or spacing effects was retrieved. Age-specific guidance is an open question for the nonviolent-communication app.

---

## Implications for a nonviolent-communication learning app for kids and adults

- Build around retrieval, not rereading: prompt the learner to produce the NVC move (observation, feeling, need, request) before showing the model answer. Dunlosky rates testing highest.
- Use spacing across days with a trained or FSRS-style scheduler per item, and measure recall at delay, since immediate-test gains can mislead.
- Use short sessions (about 3–5 min, roughly 5–10 items) as a convention, but base the length on in-app outcome measures; no evidence establishes an optimal length, and kids' attention limits are untested here.
- Make the core loop scenario-based and role-play-based, with immediate, specific feedback on the behavior (e.g., "you named a judgment, not a feeling"). Communication-training meta-analyses favor feedback-rich practice (SMD around 0.9 in medical education; moderate effects overall).
- Add implementation intentions and real-world "missions" (for example, "when a sibling takes my toy, I will name the feeling and need"), with a follow-up reflection prompt. This targets the transfer gap, with expected real-world effects likely around d = 0.3–0.5.
- Use adaptive difficulty: vary scenario intensity to stay in the productive zone, interleave NVC components across scenarios, and retire items only after delayed correct performance.
- Keep multimedia minimal and cue-focused (coherence and signaling), and avoid decorative animation. Plan for effect sizes near d ≈ 0.4 rather than Mayer's medians.
- Evaluate with independent, delayed, behavior-based outcomes (role-play scored blind, and parent/teacher reports) rather than completion or engagement, because Duolingo's own efficacy claims are company-reported and independent studies are narrower.
