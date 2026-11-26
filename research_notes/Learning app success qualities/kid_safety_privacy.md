# Child Safety, Privacy and Ethical Design for Kids' Learning Apps (US, UK, EU, App Stores)

Scope note: Current as of late 2026 (today's date in this session: 2026-11-26). Search tooling was rate-limited and several primary pages returned 403/404 or redirects, so many items below rest on law-firm and press summaries and are flagged as such. Nothing here is legal advice. Items marked **[UNVERIFIED]** came from background knowledge or were not confirmed in this session and need checking against primary sources before use.

## 1. US COPPA, including the 2025 amended Rule

### Takeaway
The amended COPPA Rule was published April 22, 2025, took effect June 23, 2025, and its main compliance deadline was April 22, 2026, which has now passed. Most of the new obligations are in force and the FTC has said it will enforce them. Any kids' learning app with AI features should assume the amended Rule applies now.

### Cited Findings
- The FTC's COPPA page describes the Rule as imposing requirements on operators of sites or services directed to children under 13, links to the Federal Register text dated 2025/04/22, and lists a February 25, 2026 FTC policy statement encouraging age-verification technologies to protect children online — [FTC COPPA Rule page](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa); [FTC press release, Feb 25 2026](https://www.ftc.gov/legal-library/browse/rules/childrens-online-privacy-protection-rule-coppa) (page lists the release; details of the statement not read).
- Publication April 22, 2025; effective June 23, 2025; compliance deadline April 22, 2026 for most provisions, with exceptions for § 312.11(d)(1), (d)(4) and (g) that the summary did not detail — [Hunton / Federal Register summary via search](https://www.hunton.com/privacy-and-cybersecurity-law-blog/ftc-publishes-final-coppa-rule-amendments); [Bass Berry, "Amendments to the COPPA Rule Now in Effect"](https://www.bassberry.com/news/amendments-to-the-coppa-rule-now-in-effect/); [Federal Register text](https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule) (fetch redirected; dates confirmed only through the summaries).
- Multiple firms agree the April 22, 2026 date was not moved; a May 2026 Finnegan article calls it a hard deadline and says the new obligations now apply — [Finnegan, "COPPA's Amended Rule Is Now in Full Effect"](https://www.finnegan.com/en/insights/articles/coppas-amended-rule-is-now-in-full-effect-what-operators-need-to-know.html) (search snippet; not fetched).
- Key new obligation reported: separate verifiable parental consent before disclosing a child's personal information to third parties, including for targeted advertising — [Hunton](https://www.hunton.com/privacy-and-cybersecurity-law-blog/coppa-rule-amendment-compliance-deadline-approaches).
- Key new obligation reported: a written information security program — [BBB National Programs, "Reminder: Amended COPPA Rule Compliance Date is Approaching"](https://bbbprograms.org/media/insights/blog/coppa-amended) (search snippet).
- Safe-harbor programs had an earlier deadline of October 22, 2025, per one summary — [BBB National Programs](https://bbbprograms.org/media/insights/blog/coppa-amended) (search snippet; single source).
- Source conflict: Hunton calls these the "January 2025" amendments; the Federal Register and other firms date publication to April 2025. The compliance date (April 22, 2026) is consistent across sources.
- FTC enforcement posture: an April 2026 Taft piece describes the FTC as starting enforcement on the compliance date, and a Davis Polk client update says FTC leadership stressed enforcement priority — [Davis Polk, "FTC Prioritizes COPPA Enforcement; New Compliance Obligations Take Effect"](https://www.davispolk.com/insights/client-update/ftc-prioritizes-coppa-enforcement-new-compliance-obligations-take-effect) (search snippet; not fetched).
- Edtech enforcement example: FTC v. Edmodo (proposed settlement, 2023). Alleged collection of children's data without verifiable parental consent, use for advertising, and pushing COPPA duties onto schools and teachers. Settlement: $6 million, a bar on requiring students to provide more personal data than necessary, and destruction of models/algorithms built from data collected without verifiable parental consent. Edmodo shut its US operations in 2022; commentary said the settlement needed court sign-off, which was not confirmed — [FTC blog on Edmodo](https://search.ftc.gov/business-guidance/blog/2023/05/oh-no-you-dont-edmodo-ftc-sues-ed-tech-company-violating-school-kids-privacy); [Inside Privacy summary](https://www.insideprivacy.com/childrens-privacy/ftc-announces-coppa-settlement-against-ed-tech-provider-including-strict-data-minimization-and-data-retention-requirements/) (search snippets).
- Other non-edtech COPPA settlements reported: Microsoft $20M (Xbox Live under-13 data) and Amazon $25M (Alexa voice recordings retained) — [Bloomberg Law](https://news.bloomberglaw.com/esg/amazon-microsoft-deals-on-kids-data-enforce-ftcs-privacy-vow) (search snippet; figures not verified against FTC releases).

### Inferences
- Because the Edmodo order puts the consent obligation on the provider, a learning app should not rely on the school's authorization alone without checking current FTC guidance on school authorization.
- The "separate consent for third-party disclosure" rule makes any third-party SDK or AI model vendor receiving child data a consent question, not just a disclosure question.
- The written security program requirement implies a documented data-retention and security program for any app collecting child data.

### Gaps
- Exact text of the verifiable parental consent methods (including any new methods added in 2025) was not retrieved. The Federal Register fetch redirected. **[UNVERIFIED]** Check 16 CFR 312.5 on the Federal Register or eCFR.
- Exact data-retention and deletion requirements and the § 312.11 exceptions were not confirmed.
- The FTC's Feb 25, 2026 age-verification policy statement was not read.
- Whether the Edmodo settlement was finalized by a court was not confirmed.

## 2. UK Age Appropriate Design Code (Children's Code) and related UK law

### Takeaway
The ICO's Children's Code has 15 flexible standards for online services likely to be accessed by children. The best-interests standard, high-privacy default settings and the nudge-technique standard matter most for a learning app. I could confirm only the names of the first seven standards and two gist points; the remaining eight were not verified.

### Cited Findings
- The code contains 15 standards. Confirmed names from search results: best interests of the child; data protection impact assessments; age-appropriate application; transparency; detrimental use of data; policies and community standards; default settings — [ICO Age Appropriate Design Code guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/) and [ICO FAQs on the 15 standards](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/faqs-on-the-15-standards-of-the-children-s-code/) (search snippets; the ICO page returned HTTP 403 on fetch).
- Default settings should be "high privacy" by default; the nudge-technique standard covers designs that encourage children to give unnecessary data or relax privacy settings — same ICO sources (search snippet).
- Age-appropriate application: either establish age with a level of certainty matched to the risk, or apply the code to all users — same ICO sources (search snippet).
- **[UNVERIFIED, from background knowledge]** Standards 8–15 are commonly listed as: data minimisation, data sharing, geolocation, parental controls, profiling, nudge techniques, connected toys and devices, and online tools. The numbering and wording need to be checked on the ICO page.
- The code is a statutory code of practice under the UK Data Protection Act 2018 and the UK GDPR. The ICO's guidance says it applies to services "likely to be accessed" by children under 18 — **[UNVERIFIED]** wording to check.

### Inferences
- A learning app that is likely to be used by children needs a DPIA, high-privacy defaults, and no nudging of kids toward weaker privacy settings or more data sharing.
- Gamified features (streaks, rewards) should be assessed under the nudge-technique and detrimental-use standards.

### Gaps
- Full text of standards 8–15 and the ICO's exact definition of "likely to be accessed" were not retrieved (ICO page returned 403; 5Rights page returned 404).
- The UK age of digital consent (13 under the DPA 2018) was not verified in this session.
- Ofcom's Online Safety Act child-safety duties (children's codes, age assurance from July 2025) were not researched. **[UNVERIFIED]** These may apply to user-to-user and search services and need checking for any chat or AI feature.

## 3. EU: GDPR protections for children and the Digital Services Act

### Takeaway
Not researched in this session. Only background knowledge is available, and none of it is sourced here.

### Cited Findings
- None verified in this session.

### Inferences
- A pan-EU learning app will likely need to satisfy GDPR consent-for-information-society-services rules, the national age of consent (set between 13 and 16 by member states), and the DSA Article 28 protections for minors (prohibition on profiling-based ads targeting minors on online platforms). These are the points a researcher should verify.

### Gaps
- GDPR Article 8 (conditions for children's consent) and national ages of digital consent: not searched.
- DSA Article 28 (protection of minors online) and the Commission's 2025 guidelines on it: not searched.
- EU AI Act obligations relevant to AI features used by minors: not searched.

## 4. US state laws (2025–2026)

### Takeaway
California's SB 243 (companion chatbots, signed October 13, 2025) is the clearest state rule affecting AI features used by minors. App-store age-verification statutes in Utah and Texas and California's AADC status were not verified in this session.

### Cited Findings
- California SB 243 was signed October 13, 2025 and regulates "companion chatbots." Most requirements took effect January 1, 2026; annual reporting starts July 1, 2027. For known minors: AI disclosure by default, a reminder that the chatbot may not be suitable for some minors, a bar on exposing minors to sexual content, and break reminders at three-hour intervals — [TechCrunch, Oct 13 2025](https://techcrunch.com/2025/10/13/california-becomes-first-state-to-regulate-ai-companion-chatbots); [Skadden, "New California 'Companion Chatbot' Law..."](https://www.skadden.com/insights/publications/2025/10/new-california-companion-chatbot-law); [Future of Privacy Forum](https://fpf.org/blog/understanding-the-new-wave-of-chatbot-legislation-california-sb-243-and-beyond/); enrolled text at [LegiScan](https://legiscan.com/CA/text/SB243/) (summaries from search results; full statute not read).
- SB 243 gives a private right of action with damages of the greater of actual damages or $1,000 per violation, plus fees — same sources (search snippets).
- Open issue: minor-specific duties apply only where the operator "knows" the user is a minor, and the statute does not define "knows." Commentators flag interaction with AB 1043, a separate California age-assurance law — [FPF](https://fpf.org/blog/understanding-the-new-wave-of-chatbot-legislation-california-sb-243-and-beyond/) (search snippet). AB 1043's effective date was not confirmed.

### Inferences
- An app that knows or could infer a user is a minor should assume SB 243's minor protections apply, and should not rely on the "unknown age" gap.
- Disclosure that the bot is an AI and periodic reminders are a cheap, low-risk design baseline.

### Gaps
- California AADC (Age-Appropriate Design Code Act) status: the law was enjoined in litigation in 2023 and further rulings followed. **[UNVERIFIED]** Current status was not checked. Search this before relying on it.
- Utah and Texas app-store age-verification laws (Utah SB 142 and Texas SB 2420 were reported in 2025) and their effective dates and injunction status: not searched. **[UNVERIFIED]** Check current status.
- AB 1043 text and effective date: not verified.
- Other state AI-companion or minors laws: not searched.

## 5. App store rules: Apple App Store Kids Category and Google Play Families

### Takeaway
Apple's Kids Category bars links out, purchases and distractions outside a parental gate, and says kids apps should not include third-party analytics or third-party advertising, with narrow exceptions. Google Play's Families policy requires child-audience ads to come only from Families Self-Certified Ads SDKs and restricts persistent identifiers and precise location for child-only apps. Neither store has AI-specific kids rules; the general AI and chatbot rules were not fetched in full.

### Cited Findings
- **Apple Guideline 1.3 (Kids Category)**: Kids Category apps must not include links out of the app, purchasing opportunities, or other distractions unless in an area behind a parental gate. They must comply with applicable children's privacy laws worldwide. They may not send personally identifiable information or device information to third parties. They should not include third-party analytics or third-party advertising. Narrow exceptions exist: third-party analytics may be allowed if it does not collect or transmit the IDFA or identifiable information about children, their location or their devices; third-party contextual ads may be allowed with public practices that include human review of ad creatives for age appropriateness — [Apple App Review Guidelines, §1.3](https://developer.apple.com/app-store/review/guidelines/) (fetched; paraphrased, not quoted at length).
- **Apple Guideline 5.1.4 (Kids)**: Birthdate and parental contact information may be requested only for complying with children's privacy laws. Apps for kids or collecting personal data from minors must have a privacy policy and comply with children's privacy statutes. The parental gate is generally not the same as obtaining parental consent for data collection. Apps not in the Kids Category may not use "For Kids" or "For Children" in metadata (Guideline 2.3.8) — same page.
- **Apple, AI-related**: Neither 1.3 nor 5.1.4 has AI-specific kids rules. Related general provisions include 5.1.2(i) (disclosure and explicit permission before sharing personal data with third-party AI), 4.7 (chatbots and mini apps), and 1.2 (user-generated content, including AI content creation apps) — same page.
- **Apple parental gate**: Apple's developer page on parental gates is at [developer.apple.com/app-store/parental-gates](https://developer.apple.com/app-store/parental-gates/) (search result; not fetched). The gate is required for external links, purchases and similar actions.
- **Google Play Families (target audience)**: Developers must declare target age groups. Apps for toddlers or preschoolers should select only the youngest group. Mixed-audience apps must make sure ads shown to children come only from Families Self-Certified Ads SDKs (through a neutral age screen where needed) — [Google Play Families policy summary](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en) (fetched).
- **Google Play ads rules**: No interest-based advertising or remarketing for child or unknown-age users. Prohibited formats include disruptive full-screen ads without a clear dismiss option, rewarded or opt-in ads that cannot be closed after 5 seconds, launch-time interstitials, and ads that look like app content. Manipulative tactics to drive ad views or purchases are prohibited. Virtual coins must be distinguished from real money — same page (fetched).
- **Google Play data rules**: Child-only apps may not transmit AAID, IMEI, IMSI, MAC or SSID, and may not request location or precise location. Mixed-audience apps may not transmit these identifiers from children or unknown-age users. Developers must disclose all personal and sensitive data collected from children, including by SDKs and APIs — same page.
- **Google Play social features**: Social apps need an in-app online-safety reminder, adult action before children can exchange personal information, and adult controls for social features — same page.
- **Google Play external links**: The policy has no standalone external-link rule; it prohibits links to sites that violate Play policies and restricts webview-only and affiliate-driven apps — same page.
- **Google Play SDKs**: Child-only apps may use only SDKs approved for child-directed services. Ads for children must come from self-certified SDKs. Developers remain responsible for the SDKs they use — same page.
- **Google Play self-certified SDK program status**: Search results gave conflicting windows (closed after October 31, 2024; reopening in 2025). Current status not confirmed — [Google Play Families Self-Certified Ads SDK policy](https://support.google.com/googleplay/android-developer/answer/12918983) (search snippet).

### Inferences
- Under Apple's rules, any AI or chatbot SDK that receives child data is effectively a third-party service, which likely rules it out for the Kids Category unless it is first-party or narrowly exempt. This is an inference from the 1.3 text, not an Apple statement.
- Google's identifier and location bans for child-only apps are stricter than COPPA in some respects, so a mixed-audience design must use a neutral age screen.

### Gaps
- Apple's live guideline pages have no shown last-updated date in the fetched text; treat the quoted text as current as of the fetch, not guaranteed for 2026.
- The "parental gate" definition and required form (Apple) were not read from the parental-gates page.
- Google Play: no AI-specific rules found on the policy page.

## 6. Dark patterns and ethical design for kids: streaks, loot-box rewards, notifications, infinite scroll

### Takeaway
Not researched in this session. No sourced material from 5Rights Foundation, Common Sense Media, or the FTC on these patterns was obtained, though the Google Play policy (fetched) does prohibit manipulative tactics for ad views and purchases.

### Cited Findings
- Google Play prohibits "manipulative tactics" aimed at driving ad views or in-app purchases in Families apps — [Google Play Families policy](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en) (fetched).
- The FTC's 6(b) orders (below) ask companies how they monetize engagement with chatbots and how they develop characters, which signals FTC interest in engagement-driven design — [FTC press release, Sept 11 2025](https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-launches-inquiry-ai-chatbots-acting-companions) (fetched).
- The UK ICO's nudge-technique standard (see section 2) directly covers designs that push children toward unnecessary data disclosure or weaker privacy settings — [ICO guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/age-appropriate-design-a-code-of-practice-for-online-services/) (search snippet).

### Inferences
- Streaks, loot-box-style rewards, and autoplay or infinite feeds are high-risk patterns for a children's app, even when they are not ad-related, because the Google Play and ICO rules reach them indirectly through "manipulation" and "nudge" language.

### Gaps
- 5Rights Foundation reports and guidance on design features: not searched (5Rights page returned 404).
- Common Sense Media / Common Sense Privacy Program ratings and criteria: not searched.
- FTC 2022 "Bringing Dark Patterns to Light" report and FTC action on loot boxes or in-game currencies (e.g., Genshin Impact, 2025): not searched. **[UNVERIFIED]** Check.
- Any evidence base on streaks or notifications and child wellbeing: not searched.

## 7. AI chatbots and minors: regulatory actions and safe design

### Takeaway
The FTC's September 2025 6(b) inquiry into AI companion chatbots is a study, not an enforcement action, and no report was found. California SB 243 is the main enacted state rule. Safe design patterns for kids' AI features were not sourced in this session.

### Cited Findings
- On September 11, 2025, the FTC issued Section 6(b) orders to seven companies: Alphabet, Character Technologies, Instagram, Meta Platforms, OpenAI OpCo, Snap and X.AI. The orders ask how firms measure, test and monitor harms to children and teens, how they restrict minors' use, how they inform parents, whether they comply with COPPA, and how they monetize engagement and use or share personal information from chat — [FTC press release](https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-launches-inquiry-ai-chatbots-acting-companions) (fetched). The vote was 3-0.
- The FTC release does not give a deadline or say what happens to the findings. The usual 6(b) output is a staff report — [DLA Piper summary, Sept 2025](https://www.dlapiper.com/en/insights/publications/2025/09/ftc-ai-chatbots) (search snippet). No report was found as of this session.
- California SB 243 (see section 4) requires disclosure to minors that they are talking to an AI, reminders, a bar on sexual content for minors, and break reminders, where the operator knows the user is a minor — [TechCrunch](https://techcrunch.com/2025/10/13/california-becomes-first-state-to-regulate-ai-companion-chatbots).
- Apple 5.1.2(i) requires disclosure and explicit permission before sharing personal data with third-party AI, and 4.7 covers chatbot apps — [Apple guidelines](https://developer.apple.com/app-store/review/guidelines/) (fetched).

### Inferences
- The FTC 6(b) focus on "companion" framing suggests open-ended or emotionally engaging chat for minors is the highest-scrutiny category. This is an inference from the orders' wording, not an FTC statement.
- Under SB 243 and COPPA's third-party consent rule, a chatbot that sends a child's conversation to a model provider is a disclosure and consent issue.

### Gaps
- Safe design patterns (age-gated chat, crisis escalation, content filtering, no open-ended chat for young kids): no sources found in this session. Should be sourced from FTC, Common Sense, or the eSafety/Ofcom guidance.
- Other 2025–2026 state AG actions against AI chatbots for minors: not searched.
- Whether the FTC has issued a 6(b) staff report or enforcement action since September 2025: not found.

## 8. School data privacy: FERPA, student data privacy agreements, Student Privacy Pledge

### Takeaway
Not researched in this session. The Edmodo order (section 1) is the only sourced school-data item, and it points to the provider, not the school, bearing COPPA consent duties.

### Cited Findings
- FTC v. Edmodo: the order requires the provider to stop putting consent duties on schools and bars requiring students to give more data than needed — [FTC blog](https://search.ftc.gov/business-guidance/blog/2023/05/oh-no-you-dont-edmodo-ftc-sues-ed-tech-company-violating-school-kids-privacy) (search snippet).

### Inferences
- An edtech app should not assume the school's authorization replaces parental consent under COPPA without checking current FTC school-authorization guidance.

### Gaps
- FERPA (34 CFR Part 99) and school official exception: not searched.
- Student Privacy Pledge (Future of Privacy Forum, status 2025–2026): not searched.
- Common Sense Privacy Program ratings and data privacy agreements (e.g., NDPA / state DPAs): not searched.
- UK DfE and EU school-data guidance: not searched.

## Implications for a nonviolent-communication learning app for kids and adults

- Treat the app as child-directed for any child-likely use: assume COPPA's amended Rule (compliance date April 22, 2026, now passed) applies, and get separate verifiable parental consent before sending child data to any third party, including AI or analytics vendors.
- Avoid third-party analytics and third-party advertising in any build that a child can open. For Apple, the narrow exceptions require no identifiers and no child data; for Google Play, use Families-certified ad SDKs only, and no persistent identifiers or precise location for child-only builds.
- Keep the kid and adult experiences separate. Route kids to a neutral age screen or a separate kids' build, and keep adult-only features (including open-ended chat) behind an adult action.
- If the app has any AI chat, do not offer open-ended free chat to young children. Use scripted or constrained NVC practice for kids, disclose clearly that the bot is an AI, add periodic reminders, and treat any signal of a minor as triggering SB 243 minor protections.
- Build crisis and harm escalation into any chat feature (for conflict or self-harm language). Sourcing for the escalation pattern itself was not found in this session and needs a separate check.
- Design defaults to high privacy and data minimisation (ICO standards); no nudges toward more data or weaker privacy settings; no streak or loot-box mechanics that pressure children, given the ICO nudge standard and the Google Play "manipulative tactics" ban.
- Give parents a clear dashboard for consent, data access, and deletion, with a documented security and retention program (COPPA written security program requirement).
- Before launch, verify the open items: the COPPA verifiable consent methods text, the ICO standards 8–15, DSA Article 28 and GDPR Article 8 for EU markets, California AADC and AB 1043 status, Utah/Texas app-store laws, FERPA and the Student Privacy Pledge if the app is sold to schools, and whether the FTC has published a 6(b) AI-chatbot report.
