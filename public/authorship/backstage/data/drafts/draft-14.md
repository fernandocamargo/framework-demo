# Draft 14, after audit 4 (2026-12-09)

*Draft 13 with the corrections of audit 4 (`audit-4.md`: 15 verified, 7 partly, 0 wrong; the poem matches the Grey Room text word for word). Three changes touch lines you accepted; they are listed first in the notes.*

---

## Hi Fernando. Please do not email me Claude-slop.

I'm a developer, not a writer. My first article, [a manifesto](https://fernandocamargo.github.io/framework-demo/manifesto/), says on its first line that humans and agents wrote it, and that the idea is mine. I meant both halves of that sentence. Since then, the word I keep meeting for anything an agent touched is "[slop](https://simonwillison.net/2024/May/8/slop/)". I want to argue about that word.

This piece does not come from resentment. The reply, and the idea behind it that anything an AI touched is slop with no coherence, did something useful: it made me think. Everything in that text felt like it came out of me, and still it made me doubt whether I am really its author, and whether I deserve the credit. I respect the choice to decline the debate. I just don't have the answer, and I want to go to the bottom of it.

In that manifesto I described what I called [the goofy way](https://fernandocamargo.github.io/framework-demo/manifesto/#the-goofy-way). We write prose rules for agents, and then we check their output after the fact. I think we are treating slop the same goofy way: we judge who typed a text, instead of what it says and who decided it.

Here is what actually happened. I brought the thesis, eight years of prototypes, a thirteen-minute voice message full of anger, and a few dozen decisions about what stayed and what went. The agent brought sentences, and some history I would never have been able to connect on my own. Then we went around the loop: I read, I said that wasn't me, it tried again. I kept its sentences when they nailed what I felt, and from the very beginning, a lot of them did.

I could have done the same with an editing tool that tells me a paragraph is redundant. The agent only runs that loop faster. So where is the line? A tool that flags a sentence, a tool that proposes a better one, a tool that writes the first version from my voice notes: it is one loop at different speeds. Had we gone around it a thousand times by hand, we would have ended in the same place.

Many tools that helped us think met this suspicion first. In Plato's [*Phaedrus*](https://www.gutenberg.org/cache/epub/1636/pg1636.txt), a king warns that writing will give people "the show of wisdom without the reality". Twenty years after photography arrived, Baudelaire called it "[the refuge of every would-be painter](https://archive.org/download/mirrorofartcriti00baud/mirrorofartcriti00baud_djvu.txt)". In 1882, Nietzsche, [almost blind](http://www.nietzschesource.org/#eKGWB/BVN-1882,212), began to write on a typewriter, and [agreed with a friend](http://www.nietzschesource.org/#eKGWB/BVN-1882,202) that "[our writing tools are also working on our thoughts](https://thesocietypages.org/cyborgology/2012/07/26/nietzsches-transformative-typewriter/)". Then, in 1884, the US Supreme Court [decided](https://www.law.cornell.edu/supremecourt/text/111/53) that a photograph of Oscar Wilde [had an author after all](https://en.wikipedia.org/wiki/Burrow-Giles_Lithographic_Co._v._Sarony): the photographer had posed him, chosen the costume and arranged the light. The machine made the image, and the human choices made it his. The same Copyright Office that refuses prompts as authorship still cites that case in its [guidance](https://www.copyright.gov/ai/ai_policy_guidance.pdf) and its [report](https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf) on AI.

Now give a thousand developers the same dissatisfaction and the same model. You would get a thousand different documents, and none of them would be this one, because nobody else has my words, my prototypes or my decisions. The model is not deterministic, and neither am I. It is like painting: two people can paint the same subject and still differ in every dimension of the execution.

That was a claim, so I asked my agent to test it. My question was the one I could not answer: how close could it have come to my manifesto if I had never talked to it? Neither of us could answer that by looking inward. So we ran an experiment. Four models from two vendors, OpenAI and DeepSeek, each wrote a manifesto without me: no tool, no file read, no web, no memory of our conversations. Their logs show it. They got one of three prompts: the topic alone; a frustrated senior frontend developer in Berlin; or that same developer plus my thesis, two short paragraphs in my own words. Before any text existed, we wrote down the prompts, a list of 25 elements we took as distinctive of my manifesto, and our prediction, and committed them. Then two models from two different vendors judged the twelve texts blind, and each score came with a quote. They agreed on 93 percent of their calls, most of them on what was absent.

Without my thesis, the models wrote the mood of the debate: human judgement matters, craft matters, somebody has to be accountable. Of the 25 elements, they found fewer than two on average when both judges had to agree, and three or four when one judge was enough. With my thesis, every one of them carried the core into its text: the codebase as the harness, typed contracts instead of prose rules, small fragments, humans who review decisions instead of boilerplate. The idea travels. That is what ideas are for.

Thirteen of the 25 elements appeared in none of the twelve texts, by either judge: my grief, the class conflict over who owns the compute, the eight years of prototypes, the orchestra, Palantir, and more. Then my agent traced each of those thirteen back through the log of our conversations. Eight start in my own messages. The other five came in through the agent, as research I asked for or proposals I chose to keep. None of them is in the manifesto without my approval: I chose most of them one by one, and approved the rest with the text.

One result went against me. My point that review now costs more than generation saves appeared in ten of the twelve texts, without me. It is in the air. Being right about something is not the same as being the only one to say it. And twelve texts are an illustration, not statistics. The judges were models too, and one of them came from the same vendor as my agent. The model that drafted my manifesto was not among the writers, and a longer conversation might have reached further. But a longer conversation needs somebody on the other side of it.

To me, the texts sounded like what I would expect from subjectivity emulated by probability: the closest average of what everybody is already saying. What they could not average was me.

Painting has an old answer to this. [Rubens](https://en.wikipedia.org/wiki/Peter_Paul_Rubens) ran a [workshop](https://www.nationalgallery.org.uk/research/publications/technical-bulletin/the-rubens-studio-and-the-drunken-silenus-supported-by-satyrs). He designed the picture, assistants painted parts of it, specialists painted the animals and the landscapes, and he retouched the result. Nobody calls those paintings forgeries, because he did not hide it: in 1618 he told an English buyer which pictures were "[Original, by my hand](https://archive.org/download/originalunpublis00sain/originalunpublis00sain_djvu.txt)", and which had other hands in them.

Literature has one too. Gordon Lish [edited](https://www.nybooks.com/articles/2010/05/27/two-raymond-carvers/) Raymond Carver's *What We Talk About When We Talk About Love* until it was less than half its length, with new titles on ten stories and fourteen endings rewritten. Carver is still the author. Years later, he kept eight of the edited versions in his own selection. Today the unedited manuscript is in print too, as *Beginners*, in his [*Collected Stories*](https://www.penguinrandomhouse.com/books/462717/raymond-carver-collected-stories-loa-195-by-raymond-carver).

The law is less on my side, and I should say so. The US Copyright Office [says](https://www.copyright.gov/ai/ai_policy_guidance.pdf) prompts alone are like instructions to a commissioned artist: the machine decides the expression, so a prompt does not make you its author. But the same Office [says](https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf) you own the human expression you put in, where it stays perceptible in the output, and your creative selection, arrangement and changes. My phrases, where they survive, and my decisions about what stayed and what went are that kind of contribution. "I prompted it" would not be my defence. "These are my words and my decisions" is.

So how is this different from Grammarly? If I followed every suggestion a tool gave me, how much of the idea would still be mine? [Plutarch](https://www.perseus.tufts.edu/hopper/text?doc=Perseus%3Atext%3A2008.01.0067%3Achapter%3D23%3Asection%3D1) tells of the [ship](https://en.wikipedia.org/wiki/Ship_of_Theseus) in which Theseus sailed home from Crete. The Athenians kept it by taking out the old timbers and putting in sound ones, and philosophers argued about whether it was still the same ship. My answer is about who decides which plank goes. A tool can propose a thousand planks. The shape of the ship, where it sails and why, is still mine. If the tool ever decides the course, it stops being my ship.

But I have to face a harder version of my own answer. [Vilém Flusser](https://en.wikipedia.org/wiki/Vil%C3%A9m_Flusser), a philosopher who lived in Brazil for three decades, wrote that the photographer believes he chooses freely, while he chooses only among the possibilities the camera's program allows. In every function of the apparatus, he wrote, the functionary and the apparatus merge. His own way out was to [play against the program](https://www.flusserstudies.net/sites/www.flusserstudies.net/files/media/attachments/levi-strauss-flussers-belief.pdf). If he is right, my hand on the helm proves nothing. I could feel like the author while I steer only where the tool lets me steer. I cannot rule that out from the inside, and it is the very doubt that started this piece. What I can do is look from the outside. Without me, no model reached my thirteen elements. With my thesis, every one of them carried it. That does not refute Flusser. It only shows that whatever the program is, it did not write my part by itself.

<!-- poem: Farocki's worker, set as verse, in place of a figure (#1189) -->
> I am a worker  
> and work in a vacuum cleaner factory.
>
> My wife could really use a vacuum cleaner.  
> So every day,  
> I take a single component of one with me.
>
> At home,  
> I want to assemble the vacuum cleaner.
>
> But whatever I do,  
> it always ends up  
> as a submachine gun.
>
> — Harun Farocki, 1968; the same scene is in *Inextinguishable Fire* (1969). Translated by Ted Fendt, [*Grey Room* 79](https://greyroom.org/issues/79/163/vacuum-cleaner-or-submachine-gun-a-traveling-cinema-for-engineers) (2020). © 2020 Grey Room, Inc. and MIT. Set as verse here.

[Harun Farocki](https://www.harunfarocki.de/) made a related point with a factory. He [wrote that worker in 1968](https://archiv.harun-farocki-institut.org/en/bibliografie/text/staubsauger-oder-maschinenpistolen-ein-wanderkino-fuer-technologen) for a traveling cinema for engineering students, and a year later he put the same scene, unchanged, into [*Inextinguishable Fire*](https://www.harunfarocki.de/films/1960s/1969/inextinguishable-fire.html), his film against napalm. In the same scene, a student who believes the factory makes weapons does the same, and always ends up with a vacuum cleaner. Then an engineer says that what gets made depends on the workers, the students and the engineers. Farocki made that scene for engineering students, the people who would build the machines. My experiment used the student's method: it put the parts together and looked at what came out. Farocki would warn me that the parts can mislead. That is why I also traced every element back to where it came from. But I have to name a tension. Farocki's target is the division of labour, workers who build parts without seeing the whole. My manifesto asks agents to write small, constrained fragments inside a design they never see. The difference I claim is who stands on the floor. In my factory the workers are machines, and the one who knows what is being built is a human. Farocki's target was a factory where the people who make the parts no longer see what they help to make. I want one where the purpose is the one thing the human never hands over.

So what is actually at stake? Plagiarism is a precise charge. Nature [defines it](https://www.nature.com/nature-portfolio/editorial-policies/plagiarism) as "unacknowledged copying or an attempt to misattribute original authorship". It is about claiming, without saying so, the original authorship of work, ideas or results that are not yours. Some universities, such as [USC](https://academicintegrity.usc.edu/faculty-resources/addressing-generative-ai/), [Aberdeen](https://www.abdn.ac.uk/students/academic-life/academic-integrity/) and [Bristol](https://www.bristol.ac.uk/students/support/academic-advice/academic-integrity/plagiarism/), extend it to AI: AI-made material counts as plagiarism when it is presented as your own work without acknowledgement, or used where the task does not allow it. Nature's own [policy on AI](https://www.nature.com/nature-portfolio/editorial-policies/ai) draws the line where I would: polishing language is permitted, extensive writing support needs more care, and presenting a machine's hypotheses or conclusions as human work is not allowed. Disclosure is [asked for](https://www.springernature.com/gp/policies/editorial-policies/ai-manuscript-preparation) in every case. In its words, "human accountability is non-transferable". The limit is not who typed. It is who decided, and whether they told you.

And judging by style does not work. When Stanford researchers [ran seven AI detectors](https://arxiv.org/abs/2304.02819) on essays by non-native English writers, the detectors wrongly flagged 61 percent of them on average, and 98 percent were flagged by at least one. "It reads like a model" is a feeling, not evidence.

I know what disclosure costs. Several studies have found that readers [rate a text lower](https://aclanthology.org/2024.emnlp-main.279), or [trust its author less](https://doi.org/10.1016/j.obhdp.2025.104405), once they learn AI helped. Others [find no consistent penalty](https://doi.org/10.3389/frai.2026.1815243): it [depends on the reader and on the kind of text](https://www.nngroup.com/articles/disclose-ai-paced/). I disclosed anyway, because the alternative is the thing I would actually be ashamed of.

Then there is the question I find hardest. If someone has ideas but not the craft to write them, must they accept that they cannot be a communicator? Studies of AI help suggest it lifts the weakest the most. In [one experiment](https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532) with 293 writers, GPT-4 offered story ideas, and the writers who scored lower on a creativity test gained the most. The help there was ideas, not sentences, so it is a hint, not proof. I also suspect that where you work shapes how you see this. A [Cambridge survey](https://www.cam.ac.uk/stories/generative-ai-novelists) found 87 percent of the UK novelists it surveyed extremely negative about AI writing even short sections of a novel, while 78.5 percent of respondents to Stack Overflow's [2025 developer survey](https://survey.stackoverflow.co/2025/ai) said they use AI tools in their development process. The two surveys ask different questions, so this is my reading, not a finding. I don't think the writers are wrong: their craft is the sentence, and mine is not. But if the rule becomes that only people who already write well may speak, that is a purism of class, and of category.

Not everyone has to accept this, and that is fine. People choose whom they talk to and what about, and I have nothing left but acceptance. But the question deserves a human debate, not a filter.

So is this slop? It is not academic. I am not part of academia, and this was not made under its norms. But it is an attempt to make knowledge: take one point of reality, stress it, and look at it from other sides until the phenomenon makes sense. The answers are not permanent, and they are not temporary either. What I care about most is the debate.

My rule is simple. I only sign what I can defend in a live conversation, in my own words, and extend with arguments the text does not have. The agent is my editor, my researcher, my lawyer and my marketing consultant. It is not my ghostwriter. It sharpens my words, and they are still mine.

And for the record, I am anything but an apologist for big tech. My first article carries a lot of worker-class anger at who owns the machines. Using their machines to say so is not a contradiction. And even if it were, [historical and dialectical materialism](https://en.wikipedia.org/wiki/Dialectical_materialism) has room for it: there is no reality outside this one. [Darcy Ribeiro](https://en.wikipedia.org/wiki/Darcy_Ribeiro) wrote in [*O povo brasileiro*](https://pt.wikipedia.org/wiki/O_Povo_Brasileiro) that the same ideology that convinces the masters also shapes the minds of the oppressed, who learn to see the social order as sacred. Accepting reality as it is is also an ideology. So I have to reform mine from inside it, with whatever runs through my own existence, from ideas to tools.

---

## Notes (not part of the article)

**Open choices, all the author's:**
1. The title is set (#1164), to revisit later. It quotes the journalist's private reply word for word, which conflicts with not mentioning him (#1152). Other options: "The loop is mine", "Who typed it is the wrong question", "Sharpening, not ghostwriting", "Please don't send me slop".
2. "anger" (now) or "hatred" (your word, #1147).
3. Whether to say, in the detector paragraph, that you are a non-native English writer.
4. The attribution. Verified: Paulo Freire, *Pedagogia da Autonomia*, chapter 3, section 3.7: the fatalist ideology convinces those who lose "que a realidade é assim mesmo, de que não há nada a fazer". Ready wording if you choose him: "As Paulo Freire wrote, the fatalist ideology convinces those who lose that reality is just like that, and there is nothing to be done." Darcy Ribeiro: VERIFIED after all (#1160), but for a different sentence: *O povo brasileiro* (1995), p. 72, the dominant ideology "faz, também, a cabeça dos oprimidos, que aprendem a ver a ordem social como sagrada". Ready wording that keeps the line yours: "Darcy Ribeiro wrote that the same ideology that convinces the masters also shapes the minds of the oppressed, who learn to see the social order as sacred. Accepting reality as it is is also an ideology." Other option: no name, as your own conviction.
5. Whether to add Willison's definition of slop (risky) or the ICMJE authorship rule (safe).

**Audit 4 changes (`audit-4.md`):**
1. Lines you accepted that changed, accepted again (#1192):
   - Farocki: "Farocki feared a factory where nobody knew the purpose" became "Farocki's target was a factory where the people who make the parts no longer see what they help to make". In the film, the engineer and Dow know the purpose; the workers do not see their part in it.
   - Farocki: "My experiment did what the student did" became "My experiment used the student's method … Farocki would warn me that the parts can mislead. That is why I also traced every element back to where it came from." The student's method fails in the scene, so the plain version could be turned against the experiment; the trace is what the student lacked.
   - Flusser: his trap now has his way out, "His own way out was to play against the program" (Flusser Studies).
2. Farocki's dates: the scene was already shot in 1968, for a traveling cinema for engineering students, and reappears unchanged in the 1969 film (Pantenburg, *Grey Room* 79, p. 82). "for engineers" became "for engineering students". "the same point" became "a related point". The film link is now Farocki's own film page.
3. Nietzsche: the quotation is now Kittler's English exactly ("our writing tools are also working on our thoughts"); "his eyesight failing" became "almost blind", linked to his letter 212 ("ich bin fast blind").
4. Flusser: the SciELO link is gone (secondary, with a wrong date for his arrival); the quotation rests on the 2002 edition of *Filosofia da caixa preta*, p. 24.
5. Reader trust: "Others find no consistent penalty" now links the review (Frontiers in AI, 2026) and adds "it depends on the reader and on the kind of text"; the trust study links its DOI.
6. Stack Overflow: "in their work" became "in their development process" (audit 3, not applied before).
7. The poem: verified word for word against *Grey Room* 79, p. 94 (52 words). Quoting it is a fair-use call: credited, short, and used for commentary.

**Draft 13 (#1189, the poem):**
- The poem is a quotation of 52 words, credited to Farocki and the translator, with the journal's copyright line, as a critic quotes a film. The line breaks are a typographic choice, said so in the credit.
- New in the paragraph: "Then an engineer says that what gets made depends on the workers, the students and the engineers." A paraphrase of the engineer's line in the same scene (dossier-philosophy §8; the checker's reading of the Grey Room text). It is the scene's own answer, and it is close to yours: who makes it decides.
- To confirm before release: the exact printed typography (line breaks, apostrophes) of the 52 words, by one more reading of the PDF.

**Draft 12 (#1187, the Farocki paragraph):**
- From your words: the film is anti-war and sits with the piece (#1186); name the tension (#1187).
- Lines with no source in your words, accepted as your voice (#1188): "made the same point with a factory"; "My experiment did what the student did: it put the parts together and looked at what came out"; "The difference I claim is who stands on the floor"; "In my factory the workers are machines, and the one who knows what is being built is a human"; "Farocki feared a factory where nobody knew the purpose. I want one where the purpose is the one thing the human never hands over."
- Facts: the scene, the English line (Ted Fendt's translation in *Grey Room* 79, 2020, of Farocki's 1968 article "Staubsauger oder Maschinenpistolen. Ein Wanderkino für Technologen"; the scene reappears unchanged in the 1969 film, per Pantenburg in the same issue); the film against napalm and Dow Chemical; made for engineers (the article's subtitle, "a traveling cinema for engineers"). Critics call the film anti-war agitprop; none calls it propaganda (§8b).
- Left out: the student's guns "for Portugal" and the engineer's line; the curator's earlier, wrong framing of the film as about complicity (#1186).

**Draft 9 (#1180, face the challenge):**
- From your words: the doubt (#1169: "Everything in that text felt like it came out of me, and still it made me doubt whether I am really its author"); "subjectivity emulated by probability" (#1162).
- Lines with no source in your words, accepted as your voice (#1181): "my hand on the helm proves nothing"; "I could feel like the author while I steer only where the tool lets me steer"; "What I can do is look from the outside"; "it did not write my part by itself".
- Sources: from a ChatGPT conversation you shared (notes/2026-12-09-chatgpt-share.md), being verified at primary sources. The pointers are research leads; the article quotes the philosophers, not ChatGPT. Open choice: credit the lead ("a conversation with ChatGPT pointed me to Flusser") or not. Its own phrase, "alienation of intention", is not used.

**Audit 3 changes (the themes, `audit-3.md`):**
1. Doshi and Hauser: the AI gave story ideas, not sentences, so the paragraph now says that and calls it "a hint, not proof".
2. Nature's AI policy asks for disclosure in every case, including polishing; "fine" became "permitted", "needs disclosure" became "needs more care", and "Disclosure is asked for in every case" was added.
3. Universities: named (USC, Aberdeen, Bristol), with their two conditions; no policy says "only".
4. Plagiarism: Nature's definition names no other person, so "taking somebody else's work and hiding it" became "claiming, without saying so, the original authorship of work, ideas or results that are not yours".
5. Cambridge: "of the UK novelists it surveyed" (258 published novelists). Stack Overflow: 78.5 percent is the sum of the daily, weekly and monthly-or-less answers of all respondents, so "of respondents … said they use AI tools in their work".
6. "a rule that only people who already write well may speak" became conditional ("if the rule becomes"): no source states that rule, so the plain form read as a straw man.

**The theme paragraphs (new in draft 7):**
- From your words (#1162): how is this different from Grammarly; if I follow every instruction, how much stays mine; the planks of a ship; what is at stake (plagiarism, authorship of the idea, or the assistance) and where the limit is; a person without writing skill who must accept not being a communicator; class purism and category purism; how your working class shapes your view of AI, "not that it's wrong"; not academic, no scientific rigour; trying to create knowledge by stressing a point of reality from other perspectives; answers neither temporary nor permanent; what interests you most is the debate.
- Lines with no source in your words, accepted as your voice (#1174): "My answer is about who decides which plank goes. A tool can propose a thousand planks. The shape of the ship, where it sails and why, is still mine. If the tool ever decides the course, it stops being my ship."; "Plagiarism is a precise charge."; "The limit is not who typed. It is who decided, and whether they told you."; "their craft is the sentence, and mine is not"; "a rule that only people who already write well may speak".
- Facts (`dossier-originality.md`, primary unless noted): Plutarch, *Theseus* 23.1 (§8; Loeb 1914 via LacusCurtius, cross-read at Perseus); Nature's plagiarism definition (§9, quoted from its policy page); universities extending plagiarism to undisclosed or unpermitted AI text (§9, USC primary; others from a search listing); Nature Portfolio's AI policy, green, amber and red, and "Human accountability is non-transferable" (§5; the page shows no date); Doshi and Hauser 2024, 293 writers, the least creative gained most (§2, PMC copy; the AI supplied story ideas, not sentences); Cambridge, 20 Nov 2025, 87 percent of UK novelists "extremely negative" about AI writing short sections (§6); Stack Overflow 2025, 78.5 percent use AI tools (§6).
- Left out on purpose: Science and COPE (pages blocked, only secondary); Noy and Zhang (only a university summary read); the Si novelty study (its follow-up reverses it, and it tests research ideas, not authorship); Pew (it does not show a class split).
- Open choice: in the class paragraph, whether to say you are a non-native English writer.

**The tone paragraph (new in draft 6):** all from your words in #1169: not resentment; the reply made you think; the doubt about authorship and credit; respect for the choice to decline; no answer yet, go to the bottom of it. Left out: the silence and your expectation (#1171: context for the editor, not for the text), your girlfriend (private), and "revanchism" (the paragraph says it without the word). The paragraph sets up the experiment as the answer you did not have; the line "What they could not average was me" now closes that doubt.

**The experiment paragraphs (new in draft 5):**
- From your words: the question (#1162: "how close you could have come to the manifesto if I had never talked to you"); "subjectivity emulated by simulation, proximity, probability" (#1162); the thousand developers and "I gave you my idea and you iterated" (both #1149).
- Lines with no source in your words, accepted as your voice (#1168): "The idea travels. That is what ideas are for."; "Being right about something is not the same as being the only one to say it."; "But a longer conversation needs somebody on the other side of it."; "the closest average of what everybody is already saying"; "What they could not average was me."
- Audit 2 (`audit-2.md`: 26 claims, 12 verified, 6 partly, 2 wrong, 6 opinion) changed: nine and four became eight and five (jMolecules was the curator's research for your Slack reply, #912, not your words); "no access to me" became "no tool, no file read, no web, no memory of our conversations" (Codex gave its runs your global setup and a persona, but none of the manifesto or the log); "one paragraph" became "two short paragraphs"; "the method" became "the prompts" (the second judge and the both-judges rule came after the texts); "one or two on average" became both-judge and one-judge figures; "rebuilt" became "carried into its text" (the prompt held the core); "25 elements that make my manifesto mine" became "25 elements we took as distinctive"; "I traced" became "my agent traced"; "my decision" became "my approval", with how; and a line on the judges being models, one from my agent's vendor.
- "The idea travels" echoes the curator-written Slack reply you sent ("a good sign the idea travels", #949).
- Facts, from `experiment/`: four models from two vendors (gpt-6.2-sol, gpt-6.1-sol, gpt-6-luna, deepseek-v4.1-flash); method, rubric and prediction committed before any run (`23c29abc`); two blind judges, agreement 92.8 percent, kappa 0.81 (`RESULTS.md`); D1, D2, D4 and D5 in 4 of 4 texts with it; 13 of 25 in no text; the trace after audit 2: 8 in your messages, 2 research you asked for, 3 proposals you kept (`TRACE.md`); without the thesis, 1.75 elements on average when both judges agree, 3.5 when either is enough; review costs in 10 of 12 texts.
- Open choices: (a) publish the `experiment/` folder (prompts, texts, scores, trace) so readers can check it, and link it; (b) name the models, or keep "four models from two vendors"; (c) "my agent" or "Claude".
- Not claimed: the method, texts and scores are not public yet, so the paragraph does not say they are.

**Sources, by paragraph** (details in `dossier.md`):
- The credit line, the goofy way: the manifesto (draft-3.md of the first article).
- How it was made: owner log #949 to #994.
- Rubens: dossier §2 (the Carleton quote is secondary; the primary letter was not opened).
- Lish and Carver: dossier §3 (one NYRB review for the figures).
- The Copyright Office: dossier §1 (the 2023 guidance; the January 2025 report, Part 2).
- The detectors: dossier §5 (Liang et al., 2023).
- Reader trust: dossier §6 (Li et al. 2024; Schilke and Reimann 2025; Nakano et al. 2026).
- The tools paragraph: dossier-tools §1 (Phaedrus, Jowett translation), §3 (Baudelaire, a 1955 translation via a secondary site: partly verified), §2 (Burrow-Giles v. Sarony, 111 U.S. 53, 17 March 1884; cited in the Office's 2023 guidance and 2025 report).
- The author's own words: owner log #1147 to #1155.

**Before publishing:** an independent audit of every factual claim against its source.

**Changes from the audit (`audit-1.md`):**
1. Rubens: "Original, by my hand" (Sainsbury's 1859 translation of the 28 April 1618 letter), not "Original by my own hand" (secondary copies).
2. The Copyright Office: added "where it stays perceptible in the output" (the 2025 report's condition).
3. The voice message: the audio was transcribed and rewritten (#954), so it is not your perceptible expression; the sentence now claims your surviving phrases and your selection.
4. Reader trust: the studies measure two things, quality ratings and trust in the author; the sentence now says both, with "several studies" (a review also reports studies without a consistent penalty).
5. Baudelaire: the Salon of 1859, twenty years after photography arrived in 1839.
6. "Every tool" became "Many tools" (three cases cannot prove a universal).
7. "came out of pure worker-class anger" became "carries a lot of worker-class anger": the article started from the harness thesis (#949); the anger is in it, but it is not the whole origin.
8. "that's not me" lost its quotation marks: the corrections are in the log, those exact words are not.
9. Sarony: "its guidance and its report on AI" (the 2023 guidance and the 2025 Part 2 report).
