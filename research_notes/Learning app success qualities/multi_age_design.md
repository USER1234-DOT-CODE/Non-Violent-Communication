# Multi-age product design: serving children and adults in one brand

Research date: 2026-11-26. Search capacity was limited in this run (two searches hit rate limits, and fetches of several product help pages failed or returned no usable content). Items marked **[UNVERIFIED]** come from background knowledge, not from a source fetched in this run, and must be checked before anyone relies on them. Dates are given where the source shows them; undated sources are marked as such.

## 1. Separate apps vs. profiles vs. age modes

### Takeaway
Brands split along a spectrum: fully separate apps (Duolingo ABC, Khan Academy Kids, Scratch vs. ScratchJr), one app with child-specific content inside a parent-managed account (Headspace for Kids), or OS/platform-level profiles (Apple Child Accounts, Netflix and YouTube Kids profiles). Separate apps give the cleanest tone and safety boundary but cost two products. Profiles keep one brand and one library, but the adult surface has to be kept out of the child's view.

### Cited Findings
- Headspace for Kids is not a standalone product. Its content lives inside the main Headspace app, and children under 13 cannot hold their own accounts. They use the content through a parent's account. [Headspace help: Can I use the subscriptions with kids](https://help.headspace.com/hc/en-us/articles/360048572093-Can-I-use-the-subscriptions-with-kids) (undated; accessed via search result)
- Headspace for Kids is organized into five themes (Calm, Focus, Kindness, Sleep and Wake Up). Each theme has programs for three age bands. Reviews describe the bands as roughly 3-5 or under-5, 6-8, and 9-12. Headspace's own article labels them "First steps (ages 3-5), Curious minds (ages 6-8), and Growing up (ages 9-12)." Session length reportedly runs from about 3 to 9 minutes. [Headspace for Kids meditations](https://www.headspace.com/articles/headspace-for-kids-meditations) (undated); [Internet Matters](https://www.internetmatters.org/advice/apps-and-platforms/wellbeing/headspace-for-kids/) (undated); [Common Sense Media Headspace review](https://www.commonsensemedia.org/app-reviews/headspace-guided-meditation-and-mindfulness) (undated)
- Common Sense Media noted that Headspace for Kids may be less effective for young children who need visual cues than apps that use images to guide breathing. [Common Sense Media](https://www.commonsensemedia.org/app-reviews/headspace-guided-meditation-and-mindfulness) (undated). This is a reviewer's judgment, not a study.
- ScratchJr is listed at ages 5-7 and Scratch at 8+ by the Scratch Foundation and Tynker. Scratch's own guidance calls its 8-16 range a suggested guideline, and adults use it too. A forum user says the difference is readability: Scratch assumes some reading, while ScratchJr is icon-based. [Scratch Foundation tools](https://www.scratchfoundation.org/tools) (undated); [Tynker guide](https://tynker.com/blog/?p=43304) (undated); [Scratch forum](https://scratch.mit.edu/discuss/post/8011529) (undated, forum, low authority). A Thestempedia page claims "37% higher retention" for Scratch with no study cited; treat that as unverified.
- Scratch and ScratchJr are a useful model for a separate-product split: the same underlying concept (block-based creation) is delivered in two products that differ in reading load and input model, not in the idea itself. Design-in-practice work on ScratchJr exists (Bers et al. line of research, 2023 paper in the International Journal of Child-Computer Interaction). [ScratchJr design in practice (2023)](https://sites.bc.edu/devtech/wp-content/uploads/sites/181/2023/07/ScratchJr-design-in-practice-Low-fl_2023_International-Journal-of-Child-Com.pdf)
- Apple Family Sharing and Screen Time support a child account managed by a parent: family groups, Screen Time schedules and time limits, and blocking of content and features. The help page fetched in this run did not cover content filters or purchase-approval details. [Apple Mac User Guide: child accounts](https://support.apple.com/guide/mac-help/set-up-a-child-account-mh26723/mac) (undated). Apple's guide notes Siri AI is "not available for users under 13."
- Nintendo's approach is a single hardware and library that is marketed across ages, with parental controls set through a parent or guardian account and a parental controls app, including spending controls. Age ratings are per title (ESRB/PEGI), not per platform. [Nintendo Switch: a parent guide (Parent Zone)](https://parentzone.org.uk/parents-guide-nintendo-switch) (undated); [Internet Matters Switch family article](https://www.internetmatters.org/hub/news-blogs/is-the-nintendo-switch-the-perfect-family-games-console/) (undated, partly sponsored content). Nintendo's own design philosophy writing was not retrieved in this run.

### Inferences
- The "age band inside one product" model (Headspace for Kids) works when the content differs but the mechanic is the same. A separate app (ScratchJr) makes more sense when the reading load and input model differ enough that one interface cannot serve both without compromise.
- Parent-held accounts with child-scoped content (Headspace) avoid a child needing their own login, which also reduces data-collection exposure for under-13s.

### Gaps
- Khan Academy Kids and Duolingo ABC: the fetch of the Khan Academy Kids page failed, and the Duolingo ABC search was rate-limited. Current age ranges and the exact relationship to the main apps are **[UNVERIFIED]**. Background knowledge: Khan Academy Kids is aimed at roughly ages 2-8; Duolingo ABC is a separate free app for early readers, launched around 2020. Confirm on the App Store listings.
- Netflix and YouTube Kids profile models were not researched in this run. **[UNVERIFIED]** background: YouTube Kids is a separate app with parent-set content levels, and Netflix uses a profile model with a kids profile that restricts ratings.
- Minecraft Education, Toca Boca, and Calm Kids were not researched in this run.

## 2. Profile switching, parental gates, and parent-managed kid profiles

### Takeaway
The most consistent pattern is a parent-controlled layer that sits above child profiles: the parent holds the account, sets time limits and purchase approval, and the child profile is a restricted view. Parental gates are the main ask-an-adult check before leaving a child space or making a purchase.

### Cited Findings
- Apple's Screen Time model: parent-managed child accounts with schedules, time allowances, and feature and content blocks. [Apple guide](https://support.apple.com/guide/mac-help/set-up-a-child-account-mh26723/mac) (undated)
- Nintendo's model: parent or guardian account on the console, with a separate parental controls app and spending controls. [Parent Zone](https://parentzone.org.uk/parents-guide-nintendo-switch) (undated)
- A study of parental control apps (year not confirmed in the search result) found 49% offered an interface only for parents, and 49% offered an interface for both parents and teens, though the teen interfaces were "extremely limited." Only about 4% of features helped teens cope with risk. [NSF PAR record: Beyond parental control](https://par.nsf.gov/biblio/10133416-beyond-parental-control-designing-adolescent-online-safety-apps-using-value-sensitive-design) (year and sample not confirmed)
- A 17-pair prototype study reported that parents and children preferred a new design over existing parental control apps when they valued privacy, trust, freedom, and balance of power. A 19-pair co-management study found both parents and teens disliked a feature that let them hide apps from each other, and parents valued joint oversight more than teens did. [NSF PAR records](https://par.nsf.gov/biblio/10530845) (year not confirmed; sample sizes from search summary, verify in full text)

### Inferences
- Parental gates should be placed at boundaries that matter (leaving a child space, purchases, account settings), not on every interaction, or they teach kids to guess.
- Teen-facing parental tools that show a teen what is monitored, and why, rather than hiding it, appear to be better received in the studies above. The co-management result suggests "hide from each other" features cause friction for both sides.

### Gaps
- No primary source fetched for Google Family Link or Microsoft Family Safety, which would strengthen this section.
- Current (2026) parental gate guidance from app stores (Apple and Google child-directed app rules) was not retrieved.

## 3. Tone, visual style, vocabulary, and character across age bands

### Takeaway
NN/g's child research supports concrete, specific instructions that build on existing mental models, and large touch targets for young children. Teen research warns against stereotypes (e.g., assuming teens want glitzy, blinking design) and against condescension. Shared "all-ages" aesthetics usually rely on strong craft and on humor and character that works on several levels, rather than on one segment's style.

### Cited Findings
- NN/g on children (ages 3-12): children's reasoning is still developing, so interfaces should show clear, specific instructions and build on prior knowledge. Touch gestures such as tapping and swiping with large targets are easy for children. Fine gestures like dragging with a mouse or trackpad are hard for young children. [NN/g video: Designing for Children](https://www.nngroup.com/videos/designing-children/) (undated); [NN/g young users topic](https://www.nngroup.com/topic/young-users/) (undated). NN/g's own children report lists 156 tips; full text is paywalled and was not read.
- NN/g on usability testing with children: pair sessions worked best for ages 6-8, individual sessions were as good for under 6 and over 8. Parent consent and child assent are needed. [NN/g search summary](https://www.nngroup.com/topic/young-users/) (undated)
- NN/g on teens (ages 13-17): 3rd edition, 124 guidelines, based on three rounds of research over 13 years; 100 teens tested 210 websites and 30 apps across the US, UK, and Australia. Teens are goal-oriented, expect ease of use, and often give up quickly, which the report links to reading and research skills. Older NN/g findings say teens do not like glitzy, blinking graphics, and recommend short sentences, familiar words, and bullets for key steps. [NN/g teen report](https://www.nngroup.com/reports/teenagers-on-the-web/) (3rd edition; year not shown on the page). The "glitzy graphics" and "short sentences" points come from older NN/g Alertbox pieces (year not confirmed in this run).
- The NN/g teen report explicitly rejects the assumption that teens are uniformly tech-savvy, which argues against both "teens will figure it out" and "teens are just like adults" designs.

### Inferences
- Segmentation should happen at the level of vocabulary, reading load, and feedback density. Visual language can be shared as long as the sizing, density, and motion are tuned.
- For a teen band, the failure modes are condescension (childish icons, "Great job, superstar!") and over-styling. For a child band, the failure modes are dense text and fine-motor inputs.

### Gaps
- No Pixar-principle or Nintendo design-philosophy source was retrieved in this run. Pixar's "story is for everyone, and adults laugh at different things than children" idea is widely cited; the primary source (talks and interviews) needs a fetch before citing.
- No study on how character use differs across age bands was retrieved.

## 4. Family co-use and joint media engagement

### Takeaway
The Joan Ganz Cooney Center's joint media engagement (JME) work is the central reference: parent-child co-use is frequent and valuable when the media invites conversation and shared action. Designs that make the parent a participant (not only a supervisor) are the stated goal.

### Cited Findings
- Cooney Center framing: JME is spontaneous and designed experiences of people using media together. [Cooney Center AERA 2014 slides](https://www.slideshare.net/slideshow/aera-april2014-takeuchipressey/34674838) (2014)
- Cooney Center parent survey (figures reported in a search summary, not independently verified): 52% of children co-engaged with a parent on TV on a typical day, averaging 49 minutes. Parents co-engage more with younger children than older ones; siblings are children's most common JME partner. [Cooney Center coviewing and JME work](https://joanganzcooneycenter.org/2012/02/14/the-cooney-center-presents-the-new-coviewing/) (around 2011-2014; verify figures in the primary reports)
- *The New Coviewing: Designing for Learning through Joint Media Engagement* (Takeuchi and Stevens) is a design guide for children's cross-platform media, linking coviewing and JME research. [Cooney Center](https://joanganzcooneycenter.org/?p=6375) (undated; likely 2011-2014 era)
- Cooney Center's *Family Time with Apps* / *Apps en familia* guide offers tips for parents and caregivers on choosing and using apps together. [Cooney Center](https://joanganzcooneycenter.org/?p=4769) (undated)
- Cooney Center with Common Sense Media (2021) surveyed parents and educators on digital media use among young children. [Cooney Center](https://joanganzcooneycenter.org/press/) (2021)

### Inferences
- A parent-child task that needs both people (one reads, one acts; one holds the map, one drives) is a more reliable co-use design than a child-only game with a parent watching.
- Prompts for the adult that are not childish (questions, not instructions) can carry JME without pulling the adult into a kids' voice.

### Gaps
- Current (2024-2026) JME research was not found in this run. Treat the figures above as 2011-2014 era.
- No direct study on NVC or conversation-based apps and co-use was found.

## 5. Shared goals and co-use mechanics

### Takeaway
Shared goals work when a single activity has an adult-level payoff and a child-level entry point. The strongest examples in the sources are shared play (Nintendo local multiplayer) and shared logs (Headspace session with a parent account), but no source here measured outcomes.

### Cited Findings
- Nintendo marketing and reviews recommend titles with local multiplayer and pass-the-controller play across ages (e.g., party games). Age ratings differ per title. [Internet Matters](https://www.internetmatters.org/hub/news-blogs/is-the-nintendo-switch-the-perfect-family-games-console/) (undated; partly sponsored). Evidence of outcomes is not provided.

### Gaps
- No source on designing shared goals or measured co-use outcomes was retrieved.

## 6. Teens: avoiding condescension, autonomy, and privacy

### Takeaway
Teens need a visible, respectful adult experience and autonomy from parents. Designs that give teens privacy and a clear sense of what parents can see are better received than designs that monitor silently or give teens only a restricted view.

### Cited Findings
- NN/g: 13-17 year olds are goal-oriented, expect easy-to-use products, and tend to give up quickly. Research refutes stereotypes such as teens being universally tech-savvy. [NN/g teen report](https://www.nngroup.com/reports/teenagers-on-the-web/) (3rd edition)
- Adolescent privacy literature frames 13-17 as a distinct stage, with weaker legal protections than under-13 (COPPA covers under 13). Restrictive monitoring carries a cost to teen autonomy and parent-teen trust. [NSF PAR search summary, Beyond parental control and related papers](https://par.nsf.gov/biblio/10547848) (years not confirmed)
- Participatory design with teens as primary stakeholders is recommended in the same literature. [NSF PAR records](https://par.nsf.gov/biblio/10525795) (year not confirmed)

### Inferences
- A teen band should expose the same content as the adult band with adult-level copy, plus a visible "what your parent can see" surface where a parent account is linked.
- Avoid kid-style badges, mascots, and praise copy for teens. Use neutral, specific feedback.

### Gaps
- No primary source on teen tone preference in learning apps was found. The NN/g teen report's detailed writing and visual guidelines were not readable without the paywalled report.

## 7. Adult/child creative-tool split (Toca Boca, adult creative apps)

### Gaps
- Not researched in this run. Background (**[UNVERIFIED]**): Toca Boca products are open-ended and child-directed with no reading requirement; adult creative apps (e.g., Procreate, Blender) use professional UI. Verify before citing.

## Implications for a nonviolent-communication learning app for kids and adults

- Prefer a shared core (same concepts, same feelings-and-needs vocabulary, same scenarios) with two surfaces (child and adult) rather than two products, unless the reading and input models diverge enough to need separate apps (the ScratchJr vs. Scratch pattern).
- Keep the child surface to clear, specific, one-step instructions that build on familiar emotions and situations; use large tap targets and avoid drag-heavy interactions for young children (NN/g children guidance).
- Give teens and adults the same ideas in adult copy, without mascots, praise stickers, or "superstar" language; avoid over-styled, flashy visuals that teen research flags as unwelcome.
- Place parental gates at real boundaries (leaving a child space, purchases, account and sharing settings), not on every interaction, and avoid gates that teach children to guess.
- Design for joint media engagement: include activities that need an adult and a child to do different things together (one plays a scenario, one reflects on the feeling-and-needs question), with prompts for the adult that are questions, not instructions (Cooney Center JME framing, 2011-2014 era; needs refresh).
- For teens, show a visible "what a parent can see" surface when a parent account is linked, and avoid silent monitoring or features that hide the app from a parent; the co-management studies found both sides disliked hidden-app features.
- Use age bands inside one product for content (e.g., Headspace for Kids' three bands) if the content differs but the core activity is the same; test sessions by band (NN/g suggests pair sessions for ages 6-8).
- Verify app-store and data-protection constraints (COPPA under 13, teen protections weaker) before adding any account or data collection for under-13 users.
