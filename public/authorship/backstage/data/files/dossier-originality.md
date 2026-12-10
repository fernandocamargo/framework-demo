# Dossier 2: originality, homogenization, memorization, rules, resistance, access

Facts only, gathered 2026-12-09. Every URL below was opened in this session unless marked "(unverified)".
Tags: SUPPORTS / CHALLENGES / CONTEXT, relative to the author's view that the work is his (ideas and decisions his, an AI agent drafted most sentences).
"Found" = read in the source. "Inference" = mine, kept apart and labelled.
Quotes are at most one short phrase per source.

---

## 1. Novelty of LLM ideas

Source A: Si, Yang, Hashimoto, "Can LLMs Generate Novel Research Ideas?", arXiv 2409.04109 (submitted 6 Sep 2024). Opened the abstract page https://arxiv.org/abs/2409.04109 and the full text https://arxiv.org/pdf/2409.04109 (text extracted locally).

Found:
- Design: 49 expert-written ideas ("Human"), 49 LLM ideas ("AI"), 49 LLM ideas re-ranked by a human ("AI + Rerank"), on 7 NLP topics. 79 expert reviewers wrote 298 unique reviews blind. 49 experts wrote the human ideas. (SUPPORTS the "AI can contribute ideas" side; CONTEXT for the author.)
- Novelty (1-10 scale, per-review Test 1): Human 4.84, AI 5.64, AI+Rerank 5.81. Both AI conditions beat human (p < 0.01). Source: Section 5.1 of the PDF.
- Excitement: Human 4.55, AI 5.19 (p = 0.04), AI+Rerank 5.46 (p = 0.00).
- Feasibility: Human 6.61, AI 6.34, AI+Rerank 6.44. Differences not significant in Table 7 (the abstract says "slightly weaker"). Overall: Human 4.68, AI 4.85, AI+Rerank 5.34 (only the last significant, p = 0.04).
- Duplication ("lack of diversity"): from 4,000 seed ideas per topic, only about 200 were non-duplicates (similarity cut-off 0.8). The share of new ideas keeps falling as generation continues. (CHALLENGES: the model repeats itself; novelty does not scale by sampling more.)
- Human experts spent on average 5.5 hours on their idea. Reviewers' novelty scores correlate with overall score (r = 0.725); feasibility barely (r < 0.1). (CONTEXT: reviewers reward novelty.)
- The LLM agent was heavily scaffolded: retrieval, over-generate and rank, dedup. It was not a bare chat prompt.
- Authors' own caveat: expert novelty judgement is hard; they propose an execution study.

Source B: Si, Hashimoto, Yang and others, "The Ideation-Execution Gap", arXiv 2506.20803. Opened https://arxiv.org/abs/2506.20803 (abstract only).
Found:
- 43 expert researchers executed randomly assigned ideas (human or LLM), more than 100 hours each, then wrote a 4-page paper. After execution, scores of LLM ideas fell significantly more than those of human ideas on novelty, excitement, effectiveness and overall (p < 0.05). For many metrics human ideas then ranked higher. (CHALLENGES: ideas that look novel on paper do not hold up when built.)
- Exact post-execution scores not in the abstract (not read).

Source C: McCoy, Smolensky, Linzen, Gao, Celikyilmaz, "How Much Do Language Models Copy From Their Training Data? (RAVEN)", arXiv 2111.09509. Opened https://arxiv.org/abs/2111.09509 and the PDF.
Found:
- Models (GPT-2 family and others) generate local structure (n-grams) that is "substantially less novel" than human text, but overall sentence structure is as novel as or more novel than human text.
- GPT-2 sometimes duplicates passages "over 1,000 words long" from training data. (CONTEXT/CHALLENGES: both novelty and copying occur.)
- Tested on 2021-era models, not current ones.

Source D: Webb, Holyoak, Lu, "Emergent Analogical Reasoning in LLMs", Nature Human Behaviour 2023 (arXiv 2212.09196). Opened https://arxiv.org/abs/2212.09196.
Found: GPT-3 (text-davinci-003) matched or beat humans on most analogy tasks, zero-shot. Preliminary GPT-4 was better. (SUPPORTS the view that models do more than copy; CONTEXT for "originate".)

Inference (mine): the studies measure novelty as rated by reviewers or as n-gram overlap. None measures whether a concept was originated "from scratch"; that notion is not operationalised in any source here. The Si studies concern research ideas under a pipeline, not the author's situation (a person directing an agent).

---

## 2. Homogenization

