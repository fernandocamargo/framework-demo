# Audit 9: the further-reading list

Audited on 2026-12-10. Stance: careful and hostile. Object: `further-reading.md` (the opening line and 10 works). The dossier (`dossier-authorship-research.md`) was used only as a list of leads. Nothing in it was taken as checked.

No file was changed except this one. Nobody was contacted. No sign-in.

## Totals

**6 VERIFIED, 4 PARTLY, 0 WRONG, 0 NOT FOUND.** The opening line also needs a fix.

| # | Work | Verdict | Main problem |
|---|---|---|---|
| 1 | Porsdam Mann et al. 2023 | VERIFIED | Primary text is paywalled. The claim is confirmed through the authors' own quotation of it (see below). Wording can be tighter. |
| 2 | Levy 2024 | PARTLY | He sets out a dilemma with three options. He does not simply argue against the rule, and his least revisionary option still keeps AIs out. |
| 3 | van Woudenberg, Ranalli, Bracker 2024 | VERIFIED | None. |
| 4 | Cao 2026 | PARTLY | The author is **Yuxi** Cao, not "Yi Cao". |
| 5 | Formosa et al. 2024 | VERIFIED | None. 602 is correct. Optional precision. |
| 6 | Draxler et al. 2023 | PARTLY | Published in ACM TOCHI, 2024. The link goes to an arXiv page that says "Pre-print; currently under review". "Writers" and the absolute wording overstate. |
| 7 | Jakesch et al. 2023 | VERIFIED | A DOI link is better than arXiv. |
| 8 | Lee 2024 | VERIFIED | It is Lee's argument against the Copyright Office, not settled US law. The word "should" carries that. |
| 9 | Hugenholtz 2025 | PARTLY | "a single prompt makes nobody an author" overstates. He says a *simple* single prompt *without later input* will *probably* not qualify. |
| 10 | Hosseini et al. 2025 | VERIFIED | Scope: research manuscripts. Optional precision. |

## Blocks met (not bypassed)

- Nature (`nature.com`): the article is a paywalled preview. Only the abstract is open.
- LSBU open repository (the only open copy of Porsdam Mann et al. 2023 that I found): the TLS certificate is expired (`ERR_CERT_DATE_INVALID` in the built-in browser, and curl could not verify the chain). Not bypassed.
- University of Granada repository (`digibug.ugr.es`): a bot check page. Not bypassed.
- Chicago-Kent Scholarly Commons PDF: Cloudflare "Just a moment" (HTTP 403) to the script. Not bypassed. I read the same final published version from the University of Amsterdam repository.
- Sage (`journals.sagepub.com`): Cloudflare HTTP 403 to the script. Not bypassed. I read the abstract from Crossref, which holds the publisher's own deposit.
- Springer (`link.springer.com`): curl got a JavaScript "Client Challenge" page. The built-in browser loaded both articles at once, with no challenge shown and no action from me. Both are open access.

## Evidence opened

- arXiv abstract pages (raw HTML) for 2609.10738, 2303.03283, 2302.00560. Full PDFs of 2303.03283v2 and 2302.00560.
- Crossref records for every DOI in the list, and for 10.1145/3637875.
- Porsdam Mann et al. 2024, "Credit and blame for AI-generated content: Effects of personalization in four countries", *Annals of the New York Academy of Sciences* 1542, 51-57, full text through Europe PMC (PMC11668494).
- Levy: the ORA record and the version-of-record PDF from ORA (CC BY).
- van Woudenberg et al. and Formosa et al.: the full Springer article text, in the built-in browser.
- Lee: the Florida Law Review record page (the abstract). The PDF was blocked (Cloudflare, 403).
- Hugenholtz: the Chicago-Kent record page, and the final published PDF from UvA (`pure.uva.nl`), read in full.
- Hosseini et al. 2025: the Crossref abstract and licence.

## The works

### 1. Porsdam Mann et al. 2023: VERIFIED

