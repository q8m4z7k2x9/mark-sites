export const wk = {
  id: "wk",
  title: "Word Knowledge rules",
  intro:
    "The test gives you one short sentence and four choices. These rules show you how to read the sentence, break the word into parts, and throw out the traps.",
  groups: [
    {
      t: "Read the sentence first",
      items: [
        {
          t: "Cover the choices",
          rule:
            "Read the sentence, then say the meaning in your own words before you look at the four answers. Then pick the choice closest to your words.",
          ex: [
            ["Her terse reply ended the meeting.", "Short and sharp. Now look for a choice like brief or abrupt."],
            ["The line at the gate was interminable.", "It felt endless. Look for a choice like very long."],
          ],
          note: "Reading the choices first pulls you toward a word that only sounds right.",
        },
        {
          t: "Fit this sentence, not the usual meaning",
          rule:
            "Many words have two meanings. Pick the one that fits the sentence, even if the other meaning is more common.",
          ex: [
            ["The bank of the river was steep.", "Here bank is the river edge, not a place for money."],
            ["He is a sound judge of character.", "Here sound means reliable, not noise."],
          ],
          note: "Ask what job the word does in this sentence before you pick a meaning.",
        },
        {
          t: "Check the word type",
          rule:
            "A synonym must be the same kind of word. A verb needs a verb, a describing word needs a describing word.",
          ex: [
            ["The medicine soothed the pain.", "A verb is needed: eased, or calmed."],
            ["The cabin was drafty.", "A describing word is needed: chilly, or not sealed."],
          ],
          note: "A choice with the right meaning but the wrong word type is still wrong.",
        },
      ],
    },
    {
      t: "Prefixes that carry meaning",
      items: [
        {
          t: "Not and no",
          rule:
            "un-, in-, im-, il-, ir- and dis- usually mean not. They flip the base word to its opposite.",
          ex: [
            ["un- + able", "unable: not able"],
            ["in- + visible", "invisible: not able to be seen"],
            ["im- + possible", "impossible: not possible"],
            ["dis- + agree", "disagree: not agree"],
          ],
          note: "The prefix changes to im-, il- or ir- to fit the next letter. The meaning stays not.",
        },
        {
          t: "Again and back",
          rule: "re- means again or back.",
          ex: [
            ["re- + build", "rebuild: build again"],
            ["re- + turn", "return: go back"],
            ["re- + view", "review: look at again"],
          ],
          note: "When a word starts with re- and the sentence suggests a repeat, trust the prefix.",
        },
        {
          t: "Before and after",
          rule: "pre- means before. post- means after.",
          ex: [
            ["pre- + view", "preview: a look before the public sees it"],
            ["post- + war", "postwar: after the war"],
            ["pre- + caution", "precaution: care taken before trouble"],
          ],
          note: "Pre- and post- are opposites. Match the order of events in the sentence.",
        },
        {
          t: "Under, over and across",
          rule:
            "sub- means under. super- means over or above. trans- means across. inter- means between.",
          ex: [
            ["sub- + marine", "submarine: a boat that goes under water"],
            ["super- + vise", "supervise: watch over the work"],
            ["trans- + port", "transport: carry across a distance"],
            ["inter- + national", "international: between nations"],
          ],
          note: "Picture the position: under, over, across, between. The picture gives the meaning.",
        },
        {
          t: "Against and together",
          rule: "anti- means against. co- means together.",
          ex: [
            ["anti- + biotic", "antibiotic: works against bacteria"],
            ["anti- + freeze", "antifreeze: works against freezing"],
            ["co- + operate", "cooperate: work together"],
          ],
          note: "Anti- answers what the thing fights. Co- answers who works with whom.",
        },
      ],
    },
    {
      t: "Suffixes that set the word type",
      items: [
        {
          t: "Full of, or without",
          rule: "-ful means full of. -less means without.",
          ex: [
            ["care + -ful", "careful: full of care"],
            ["care + -less", "careless: without care"],
            ["hope + -less", "hopeless: without hope"],
          ],
          note: "These two suffixes are opposites, and they change the feeling of the whole word.",
        },
        {
          t: "Able to be, or made of",
          rule: "-able and -ible mean able to be. -ous means full of or having.",
          ex: [
            ["read + -able", "readable: able to be read"],
            ["danger + -ous", "dangerous: full of danger"],
            ["vis + -ible", "visible: able to be seen"],
          ],
          note: "Words with -ous usually describe something, so the answer is a describing word.",
        },
        {
          t: "Action and state",
          rule:
            "-ment and -tion name an action or its result. -ity names a state. -ize means to make. -ish means somewhat.",
          ex: [
            ["move + -ment", "movement: the act of moving"],
            ["clear + -ity", "clarity: the state of being clear"],
            ["modern + -ize", "modernize: make modern"],
            ["child + -ish", "childish: somewhat like a child"],
          ],
          note: "If the choice must be a thing or a state, look for -ment, -tion or -ity.",
        },
      ],
    },
    {
      t: "Roots worth knowing",
      items: [
        {
          t: "Hearing and speaking",
          rule: "aud means hear. dict means say. voc means voice or calling.",
          ex: [
            ["aud + ible", "audible: able to be heard"],
            ["dict + ate", "dictate: say the words for someone to write"],
            ["voc + al", "vocal: spoken with the voice"],
          ],
          note: "These roots show up in school, court and music words, so they pay twice.",
        },
        {
          t: "Carrying and leading",
          rule: "port means carry. duc and duct mean lead. mit and miss mean send.",
          ex: [
            ["trans + port", "transport: carry across"],
            ["con + duct", "conduct: lead along"],
            ["trans + mit", "transmit: send across"],
          ],
          note: "If the sentence talks about moving something, look for port, duc or mit.",
        },
        {
          t: "Seeing and knowing",
          rule:
            "spec and spect mean look. cred means believe. bene means good. mal means bad.",
          ex: [
            ["in + spect", "inspect: look into closely"],
            ["cred + ible", "credible: able to be believed"],
            ["bene + fit", "benefit: something good"],
            ["mal + function", "malfunction: work badly"],
          ],
          note: "Cred and bene are common in test words, so learn them well.",
        },
        {
          t: "Hand, foot and earth",
          rule: "man means hand. ped means foot. terr means land.",
          ex: [
            ["man + ual", "manual: done by hand"],
            ["ped + al", "pedal: pushed by the foot"],
            ["terr + itory", "territory: an area of land"],
          ],
          note: "Picture the body part. The picture makes the meaning stick.",
        },
      ],
    },
    {
      t: "Clues and traps",
      items: [
        {
          t: "Definition and restatement clues",
          rule:
            "A comma, a dash, the words that is, or the phrase in other words often restates the hard word in plain language.",
          ex: [
            ["The coach was adamant, that is, firm and unyielding.", "The plain words after that is give the meaning."],
            ["The camp was sparse: two tents and one table.", "The list after the colon explains sparse."],
          ],
          note: "Look for the explanation sitting right beside the word, not in the next paragraph.",
        },
        {
          t: "Contrast clues",
          rule:
            "Words like but, unlike, although, however and instead of tell you the word means the opposite of something nearby.",
          ex: [
            ["Unlike his talkative brother, Cal was taciturn.", "Taciturn is the opposite of talkative: quiet."],
            ["The plan looked simple, but the steps were intricate.", "Intricate is the opposite of simple: complicated."],
          ],
          note: "The opposite word is often easier to know than the test word itself.",
        },
        {
          t: "Example and cause clues",
          rule:
            "The words such as, for example and like give examples. Because, since and so give a cause or a result.",
          ex: [
            ["She avoided citrus, such as lemons and limes.", "The examples show exactly what citrus means."],
            ["The fuse blew, so the lamp went dark.", "So marks the result: the lamp went dark."],
          ],
          note: "Examples narrow the meaning, so use them to cross out choices that are too broad.",
        },
        {
          t: "Extreme and near-miss choices",
          rule:
            "Cross out choices with always, never, only, all or none unless the sentence says exactly that. Read close-sounding words letter by letter.",
          ex: [
            ["weary and wary", "Weary means tired. Wary means on guard."],
            ["adverse and averse", "Adverse means harmful. Averse means against something."],
            ["imply and infer", "The speaker implies. The listener infers."],
          ],
          note: "One letter can hold the whole difference, so slow down on pairs like these.",
        },
        {
          t: "The intensity rule",
          rule:
            "Related words sit on a scale. Pick the choice at the strength the sentence shows, not a stronger or weaker one.",
          ex: [
            ["tired, then weary, then exhausted", "Three steps of the same feeling."],
            ["sad, then unhappy, then heartbroken", "Choose the level the sentence supports."],
          ],
          note: "If the sentence says a little, a very strong choice is wrong.",
        },
      ],
    },
  ],
};