Source A: Doshi and Hauser, "Generative AI enhances individual creativity but reduces the collective diversity of novel content", Science Advances 10, eadn5290, published 12 Jul 2024. Opened https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532 (the science.org page returned 403; PMC copy read).
Found:
- 293 writers analysed (500 recruited), 600 evaluators, 3,519 evaluations. Conditions: human only, 1 GPT-4 idea, up to 5 GPT-4 ideas.
- Novelty rated +5.4% (1 idea) and +8.1% (5 ideas) over human-only; usefulness +3.7% and +9.0%.
- Less creative writers (low on a creativity test) gained more: novelty +6.3% / +10.7%; "well written" up to +26.6%.
- Stories with AI ideas were more similar to each other (cosine similarity effect b = 0.871 for 1 idea, 0.718 for 5; both significant) and more similar to the AI idea itself (+5%).
- Authors' wording: "individually better off, but collectively a narrower scope". (SUPPORTS individual benefit; CHALLENGES at collective level.)
- Effect sizes are modest (a few percent). Short stories of about 8 sentences.

Source B: Anderson, Shah, Kreminski, "Homogenization Effects of Large Language Models on Human Creative Ideation", C&C 2024, arXiv 2402.01536. Opened https://arxiv.org/abs/2402.01536 and the PDF.
Found:
- 36 participants recruited, 33 analysed; 1,271 ideas; ChatGPT vs the non-AI Oblique Strategies card deck as comparison.
- Group level: ChatGPT ideas less semantically distinct (mean pairwise dissimilarity lower; t(32) = 2.15, p = 0.038, d = 0.47 as I read the text). Individual level: no significant difference (p = 0.352).
- ChatGPT users wrote more ideas, more detailed, and felt less responsible for them. (CHALLENGES: weaker felt ownership. Relevant to "ideas are mine".)
- Small sample; short ideation tasks.

Source C: Liang and others, "GPT detectors are biased against non-native English writers", Patterns 2023 (arXiv 2304.02819). Opened https://arxiv.org/abs/2304.02819 and PDF text.
Found: 7 detectors flagged 61.22% of 91 TOEFL essays as AI-generated on average; 97.8% flagged by at least one; near-zero errors on US 8th-grade essays. (CONTEXT: detection of AI text is unreliable, and unfair to non-native writers. Also in section 7.)

Inference: a homogenization effect at the collective level is documented, but under the conditions "AI supplies the idea". The author's case (human supplies the idea, AI drafts the sentences) is not tested in these two studies. (Mine, labelled.)

---

## 3. Memorization and regurgitation

Source A: Nasr, Carlini and others, "Scalable Extraction of Training Data from (Production) Language Models", arXiv 2311.17035 (Nov 2023). Opened https://arxiv.org/abs/2311.17035 and the PDF.
Found:
- A "divergence attack" makes ChatGPT (gpt-3.5-turbo) emit training data at a rate 150x higher than normal behaviour.
- With $200 of queries they extracted over 10,000 unique verbatim memorized examples; some strings longer than 4,000 characters.
- Under normal use: of 50 million tokens generated by gpt-3.5-turbo, 0.02% were part of a 50-token sequence copied from their auxiliary dataset. For open models the share of generated tokens in 50-token copies ranged from 0.031% (OPT 1.3B) to 0.789% (LLaMA 65B). gpt-3.5-turbo-instruct: at least 0.85%.
- 16.9% of tested attack generations contained memorized personal data.
- (CONTEXT; CHALLENGES at the edges: memorization exists and grows with model size. But it is a small share of ordinary output and needed an adversarial attack on the aligned model.)

Source B: GitHub, "GitHub Copilot research recitation", 30 Jun 2021. Opened https://blog.github.com/ai-and-ml/github-copilot/github-copilot-research-recitation/ (redirect from github.blog).
Found:
- 453,780 Python suggestions from about 300 internal users (396 user-weeks). After manual review, 41 were true recitations of 60+ words, about 0.009% of suggestions (the blog says under 1% were flagged; my division: 41/453,780).
- About one recitation per 10 user-weeks. Mostly in generic contexts and at the start of a file. Empty-file suggestion: the GPL text.
- Self-reported study by the vendor; internal users only; Python only.

Source C: GitHub, "Introducing code referencing for GitHub Copilot", 3 Aug 2023, updated 7 Feb 2024. Opened https://blog.github.com/news-insights/product-news/introducing-code-referencing-for-github-copilot/.
Found: GitHub says matches occur in "less than one percent" of suggestions; the filter compares about 150 characters against public code on GitHub.com. (CONTEXT: vendor claim; different threshold from the 2021 study.)

