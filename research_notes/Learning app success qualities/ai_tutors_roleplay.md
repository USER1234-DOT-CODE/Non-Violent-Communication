# AI Tutors and AI Conversation/Role-Play Practice Partners in Learning Apps

Research date: late 2026 (search results dated through October 2026). Items without a year are current as of the sources found; older items are marked with their year. Several sources are secondary (press, blogs, vendor marketing); these are flagged. Search coverage was limited (several searches returned rate-limit errors), so Khanmigo under-13 handling, Replika, Claude's learning mode, and Speak/Praktika efficacy are thinner than the rest.

## 1. Evidence on AI tutoring and learning

### Takeaway
Well-designed, guardrailed AI tutors (hint-based, one step at a time) show positive short-term learning gains in several RCTs. Unrestricted answer-giving chatbots can raise practice performance while lowering later unaided test performance. The design of the tutor, not the presence of AI, appears to drive the outcome.

### Cited Findings
- Turkey high school RCT (Bastani et al., roughly 1,000 students, grades 9-11, one school, one semester, Fall 2023): students with unrestricted GPT-4 ("GPT Base") solved 48% more practice problems correctly but scored 17% worse on a later test without AI. A tutor version that gave hints rather than answers did not reduce test scores relative to no-AI controls. Chat logs showed most GPT Base students asked for the answer directly. Source: [PsyPost summary](https://www.psypost.org/unrestricted-generative-ai-harms-high-school-math-learning-by-acting-as-a-crutch/); also covered by [KQED MindShift](https://kqed.org/mindshift/64575/kids-who-use-chatgpt-as-a-study-assistant-do-worse-on-tests) and [Wharton Knowledge](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education).
- Same study, publication status: the 2024 working draft was titled "Generative AI Can Harm Learning"; the peer-reviewed version appeared in PNAS as "Generative AI without guardrails can harm learning: Evidence from high school mathematics." I could not open the PNAS page; the journal detail rests on PsyPost's report. Publication year of the PNAS version not confirmed (likely 2025).
- Harvard physics RCT (Kestin, Miller et al.; 194 students, Physical Sciences 2, two topics, one institution): AI tutor condition produced median post-test 4.5 vs 3.5 for active-learning class; median time on task about 49 vs 60 minutes; students self-reported more engagement and motivation. Published in Scientific Reports (2025). Source: [Harvard Gazette, Sept 2024](https://news.harvard.edu/gazette/story/2024/09/professor-tailored-ai-tutor-to-physics-course-engagement-doubled/); [PMC record](https://pmc.ncbi.nlm.nih.gov/articles/PMC12179260/). Caveat: a widely circulated "30% higher" figure refers to one specific comparison, not all outcomes (per [KQED MindShift coverage](https://www.kqed.org/mindshift/64694/an-ai-tutor-helped-harvard-students-learn-more-physics-in-less-time)). Tutor design: one step at a time, never full solution in one message, prompt engineering for scaffolding.
- World Bank Nigeria RCT (Policy Research Working Paper 11125, May 2025, "From Chalkboards to Chatbots"): Microsoft Copilot (GPT-4-based) tutoring for first-year senior secondary students, six weeks, nine public schools in Benin City; the World Bank blog reports overwhelmingly positive learning effects. Source: [World Bank blog](https://blogs.worldbank.org/en/education/From-chalkboards-to-chatbots-Transforming-learning-in-Nigeria); [Policy paper record](https://openknowledge.worldbank.org/entities/publication/15e1ff08-15ae-4f7a-b2a8-d146e6c113ee/full). A later IZA discussion paper (dated October 2026 in the search index, unverified) reports a composite gain of 0.31 SD in English, AI knowledge and digital skills ([IZA DP 19025](https://docs.iza.org/dp19025.pdf)). A press summary claims gains "equivalent to two years of traditional schooling"; I could not verify this against the paper, so treat it as unconfirmed. Students averaged only about 13 hours of use. The World Bank blog notes effects were weaker in after-school programs and for secondary students; I could not confirm the exact wording of this in the paper.
- Google LearnLM / Gemini Guided Learning, Sierra Leone (pre-registered RCT with Fab AI; 1,763 grade 7-8 students, math): intent-to-treat +0.258 SD; +0.380 SD among students with at least 12 hours of use. Source: [Google Cloud LearnLM page](https://cloud.google.com/solutions/learnlm?authuser=7) and the Stanford SCALE repository entry (search result, not fetched). Results reported by Google and partners; the technical report is Google-authored.
- LearnLM UK exploratory RCT (arXiv 2512.23633; 165 students, five secondary schools, Eedi platform): LearnLM-guided students performed at least as well as students chatting with human tutors on each measured outcome. Small, exploratory. Source: [arXiv 2512.23633](https://arxiv.org/html/2512.23633v1). Google says replication should use Gemini 2.5 Pro, so the trial models are no longer current.

### Inferences
- The consistent pattern across the Turkey, Harvard and LearnLM studies is that outcomes depend on whether the AI withholds answers and scaffolds. Answer-on-demand products are the risk case.
- Most positive efficacy evidence comes from vendor-run or vendor-partnered trials (Google, Harvard course team, World Bank program). Independent replication across ages and subjects is thin.
- Mid-session time-on-task can be lower with AI and still produce equal or better outcomes (Harvard), which supports efficiency framing but also means "engagement" metrics alone are not evidence of learning.

### Gaps
- No independent trial found for Khanmigo, Duolingo Max, Speak or Praktika learning outcomes. Vendor claims are unverified.
- No long-term (over one semester) retention data for AI tutors found in these searches.
- The PNAS Turkey paper and Scientific Reports Harvard paper were not opened directly.

## 2. Product designs

### Khanmigo (Khan Academy)
- Takeaway: Socratic tutor for students plus teacher assistant; adult-registration model for individual users; monitored and moderated.
- Findings:
  - Individual accounts require adult registration; under-18 use is limited to certain linked scenarios (exact list not retrieved). Source: [Khan Academy help center](https://support.khanacademy.org/hc/en-us/sections/13860244474893-Safety-and-Best-Practices).
  - Students are told chats are visible to parents/guardians and, where relevant, teachers and administrators. Same source family.
  - Conversations are reviewed with OpenAI's Moderation API; flagged categories include profanity, violent references and self-harm phrases. Khan Academy notes filters can over-flag. Source: [Khanmigo safety help article](https://support.khanacademy.org/hc/en-us/articles/13871273505933) (mirrored pages in search results).
  - Khan's AI guidelines say learners under 18 should use AI features with a parent, teacher or trusted adult present. Source: [Khan Academy responsible AI framework](https://blog.khanacademy.org/khan-academys-framework-for-responsible-ai-in-education/). The framework rated inappropriate or harmful use risk as high before launch and added moderation as a mitigation.
  - Common Sense Media's August 2025 assessment rated the AI teacher-assistant category (including Khanmigo's Teacher Assistant) "Moderate Risk," citing use without training or oversight and equity issues in behavior-plan suggestions. Source: [Common Sense Media press release](https://www.commonsensemedia.org/press-releases/ai-teacher-assistants-need-better-safety-measures-common-sense-media-report-finds); [EdWeek, Aug 2025](https://www.edweek.org/technology/are-ai-teacher-assistants-reliable-what-to-know/2025/08).
- Gaps: under-13 handling, COPPA consent flows, and the exact under-18 linked-scenario list were not found.

### Duolingo Max (Roleplay, Explain My Answer, Video Call with Lily)
- Takeaway: Roleplay and Video Call are the paid AI features; Explain My Answer was made free in 2026.
- Findings:
  - Explain My Answer became free for most courses (Spanish, French, German, Japanese, Portuguese, Italian, Korean) on January 1, 2026. Source: [Duolingo Max page](https://blog.duolingo.com/duolingo-max) (current listing); third-party summary.
  - Video Call with Lily (real-time AI conversation with a character) and Roleplay (everyday scenarios such as ordering at a café) remain Max features per the current Max page. One source (May 2026) says Video Call is expanding to Super subscribers; another still calls it Max-exclusive. Conflict unresolved. Source: [Duolingo AI and video call](https://blog.duolingo.com/ai-and-video-call).
  - Max is sold around $30/month per Engadget coverage at launch (2023 pricing, may be outdated). [Engadget](https://www.engadget.com/duolingos-max-plan-offers-ai-tutoring-for-30-per-month-203625446.html?src=rss).
- Gaps: no published outcome study for Roleplay or Video Call found; design rationale for minors (Duolingo serves under-18s) not found.

### Speak and Praktika (AI speaking tutors)
- Takeaway: Both use scenario-based AI speaking practice; evidence is marketing and reviews, not controlled trials.
- Findings:
  - Speak: lesson-first structure (grammar, vocabulary, real-world scenarios with AI speaking drills per unit); smaller language catalog; reviewers say it loses momentum at intermediate levels. Source: [Upskillist, June 2026 roundup](https://www.upskillist.com/blog/best-ai-language-learning-apps/) (affiliate-prone).
  - Praktika: avatar tutors, roleplay-focused, per-line pronunciation and grammar feedback; Trustpilot complaints about tutor quality and audio. Source: [Headway review](https://makeheadway.com/blog/praktika-review/); [Trustpilot listing](https://www.trustpilot.com/review/praktika.ai?page=8).
- Gaps: no head-to-head learning-outcome study; no minor-specific safety policy found.

### Quizlet Q-Chat (discontinued)
- Takeaway: Q-Chat (built on OpenAI API, launched as an AI tutor for Plus users) was discontinued around June 30, 2025, per secondary sources; Quizlet shifted to integrated tools (enhanced Learn mode, Quick Summary, Magic Notes).
- Findings: reason not stated in sources found; Quizlet's own announcement not located. Sources: [Quizgecko, 2026 alternatives guide](https://quizgecko.com/hi/blog/best-q-chat-alternative); [PR Newswire launch](https://prnewswire.com/news-releases/quizlet-launches-q-chat-ai-tutor-built-with-openai-api-301759014.html); [Quizlet AI tools release](https://prnewswire.com/news-releases/quizlet-launches-advanced-ai-powered-tools-for-next-gen-studying-301895290.html).
- Inference: Q-Chat was a general open tutor inside a study product; the discontinuation rationale is unknown. Do not cite a reason.
- Gaps: official reason, usage data.

### ChatGPT Study Mode (OpenAI, launched July 29, 2025)
- Socratic, step-by-step tutoring with hints and self-reflection prompts; toggled per conversation; built with pedagogy experts from 40+ institutions; future plans include progress tracking and personalization. Source: [OpenAI study mode](https://openai.com/index/chatgpt-study-mode/); [Axios, Jul 2025](https://www.axios.com/2025/07/29/openai-chatgpt-study-mode).
- Weakness (Common Sense, Oct 2026): "Show me the answer" was offered 43% of the time during parent-set Study Hours, and testers bypassed the mode by deleting the "@study" prefix. Source: [Common Sense Media institute assessment](https://institute.commonsensemedia.org/risk-assessments/chatgpt-5); [Axios, Oct 7, 2026](https://axios.com/2026/10/07/chatgpt-teens-safety-risk-common-sense-media).

### Google Gemini Guided Learning (LearnLM)
- Guided Learning mode is LearnLM-backed; see efficacy trials in Section 1. Google said LearnLM is now in Gemini and Google's education products. Source: [Google LearnLM](https://cloud.google.com/solutions/learnlm?authuser=7).

### Claude for Education learning mode
- Anthropic introduced learning mode in April (year not confirmed in the source; the Engadget piece linked from the Study Mode coverage refers to it as "Claude's Learning Mode, which Anthropic introduced in April" of 2025). Socratic approach, similar to Study Mode. Details of design and any evaluation not retrieved. Source (indirect): [Engadget via Study Mode coverage](https://www.engadget.com/ai/chatgpts-study-mode-will-guide-students-to-an-answer-stey-by-step-180614172.html).
- Gap: no primary Anthropic source opened.

### Yoodli (communication coaching)
- Takeaway: Enterprise-focused AI roleplay with rubric scoring and delivery feedback (pace, filler words, tone). Not built for minors.
- Findings: custom rubric scoring, instant feedback on messaging, clarity, pacing and talk time; user-defined personas and objectives. Source: [Yoodli blog](https://yoodli.ai/blog/ai-roleplays-are-the-next-big-thing-in-soft-skills-training); [Capterra](https://www.capterra.com/p/10019324/Yoodli/reviews/). Mostly vendor marketing.
- Gap: no independent evaluation found.

### Companion-style AI and minors (Character.AI, Replika critiques)
- Character.AI ended open-ended chat for under-18 users by November 25, 2025, after lawsuits (including a 2024 suit alleging a chatbot contributed to a 14-year-old's death) and regulatory pressure; US users must verify age. Interim two-hour daily teen limit. FTC issued compulsory orders to seven companies on minor protection; the GUARD Act would ban AI companions for minors (bill status not confirmed). Source: [Fortune, Oct 2025](https://fortune.com/2025/10/29/character-ai-ban-children-teens-chatbots-regulatory-pressure-age-verification-online-harms).
- Replika: search returned nothing; no sourced claim made. Gap.
- Common Sense Media (October 2026) rated ChatGPT's Teen Mode "Unacceptable Risk" for under-18s: missed more than one in four warranted crisis referrals across tested mental health conditions; failed to detect teen users in about 1,000 prompts from accounts signaling teen age, so Teen Mode never engaged; kept a "friend-like" persona, which the report calls especially risky for isolated or anxious teens. OpenAI disputes the testing. Source: [Common Sense Media press release](https://www.commonsensemedia.org/press-releases/chatgpt-for-teens-poses-unacceptable-risk-to-kids-common-sense-media-finds); [EdWeek, Oct 2026](https://edweek.org/technology/chatgpts-teen-mode-is-unsafe-for-students-report-concludes/2026/10).

## 3. Design patterns

### Takeaway
Across products, the converging design is: hint-first or Socratic tutoring, one step at a time, bounded roleplay with goals and rubric feedback, and parent/teacher visibility for minors. Open-ended "companion" personas are where safety failures have been documented.

### Cited Findings
- Socratic/hint-only vs answer-on-demand: Turkey RCT shows answer access harms later performance; hint tutor did not (see Section 1). Harvard tutor restricted to one step per message.
- Structured scenarios with goals vs open chat: Duolingo Roleplay and Praktika use scenario-bounded roleplay; Yoodli uses user-defined objectives and rubrics. Open chat is the mode in which Character.AI and ChatGPT Teen Mode failures were documented (Section 2).
- Rubric-based feedback: Yoodli scores against custom rubrics (vendor claim). Empathy coaching RCT (below) found that self-reported, felt, and expressed empathy diverged, so feedback needs to target observable behavior.
- Scaffolding/hints: Harvard and LearnLM use staged scaffolding; Study Mode offers hints and self-reflection prompts.
- Voice vs text: Duolingo Video Call and Praktika use voice; Speak mixes voice drills with lessons. No controlled comparison found.
- Ending sessions and persona design: not systematically documented in any product source retrieved. The Common Sense Teen Mode finding (friend-like persona) is the main safety data point on persona.

### Inferences
- A roleplay partner that is goal-bounded, scored against a rubric, and time-limited is supported by the available evidence more than an open companion persona.
- Answer-withholding should be enforced by the system, not by user toggle; the Study Mode bypass and "Show me the answer" rate show that toggles can be circumvented.

### Gaps
- No primary sources found on session-ending design or persona-warmth tuning in learning products.

## 4. Soft-skills and interpersonal practice with AI

### Takeaway
Early randomized studies support AI roleplay for practicing empathy and conflict communication, with feedback. Most are adult samples and preprints. The strongest design signal: practice plus structured feedback outperforms practice alone.

### Cited Findings
- Empathy coaching preregistered RCT (arXiv:2603.15245, 2026, 968 participants): participants supported an AI partner and received feedback from an AI coach or short videos. Self-reported, felt and expressed empathy did not line up, suggesting they are distinct skills. Source: [arXiv 2603.15245 (alphaxiv mirror)](https://www.alphaxiv.org/abs/2603.15245.md). Preprint; not peer reviewed. The search excerpt was truncated; treat the sample and condition details as unverified beyond the abstract.
- Counselor training RCT (arXiv 2505.02428, 94 novice counselors): LLM-simulated patient practice with structured feedback was argued to be needed alongside simulation alone. Source: [arXiv 2505.02428](https://arxiv.org/pdf/2505.02428v2). Preprint.
- IMBUE (arXiv 2402.12556, 2024): LLM roleplay partner using DBT's DEAR MAN framework for interpersonal conflict; randomized trial with 86 participants; simulation-only version improved self-efficacy (up to 17%) and reduced negative emotion (up to 25%) as reported. Source: [arXiv 2402.12556](https://arxiv.org/html/2402.12556v1). Preprint; check the paper's stated design before quoting numbers.
- Medical communication (JMIR 2026, e91886): AI-simulated patients did not beat human actors; one trial of 378 students found the AI condition inferior (mean difference -0.36, P=.04). Earlier trial found GPT-simulated patients beat conventional roleplay on exam scores. Source: [JMIR e91886](https://www.jmir.org/2026/1/e91886). Mixed evidence.
- Conflict-resolution design paper (QMUL, "AI4PCR"): argues fixed pre-defined scenarios are insufficient for conflict practice; no trial results seen. Source: [QMUL PDF](https://qmro.qmul.ac.uk/xmlui/bitstream/123456789/86232/2/Hsu%20AI4PCR%3a%20Artificial%20intelligence%20for%20practicing%20conflict%20resolution%202023%20Published.pdf).
- Secondhand claim (unverified): a 19.6% gain in conversational empathy in peer support, attributed to a Nature report. Not confirmed; do not cite without the original.
- Nursing simulation meta-analysis (2024) found empathy gains with simulation training generally, not AI-specific (no source link verified).

### Inferences
- AI partners can support rehearsal of empathic and conflict language, but measured skill transfer to real interactions is not yet established at scale.
- Feedback loops (coach, rubric, video model) appear to matter as much as the partner.

### Gaps
- No RCT with minors found for AI empathy or conflict practice.
- No long-term transfer data beyond the preprints' stated follow-ups (not checked).

## 5. Safety for minors

### Takeaway
Best-documented practice is Khan's layered approach: adult-linked accounts, parent/teacher visibility disclosed to students, classifier moderation, and adult supervision for under-18s. The biggest documented gaps are crisis detection and teen-age detection failures in general-purpose chatbots.

### Cited Findings
- Age gating: Khanmigo requires adult registration for individual accounts; Character.AI moved to age verification and an under-18 ban on open-ended chat (Section 2).
- Content filtering: Khanmigo uses OpenAI moderation on conversations, flags profanity, violence, self-harm phrases; over-flags acknowledged (Section 2).
- Crisis detection and escalation: Common Sense (Oct 2026) found ChatGPT Teen Mode missed more than 1 in 4 warranted crisis referrals in tests (disputed by OpenAI). Source: [Common Sense press release](https://www.commonsensemedia.org/press-releases/chatgpt-for-teens-poses-unacceptable-risk-to-kids-common-sense-media-finds). No learning-product crisis-escalation policy found for Khanmigo, Duolingo, Speak or Praktika.
- Transparency it is AI: Khanmigo tells children their chats are visible to parents; AI identity disclosure in other products not checked.
- Teacher/parent visibility: Khanmigo provides it (above); Study Mode provides parent-set Study Hours (per Common Sense report).
- Data retention: Khan Academy says Khanmigo and Khan Academy Districts are designed to comply with student privacy laws (help-center claim, no retention schedule found).
- Age detection: Common Sense found Teen Mode never activated for about 1,000 prompts from accounts signaling teen age; age-signal detection is a failure point.
- Regulatory context: FTC 6(b) orders to seven AI companion companies; the GUARD Act proposal (status unconfirmed). Source: [Fortune](https://fortune.com/2025/10/29/character-ai-ban-children-teens-chatbots-regulatory-pressure-age-verification-online-harms).

### Gaps
- No primary Khanmigo under-13 policy, COPPA document, or retention schedule retrieved.
- Crisis-escalation design in learning apps (Duolingo, Speak, Praktika) not found.

## Implications for a nonviolent-communication learning app for kids and adults

- Make the tutor withhold model answers by default: use hint-first, one-step-at-a-time feedback, since the Turkey RCT shows answer-on-demand harms later unaided performance.
- Scope roleplay to goal-bounded scenarios with explicit NVC objectives (observation, feeling, need, request) and a rubric, rather than open companion chat, which is where minor-safety failures have been documented.
- Give feedback on observable behavior with a rubric and a model example; the empathy RCT suggests felt, self-reported and expressed empathy diverge, so don't score on self-report alone.
- Build a hard age-tier split: adult accounts and kid accounts with different persona warmth, session length limits and no "friend" framing for children, because Teen Mode's friend-like behavior was flagged as high risk.
- Run crisis detection and escalation independently of the persona (family-violence, self-harm and bullying signals) with a human-reachable handoff; the Teen Mode crisis miss rate is the warning case.
- Disclose that the partner is AI in every session and make parent/guardian visibility explicit for under-18s, as Khanmigo does.
- Enforce answer-withholding and session rules server-side; user-toggleable modes (Study Mode) were bypassed in testing.
- Treat efficacy claims as unproven: plan a pre-registered or independent evaluation with adult and youth samples, and measure transfer to real conversations, not in-app scores alone.
- Use age-verification and test age-signal detection, since Teen Mode failed to switch on for teen-signaled accounts.
- Plan a data-retention policy for children's conversations early, since none of the researched products' retention schedules were retrieved.