**Bibliography.** Correct. Sebastian Porsdam Mann, Brian D. Earp, Sven Nyholm, John Danaher, Nikolaj Møller, Hilary Bowman-Smart, Joshua Hatherley, Julian Koplin, Monika Plozza, Daniel Rodger, Peter V. Treit, Gregory Renard, John McMillan, Julian Savulescu. "Generative AI entails a credit–blame asymmetry". *Nature Machine Intelligence* 5, 472-475, published 4 May 2023. The link works (HTTP 200 after the site's cookie redirect).

**Article type.** It is a "Comment", a short argument piece. It is not an empirical study. The list puts it under "Philosophy", which is fair.

**Summary check.** The abstract says only that "a credit–blame asymmetry arises for assigning responsibility". The body is paywalled, and I could not open an open copy (see Blocks). The same authors' 2024 open-access follow-up quotes the 2023 paper directly: the use of generative AI "elevates the bar for earning credit, but standards for assigning blame remain the same" (PMC11668494, Introduction, citing ref. 5 = the 2023 paper). The follow-up explains this: credit needs effort, skill or creativity, while "recklessness or negligence in bringing about harm can be sufficient for high levels of blame regardless of AI use".

So the answer to the brief's question is yes. The paper says the standards for blame stay the same. The list's sentence is right in substance. It is loose in two places:
- "the blame for it" joins credit and blame to one result. In the paper, credit is for beneficial outputs and blame is for harmful ones.
- What stays the same is the *standard* (the bar) for blame, which is a normative claim. It is not a measured amount of blame.

**Most precise wording (optional):** "Using AI raises the bar for earning credit for a good result, while the standards for blaming a person for a harmful one stay the same."

**Gap.** I did not read the 2023 body text. The confirmation is the authors' own quotation of it in a later peer-reviewed paper.

### 2. Levy 2024: PARTLY

**Bibliography.** Correct. Neil Levy, "Responsibility is not required for authorship", *Journal of Medical Ethics* 51(4), 230-232. First published 15 May 2024, in the 2025 issue. Article type: "Current controversy". It is open access under CC BY. The ORA link works and gives the version of record. The journal DOI is the better primary link: https://doi.org/10.1136/jme-2024-109912

**Summary check.** The list says: "An argument against the rule that only those who can answer for a whole work can be its authors." What the paper says:
- COPE excludes AIs because they cannot take responsibility, in the answerability sense.
- In current science, many listed authors cannot answer for the paper "as a whole". Sometimes no one can.
- "we face a choice between three options": (1) drop accountability as a criterion, so AIs "can be, and already should be, authors"; (2) apply the ICMJE criteria strictly and exclude AIs *and* many humans; (3) keep accountability but "apply it locally", for one's own contribution only. He calls option 3 "the least revisionary", and under it "AIs cannot satisfy these criteria".
- His conclusion: "Either authorship cannot require accountability for the paper as a whole, or there are far fewer authors of scientific research than we think."

He does not choose option 1. The paper is a dilemma about scientific multi-author papers, not a plain argument against the rule. The list's sentence also hides the point that matters most for the essay: his least revisionary option still keeps AIs out.

**Corrected entry:**
- Neil Levy, "[Responsibility is not required for authorship](https://doi.org/10.1136/jme-2024-109912)", *Journal of Medical Ethics*, 2024. In the sciences, many authors cannot answer for the whole paper. So either authorship cannot require that, or there are far fewer authors than we think. One of his three ways out, responsibility only for one's own contribution, still keeps AIs out.

### 3. van Woudenberg, Ranalli and Bracker 2024: VERIFIED

**Bibliography.** Correct. René van Woudenberg, Chris Ranalli, Daniel Bracker, "Authorship and ChatGPT: a Conservative View", *Philosophy & Technology* 37, article 34, published 26 February 2024. Open access. The link works.

**Summary check.** The abstract says that "ChatGPT is not an author", because it cannot perform illocutionary speech acts (promising, asserting), lacks "the fitting mental states like knowledge, belief, or intention", and "cannot take responsibility for the texts it produces". The list's summary matches. The extension from ChatGPT to "a language model" is the paper's own: "Mutatis Mutandis for any other LLM currently lacking strong general artificial intelligence" (Introduction).

Optional precision: "A language model such as ChatGPT cannot be an author: it cannot assert or promise, it lacks the beliefs and intentions authorship needs, and it cannot take responsibility for the text."

### 4. Cao 2026: PARTLY

**Existence.** The work exists as cited: arXiv:2609.10738, "What Makes Creation Human? Authorship, Reasons, and Meaningful Human Control in Generative AI". v1 is dated 9 September 2026. Primary subject cs.HC, 27 pages. No journal reference, so it is an unreviewed preprint. The list says "preprint", which is correct.

**Error.** The arXiv author line is "**Yuxi Cao**". The list says "Yi Cao".

**Summary check.** The abstract says authorship "depends not on how many steps a person personally performs, but on whether that person's reasons continuously, reflectively, and effectively shape what the work becomes." The list's summary matches.

**Warning for the essay (not an error in the entry).** The same abstract says that human authorship "cannot be determined solely by manual intervention, degree of automation, the origin of an initial idea, or final selection authority". So Cao denies that having the idea, or having the final selection, settles authorship. The essay rests on "the ideas, the decisions and the selection are his". Cao supports the "decisions steer" part, but not the "ideas" and "selection" parts taken alone. If the essay cites Cao as support, a reader of the abstract can quote this line against it.

**Corrected entry:**
- Yuxi Cao, "[What Makes Creation Human?](https://arxiv.org/abs/2609.10738)", preprint, 2026. Authorship depends on whether the creator's reasons keep steering the work, not on how much of it the creator does by hand, nor on who had the first idea or made the final selection.

### 5. Formosa et al. 2024: VERIFIED

**Bibliography.** Correct. Paul Formosa, Sarah Bankins, Rita Matulionyte, Omid Ghasemi. Full title: "Can ChatGPT be an author? Generative AI creative writing assistance and perceptions of authorship, creatorship, responsibility, and disclosure". *AI & Society* 40, 3405-3417. Online 27 September 2024, in the June 2025 issue. Open access. The link works.

**Summary check.**
- **602.** Correct: "We had 623 participants … we removed participants who failed our attention check (21 participants), leaving 602 valid participants" (section 3.4). Recruited through Prolific and pre-registered on OSF.
- **More help, less authorship.** Correct. Design: 3 (low, medium, high assistance) × 2 (human or AI assistant), between subjects. Authorship of the human writer showed a main effect of assistance, F(2, 596) = 92.29, p < 0.001. Low was rated above medium and high, and medium above high (4.2.1). The Discussion says: "When Lee received higher as compared to lower levels of assistance, Lee was seen as less of a creator and author".
- Not in the list, but useful: for the human writer, whether the helper was a human or ChatGPT made no significant difference to authorship (p = 0.07). It did make a difference to how much people thought the help should be disclosed.

**Limits a hostile reader will raise.** Participants judged a written scenario about a fictional writer ("Lee") who wrote a short novel. They did not judge real texts. There were three levels of help, not a continuous scale.

Optional precision: "In a scenario experiment with 602 people, the more help a fictional novelist received, the less authorship people gave the novelist, whether the help came from a person or from ChatGPT."

### 6. Draxler et al. 2023: PARTLY

**Venue (the brief's question).** The DOI on the arXiv page, 10.1145/3637875, is a journal article: *ACM Transactions on Computer-Human Interaction* (TOCHI) 31(2), pages 1-40. Online 5 February 2024, in the April 2024 issue (Crossref). The journal title differs only in capitals: "When Users do not Perceive Ownership of AI-Generated Text but Self-Declare as Authors".

**Bibliography errors.**
- The year should be 2024 (the journal version). 2023 is the year of the arXiv preprint.
- The list gives no venue.
- The link goes to the arXiv page, whose comment field reads "Pre-print; currently under review". Use the journal DOI: https://doi.org/10.1145/3637875
- Authors are correct: Fiona Draxler, Anna Werner, Florian Lehmann, Matthias Hoppe, Albrecht Schmidt, Daniel Buschek, Robin Welsch.

**Summary check.** The list says: "Writers did not feel they owned text that an AI generated, and still named themselves as its authors." The paper (arXiv v2) says:
- Two studies, n1 = 30 and n2 = 96. The texts were short personal postcards about a trip. In Study 2 the texts were placebo-personalised, in a Wizard-of-Oz design.
- "Although participants judged the text to belong to the AI in most of the cases, they still put their name underneath the postcard in most of the cases" (Study 1, H1.2). "less than one-fifth of the participants declared the AI as an author" (Discussion).
- More influence over the text raised the sense of ownership.

The gist is right. Two words overstate it. "Writers" suggests professional writers, but they were study participants. The sentence reads as all participants, but the paper says "in most of the cases".

**Corrected entry:**
- Fiona Draxler and colleagues, "[The AI Ghostwriter Effect](https://doi.org/10.1145/3637875)", *ACM Transactions on Computer-Human Interaction*, 2024. Most participants who used an AI to write short personal texts felt the text was not theirs, yet put their own name on it. Fewer than one in five named the AI.

### 7. Jakesch et al. 2023: VERIFIED

**Bibliography.** Correct. Maurice Jakesch, Advait Bhat, Daniel Buschek, Lior Zalmanson, Mor Naaman, "Co-Writing with Opinionated Language Models Affects Users' Views", *Proceedings of CHI 2023*, pages 1-15. The arXiv link works and gives the CHI 2023 journal reference. The DOI is the better link: https://doi.org/10.1145/3544548.3581196

**Summary check.** The abstract says the model "affected the opinions expressed in participants' writing and shifted their opinions in the subsequent attitude survey". The list's summary matches.

**Limits.** One online experiment (N = 1,506, with 500 judges) on one question, "is social media good for society?". The model was "configured to argue" one side. The attitude survey came in the same session, so the paper shows no lasting change. The paper also reports that participants were often unaware of the model's opinion (section 4.4).

Optional precision: "In an online experiment, writing with a model set to argue one side changed what participants wrote, and their answers in a survey just after the task."

### 8. Lee 2024: VERIFIED

**Bibliography.** Correct. Edward Lee, "Prompting Progress: Authorship in the Age of AI", *Florida Law Review* 76(5), 1445 (2024). The repository's online date is 31 January 2025. The link works. The PDF behind it returned a Cloudflare 403 to the script, so I read the abstract only.

**Summary check.** The abstract says "the sole test of authorship examines whether the person contributes at least a minimal level of creativity … which may be satisfied simply by a person's selection or arrangement of uncopyrightable elements". It also says: "Many, but not all, AI prompt-engineered works will easily pass the test, but works that are entirely autonomously generated will not." The list's summary matches.

**Caution.** The argument is against the US Copyright Office's 2023 guidance, which Lee calls "wrong", and it rests on the Constitution's Progress Clause. Some readers may take "Under US law" as current practice, and the Office's practice says the opposite. The word "should" partly covers this.

Optional precision: "Lee argues that under the US Constitution, minimal creativity, which selecting or arranging can supply, is enough for authorship, and that the Copyright Office's 2023 guidance is wrong."

### 9. Hugenholtz 2025: PARTLY

**Bibliography.** Correct. P. Bernt Hugenholtz, "Copyright and the Expression Engine: Idea and Expression in AI-Assisted Creations", *Chicago-Kent Law Review* 100(1), 251-264, published 15 August 2025. The link works (record page). Its PDF is behind Cloudflare. The same final published version is open at UvA: https://dare.uva.nl/id/21d20a7c-f732-4de8-ac49-1b8414117674

**Summary check.** The list says: "Under EU law, a single prompt makes nobody an author, but conception, selection and editing can." The paper says:
- He applies the EU framework from his 2020 study for the European Commission and the CJEU's *Painer* case. It has three phases: "conception", "execution" and "redaction" (selecting, editing, finalisation).
- "we would not consider an AI-assisted production a work created by the human 'prompter' if his or her creative activities were limited to a fairly simple single prompt" (p. 256). Also: "Outputs that result from a simple single prompt without subsequent authorial input will probably not qualify as works of authorship" (p. 259).
- The prompter "may qualify as the author of the prompt(s) if these are sufficiently original" (p. 256).
- In iterative work the "creative distance" disappears "by successive prompting in response to early drafts, by selection, by editing, and by adopting the final version as the author's own" (p. 258). "creative choice at the redaction stage may even suffice" (p. 258).
- If the contribution is "a small sequence of prompts with some output selection, the scope of protection will be concomitantly narrow" (p. 263).

"A single prompt makes nobody an author" overstates this in three ways:
- He says a *simple* single prompt.
- He says *without later input*.
- He says "probably".

Also, the prompter can be the author of an original prompt, but not of the output.

**Corrected entry:**
- P. Bernt Hugenholtz, "[Copyright and the Expression Engine](https://scholarship.kentlaw.iit.edu/cklawreview/vol100/iss1/11)", *Chicago-Kent Law Review*, 2025. Under the EU framework, output from a simple single prompt will probably not be a work of authorship. Iterative prompting, selection and editing can make the human its author, though the protection may be narrow.

### 10. Hosseini et al. 2025: VERIFIED

**Bibliography.** Correct. Mohammad Hosseini, Bert Gordijn, Gregory E. Kaebnick, Kristi Holmes, "Disclosing generative AI use for writing assistance should be voluntary", *Research Ethics* 21(4), 728-735. Online 21 June 2025. CC BY-NC. The DOI resolves to the correct Sage page. Sage answered the script with a Cloudflare 403, which I did not bypass. I read the abstract from Crossref.

**Summary check.** The abstract says that they "now support instituting a voluntary disclosure policy", and that "it should be up to the authors of manuscripts to disclose their use of GenAI for writing assistance". The list's summary matches.

**Precision.** The scope is researchers' manuscripts and writing assistance only, "currently". The authors also say they reversed their own earlier position for mandatory disclosure. They suggest a voluntary checkbox in submission systems, visible after publication.

Optional precision: "The authors reverse their earlier view: disclosing AI help with writing a research manuscript should be the author's choice, not a requirement."

## The opening line

> "Chosen by the agent from published research, 2022 to 2026, and checked at each source."

1. **Years.** All works fall in 2023 to 2026: 2023 (Porsdam Mann, Jakesch), 2024 (Levy, van Woudenberg, Formosa, Lee, and Draxler after correction), 2025 (Hugenholtz, Hosseini), 2026 (Cao). None is from 2022. "2022 to 2026" is not false as a search window, but "2023 to 2026" describes the list.
2. **"Published research".** Not true of every work. Cao is an unreviewed arXiv preprint. Its entry says "preprint", but the opening line contradicts it. Draxler is published, but the list links to its arXiv preprint, whose page says "currently under review". Fixing the Draxler link (work 6) removes that problem. Two of the works are short argument pieces, not research articles: Porsdam Mann is a Nature MI "Comment", and Levy is a three-page "Current controversy". "Research" still fits them loosely.
3. **"Checked at each source".** Not fully true. For Porsdam Mann, the full text at the source is paywalled. The key claim is confirmed only through the authors' own quotation in their 2024 paper. For Lee, only the abstract was readable (the PDF was blocked). For Hosseini, the abstract came from Crossref, not the publisher's page. Each summary is checked against at least the abstract, and the main text was read where a summary goes beyond the abstract. "Checked at each source" is defensible only if "source" means "the work", not "the publisher's page".

**Suggested line:** "Chosen by the agent from work published from 2023 to 2026, and one preprint, marked as such. Each summary was checked against the work itself. Some of these works support this essay, and some challenge it."

## Notes on the dossier (not trusted, checked)

- The dossier's Cao entry gives "Cao, Y." The arXiv page says Yuxi Cao. The list's "Yi Cao" is an expansion that nothing supports.
- The dossier gives the right DOI for Draxler, but it did not name the venue (TOCHI 2024).
- The dossier's Porsdam Mann line ("the bar for credit rises … the standard for blame stays the same") came from search summaries. It is now confirmed by the authors' own quotation (PMC11668494).
- The dossier's Hugenholtz reading ("a single simple prompt gives the prompter no authorship") is closer to the source than the list's sentence. The list dropped "simple" and the hedge.