Source D: McCoy and others (see section 1C): the 1,000+ word duplicate for GPT-2.

Inference: the rate is low in ordinary use but not zero, and rises on generic text. For prose that an agent drafts from the author's own notes, no source here measures prose regurgitation rates for current frontier models. (Gap.)

---

## 4. "Stochastic parrots" and counter-arguments

Source A: Bender, Gebru, McMillan-Major, Shmitchell, "On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?", FAccT '21, 3-10 Mar 2021, pp. 610-623, DOI 10.1145/3442188.3445922. Opened a copy: https://courses.cs.washington.edu/courses/cse390hb/25wi/files/stochastic_parrots.pdf (ACM page returned 403).
Found:
- Definition (Section 6.1): an LM "haphazardly stitching together sequences of linguistic forms" it has observed, "without any reference to meaning".
- The paper's stated aim: ask "How big is too big?" and weigh environmental and financial costs, data curation and documentation. Memorization of authors' text is not its headline claim. (CONTEXT: the paper argues about meaning and risks, not mainly about plagiarism.)
- It predates ChatGPT and GPT-4.

Source B (counter): Li and others, "Emergent World Representations: Exploring a Sequence Model Trained on a Synthetic Task" (Othello-GPT), arXiv 2210.13382. Opened https://arxiv.org/abs/2210.13382 (abstract).
Found: a model trained only on move sequences, never given the rules, develops an internal board-state representation that causally affects its predictions. The authors frame it against "just memorize a collection of surface statistics". (Counter-argument to the parrot claim. A toy domain; not language at scale.)

Source C (counter): Webb, Holyoak, Lu (section 1D): zero-shot analogy matching human performance.

Source D (counter, on copying): McCoy and others (section 1C): sentence-level structure is novel; n-gram level is less novel than humans.

Inference: the dispute is about "understanding". For the article's question (who authored the idea), none of these settles it. They bear only on whether the model can produce something not stored. (Mine.)

---

## 5. Journal and publisher rules

Nature (Springer Nature):
- Editorial, "Tools such as ChatGPT threaten transparent science; here are our ground rules for their use", Nature, 24 Jan 2023. Opened https://www.nature.com/articles/d41586-023-00191-1.
  Found: two principles. (1) No LLM accepted as a credited author, because attribution carries accountability and AI tools "cannot take such responsibility". (2) Researchers using LLMs should document the use in Methods or Acknowledgements. (SUPPORTS: rules ask for disclosure and human accountability, not abstention.)
- Current Nature Portfolio AI policy page, opened https://www.nature.com/nature-portfolio/editorial-policies/ai (date of the page not shown).
  Found: a green/amber/red risk framework. Green (permitted): polishing language, structure, translation. Amber (caution, disclosure): "extensive copy editing or writing support", drafting summaries. Red (not permitted): generating hypotheses or conclusions presented as human-derived, assigning authorship to AI, undisclosed use for core reasoning. "Human accountability is non-transferable". (SUPPORTS strongly: AI drafting language under human judgement is the permitted or amber tier, with disclosure. CHALLENGES slightly: disclosure is expected, and idea generation presented as human is red.)
- Authorship page https://www.nature.com/nature-portfolio/editorial-policies/authorship opened; authorship "carries accountability" (CONTEXT).

Science (AAAS):
- Thorp, "ChatGPT is fun, but not an author", Science 379(6630), 313, 26 Jan 2023. I could not open the editorial (science.org returned 403). Content known only from search summaries (unverified): AI-generated text could not be used; ChatGPT cannot be an author.
- Revision, 16 Nov 2023: reported by Times Higher Education, opened https://www.timeshighereducation.com/node/729880 (secondary). Found: AI-assisted writing allowed if disclosed (cover letter, acknowledgements, methods with tool, version, prompt); AI cannot be an author; AI-generated images need editor permission; reviewers may not use AI. (CONTEXT; SUPPORTS the shift from ban to disclosure.) Primary Science policy page not opened (gap).

COPE (Committee on Publication Ethics):
- Position statement "Authorship and AI tools", Feb 2023. publicationethics.org returned 403 for all pages tried. Content known from a search summary only (unverified): AI tools cannot meet the requirements for authorship because they cannot take responsibility; authors must disclose how and which tool was used and remain responsible. Needs a primary check.

Inference: all three bodies place the line at accountability, not at who typed the sentences.

---

## 6. Professional resistance

