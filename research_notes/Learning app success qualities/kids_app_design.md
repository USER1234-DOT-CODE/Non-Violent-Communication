# Design patterns for children's learning apps (ages 4-12, incl. pre-readers)

Research date: 2026-11-26. Sourcing is mixed: some primary research, some secondary summaries and App Store listings. Dates are given where known. Where a claim rests only on a search snippet or secondary summary, that is noted. Items marked GAP were not established.

## 1. Interaction design: motor skills, targets, gestures, audio, navigation

### Takeaway
Target size and gesture choice should follow motor development, not age alone. Touch targets need to be large for young children, and drag-and-drop, small close buttons and multi-step gestures are common failure points for ages 4-8.

### Cited Findings
- Use at least 2 cm x 2 cm touch targets for young children, described as "4 times bigger" than the 1 cm x 1 cm adult recommendation. No pixel values given. NN/g, Feifei Liu, published 2018-07-08 — [NN/g "Design for Kids Based on Their Stage of Physical Development" (2018)](https://www.nngroup.com/articles/children-ux-physical-development/)
- In NN/g's testing, a close button "5 mm across" caused repeated misses for 7-year-olds trying to dismiss an ad. Same source as above (2018).
- Gestures by age (NN/g 2018): under 5 — tapping, swiping, dragging on touchscreens, with very simple interactions; avoid complex motor coordination, two-handed use, or quick responses to visual stimuli. 6-8 — clicking with mouse/trackpad, simple keyboard use. 9-12 — dragging and scrolling with mouse/trackpad, complex keyboard-mouse coordination. Under 9 on touchscreens: emphasize swipe, tap, drag. Under 9 on desktop: simple keyboard or click; avoid dragging, scrolling, clicking small objects. [NN/g (2018)](https://www.nngroup.com/articles/children-ux-physical-development/)
- Age-band motor profile (NN/g 2018): ages 3-5 gross motor limited, fine motor very limited, coordination very limited, prefer touchscreens. Ages 6-8: partially developed gross motor, fine motor limited, coordination limited; prefer touchscreens and trackpads. Ages 9-12: gross motor and fine motor well developed, coordination partially developed; prefer laptops, touchscreens, mouse/trackpad. [NN/g (2018)](https://www.nngroup.com/articles/children-ux-physical-development/)
- Let users complete the same action more than one way (e.g., drag or tap a destination); reduce navigation by surfacing similar content so children don't return to a home screen. [NN/g (2018)](https://www.nngroup.com/articles/children-ux-physical-development/)
- For 7-9-year-olds using click-only games, NN/g recommends "clear instructions with images." [NN/g (2018)](https://www.nngroup.com/articles/children-ux-physical-development/)
- Smashing Magazine's guide (2024) recommends large tap targets, minimum 75x75 px. This is pixel-based and from a secondary source, so it is not a conflict with NN/g's physical-size figure. [Smashing Magazine (2024)](https://smashingmagazine.com/2024/02/practical-guide-design-children)
- Kodi Bear (Khan Academy Kids) teaches basic touchscreen skills such as tapping and dragging on first launch. Source is a Khan Academy/secondary description, not a study. [Khan Academy Kids listing and summaries](https://apps.apple.com/us/app/khan-academy-kids/id1378467217)
- Audio-first instruction, icon-only navigation for pre-readers, and pacing/attention spans by age band: GAP. The NN/g article does not address reading ability or audio, and no other source found here gives sourced attention-span figures by band.

### Inferences
- The NN/g age bands map to two practical tiers: a touch-first, tap/swipe-only layer for ages 4-6, and drag/keyboard-capable interactions for 7-12. Desktop-style interactions (drag, precise clicks) should not be required below about age 8.
- Redundant input (tap as well as drag) is a low-cost way to serve both motor levels.

### Gaps
- No sourced data on pre-reader navigation (icon systems, audio-only instructions) from the named apps' own design documentation.
- No sourced attention-span-by-age figures were found in this pass.
- Toca Boca, Endless Alphabet, ABCmouse, Epic, Lingokids and PBS Kids Games' own design specs were not researched in depth.

## 2. Characters, mascots and narrative (SEL)

### Takeaway
Named guide characters are a common pattern (Kodi Bear in Khan Academy Kids, Sesame's monster-based "Breathe, Think, Do" app). Evidence that these characters improve SEL outcomes is thin in this pass; the SEL research claims rest on app listings, not published evaluations.

### Cited Findings
- Khan Academy Kids (ages 2-8 per official description; App Store lists 4+ and "Made for Ages 0-5"): Kodi Bear greets children on first launch, cheers correct answers, encourages retries after wrong answers, asks follow-up questions, and offers hints when stuck. [Khan Academy Kids listing and summaries](https://apps.apple.com/us/app/khan-academy-kids/id1378467217); [Khan Academy blog (2024-era)](https://blog.khanacademy.org/kodi-on-the-go/)
- Khan Academy Kids is free, ad-free and subscription-free; offline section "Kodi's Suitcase" works without connection. Source: secondary app summaries ([Khan Academy Kids summaries](https://apps.apple.com/us/app/khan-academy-kids/id1378467217)).
- Sesame "Breathe, Think, Do with Sesame" (free, bilingual English/Spanish, Apple rating 4+, "Made for Ages 0 to 5") teaches problem solving, self-control, planning and task persistence. Children personalize encouraging phrases the monster hears; a "Breathe with the Monster" activity teaches calming breaths. Listing calls it "research-based" but does not link to studies. Part of the "Little Children, Big Challenges" initiative. Reviews are mixed. [Apple App Store listing](https://apps.apple.com/app/id721853597); [Public Health Ontario teach-resiliency resource](https://phecanada.ca/programs/teach-resiliency/resources/breathe-think-do-sesame)
- Sesame Workshop's published SEL research: GAP. The search returned app listings only, not the initiative's evaluation.
- PBS Kids (Ready to Learn): formative testing of 24 alpha transmedia games with teachers and students (WestEd, spring 2012) checked alignment with standards and classroom suitability. [WestEd Ready to Learn project page](https://www.wested.org/ready-to-learn-evaluation-of-transmedia-science-learning-2010-2015/)
- PBS Kids Play & Learn Science app: 2019 evaluation (SRI) found effects on science concepts and practices when used in a supportive context. [SRI publication page](https://www.sri.com/publication/education-learning-pubs/digital-learning-pubs/pbs-kids-play-learn-science-ready-to-learn-funded-evaluation/)
- PBS Kids Molly of Denali: 2021 SRI/EDC evaluation, two 9-week RCTs with 263 first-graders from low-income communities; significant literacy impacts in Study 1, replicated in Study 2. Source: search snippets of [SRI/EDC report](https://sri.com/wp-content/uploads/2022/04/EDC-SRI-Molly-of-Denali-Research-1.pdf). Treat as the most rigorous PBS Kids finding here, but verify against the full report.
- Khan Academy Kids: reported English-language-learner support ([Khan Academy blog](https://blog.khanacademy.org/?p=19410)). Not reviewed.

### Inferences
- The most defensible pattern is a consistent, warm guide who models a strategy (Breathe, Think, Do) and gives scaffolded hints. Claims that characters teach SEL on their own are not established by the sources found.

### Gaps
- Sesame Workshop SEL outcome evaluations (Little Children, Big Challenges) not located.
- No sourced evidence on character attachment effects in apps versus TV.

## 3. Feedback: effort praise, wrong answers, rewards

### Takeaway
Praise for effort, not ability, is linked to persistence. Verbal praise has less undermining risk than tangible rewards. Wrong answers can be handled with gentle audio and retry prompts, as Khan Academy Kids does. Tangible-reward effects are contested.

### Cited Findings
- Mueller & Dweck (1998), 5th graders aged roughly 10-12 (n=128 in one study), in JPSP 75(1):33-52: praise for intelligence led to less persistence and enjoyment after failure, and more choice of easy problems, than praise for effort. Six studies, though the summaries describe one design; figures here come from secondary summaries (Lumen Learning, ASCD) and should be checked against the paper. [Mueller & Dweck (1998) PDF](https://www.columbia.edu/cu/psychology/courses/3615/Readings/Mueller_Dweck.pdf); [Lumen summary](https://courses.lumenlearning.com/waymaker-psychology/chapter/psychology-in-real-life-growth-mindsets/)
- Summary figures cited: about 70% of ability-praised children chose easy problems, versus under 10% of effort-praised children (secondary source; verify). Performance on problems after failure did not significantly differ across groups. [Lumen summary](https://courses.lumenlearning.com/waymaker-psychology/chapter/psychology-in-real-life-growth-mindsets/)
- Overjustification: Lepper, Greene & Nisbett (1973), JPSP 28:129-137, a field study with preschoolers, found expected extrinsic rewards reduced interest in an already-enjoyed task. [Citation confirmed via search snippet](https://journals.sagepub.com/doi/10.3102/00346543071001001) (reference list)
- Deci, Koestner & Ryan (1999), meta-analysis of 128 studies: tangible, expected rewards substantially undermine intrinsic motivation; verbal rewards did not; unexpected tangible rewards had no lasting effect. [Deci et al. (1999) PDF](https://depts.washington.edu/techdocs/papers/deciExtrinsicRewardsAndIntrinsicMotivation99.pdf)
- Contested: Cameron & Pierce (1994) found the undermining effect minimal; Deci et al. disputed that analysis. A 2001 follow-up reported rewards can raise intrinsic motivation for tasks that start with little interest. Most tests involved preschoolers. [Deci, Koestner & Ryan (2001) summary](https://selfdeterminationtheory.org/SDT/documents/2001_DeciKoestnerRyan.pdf)
- Khan Academy Kids: cheers correct answers, uses a gentle sound for wrong answers, and encourages another try. [Khan Academy Kids summaries](https://apps.apple.com/us/app/khan-academy-kids/id1378467217)
- Duolingo ABC: no sourced data on reward mechanics for young children found.

### Inferences
- Use process-focused praise ("you kept trying that strategy") over trait praise ("you're smart"). Keep wrong-answer feedback neutral and offer a retry with a hint.
- Avoid expected tangible rewards (points, badges, streaks) tied to completing lessons, especially for young children. Verbal affirmation and unexpected rewards carry less risk, according to the 1999 meta-analysis, though the contest over this result means it should be tested with children rather than assumed.

### Gaps
- No sourced evidence found on streak/loss-aversion mechanics (e.g., Duolingo streaks) effects on children specifically.
- Mueller & Dweck 2nd-hand figures need verification against the original.

## 4. Open-ended play vs. structured lessons; the four pillars

### Takeaway
Hirsh-Pasek et al. (2015) argue an app is "educational" only when it combines four pillars (active, engaged, meaningful, socially interactive) with a well-defined learning goal. Without a learning goal, the same features make an app entertainment.

### Cited Findings
- Hirsh-Pasek, Zosh, Golinkoff, Gray, Robb & Kaufman (2015), "Putting Education in 'Educational' Apps," Psychological Science in the Public Interest 16(1):3-34, DOI 10.1177/1529100615569721. Four pillars: active (minds-on thinking, not just tapping), engaged (on-task, free of distractions), meaningful (connected to prior knowledge or the child's life), socially interactive (with peers, parents, or responsive characters). Apps are most likely to produce learning when they combine the pillars within a well-defined learning goal; not every app needs all four. Effectiveness is strongest with "scaffolded exploration, questioning, and discovery." [Psychological Science summary](https://www.psychologicalscience.org/publications/educational-apps.html); [Hirsh-Pasek et al. (2015) citation via PSU record](https://pure.psu.edu/en/publications/putting-education-in-educational-apps-lessons-from-the-science-of/)
- The paper noted that more than 80,000 App Store apps were then described as education- or learning-based, with no science-based standard to judge them. [New America summary of the paper (2015)](https://newamerica.org/education-policy/edcentral/new-framework-identify-truly-educational-apps)
- Example from the framework: a navigation puzzle counts as "active"; an arcade shooter generally does not. [Psychological Science summary](https://www.psychologicalscience.org/publications/educational-apps.html)
- Common Sense Media's learning ratings (since 2012) weigh engagement, depth of learning approach (transfer of skills), and support (help, progress reports), plus age fit, data collection, ads and in-app purchases. The current full rubric was not retrieved. [Common Sense Media ratings page](https://www.commonsensemedia.org/about-us/our-mission/about-our-ratings/apps)

### Inferences
- A structured core (a clear goal per activity) with open-ended exploration inside it fits the scaffolded-discovery language of the 2015 framework.
- Apply a "learning goal" test to every activity: if a feature cannot be tied to a stated skill, it is entertainment, not education.

### Gaps
- The 2015 paper's full design criteria were not retrieved; the notes rely on secondary summaries.
- No sourced evaluation of whether open-ended apps (Toca Boca-style) produce measurable learning was found.

## 5. Joint media engagement (co-play with parents)

### Takeaway
Active, interactive adult-child use of digital media shows small positive learning associations; passive co-viewing adds little. An app that prompts parents to engage may be more useful than one that is only child-facing. Most evidence is correlational.

### Cited Findings
- Taylor et al. (2024) meta-analysis, children 0-6: adult-child co-use showed a small positive association with learning from digital media. Based on studies from 1977-2022. [Taylor et al. (2024) PDF, UCL](https://discovery.ucl.ac.uk/id/eprint/10199543/1/Taylor%20et%20al%202024.pdf) (abstract seen via search snippet; check full text)
- Frontiers in Psychology (2020): higher joint media engagement offset the negative link between media use and early literacy; at low levels, media use had a small negative effect, and at higher levels little to no relation. Two-year-olds. [Frontiers (2020)](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2020.02224/pdf)
- Executive-function study (ages 5-7, 2024): passive co-presence showed weaker benefits than high-level active JME. [PMC10755967](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10755967/)
- Stuckelman et al. (2023): an app for four-year-olds with parent-directed prompts ("nudges") was tested against a version without them. Snippets did not give outcomes, so the result is not confirmed here. [Stuckelman et al. (2023) PDF](https://my.vanderbilt.edu/haleyyaremych/files/2019/09/Stuckelman-et-al.-2023-Coplay-with-digital-media.pdf)
- Scoping review (2025) of 44 studies (2012-2024) identified five JME types: co-viewing, co-use, joint engagement, parent-child interaction, parental scaffolding. Source: search snippet only.
- A meta-analysis noted most children's apps have limited educational value and few support parent-child interaction. Source: search snippet, study not identified.

### Inferences
- Design parent prompts ("Ask them what happened next") as part of the child-facing flow, and distinguish co-viewing from active co-use in measurement.

### Gaps
- Cooney Center JME reports specific to apps were not located in this search (see section 6).
- Effect sizes and durability are not reported in the snippets reviewed.

## 6. What researchers say distinguishes genuinely educational apps

### Takeaway
The main research frames are the Hirsh-Pasek four pillars (2015), Common Sense Media's learning ratings, and PBS Kids/Ready to Learn formative and efficacy testing. Joan Ganz Cooney Center research on family tech (2026) was located but is not app-specific.

### Cited Findings
- Joan Ganz Cooney Center: a search for a 2025 children's-apps report found none. The closest match is "The Family Tech Cycle: Navigating Screens, Devices, and Social Media" (Amanda Lenhart, Winter 2026), which frames family tech decisions as a recurring cycle, co-designed with children and families. [Cooney Center PDF (2026)](https://joanganzcooneycenter.org/wp-content/uploads/2026/02/jgcc_familytechcycle.pdf)
- Common Sense Media Census: Media Use by Kids Zero to Eight (released 2025-02-26): 40% of children have their own tablet by age 2, and 58% by age 4. [Common Sense Census (2025)](https://www.commonsensemedia.org/research/the-2025-common-sense-census-media-use-by-kids-zero-to-eight)
- A University of Michigan study reviewed 135 popular apps for children aged 5 and under and found 95% contained at least one type of advertising. Year and journal: not confirmed in snippet. [Michigan Medicine lab report](https://www.michiganmedicine.org/lab-report/advertising-kids-apps-more-prevalent-than-parents-may-realize)
- Apple App Store Kids Category (secondary summaries; current guideline 1.3 text not verified): no third-party advertising or analytics; no PII or device info sent to third parties; remove links, purchase prompts and distractions; "for kids" metadata is reserved for the Kids Category; continued compliance expected after deselection. Parental gates are linked from Apple's guidance but not clearly required for permission prompts. [Apple Kids developer page](https://developer.apple.com/kids/); [Apple App Review Guidelines](https://developer.apple.com/support/downloads/terms/app-review-guidelines/App-Review-Guidelines-English-UK.pdf) (secondary summaries used: [Conduct Atlas](https://conductatlas.com/platform/apple/apple-app-store-review-guidelines/kids-category-and-coppa-aligned-child-privacy-requirements/))
- Common Sense Media warns many apps marketed as educational do not meet the bar; free apps may show inappropriate ads, in-app purchases or data collection. [Common Sense Media](https://www.commonsensemedia.org/about-us/our-mission/about-our-ratings/apps)

### Inferences
- Privacy and ad-free design are baseline requirements, not differentiators, for kids' app stores.

### Gaps
- Current Apple Kids Category text (Guideline 1.3) not directly fetched; re-verify before any store submission.
- Google Play Families policy not researched.
- Sesame, Khan, PBS and Duolingo effectiveness evidence is limited to a few evaluations (PBS RTL, Molly of Denali).

## 7. Named apps: coverage status

- Khan Academy Kids: covered via listing and secondary summaries (Kodi Bear, feedback, offline, ad-free).
- PBS Kids Games: covered via Ready to Learn evaluations (WestEd, SRI).
- Duolingo ABC: covered only via App Store listing. Claim "no reading required" not confirmed (app teaches reading from the start; stories read words aloud and highlight them).
- Sesame Breathe, Think, Do: covered via listing; SEL research not located.
- Lingokids, Toca Boca, Endless Alphabet, ABCmouse, Epic: GAP, not researched in this pass.

## Implications for a nonviolent-communication learning app for kids and adults

- Build for motor development: 2 cm+ targets, tap/swipe-first for ages 4-6, redundant input (tap and drag) for older children, no required multi-finger or timed gestures.
- Give each activity a stated learning goal (e.g., naming a feeling, identifying a need), and use the four pillars as a checklist: active thinking, on-task focus, connection to the child's own life, and social interaction with a parent or a character.
- Use a consistent warm guide character to model NVC steps (observe, feel, need, request) with scaffolded hints, and test whether this changes behavior rather than assuming it does.
- Praise process ("you noticed what they might be feeling"), not trait; handle wrong or unhelpful responses with a gentle retry and a hint, never with a shaming sound or message.
- Avoid expected tangible rewards (points, streaks, badges) for lesson completion, especially with ages 4-8; prefer verbal affirmation and unexpected, low-stakes recognition, and test this with users.
- Include parent prompts and a co-play mode (e.g., "Ask your child what they need right now") to build joint media engagement, which has the strongest learning association in the sources; design for active co-use, not passive co-presence.
- Keep the app ad-free, free of third-party analytics for children, and free of purchase prompts in any child-facing flow; this is a baseline under Apple's Kids Category rules (verify current text before submission).
- Plan formative testing with children and teachers before release, following the PBS Kids Ready to Learn model, and add an outcome evaluation for NVC skills (not just engagement).
