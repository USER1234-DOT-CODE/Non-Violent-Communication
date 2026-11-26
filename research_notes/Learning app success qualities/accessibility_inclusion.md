# Accessibility and Inclusive Design for Learning Apps (kids and adults)

Research date: late 2026 (search results current to roughly 2026-11). Data older than 2024 is marked with its year. Items marked **[unverified]** rest on secondary or practitioner sources and should be checked before a product decision.

---

## 1. Standards: WCAG 2.2 items most relevant to a mobile web / PWA learning app

### Takeaway
WCAG 2.2 (W3C Recommendation, 5 Oct 2023, [W3C](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)) is the working baseline. Nine criteria were added. For a mobile PWA, the ones that matter most are 2.5.8 Target Size (Minimum), 2.4.11 Focus Not Obscured, 2.5.7 Dragging Movements, 3.3.8 Accessible Authentication, and 3.2.6 Consistent Help. Contrast, reduced motion, captions and text resize come from WCAG 2.1/2.2 Level AA and AAA criteria carried over.

### Cited Findings
- WCAG 2.2 adds nine success criteria: 2.4.11 Focus Not Obscured (Minimum, AA), 2.4.12 and 2.4.13 (AAA), 2.5.7 Dragging Movements (AA), 2.5.8 Target Size (Minimum, AA), 3.2.6 Consistent Help (A), 3.3.7 Redundant Entry (A), 3.3.8 Accessible Authentication (Minimum, AA), 3.3.9 Accessible Authentication (Enhanced, AAA) — [W3C WCAG 2.2 "New in 22"](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- 2.5.8 Target Size (Minimum), AA: pointer targets must be at least 24 x 24 CSS px, with exceptions. A smaller target passes if a 24 px-diameter circle centred on it does not overlap another target. Inline text links are exempt — [W3C Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum); [Deque summary](https://dequeuniversity.com/resources/wcag-2.2)
- Caution: Some search summaries describe 2.5.8 with a 44 px threshold. That reflects an early draft or the AAA criterion 2.5.5 (Target Size Enhanced). For design, 44 x 44 CSS px is still the safer default for children and for motor-impaired users, but the conformance floor is 24 px — [W3C Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum)
- 2.4.11 Focus Not Obscured (Minimum): a focused component must not be fully hidden by author content (for example a sticky footer or bottom sheet covering the focused button) — [W3C](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- 2.5.7 Dragging Movements: any drag function needs a single-click or tap alternative (unless dragging is essential). Relevant to drag-to-match or sort exercises — [W3C](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- 3.3.8 Accessible Authentication (Minimum): login cannot depend on a cognitive test (memorising a password, solving a puzzle) without an alternative or assistive mechanism. Relevant to child and adult sign-in, including PIN and picture-based logins — [W3C](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- 3.2.6 Consistent Help: help links repeat in the same relative order across pages — [W3C](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- Legal baseline for public-sector apps: the ADA Title II web rule (final, 2024) sets technical requirements for state and local government websites and mobile apps. Secondary sources state the standard is WCAG 2.1 Level AA, not 2.2. The ada.gov page itself does not name the version in the text I retrieved — [ADA.gov Title II web rule](https://www.ada.gov/title-ii-web-rule/); [UNC School of Government summary](https://www.sog.unc.edu/blogs/coates-canons/deadlines-comply-ada-web-accessibility-requirements-extended-one-year)
- Title II compliance dates were extended by an Interim Final Rule published 20 Apr 2026 (Federal Register vol. 91, no. 75): entities serving 50,000+ people must comply by 26 Apr 2027; entities under 50,000 and special districts by 26 Apr 2028 — [ADA.gov](https://www.ada.gov/title-ii-web-rule/); [Federal Register 2026-07663](https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm). One source (adasoutheast.org) gives 24 Apr 2027 for the first group; the Federal Register and ADA.gov say 26 Apr 2027, so treat 26 Apr as authoritative. Written comments on the IFR closed 22 Jun 2026 per secondary sources ([adasoutheast.org](https://adasoutheast.org/?p=18139)).
- Title II applies to public schools and public colleges that are state or local government entities. Private schools, private colleges, and private edtech vendors are generally under Title III, not Title II. [unverified: scope for vendors selling to public schools is a legal question; get counsel]
- European Accessibility Act (Directive (EU) 2019/882) applies from 28 Jun 2025. Compliance is typically measured against EN 301 549, which is closely aligned with WCAG 2.2 AA — [Taylor Wessing](https://www.taylorwessing.com/en/interface/2025/accessibility/the-european-accessibility-act-and-its-implementation); [Acquia summary](https://www.acquia.com/blog/european-accessibility-act-and-en-301-549-your-complete-compliance-guide)
- EAA e-learning scope is contested. E-learning is not named as its own category. Sources differ: ReadSpeaker argues course modules and online textbooks may fall under the e-book definition; Enovation lists learning management systems as affected — [ReadSpeaker](https://readspeaker.com/blog/european-accessibility-act-e-learning); [Enovation](https://www.enovation.ie/?p=6894). Services provided before 28 Jun 2025 may get transition relief until 28 Jun 2030 per one source — [Taylor Wessing](https://www.taylorwessing.com/en/interface/2025/accessibility/the-european-accessibility-act-and-its-implementation). Vendor blogs have commercial interest; national transposition laws (e.g., Germany BFSG) control.
- The most-cited items for mobile learning apps (practitioner consensus): visible focus, 24/44 px targets, contrast of at least 4.5:1 for text (AA, WCAG 1.4.3), reduced-motion support (WCAG 2.3.3 AAA; a pause/stop control for auto-moving content is 2.2.2 A), captions and transcripts for video and audio (1.2.x), text resize to 200% without loss of content (1.4.4 AA) and reflow at 320 CSS px (1.4.10 AA). These are criteria I did not re-verify on the W3C pages in this session; cite the WCAG Quick Reference when turning this into a spec.

### Inferences
- Target size 24 px is the legal floor; children's apps should use 44-48 px for primary controls.
- Because the ADA Title II standard is WCAG 2.1 AA, a PWA that meets 2.2 AA also meets 2.1 AA, so 2.2 is a safe target for both public and EU markets.
- Sticky bottom navigation and bottom sheets are the most likely failures of 2.4.11 in mobile PWAs.

### Gaps
- Exact ADA Title II technical standard version (2.1 vs 2.2) not confirmed on ada.gov; the Federal Register text was not fetched.
- Whether the 2026 IFR changed scope or exceptions (archived, third-party content) was not confirmed.
- EAA applicability to a standalone learning app that is not a sold product or service is unresolved in my sources.

---

## 2. Designing for dyslexia, ADHD, autism, and low-literacy adults

### Takeaway
Reliable guidance is strongest for plain language, clear structure, and user control over text and motion. The specific claims about dyslexia fonts are not supported by current evidence. Autism and ADHD guidance is mostly practitioner advice, not research standards.

### Cited Findings
- British Dyslexia Association (BDA) style guide (2018 edition, figures via secondary summaries): font size at least 12-14 pt; sans-serifs such as Arial, Verdana, Tahoma preferred; letter spacing about 35% of average letter width — [Smashing Magazine quote](https://smashingmagazine.com/2021/11/dyslexia-friendly-mode-website); [JALT summary](https://jalt-publications.org/articles/29622-transforming-text-student-success-guide-creating-dyslexic-friendly-classroom). The BDA revised its guide (2023 edition); I could not reach the current text, so these are 2018-era figures [BDA 2018 secondary].
- Dyslexia Scotland: no single dyslexia-friendly font; line spacing around 1.5x; extremely tight or very wide line spacing impairs comprehension; increase letter and word spacing by roughly 30-35% of font size — [Dyslexia Scotland formats guide](https://dyslexiascotland.org.uk/dyslexia-friendly-typed-formats). Note this is a different benchmark from BDA's 35% of letter width.
- Dyslexia font evidence, 2026 meta-analysis: Azzarello et al., *Annals of Dyslexia* (2026), 15 studies, 91 effect sizes, N=688. Conclusion: dyslexia-friendly fonts (OpenDyslexic, Dyslexie) offer no substantial benefit over traditional fonts for dyslexic readers; some typographic features (spacing, legibility) may help — [Strathprints preprint PDF](https://strathprints.strath.ac.uk/97732/1/Azzarello-etal-AD-2026-Does-font-improve-reading-in-dyslexic-children-meta-analysis.pdf). Accepted-manuscript status; final details not confirmed.
- OpenDyslexic single-subject study (publication year not confirmed in my search): OpenDyslexic reduced reading rate and accuracy relative to Arial and Times New Roman — [PMC5629233](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5629233/). Small sample; treat as indicative.
- Dyslexie (Dutch font), two child experiments: no reading-speed or accuracy benefit over Arial; children mostly preferred Arial, and preference did not track performance — [Dyslexia fonts review](https://dyslexiahelp.umich.edu/latest/dyslexia-fonts/); [PubMed 27194598](https://pubmed.ncbi.nlm.nih.gov/27194598/). Publication year of the Dyslexie studies not confirmed in my search.
- Design implication: offer a font choice as a preference, not as an intervention. Preference matters for engagement even when performance does not change.
- Autism and ADHD: practitioner guidance converges on consistent navigation placement, one primary action per screen, plain and literal labels, step-by-step breakdown of tasks, progress indicators, autosave, and user control over motion and autoplay. Softer palettes are recommended by some sources; others disagree on how much — [St Andrews digital comms, 2025](https://digitalcommunications.wp.st-andrews.ac.uk/2025/02/12/designing-for-users-with-adhd/); [AccessibilityChecker neurodivergent UX](https://accessibilitychecker.org/blog/neurodivergent-ux-design). Evidence is thin; individual needs vary widely.
- Low-literacy adults: HHS Health Literacy Online recommends identifying users and co-designing, plus plain language (around a sixth-grade reading level in one review) — [HHS ODPHP](https://odphp.health.gov/healthliteracyonline/2016/what-we-know/full/) (2016 guidance). Low-literacy users are distracted by extra links and icons, navigate linearly, backtrack, and struggle to recover from mistakes. Large buttons, one question per screen, linear flow with clear back and home are recommended — [PMC9634204 table](https://pmc.ncbi.nlm.nih.gov/articles/PMC9634204/table/t2).
- Audio narration and pictures are commonly recommended for users below about a sixth-grade reading level. Lifelike images worked better than abstract icons in one study. Reviews disagree on whether text labels should accompany icons — [Knoche et al., "Text is not the enemy"](https://researchgate.net/profile/Hendrik-Knoche/publication/266595198_Text_is_not_the_enemy_How_illiterates'_use_their_mobile_phones/links/5849ac7508ae5038263d88aa/Text-is-not-the-enemy-How-illiterates-use-their-mobile-phones.pdf) (year not confirmed).
- Swapping words for icons or audio in a design built for higher-literacy users was found to fail; iterative, user-centred design was essential — [PMC4436041 / app review via search](https://pmc.ncbi.nlm.nih.gov/articles/PMC4436041) [unverified detail].

### Inferences
- Build a "literal mode" option: shorter sentences, one instruction per screen, concrete nouns, and no idioms.
- Keep the same navigation and back/home location everywhere; make the next step visible.
- Separate the sensory-load setting (motion, sound, palette, density) from the reading setting (font size, spacing, line focus).

### Gaps
- No strong research base for autism- or ADHD-specific layout claims was found in my search.
- Low-literacy evidence is mostly small studies; testing with real users is needed.
- BDA 2023 guide text not retrieved.

---

## 3. Read-aloud, text-to-speech, speech input, audio-first design

### Takeaway
Microsoft Immersive Reader is the most complete documented model (word highlighting, line focus, text spacing, syllables, picture dictionary). Khan Academy relies on screen readers and offers read-aloud only in Khanmigo responses. Duolingo's official accessibility documentation was not found; user reviews report uneven VoiceOver support and color-only signals.

### Cited Findings
- Microsoft Immersive Reader: Read Aloud highlights each word, with adjustable voice and speed; Line Focus narrows the visible area to one, three or five lines (arrow keys move it); Text Spacing increases character, word and line spacing; also Column Width, Syllables, Picture Dictionary, and Translate. Not available for protected Word for the web documents — [Microsoft Support](https://support.microsoft.com/en-us/education/use-immersive-reader-in-microsoft-edge-1); [Microsoft Support Word](https://support.microsoft.com/accessibility/word/use-immersive-reader-in-word); [Microsoft Education blog 2023](https://www.microsoft.com/en-us/education/blog/2023/06/how-to-enhance-reading-instruction-a-guide-to-immersive-reader-for-educators/)
- Khan Academy Reimagined: built for NVDA, JAWS, VoiceOver; mute-videos-by-default setting. Support states there is no built-in site read-aloud and recommends browser or device tools, admitting they are imperfect — [Khan Academy support](https://support.khanacademy.org/hc/en-us/articles/46935855939469-What-accessibility-features-are-available-in-Khan-Academy-Reimagined); [Khan Academy support, screen readers](https://support.khanacademy.org/hc/en-us/articles/360015349472-What-screen-readers-work-best-with-Khan-Academy-)
- Khanmigo read-aloud: speaks its own responses (not learner-written text); it shows the response as text first, highlights the spoken section, and provides replay. Not on Android app. Newer Reimagined help and an older Khanmigo article conflict on whether content such as exercises can be read aloud — [Khanmigo TTS support](https://support.khanacademy.org/hc/da/articles/23772334788365). Conflict noted, unresolved.
- Khan Academy engineering blog: graphing exercises were rebuilt so screen-reader users can move points and create shapes — [Khan Academy blog](https://blog.khanacademy.org/rebuilding-graphs-for-accessibility-inside-khan-academys-inclusive-design/)
- Community reports: screen readers skip numbers, symbols and answer options in math content — [Khan Academy community forum](https://support.khanacademy.org/hc/da/community/posts/4423028521741/comments/4428612252685) (user reports, anecdotal)
- Duolingo: no official accessibility blog or documentation was found in search. AppleVis user reviews report unlabeled main-screen buttons, skill strength shown by color only (a problem for VoiceOver and low-vision users), and large accessibility swings between releases — [AppleVis reviews](https://www.applevis.com/comment/81285) (anecdotal; dates vary).

### Inferences
- Implement word-level highlight synchronised with speech (Immersive Reader pattern). It serves dyslexic readers, early readers, and adults with low literacy.
- Pair every spoken element with on-screen text, and always offer replay. Speech is the fallback, not the replacement, for text.
- Speech input needs a typed or tap alternative; speech recognition error rates for children and for non-standard accents are higher, but I did not find a source quantifying this in this session.
- Never rely on color alone for mastery state; add shape, icon, or text.

### Gaps
- No primary study on read-aloud effects on comprehension was retrieved.
- Speech input (SR) accuracy for children and multilingual speakers was not researched.
- Duolingo's current accessibility status unverified.

---

## 4. Personalization settings that help

### Takeaway
Text size, line/letter spacing, line focus, high contrast, reduced motion and sound/autoplay toggles are the settings that have documented support. Dyslexia-specific fonts should be offered only as a preference.

### Cited Findings
- Immersive Reader provides text spacing, line focus, column width, and syllables as user controls — [Microsoft Support](https://support.microsoft.com/en-us/education/use-immersive-reader-in-microsoft-edge-1)
- Reduced-motion and autoplay controls are recommended in neurodivergent UX guidance — [AccessibilityChecker](https://accessibilitychecker.org/blog/neurodivergent-ux-design); Khan Academy offers video mute by default — [Khan Academy support](https://support.khanacademy.org/hc/en-us/articles/46935855939469-What-accessibility-features-are-available-in-Khan-Academy-Reimagined)
- Dyslexia font evidence: see section 2 — 2026 meta-analysis finds no substantial benefit; [Strathprints PDF](https://strathprints.strath.ac.uk/97732/1/Azzarello-etal-AD-2026-Does-font-improve-reading-in-dyslexic-children-meta-analysis.pdf)
- Dyslexia-friendly mode as a web feature (line spacing, letter spacing, font choice, background color) is described in a 2021 Smashing Magazine tutorial — [Smashing Magazine 2021](https://smashingmagazine.com/2021/11/dyslexia-friendly-mode-website)

### Inferences
- A minimal, high-value settings panel: text size (up to 200%), line and letter spacing, font (standard sans-serif default, dyslexia font optional), high-contrast theme, reduce motion (also honor the OS prefers-reduced-motion media query), sound on/off and autoplay off, line focus or reading ruler, and simpler layout.
- Persist settings per learner profile, not only per device, so children can carry them across devices.

### Gaps
- No controlled study showing that combined personalization improves learning outcomes was found.

---

## 5. Cultural inclusion and localization

### Takeaway
Culturally neutral scenarios, diverse names and characters, and multilingual support are standard practice. Emotion teaching across cultures needs care: basic facial expressions are recognized above chance across many cultures, but the universality claim is contested.

### Cited Findings
- Emotion recognition: Ekman's group found consistency across literate and preliterate cultures in forced-choice tasks. Gendron, Roberson, van der Vyver and Barrett (2014) argued perceived emotion from faces is not universal, citing method effects — [Greater Good Science Center summary](https://greatergood.berkeley.edu/article/item/do_feelings_look_the_same_in_every_human_face); [Jack et al. 2013 discussion](https://edisciplinas.usp.br/pluginfile.php/2291544/mod_resource/content/2/Visual%20Cognition%202014%20Jack.pdf)
- Yan, Young and Andrews (2017) review cross-cultural similarities and differences in face-emotion recognition; cultural distance predicts recognition gaps (Elfenbein and Ambady meta-analysis) — [York review 2017](https://www-users.york.ac.uk/~ta505/YanYoungAndrews_FaceProcessingReview2017.pdf); [PMC3358835](https://pmc.ncbi.nlm.nih.gov/articles/PMC3358835)
- Own-culture advantage: some cross-cultural work finds advantages for own-culture expressions, mainly in the lower face — [search summary of the above sources]
- Icons that are not culturally adapted have caused usability problems in low-literacy app studies — [PMC9634204 / app review via search](https://pmc.ncbi.nlm.nih.gov/articles/PMC9634204/table/t2)

### Inferences
- Teach emotion through context (what happened, what a person might need) plus words, not through face-only matching; offer varied face images across ages, skin tones and cultures.
- Avoid culturally loaded gestures, holidays, foods and family structures as defaults; let learners pick a scenario set.
- Localize translation with native reviewers, not only machine translation, and test icons with target groups.

### Gaps
- No source found on localization of emotional-vocabulary curricula for children in specific regions.
- No source found on the quality of machine translation for literacy-level text; treat as untested.

---

## 6. Offline and low-bandwidth support (PWA service workers)

### Takeaway
Service workers and caching make a PWA usable offline. Research on learning-app equity is absent from my search; the practical guidance is about payload size, storage limits, and connectivity-aware behavior.

### Cited Findings
- Service workers act as a proxy once they control the site; caching lets the app work offline — [Google Developers codelab](https://developers.google.com/web/fundamentals/codelabs/offline/)
- IndexedDB is preferred over localStorage for offline data, but browsers may clear IndexedDB under low storage — [Medium, offline web app with service workers](https://medium.com/progressive-web-apps/building-offline-webapp-using-serviceworkers-8939a694cc5) (practitioner article)
- Large HTTP payloads fail more often on low or intermittent connections; keep payloads small. navigator.connection.downlink can estimate bandwidth where supported (not available in all browsers) — [same Medium article]
- Not verified in this session: browser support for navigator.connection, storage eviction policies, and any controlled study of learning-app outcomes under low bandwidth.

### Inferences
- Pre-cache lessons, audio and images for the next session; queue progress writes and sync later; use small audio formats or text-to-speech fallbacks.
- Show offline status clearly, and keep offline mode accessible (it must meet the same WCAG criteria).

### Gaps
- No equity-focused research on PWA learning apps was found. This needs a targeted search (e.g., ITU or UNESCO reports on mobile learning in low-bandwidth regions) if it will drive a claim.

---

## Implications for a nonviolent-communication learning app for kids and adults

- Meet WCAG 2.2 AA as the floor: 24 px minimum targets, but design primary controls at 44-48 px for children; check 2.4.11 so sticky bars and sheets do not hide focused controls.
- Treat ADA Title II (WCAG 2.1 AA, compliance 26 Apr 2027 or 2028 for public entities) and EAA (in force since 28 Jun 2025, EN 301 549) as market-entry requirements if selling to public schools or EU users; get counsel on scope.
- Make read-aloud with word highlighting, replay, and line focus a core feature (Immersive Reader pattern), and always pair speech with text; add a typed or tap alternative for speech input.
- Offer a settings panel: text size, spacing, line focus, high contrast, reduce motion, sound and autoplay off, with dyslexia fonts as an optional preference, not as a claim of benefit.
- Build a literal or low-literacy mode: short sentences, one step per screen, consistent navigation, icons that come with text labels, and audio narration. Test with low-literacy adults before launch.
- For emotion and NVC content, teach feelings through situations and needs, not face matching alone; use diverse faces and names, and let learners choose culturally neutral scenarios.
- Never use color alone for progress or mastery; use shape, icon, and text.
- Plan offline support: pre-cache lessons and audio, queue progress writes, keep payloads small, and keep the offline UI accessible.
- Validate all of the above with the actual target groups (children with dyslexia, ADHD, autism, and adults with low literacy), since the research base for neurodivergent and low-literacy specifics is thin.

---

## Source list (primary and secondary, as used)
- W3C WCAG 2.2 "New in 22": https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- W3C Understanding 2.5.8: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum
- ADA.gov Title II web rule: https://www.ada.gov/title-ii-web-rule/
- Federal Register IFR 2026-07663: https://www.govinfo.gov/content/pkg/FR-2026-04-20/html/2026-07663.htm
- EAA e-learning summaries: https://readspeaker.com/blog/european-accessibility-act-e-learning ; https://www.taylorwessing.com/en/interface/2025/accessibility/the-european-accessibility-act-and-its-implementation
- Dyslexia font meta-analysis 2026: https://strathprints.strath.ac.uk/97732/
- Dyslexia Scotland formats: https://dyslexiascotland.org.uk/dyslexia-friendly-typed-formats
- Microsoft Immersive Reader: https://support.microsoft.com/en-us/education/use-immersive-reader-in-microsoft-edge-1
- Khan Academy accessibility: https://support.khanacademy.org/hc/en-us/articles/46935855939469-What-accessibility-features-are-available-in-Khan-Academy-Reimagined
- Emotion recognition debate: https://greatergood.berkeley.edu/article/item/do_feelings_look_the_same_in_every_human_face
- HHS Health Literacy Online (2016): https://odphp.health.gov/healthliteracyonline/2016/what-we-know/full/

Not retrieved in this session: NN/g articles, Microsoft Inclusive Design toolkit, BDA 2023 style guide, Duolingo official accessibility pages. Add these in a follow-up pass if the report needs them.