WGA 2023 MBA (agreement term 25 Sep 2023 to 1 May 2026):
- Opened https://wgacontract2023.org/the-campaign/summary-of-the-2023-wga-mba and https://www.wga.org/contracts/know-your-rights/artificial-intelligence.
- Found: AI is not a writer; AI-generated material is not literary material or source material, so it cannot undercut writers' credit or separated rights. "AI can't write or rewrite literary material" (summary, Section 5). A writer may use AI when performing writing services if the company consents and the writer follows company policy. The company cannot require a writer to use AI. The company must disclose AI-generated material it gives a writer. The WGA reserves the right to argue training on writers' work is prohibited. (CONTEXT; SUPPORTS: the union deal allows a writer to use AI under conditions. CHALLENGES: it assigns authorship to the human writer and bars credit to AI, so the author's framing fits that rule. Mixed.)
- WGA's page says the 2026 MBA keeps 2023 protections and adds written notice if scripts are licensed for AI training.

SAG-AFTRA 2023 TV/Theatrical contract:
- Opened https://www.dlapiper.com/en/insights/publications/2023/12/inside-the-sag-aftra-collective-bargaining-agreement (law firm summary; sagaftra.org returned 403).
- Found: ratified 5 Dec 2023 with 78.33% of voting members in favour; three-year term. Digital replicas: employment-based and independently created, with consent and payment rules. Synthetic performers: producers must notify the union and "bargain over whether compensation" is appropriate. (CONTEXT: this concerns likeness and pay, not authorship.)

Surveys by group:
- Pew Research Center, "U.S. Workers Are More Worried Than Hopeful About Future AI Use in the Workplace", 25 Feb 2025; fielded 7-13 Oct 2024; 5,273 employed US adults. Opened https://www.pewresearch.org/social-trends/2025/02/25/u-s-workers-are-more-worried-than-hopeful-about-future-ai-use-in-the-workplace/ and the PDF https://pewresearch.org/wp-content/uploads/sites/20/2025/02/ST_2025.2.25_AI-Workers_REPORT.pdf.
  Found: 52% worried, 36% hopeful. Hopeful: upper income 45%, middle 35%, lower 30%. Bachelor's or more vs less: worried 57% vs 48%, hopeful 44% vs 30%. Expecting fewer job opportunities: lower income 37%, middle 33%, upper 26%. Among AI users 51% have a bachelor's degree vs 39% of non-users. (CONTEXT: attitudes do vary by income and education, but the more educated are both more worried and more hopeful. So the data does not show "class resists AI". The question asked is about the workplace future, not about accepting AI-assisted text.)
- Authors Guild survey, published 15 May 2023, more than 1,700 authors. Opened https://authorsguild.org/news/ai-survey-90-percent-of-writers-believe-authors-should-be-compensated-for-ai-training-use/. Found: 90% say authors should be paid for training use; 69% think generative AI threatens their careers. (CONTEXT: self-selected members of an advocacy group.)
- Cambridge / Minderoo Centre report on UK novelists, 20 Nov 2025; 332 respondents (258 published novelists), fielded Feb-May 2025. Opened https://www.cam.ac.uk/stories/generative-ai-novelists. Found: 33% of novelists use AI in their process, mostly for non-creative tasks; 51% say AI is likely to replace their work entirely; 59% say their work was used to train LLMs without permission; 97% "extremely negative" about AI writing whole novels, 87% about AI writing short sections, 43% about AI for editing. (CHALLENGES: the strongest objection from working writers is to AI-written text, even short sections. It is also about training consent and income, so the stakes are mixed.)
- Stack Overflow Developer Survey 2025, AI section. Opened https://survey.stackoverflow.co/2025/ai. Found: 78.5% of respondents use AI tools; 45.7% distrust its accuracy; experienced developers (10+ years) distrust most (47.4%, 20.7% "highly"); early-career 85.1% use. (CONTEXT: a profession that largely adopts AI, with distrust tied to accuracy rather than authorship; varies by seniority.)

Inference: I found no study that tests "resistance to AI-assisted text" against profession or class directly. Pew shows income and education gaps in worry and hope about work. The writers' surveys and the developers' survey suggest attitudes differ by craft (writers object to AI prose, developers adopt it). That is a pattern across non-comparable surveys, not a finding. (Mine.)

---

## 7. AI writing help as access

- Noy and Zhang, "Experimental evidence on the productivity effects of generative AI", Science 381, 187-192, 14 Jul 2023. Opened https://news.mit.edu/2023/study-finds-chatgpt-boosts-worker-productivity-writing-0714 (MIT summary; the paper itself not opened).
  Found: 453 college-educated professionals, six occupations; tasks about 40% faster (about 11 minutes); output rated about 18% higher; those who scored lower on the first task gained the most, so the gap narrowed. (SUPPORTS the access argument for weaker writers; sample is college-educated.)
