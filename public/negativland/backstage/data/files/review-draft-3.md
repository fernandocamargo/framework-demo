# The review of draft 3 for tone and sentiment (#2072, #2073)

The author asked for a review by the model that headed or supported the first two articles. Fable 5.2 wrote draft 1 of the manifesto and its short version. Opus 5.5 edited the later drafts and wrote the second article from the author's words, and it was not reachable on 2026-12-25. The author decided that Fable is enough for now (#2073).

The reviewer read his requirements from the log, both articles, and draft 3 at commit 684304e6. It changed nothing. Nothing in the review is applied yet.

**What the curator checked:**

- The thesis starts at word 3,141 of 5,204, so at 60 percent. The paragraphs about the friend, the journalist and the developer have about 1,350 words.
- The quotes from the two articles are real. The thirteen elements and the case of 1884 are in the second article. The exact phrase "half on my side" is not.
- The three questions at the end carry a [bridge], so they are the curator's.
- The scores of the manifesto come from the model that drafted it. Read them with care.

**What the review asks against his own words or decisions, so only he can decide:**

[cut, 18 words: the privacy of another person]
[cut, 10 words: the privacy of another person]
- *Finding 8:* he asked for the disclaimer first (#2035). Option A puts the friend's question before it.
- *Finding 10:* the example of Portuguese is his. The two editors of the first version also asked to cut it.
- *Finding 1:* "no resentment" is his rule for the second article (#1169). For this piece he used the word resentment himself (#2035).

**Where the curator was wrong:** the Wikipedia detail, the second Freire quote, Bourdieu, Adorno and Lethem are the curator's additions, and the review cuts them all. The curator had recommended Freire without the line on racism. The review recommends the opposite, because that line is in the author's words.

---

## Review of draft 3: IT'S NORMAL FOR SOME THINGS TO COME TO YOUR ATTENTION

Reviewer: Fable (the model family that drafted the manifesto). Read: the requirements, the manifesto, the second article, draft 3. Nothing else was opened, and nothing was searched. Word counts are from the draft without its HTML comments (about 5,450 with markers and the candidate block).

## 1. Verdict

The draft does not have the sentiment of the two articles yet, and it is not ready. The words are his, more than in either article, and the central argument (class purism, who is allowed to produce knowledge) is the strongest and newest thing he has written. But the two articles send the anger up, to the owners, and give peers understanding and himself the joke; this draft sends the anger sideways, at a friend, a journalist and one named developer, for about 1,500 of its 5,400 words. The storytelling carries a second problem: the thesis arrives about 3,200 words in, after two sections left over from draft 2, and the authorship section repeats the second article. It is fixable with cuts and one change of order, about 1,000 words out and no new position in.

## 2. Scores

| | Voice | Sentiment | Storytelling |
|---|---|---|---|
| Manifesto | 9 | 9 | 9 |
| Second article | 8 | 9 | 7 |
| Draft 3 | 7 | 5 | 5 |

**Manifesto.** Voice 9: short claims, the joke on himself ("Guilty."), the signed opinion ("That is my opinion, and I sign it as one"). Sentiment 9: grief first, hate for the owners only, and it ends as "A hope, not a complaint". Storytelling 9: one line from confession to diagnosis to idea to arithmetic to cost to hope, and every section hands a question to the next one.

**Second article.** Voice 8: his, but the middle is dense with sources and one section belongs to the agent. Sentiment 9: "This piece does not come from resentment", "One result went against me", "I have nothing left but acceptance". It is the model for how he treats a person who refused him. Storytelling 7: the first half moves (word, loop, experiment); the second half is a catalogue (law, ship, Farocki, policies) saved by "My rule".

**Draft 3.** Voice 7: the sentences are his ("It is the worst analogy ever", "damn, that is art"), but his self-irony and his "other side at full strength" are missing, and several sources stand in the text without a sentence of his after them. Sentiment 5: the disclaimer says "I am not attacking workers" and the next two sections argue with one worker each. Storytelling 5: eleven sections, three returns to the friend, two forward references ("I will come back to it", "whom you will meet later"), and the best paragraph is buried.

## 3. Findings

### 1. The heat goes sideways, and the disclaimer says the opposite

**Section:** whole draft; visible in Voice Inside My Head, Backstage Pass, You Don't Even Live Here.

**Quotes.** The promise: "So I am not attacking workers. I am talking about the gates that we close on each other." The body: "So what were we supposed to expect?", "You do the math." [cut, 26 words: the privacy of another person]

**Problem.** In the manifesto the hate has one address: "I distrust them, and I hate what they are doing to our craft." Peers get "I was dazzled too, and there is no shame in that". In the second article the writers get "I don't think the writers are wrong: their craft is the sentence, and mine is not." Here the owners get two paragraphs, and three individual workers get the sarcasm. The reader of the first two articles will feel a different man: one who was hurt and is answering back. That is what the author said he did not want in #1169, and it makes his own gatekeeping argument look like a personal one.

The draft already holds the right sentiment, in his words, but late and small: "He is no villain", "I do not think that it is pure malice. It is survival too", "I have a daughter to raise. I understand that you want to keep your job", "Most of you are workers too", "everybody can create software today, and that is really great!"

**Fix.** One rule for every paragraph: the anger goes to the castle, the understanding goes to the person, the joke goes to himself. Findings 2 to 5 apply it. Keep his resentment where he put it in #2035: "This is where my resentment comes from. The barrier keeps people in their marble castles". That sentence is aimed at a structure and it is right.

### 2. The deposition

**Section:** Voice Inside My Head, paragraph 11 (182 words).

[cut, 78 words: the privacy of another person]

**Problem.** This is the record of a quarrel, told by one side, and the reader cannot check it. It also never says which opinion the friend gave him ("an opinion of mine that never existed"), so the reader cannot even follow it. The friend is anonymous, but he will read it, and so will the people who know both. The article becomes the next message in the chat. Nothing in the two articles sounds like this.

**Replacement (about 70 words, saves about 110):**

> I still believe that he read me with the best intentions. A gate can close with good intentions too. [bridge] But he was arguing with an opinion of mine that never existed in the first place, and he did not come with any actual critique of the piece itself. I was ready to hear that it was boring, or in bad taste. I was not ready for a strawman who defends the opposite of what I say.

Add `[verify: one sentence, in your words, that says which opinion he gave you. Without it the reader cannot see the strawman]`.

[cut, 6 words: the privacy of another person]

**Section:** You Don't Even Live Here, paragraph 3 (188 words).

[cut, 45 words: the privacy of another person]

**Problem.** [cut, 38 words: the privacy of another person] The pattern itself is new and good, and it fits in four sentences.

**Replacement (about 45 words, saves about 140):**

> That shows me a pattern. Both of them, my friend and the journalist, did not take me as eligible to discuss their crafts. They did not criticise what I produced. They criticised the means. I was not passing the threshold to be worthy of a discussion.

Then go straight to "This is my own wording, not theirs, but it reminds me of the vibes of: let the adults take care of the situation." That paragraph does in 40 words, with a joke, what the cut paragraph tried to do in 188.

### 4. The man instead of the text

**Section:** Backstage Pass, paragraphs 2 to 5.

**Quotes:** "So what were we supposed to expect?"; "You do the math."; "Would he be able to sustain the same narrative if he was born in a favela in Rio de Janeiro?"; "But I have the feeling that his entire mental model would not exist without the privilege."; "Now leave him aside."

**Problem.** The author's position is structural: not fighting the exclusion is a position, and the credentials come first in that article. That position is fair, and the text supports it. But the paragraphs argue with a biography. The favela question is asked about a named man, the curator then adds his childhood from Wikipedia to be fair to him, and "Now leave him aside" admits that the piece stayed on him too long. A named open-source developer is a worker. This is the place where the disclaimer breaks most visibly. And the best sentence of the passage, the one where the author puts himself in the picture, is in the middle: "Would I ever dare to jump into this arena without the LLMs in the first place?"

**Replacement for paragraphs 2 to 4** (links stay as they are; about 100 words saved):

> There is an article that makes it obvious: *Objections to "AI"*. It is one person, and it does not mean that everybody thinks like that. I would sign a good part of it: the theft, and the power that moves to a few billionaires. And its author built Mastodon, which is open source. [bridge] But the credentials come before the objections: a degree in computer science, with a minor in philosophy, and programming since he was 12. He says that the journey is worth at least as much as the destination. Not everybody gets that journey: a computer at 12, and time, and somebody who helps. He worries about the next generations, who may never get the chance to learn, because of the LLM. He does not mention the people who never had that chance before it. [bridge]
>
> He does not claim the exclusion, and he does not need to. I did not find one line about reforming the LLM, only reasons to refuse it. Not fighting the exclusion should also be taken as an ideology, and as a position. It is not enough to not be racist, you need to be anti-racist.
>
> Would the same narrative be sustained by somebody born in a favela in Rio de Janeiro? And even if so, who would take them seriously? In the census of 2010, 1.6 percent of the people in the Brazilian favelas had finished a university degree. In the rest of the same cities, it was 14.7 percent. [bridge] What to say of computer science and philosophy? Of travelling the world? I have the feeling that this entire mental model would not exist without the privilege. Would I ever dare to jump into this arena without the LLMs in the first place?

What changed: "he" became "somebody", "his entire mental model" became "this entire mental model", the two sarcastic lines and the Wikipedia detail left, the second Freire quote left (Freire comes two paragraphs later with the quote that the author chose), and his own question moved to the end. Paragraph 5 then starts at "What does it want, this class that is so precious about its work?"

### 5. The journalist: the acceptance is withdrawn

**Section:** You Don't Even Live Here, paragraph 1.

[cut, 13 words: the privacy of another person]

**Problem.** The second article said: "I respect the choice to decline the debate" and "I have nothing left but acceptance". Its title is the journalist's reply. A reader of both will see the same man come back as a target, and will read the second article's acceptance as a pose. [cut, 10 words: the privacy of another person] The rest of the paragraph is fair and careful ("I will not put words in his mouth. This is my interpretation").

**Replacement:**

[cut, 64 words: the privacy of another person]

### 6. I Am God repeats the second article, and it is in the wrong place

**Section:** I Am God (542 words).

**Quotes:** "Thirteen elements of my manifesto appeared in none of the twelve texts that other models wrote [...] eight start in my own messages, two are research that I asked for, and three were the agent's proposals."; "In 1884 the US Supreme Court said almost the same about a portrait of Oscar Wilde".

**Problem.** Three things.

- *Repetition.* The thirteen elements, the trace, the case of 1884 and "the law is only half on my side" are all in the second article ("So I tested it", "Tools that helped us think", "The law and the ship"). #1646 asks for new arguments or new details only. What is new here is small and good: "At this point, I am not in doubt anymore about my authorship", "Only the centaur was really not mine", the inputs idea, the irony about magic, and the paradox at the end.
- *Position.* It stands between The Perfect Cut and You Must Respect Copyright, which belong together (classes of knowledge, then "because design is closer to art, its theft seems more unfair"). And it claims authorship firmly just before a section that says nobody credits anybody. After the copyright section the claim is consistent, because that section gives the rule: "The synthesis is his merit, and he can be proud of it."
- *The title.* Under "I Am God" the first thing the reader meets is the author's defence of himself. The title should point at the machine that people take for "some sort of sentient being".

**Replacement (about 300 words, saves about 240), placed after You Must Respect Copyright:**

> AI is a tool, as much as a personal computer or a calculator, and it will be more and more present in every process of producing human knowledge. The irony is that people like both of them, perhaps a bit detached from how the technology actually works, may be the ones who think that such a simple technology is so magical. As if it were some sort of sentient being, capable of creating and claiming things. It is not. If the author is not me, then who is it? [bridge]
>
> So let me go back to the pizza. [bridge] There would be a way to do what I did and for my friend to be right: if I had asked the AI what is wrong with the market. That was never the case. I brought the whole thesis to the table. I tried to create room to challenge that, [in my last article](https://fernandocamargo.github.io/framework-demo/authorship/#so-i-tested-it). But the more I looked at the chats, the more explicit it was how imperative I was, and how complementary the agents were. Only the centaur was really not mine, and it never would be, because I did not know about any of that. At this point, I am not in doubt anymore about my authorship.
>
> It is the rule that I gave to the designer in Scandinavia: the synthesis is his merit. I ask for the same one. [bridge]
>
> Maybe if every author gave all the inputs of the piece, it would help the reader to decide if it is slop, and if the idea belongs to the machine or not.
>
> Who owns a photograph: the photographer, or the Kodak engineers? You own the photo, and not the camera, because you chose the angle, the subject, and so on, even if the machine produced the photo. Why is it different when it comes to AI? (There, the law is only half on my side, and [I said so before](https://fernandocamargo.github.io/framework-demo/authorship/#the-law-and-the-ship).) [bridge]
>
> And when the day arrives that it can create and claim things, it will be because memory and sensitivity are emulated, or even surpassed. But then another paradox lands: would that next thing, whatever it is, not be eligible to be considered alive?

The last paragraph fixes a loose line: in the draft, "And when that day arrives" has no day before it.

### 7. The thesis arrives about 3,200 words in

**Section:** You Don't Even Live Here, paragraph 7.

**Quote:** "Only people who can afford a university can produce knowledge. Only people who had the time to polish their writing and their reasoning. Only people who had several languages, and through them several cultures and several perspectives. Have you ever stopped to think how few people that is?"

**Problem.** This is the piece. It is at about 58 percent, behind the identity section and the attention section, which are the two most general sections and the two that came from draft 2. After *Hiato* the reader is at the highest point of the class argument, and the draft then spends 720 words on hobbies and on the attention economy before it returns to class. That is where the thread drops.

**Fix.** Move You Don't Even Live Here to the place right after Backstage Pass. "Nobody orders us to look down on the beginner either" and the daughter then lead into the journalist, "let the adults take care" and "Only people who can afford a university". The first four sections become one rising case. The Greatest Taste Around and Escape from Noise follow as the two explanations (why the gate gives pleasure, and how it got a filter). Its opening line still works there: "Survival explains the gate. It does not explain the pleasure of closing it." This is the shape of the manifesto: the anger peaks before the middle ("Let me take the academic gloves off"), and the rest builds.

### 8. The opening is a disclaimer with no scene

**Section:** Announcement.

**Quote:** "Before anything else, a disclaimer, and I want it to be very, very clear."

**Problem.** The manifesto opens with "Let me start with a confession" and a man in grief. The second article opens with its title, which is a scene by itself. This one opens with a position statement and a definition. The author did ask for "a big disclaimer" first (#2035), and the content is right and must stay. But the reader has no reason yet to need a disclaimer. The piece has a ready-made hook, and the close already returns to it: the friend's question.

**Replacement for the first lines (option A, recommended):**

> I tried to show my work to a friend who is a designer, with a career as long as mine. He asked me: "Would you be able to produce the same thing yourself?"
>
> Before I answer him, a disclaimer, and I want it to be very, very clear. [bridge] No matter what I criticise here, I will always be on the side of the working class.

The rest of Announcement stays as it is. [cut, 24 words: the privacy of another person]

**Option B**, if the disclaimer must be the very first words: keep the draft's opening and change nothing. Do not try to make the disclaimer itself punchy. Its plainness is his.

Keep in both options: "My last article arrived at that word in its last steps. This one starts there." It is a bridge, and it is the best hinge between the two pieces.

### 9. The close is made of three questions that are not his, and the last one points at the reader

**Section:** Endscape.

**Quote:** "And when you laughed at the beginner, whose job were you protecting? [bridge]"

**Problem.** Questions are the right form for him (#1244, "the question in the room"). But the manifesto ends on hope and an invitation ("Give it the screws. Keep the poetry. And own the place where the skill lives"), and the second article ends on himself ("So I have to reform mine from inside it"). This one ends with a finger at "you". The draft's own pronoun for the gate is "we": "the gates that we close on each other", "Nobody orders us to look down on the beginner either". All three questions are the curator's, so the author must take each one as his or replace it.

**Replacement** (the order changes too, so that the last word is the farm and not the guilt):

> But I know which questions I would rather hear than "would you be able to produce the same thing yourself?" [bridge]
>
> - Who could not speak before, and can now? [bridge]
> - When we laughed at the beginner, whose job were we protecting? [bridge]
> - Who owns the tool that lets them speak, and how do we take it back? [bridge]

Also in Endscape: cut "I could have broken it into parts, but you would have read each one at a different moment, and you would hardly anchor one to the other." (26 words). It explains the form at the moment when the reader should feel the end. Keep "no, but you will get rich. I cannot promise that." That is his irony, and it is the only joke in the close.

### 10. Escape from Noise: the proposal belongs to another text

**Section:** Escape from Noise, paragraphs 5 and 6 (148 words).

**Quote:** "For the first force I have no answer. For the second one, I have a proposal. Think of teaching Portuguese to my girlfriend, who is German, without ever giving her a word. [...] So let machine talk to machine, in machine terms."

**Problem.** The *cachorro* analogy is charming and it is his. But it argues the manifesto's point (a contract holds a model better than prose), the draft itself sends the reader back to the manifesto for it, and it turns a section about a filter into a section about harnesses. Since #2035 the centre is class purism. The section's job is now one thing: to show how the purist got a cheaper filter. It does that job, and it ends well, at "He used to need an argument to keep you out. Now a feeling is enough."

**Cut:** both paragraphs. Keep the analogy for the next text about harnesses. If the author wants one trace of it here, keep only: "So let machine talk to machine, in machine terms. With me, it can speak my language." (16 words, after "Maybe the biggest one.")

### 11. The Photoshop argument is made twice in one section

**Section:** Voice Inside My Head, paragraphs 3 to 4 and paragraph 9.

**Quotes:** "With the mathematics that he knows, would he be able to create 0.0001% of what he produces today?" [cut, 46 words: the privacy of another person]

**Problem.** It is the most original argument of the piece and it loses force the second time. Between the two, the section goes through the objections, the tone, a forward reference and "But hold on". The pizza is the provocation, and it arrives after its own answer.

**Fix (order, no new words):**

1. "He even asked me..." and "The irony is that I would..." (as now).
2. "He compared me to a person who orders a pizza and says that he made it. It is the worst analogy ever."
3. The mathematics, once: "He uses countless editing tools..." to "AI and Photoshop are basically the same thing: applied mathematics, computed, and served as a tool."
4. "Who draws the line? And why? How can he even own his blog, if he would not be capable of having one without WordPress, or of publishing it without an FTP client? So my craft is eligible for adverse possession, and theirs is not?"
5. "But hold on. If it is painting, drawing or writing..." to "...and that is really great!"
6. "I know the objections. Nobody trained Photoshop..."

Cut: [cut, 35 words: the privacy of another person] "The same applies to the journalist whom you will meet later." and the whole paragraph "One more objection is fair: which part of the work is mine, then? [...] I will come back to it." (two forward references). Saves about 100 words.

### 12. There is no "Guilty" moment

**Section:** whole draft; the one attempt is in The Greatest Taste Around.

**Quote:** "I do not say this from a distance. The first time I heard a compliment, it flattered me a little too. [verify: a compliment about what?]"

**Problem.** His voice in the two articles depends on one move: he puts himself inside the thing that he criticises. "Yes, I notice the irony. [...] Guilty." "I was dazzled too." "One result went against me." "Farocki would warn me." In this draft he is wronged in every scene, and the only line that implicates him is vague and still open. A piece against gatekeeping, written by a senior developer in Europe who asks a named man about his privilege, needs this move more than the other two did. The reader will ask "and you?" within the first thousand words.

**Fix.** I cannot write it, because it would be a position that he did not take. Two questions for him:

- `[verify: did you ever close the gate on a beginner, or mock an approach? One concrete memory, in your words.]`
- `[verify: you ask if that mental model would exist without the privilege. Which privilege made this piece possible for you? Two sentences.]`

If he answers, the first goes before "I have a daughter to raise", and the second goes after "Would I ever dare to jump into this arena without the LLMs in the first place?" If he does not, finding 4's change of order at least ends that passage on himself.

One more place for his fairness, and it is already his: "I would sign a good part of it: the theft, and the power that moves to a few billionaires." It is the draft's only sentence that gives the other side its strength. Do not cut it, in any version.

### 13. Sources that he does not turn

**Sections:** Backstage Pass, The Greatest Taste Around, Freedom's Waiting, You Must Respect Copyright.

**Quotes:** "Pierre Bourdieu spent a whole book on this: taste draws a line between classes, and makes the line look natural."; "(Theodor Adorno came to it in 1951: nobody lives a right life inside a wrong one.) [bridge]"; "Paulo Freire said it about the conflict between the powerful and the powerless: whoever washes their hands of it takes the side of the powerful. [bridge]"; "And Jonathan Lethem wrote an essay on influence in which almost every line belongs to somebody else. [bridge]"

**Problem.** He loves links (#1183), and both articles are rich in them. But there, a source gets a year and a story, and then a sentence of his turns it: "Replace 'operator' with 'code reviewer' and read it again." "I read that as a job description for a framework." Here these four stand alone after his point, as a signature from an authority. That is the curator's voice, and it is a little ironic in a piece against intellectual credentials. #1151 gives the test: can he defend it live? He has said that he has not read Lethem, and that he will cut references whose connection he cannot grasp (#2042).

**Cut:** the four sentences above (about 90 words). The Adorno link can stay on the words "There is no ethics under capitalism" if he wants the link without the name.

**Keep:** Stack Overflow 2018, Kendi (the words are his own, from his message), the census, *Pedagogy of the Oppressed*, *Hiato* and *nojo de pobre*, Simon, the survey of 908 researchers, the water figure, Mike Rose, the settlement and the Copilot case, the *U2* single. Each one carries a fact that his sentence needs. Hebdige and the scanner study are borderline; they stay if he likes them.

### 14. The *Hiato* paragraph: his claim, then the witness, then stop

**Section:** Backstage Pass, paragraph 7 (166 words, six bridges).

**Quote:** "[...] A person looks like that because they want to. And it came from the rich, and also from the poor who work there. [bridge] Two researchers gave it a name: *nojo de pobre*, disgust at the poor. [bridge] It is one of the most powerful experiences that you can have as a Brazilian, if you have any class consciousness."

**Problem.** This is the best new material in the draft, and the author asked for it by name. The paragraph ends twice after its strongest line: first with the researchers, then with his recommendation. The next paragraph ("Nobody orders us to look down on the beginner either") needs to land directly on the testimony.

**Fix (order only):**

> It is not only a theory. [bridge] Watch *Hiato*, a documentary of 20 minutes by Vladimir Seixas. It is one of the most powerful experiences that you can have as a Brazilian, if you have any class consciousness. In August 2000, a group of homeless people and people from the favelas went to visit Rio Sul, a shopping mall for people with money, in Rio de Janeiro. The police were already there, and the shops closed their doors. [bridge] No one tells the workers of the mall to look at the poorest with disdain, but they still do it. Two researchers gave it a name: *nojo de pobre*, disgust at the poor. [bridge] Claudionor Magalhães, one of the visitors, says it in the film: the boss and the manager gave the order to close the doors, but nobody orders the ugly look. A person looks like that because they want to. And it came from the rich, and also from the poor who work there. [bridge]
>
> Nobody orders us to look down on the beginner either. [bridge]

Links stay as in the draft. No word is new.

### 15. Repeated beats and loose lines

**Repeated inside the draft:**

- *The critique was aimed at me.* Three times: "the animosity that I met came towards me, not towards OpenAI or Anthropic" (Voice, paragraph 5), [cut, 15 words: the privacy of another person] "even the critique of AI was directed to me" (You Don't Even Live Here). Keep the first, which has the best line of the three: "for taking advantage of a technology which already exploits me". From paragraph 6 keep only "I cannot prove a tone. There is no metric for that. But I know him [...] I felt almost lectured, and dismissed." The third leaves with finding 3.
- *The theft.* Five times: Announcement, Voice ("the theft that I named above"), Copyright ("It was taken, and that is a fact"; "equally subtracted, equally plundered"), Freedom's Waiting, Endscape. It is the disclaimer, so some return is right. Announcement, Copyright and Endscape are enough.
- *All knowledge has value.* "But because design is closer to art [...] All knowledge has value. Most of it takes just as much cognitive and creative power, perhaps to their surprise." (Copyright, paragraph 4, 39 words) says what The Perfect Cut said one section earlier, with less force. Cut the last two sentences; keep "But because design is closer to art, its theft seems more unfair, more inhuman. And there is the contradiction again."
- *The pizza.* Introduced, answered, and re-opened three sections later. Findings 6 and 11 leave one introduction and one return.

**Repeated from the two articles:** the thirteen elements and the 1884 case (finding 6); prose against contract (finding 10); judging the format and not the message, which is the thesis of the second article. The last one is acceptable because this piece gives it a class reading, but one paragraph on the journalist's reply is enough, as in finding 3.

**Loose lines:**

- "The rubber duck effect, as I learned it, extends to inviting someone who is not aware of the problem: as you explain it, both of you benefit from your own reasoning, and a new idea can also come out of this newcomer. So it is really important to choose someone at a proper distance from the subject." Two sentences that explain a term to developers who know it and do not explain it to the others. Shorter, in his words: "It is the rubber duck effect: you invite someone who is not aware of the problem, and a new idea can also come out of this newcomer." Saves about 35 words. Keep the curator's bridge after it: "That is exactly the person whom the gate keeps out."
- "It is a Mexican standoff, and I do not know how to resolve it. But I think I know whose voice that is." Keep. It is the best section ending in the draft.
- "We already had a farm without a landowner. Its name was open source." Keep the bridge. "It is about to disappear" has no source and no "in my opinion" of its own; the manifesto would mark it. `[verify: "about to disappear" is your opinion; say so, or name the sign]`.

## 4. Order and cuts

**Recommended order:**

1. **Announcement**, opened by the friend's question (finding 8).
2. **Voice Inside My Head**, reordered (finding 11), deposition out (finding 2).
3. **Backstage Pass**, aimed at the text (finding 4), *Hiato* reordered (finding 14).
4. **You Don't Even Live Here**, moved up (finding 7), pattern in four sentences (finding 3).
5. **The Greatest Taste Around**.
6. **Escape from Noise**, without the proposal (finding 10).
7. **The Perfect Cut**.
8. **You Must Respect Copyright**.
9. **I Am God**, short, after the copyright section (finding 6).
10. **Freedom's Waiting**.
11. **Endscape**, with the questions in "we" and the farm question last (finding 9).

The logic: the case (1 to 4), the causes (5 and 6), the myths about knowledge and property (7 to 9), the way out (10 and 11). No section title changes, and no section disappears.

**Cuts:**

| Section | Passage | Words saved |
|---|---|---|
| Voice Inside My Head | Paragraph 11, the dispute, to the 70-word version | about 110 |
| Voice Inside My Head | The repeated mathematics in the pizza paragraph, and two forward references | about 100 |
[cut, 30 words: the privacy of another person]
| Backstage Pass | Paragraphs 2 to 5: two sarcastic lines, the second Freire quote, the Wikipedia detail, "Now leave him aside" | about 100 |
| You Don't Even Live Here | Paragraph 3 to the 45-word version | about 140 |
| You Don't Even Live Here | The rubber duck, shortened | about 35 |
| The Greatest Taste Around | The Bourdieu sentence | about 20 |
| Escape from Noise | Paragraphs 5 and 6, the proposal | about 130 to 148 |
| I Am God | To the 300-word version | about 240 |
| You Must Respect Copyright | Two sentences of paragraph 4; the Lethem sentence | about 50 |
| Freedom's Waiting | The Adorno parenthesis | about 20 |
| Endscape | "I could have broken it into parts..." | 26 |
| **Total** | | **about 1,000 to 1,020** |

The result is about 4,200 words for the reader, without the candidate block. The candidate (#2048) should stay out: its good sentence, "We ask if you are good enough. We hardly ever ask if the code is yours", is a bridge, and the paragraph re-opens the developer-against-designer comparison at the point where the copyright section should close.

## 5. Protect

1. **The mathematics and the possession** (Voice Inside My Head): "AI and Photoshop are basically the same thing: applied mathematics, computed, and served as a tool." with "So my craft is eligible for adverse possession, and theirs is not?" The most original argument in the three pieces.
2. **The testimony and the turn** (Backstage Pass): "the boss and the manager gave the order to close the doors, but nobody orders the ugly look. A person looks like that because they want to." followed by "Nobody orders us to look down on the beginner either." and the whole paragraph "I have a daughter to raise. I understand that you want to keep your job."
3. **The playground** (You Don't Even Live Here): "let the adults take care of the situation. You can get back to the playground, laid back, and relax. Qualified people are in charge now." This is the irony that he asked for in #950, and it attacks an attitude, not a man.
4. **Who may produce knowledge** (You Don't Even Live Here): from "Only people who can afford a university can produce knowledge." to "But an intellectual elite is still a caste." including the language survey and the water figure. It is the thesis.
5. **The farm** (Freedom's Waiting): "You do not pour lime on the crops. You do not set fire to the machines. You ask how to take it back, and how to return all that work, that profit and those privileges to the hands that create them." This is the piece's "A hope, not a complaint".

Also leave alone, although outside the five: the man with the nail and "damn, that is art", and "Not everybody has the gift of writing, of research, of curation. In the same way, everybody can create software today, and that is really great!" The exclamation mark is the most generous moment in the draft.