export const pc = {
  id: "pc",
  title: "Paragraph Comprehension rules",
  intro:
    "Each item gives a short passage and one question. Most points come from reading for one purpose, then proving the answer from the words on the page.",
  groups: [
    {
      t: "Read with a question in mind",
      items: [
        {
          t: "Read the question first",
          rule:
            "Read the question before the passage. Now you know what to look for: a main idea, a detail, a tone or a word.",
          ex: [
            ["Question: what is the main idea?", "Read for the one point that the whole passage supports."],
            ["Question: when does the owner arrive?", "Read for a time, and skip the rest."],
          ],
          note: "The question tells you which reading speed to use. Detail questions are faster.",
        },
        {
          t: "Find the subject and the point",
          rule:
            "In one sentence, say who or what the passage is about, and what the writer says about it.",
          ex: [
            ["Bees, honey, crops, fruit.", "Subject: bees. Point: food depends on them."],
          ],
          note: "If you can say the subject and the point, the main idea question becomes easy.",
        },
        {
          t: "Watch the turning words",
          rule:
            "But, however, although and yet turn the passage. The main point often comes right after one of these words.",
          ex: [
            ["The tool looks simple, but it is dangerous.", "The point is the danger, not the simple look."],
            ["Although it rained, the march went on.", "The point is that the march continued."],
          ],
          note: "Read the sentence after but twice. That is where the writer is honest.",
        },
        {
          t: "Keep the choices in mind",
          rule:
            "Read all four choices after the passage. The wrong ones usually repeat a detail, go too far, or answer a different question.",
          ex: [
            ["A choice that repeats one number.", "It may be a true detail but not the main idea."],
          ],
          note: "A true statement that does not answer the question is still wrong.",
        },
      ],
    },
    {
      t: "Main idea and summary",
      items: [
        {
          t: "Main idea equals the point all sentences support",
          rule:
            "Test each choice: does every sentence in the passage help this idea? Only one choice passes.",
          ex: [
            ["Honey, crop value, missing fruit.", "All three support one point: bees are vital to food."],
          ],
          note: "If a choice needs only one sentence, it is a detail, not the main idea.",
        },
        {
          t: "The first sentence is often only a setup",
          rule:
            "Writers often open with a fact or a scene, then make the real point later.",
          ex: [
            ["The desert looks empty at noon.", "The point arrives later: it fills with life at night."],
          ],
          note: "Read to the end before you answer a main idea question.",
        },
        {
          t: "Summary must cover the whole passage",
          rule:
            "A good summary covers every part in one line. A choice about one animal, one number or one example is too narrow.",
          ex: [
            ["Bees pollinate crops worth billions.", "Too narrow on its own: it leaves out the missing fruit."],
          ],
          note: "Too narrow and too broad are the two most common wrong summaries.",
        },
        {
          t: "Title test",
          rule:
            "Ask whether the choice would make a fair title for the whole passage. That is the main idea in a few words.",
          ex: [
            ["Title: The Desert After Dark", "Fair: it covers the night life and leaves out nothing."],
          ],
          note: "A fair title never promises more than the passage gives.",
        },
      ],
    },
    {
      t: "Details and inference",
      items: [
        {
          t: "Copy the exact words",
          rule:
            "For a detail question, find the words from the question in the passage, then read that whole sentence.",
          ex: [
            ["Question: when does the owner arrive?", "The passage says the owner arrives at six."],
          ],
          note: "Wrong choices often use a number from a different sentence.",
        },
        {
          t: "Because marks the cause",
          rule:
            "The reason sits after because, since or due to. The result sits before it.",
          ex: [
            ["The engine failed because the oil line wore through.", "Cause: the worn oil line. Result: the engine failed."],
          ],
          note: "Questions that ask why are answered after the word because.",
        },
        {
          t: "Join two facts",
          rule:
            "An inference often needs two facts put together, with no fact added from outside.",
          ex: [
            ["Sign says back in five minutes. Clock shows 4:55.", "Together they mean the shop opens about 5:00."],
            ["She took an umbrella on a sunny day.", "She expects rain."],
          ],
          note: "If your answer needs knowledge from outside the passage, it is not an inference.",
        },
        {
          t: "Stay inside the passage",
          rule:
            "The best inference is the smallest step from the words. A big jump is a wrong answer, even if it sounds wise.",
          ex: [
            ["The recruiter smiled and said you will hear soon.", "Safe: Marcus probably did well."],
            ["The recruiter smiled, so Marcus will be promoted.", "Too far: the passage never says that."],
          ],
          note: "One small step is right. Two or three steps is a trap.",
        },
      ],
    },
    {
      t: "Tone and purpose",
      items: [
        {
          t: "Tone comes from word choice",
          rule:
            "Look at the loaded words and the repeated words. They show how the writer feels about the subject.",
          ex: [
            ["Announced with great fanfare, but it changed nothing.", "Tone: critical and disappointed."],
            ["Read the manual twice and still cannot find the page.", "Tone: frustrated."],
          ],
          note: "Tone is about the writer. Mood is about the reader. The test asks about the writer.",
        },
        {
          t: "Three common purposes",
          rule:
            "Commands give steps, so the purpose is to instruct. Opinions try to change your mind, so the purpose is to persuade. Plain facts inform.",
          ex: [
            ["Wash your hands. Dry them. Apply the bandage.", "Purpose: to instruct."],
            ["A used truck can save you thousands, and this lot has twelve.", "Purpose: to sell."],
          ],
          note: "You plus a benefit plus a place to buy usually means selling.",
        },
        {
          t: "Notice who the reader is",
          rule:
            "The purpose often follows the reader. A notice for soldiers, a memo for staff and an ad for buyers each sound different.",
          ex: [
            ["Applicants must bring two forms of ID.", "Purpose: to inform applicants of a rule."],
          ],
          note: "Ask who the writer is talking to. It narrows the purpose fast.",
        },
        {
          t: "Neutral is a real tone",
          rule:
            "Some passages have no strong feeling. A calm report of facts is neutral or objective, not critical.",
          ex: [
            ["The bridge opened in 1932 and carries two lanes.", "Tone: neutral."],
          ],
          note: "Do not invent a feeling that the words do not show.",
        },
      ],
    },
    {
      t: "Words in context and traps",
      items: [
        {
          t: "Cover the word",
          rule:
            "Hide the hard word and read the sentence around it. Guess the meaning, then match it to a choice.",
          ex: [
            ["The camp was sparse: two tents, one table.", "Sparse means thinly supplied, with very little."],
          ],
          note: "The words around a hard word usually explain it.",
        },
        {
          t: "Same word, new meaning",
          rule:
            "A familiar word can carry a different meaning in the passage. Pick the meaning that fits this sentence.",
          ex: [
            ["Her argument was sound.", "Sound means strong and well reasoned, not noise."],
          ],
          note: "The common meaning is often a trap choice.",
        },
        {
          t: "Extreme choices are usually wrong",
          rule:
            "Answers with always, never, all, none, only or must usually go too far. The passage is normally more careful.",
          ex: [
            ["Choice: bees are the only pollinators.", "Too strong. The passage says many fruits depend on them, not all."],
          ],
          note: "Cross out extreme choices first, then read what is left.",
        },
        {
          t: "Answer the question asked",
          rule:
            "A choice can be true and still be wrong, because it answers a different question. Check the question word again before you pick.",
          ex: [
            ["Question asks why, choice gives when.", "Wrong, even though the time is correct."],
          ],
          note: "Underline the question word in your mind: why, when, who, which is NOT.",
        },
      ],
    },
  ],
};