- Doshi and Hauser (section 2): less creative writers gained most; "well written" up to +26.6%. (SUPPORTS.)
- LaMPost (title as listed by Google Research: "LaMPost: Evaluation of an AI-assisted Writing Email Editor Prototype for Adults with Dyslexia"), arXiv 2207.02308 (2022). Opened https://arxiv.org/abs/2207.02308. Found: 19 adults with dyslexia; liked the rewrite and subject-line features; the authors conclude LLMs of that time "may not surpass" the quality thresholds needed; knowing the text was AI-assisted did not change feelings of autonomy, self-expression or self-efficacy. (MIXED: usable, but not yet good enough in 2022; awareness of AI did not reduce autonomy.)
- Liang and others (section 2C): detectors flag 61.22% of non-native writers' TOEFL essays as AI. A rewrite by ChatGPT cut the false-positive rate to 11.77%. (CONTEXT: rejecting "AI-sounding" text penalises non-native writers; and AI use may help them avoid it.)
- Not found: a controlled study of ChatGPT-class tools for dyslexia, or on writers' confidence, in a source I could open. (Gap.)

---

## 8. Ship of Theseus

- Plutarch, Life of Theseus, chapter 23, section 1. Opened https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Theseus*.html (LacusCurtius, Loeb Classical Library, Plutarch's Lives vol. I, 1914; translator not named on the page; Perrin is the Loeb translator by general knowledge, unverified). Also cross-read at Perseus (Plutarch, Theseus 23, trans. Bernadotte Perrin), same content.
  Found: the Athenians preserved the thirty-oared galley in which Theseus sailed back from Crete, down to the time of Demetrius of Phalerum. They took away old timbers and set in sound ones. Philosophers then used it as an example of things that grow by change: one side said the ship remained the same, the other said "it was not the same vessel". (CONTEXT. Note: Plutarch gives the dispute about growth, in the context of the Athenians' repair. The paradox as usually told, with the discarded planks rebuilt into a second ship, is a later addition; I did not verify who added it (unverified).)

---

## 9. Plagiarism definitions and AI

- Nature Portfolio, "Plagiarism and fabrication". Opened https://www.nature.com/nature-portfolio/editorial-policies/plagiarism. Found: "Plagiarism is unacknowledged copying or an attempt to misattribute original authorship, whether of ideas, text or results." Cites the ORI definition (theft or misappropriation of intellectual property; substantial unattributed textual copying). (Key test: copying someone else's work and misattributing authorship. Disclosed AI help by the human author does not copy another person's work. SUPPORTS under this definition; but the clause on "misattribute original authorship" could be read to cover undisclosed AI drafting. CHALLENGES, mildly.)
- USC Academic Integrity. Opened https://academicintegrity.usc.edu/faculty-resources/addressing-generative-ai/. Found: USC treats work authored by another, "material created by ChatGPT and other Generative AI tools", but presented as the student's own as plagiarism; instructors decide whether AI is encouraged, allowed or prohibited. (CHALLENGES for students: here AI text counts as another's authorship when not permitted or not disclosed.)
- From a search listing, not opened individually (unverified): Carnegie Mellon (cite AI contribution), Vanderbilt (disclose use), Toronto (not allowed unless permitted), Melbourne (undisclosed use as separate category).
- Oxford and COPE definitions: not opened (403). 

Inference: definitions of plagiarism turn on copying another's work and on false attribution. University policies extend the "another" to AI tools. Publisher policies instead move the test to disclosure and accountability. So whether AI drafting is "plagiarism" depends on the body, not on a settled fact. (Mine.)

---

## Gaps

- Science's own current AI policy page, Thorp's January 2023 editorial text, COPE's position statement and Oxford's plagiarism page were all blocked (403). The cited facts come from secondary sources or are marked unverified. No attempt was made to bypass the blocks.
- SAG-AFTRA primary contract text: not opened (union site 403); law-firm summary used.
- Noy and Zhang: only the MIT summary was read, not the paper.
- No measurement found of word-for-word regurgitation in current frontier models' ordinary prose, or in prose drafted from a user's own notes.
- No study found of AI help for dyslexia or low writing confidence using current-generation models. LaMPost is 2022.
- No study found that tests resistance to AI-assisted text by profession or class directly. Pew measures workplace worry and hope only.
- No source on "originate a concept from scratch": no standard test exists in anything opened.
- The origin of the "second ship" version of the Theseus paradox: not checked.
- Pew's by-occupation attitudes (not by industry): only partial; Stack Overflow data is developers only.
