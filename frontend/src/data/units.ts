import type { FlatQuestion, UnitData, UnitNumber } from '../lib/types';

export const UNITS: UnitData[] = [
  {
    id: 1,
    theme: 'Courage & Life',
    tagline: 'Learning to fly by facing fear',
    month: 'June',
    accent: '#C58B4E',
    prose: {
      title: 'His First Flight',
      author: "Liam O'Flaherty",
      authorBio:
        "Liam O'Flaherty (1896–1984) was an Irish novelist and short-story writer born in the Aran Islands. His writing often draws on island life, nature and the struggles of ordinary people.",
      theme: 'Fear, courage, self-reliance and tough love',
      summary: [
        "A young seagull is left alone on a narrow ledge because he is afraid to fly. His two brothers and sister have already flown, and his parents refuse to bring him food until he tries.",
        "Hungry and frightened, he watches his family fly around and taunt him. His mother hovers near him with a piece of fish just out of reach. Driven by hunger and the sight of food, he dives forward — and discovers that he can fly.",
        "He soars over the sea, floats on the water, and is praised joyfully by his family. The story shows that fear is overcome not by waiting, but by taking the first bold step.",
      ],
      characters: [
        { name: 'The young seagull', role: 'Protagonist', traits: 'Timid at first, then brave; learns by experience' },
        { name: 'Mother seagull', role: 'Guide', traits: 'Firm, wise and encouraging; uses tough love' },
        { name: 'Father and siblings', role: 'Family', traits: 'Tease him, then celebrate his success' },
      ],
      keyPoints: [
        'Fear keeps the young seagull frozen on the ledge while his siblings fly.',
        'The family uses hunger and coaxing to make him act.',
        'His first flight is triggered by necessity and the sight of food.',
        'Tough love can teach independence and confidence.',
        'The title marks a rite of passage from fear to freedom.',
      ],
      glossary: [
        { word: 'ledge', meaning: 'a narrow shelf projecting from a cliff or wall' },
        { word: 'precipice', meaning: 'a very steep rock face or cliff' },
        { word: 'cowardice', meaning: 'lack of courage' },
        { word: 'famished', meaning: 'extremely hungry' },
        { word: 'shriek', meaning: 'a loud, high-pitched cry' },
        { word: 'soared', meaning: 'flew high in the air' },
      ],
      shortQuestions: [
        { q: 'Why was the young seagull afraid to fly?', a: 'He was afraid that his wings would not support him and that he would fall into the sea. He lacked confidence because he had never flown before.' },
        { q: 'What did the family do to make the young seagull fly?', a: 'They left him alone on the ledge, flew around him, scolded and taunted him, and refused to bring him food. His mother finally hovered in front of him with a piece of fish to tempt him.' },
        { q: 'How did hunger help the young seagull overcome his fear?', a: 'After nearly twenty-four hours without food, he was famished. When he saw his mother holding fish just out of reach, he forgot his fear and dived towards it, finding that he could fly.' },
        { q: 'How did the family react after his first flight?', a: 'They were delighted. They flew around him, praised him with joyful cries, and offered him scraps of fish. His brothers and sister circled and landed on the sea beside him.' },
      ],
      paragraphQuestions: [
        {
          q: 'Describe the struggles undergone by the young seagull to overcome his fear of flying.',
          a: 'The young seagull was alone on his ledge and terrified of the vast sea below. His two brothers and his sister had already flown, but he could not summon the courage to follow them. For a whole day he watched his family flying and calling to him. His parents and siblings mocked him, yet no one brought him food. Hunger gnawed at him and he cried out, begging for fish. His mother came near but stayed just out of reach, holding a piece of fish. His fear and his hunger fought against each other. Finally, when he could bear the hunger no longer, he dived forward through the air, certain he would fall. Instead, his wings spread and bore him up. He was flying. His struggle shows that courage is born when we face our fear instead of running from it.',
        },
        {
          q: "The young seagull's parents seem cruel. Does it mean they do not care for him? Explain with reference to the story.",
          a: "The parents' behaviour may seem cruel, but it is a form of tough love. For a whole day they leave the young seagull alone on the ledge and refuse to feed him. Yet they do not abandon him. They circle close to the ledge, call out to him, and the mother finally tempts him with food placed just far enough to make him leap. They know that he will never learn to fly if they keep feeding him on the ledge. Their apparent harshness is a deliberate lesson: they want him to discover his own strength. When he finally flies, they celebrate his success with genuine joy. Thus, their firmness comes from care, not cruelty, and helps him become independent.",
        },
        {
          q: 'What is the significance of the title "His First Flight"?',
          a: 'The title refers literally to the young seagull\'s first flight over the sea, but it also symbolises the first important step a person takes towards independence. The seagull moves from fear and dependence to courage and self-reliance. His first flight is therefore a coming-of-age moment: it marks his entry into the world of adults who can fend for themselves. The title also suggests that every new achievement begins with a difficult first attempt.',
        },
      ],
    },
    poem: {
      title: 'Life',
      poet: 'Henry Van Dyke',
      poetBio:
        'Henry Van Dyke (1852–1933) was an American author, poet, educator and clergyman. His poems often celebrate optimism, nature and a purposeful life.',
      theme: 'Optimism, courage and living life fully',
      summary: [
        'The speaker asks to live life steadily from year to year, facing forward with a willing soul. He does not want to hurry, turn away from his goal, mourn the past or fear the future.',
        'He accepts both joy and hardship as part of the journey. Youth and age both take their toll, yet he travels on cheerfully. Whether the road winds uphill or down, smooth or rough, the journey itself is joy.',
        'He keeps the courage of a boy who is still seeking friendship, adventure and achievement, and hopes that the last turn of life\'s road will be the best.',
      ],
      stanzas: [
        {
          label: 'Stanza 1',
          lines: [
            'Let me but live my life from year to year,',
            'With forward face and unreluctant soul;',
            'Not hurrying to, nor turning from the goal;',
            'Not mourning for the things that disappear',
            'In the dim past, nor holding back in fear',
            'From what the future veils; but with a whole',
            'And happy heart, that pays its toll',
            'To Youth and Age, and travels on with cheer.',
          ],
        },
        {
          label: 'Stanza 2',
          lines: [
            'So let the way wind up the hill or down,',
            "O'er rough or smooth, the journey will be joy:",
            'Still seeking what I sought when but a boy,',
            'New friendship, high adventure, and a crown,',
            'My heart will keep the courage of the quest,',
            "And hope the road's last turn will be the best.",
          ],
        },
      ],
      figures: [
        { line: 'With forward face and unreluctant soul', device: 'Personification / imagery', explanation: 'The abstract "soul" is pictured as a willing companion facing forward, showing a positive attitude.' },
        { line: 'From what the future veils', device: 'Personification / metaphor', explanation: 'The future is imagined as a figure that hides something behind a veil.' },
        { line: 'the journey will be joy', device: 'Metaphor', explanation: 'Life is compared to a journey, and the journey itself is identified with joy.' },
        { line: 'pays its toll / To Youth and Age', device: 'Metaphor', explanation: 'Life is compared to a road on which one pays a toll; youth and age exact their price.' },
        { line: "the road's last turn", device: 'Metaphor', explanation: 'The last turn of the road stands for the final stage or end of life.' },
        { line: 'O\'er rough or smooth', device: 'Antithesis / imagery', explanation: 'Opposite kinds of roads suggest easy and difficult times in life.' },
      ],
      memoriter: true,
      shortQuestions: [
        { q: 'What does the poet mean by "with forward face and unreluctant soul"?', a: 'He wants to face life bravely and willingly, looking ahead with confidence rather than shrinking back.' },
        { q: 'Why does the poet not want to mourn for the past?', a: 'Because the past is "dim" and gone; mourning over what has disappeared wastes energy and weakens our resolve to live fully.' },
        { q: 'What does the poet seek in life?', a: 'He seeks the same things he desired as a boy: new friendship, high adventure and a crown, that is, achievement and honour.' },
        { q: 'How does the poet face both hill and valley?', a: 'He accepts both the uphill and downhill paths, the rough and the smooth, and believes that the journey itself is joy.' },
      ],
      paragraphQuestions: [
        {
          q: 'How does the poet suggest that we should live our life?',
          a: 'The poet suggests that life should be lived with courage, hope and a cheerful heart. We should face life with a forward-looking attitude and a willing spirit. We should neither rush nor turn away from our goal. We must not waste time mourning for what is lost in the past or fearing what the future hides. Instead, we should accept both youth and age, with all the cost they demand, and travel on cheerfully. Life may lead us uphill or downhill, through rough or smooth paths, but the journey itself should be a joy. We should keep the adventurous spirit of a child, seeking new friendship, high adventure and achievement, and trust that the final turn of life\'s road will be the best.',
        },
        {
          q: 'Explain the significance of the title "Life".',
          a: 'The title is direct and universal. The poem does not describe one person\'s life but offers a philosophy of life for everyone. It presents life as a journey with a goal, a cost, and many turns. The title invites the reader to reflect on how to live: with optimism, courage and acceptance. Van Dyke\'s answer is to move forward joyfully and to keep seeking. Thus, the simple title captures the poem\'s central concern — the right way to live.',
        },
      ],
    },
    supplementary: {
      title: 'The Tempest',
      author: 'Charles Lamb (from William Shakespeare)',
      authorBio:
        'Charles Lamb (1775–1834) was an English essayist. With his sister Mary, he wrote "Tales from Shakespeare", retelling Shakespeare\'s plays in prose for young readers. This extract retells The Tempest.',
      theme: 'Forgiveness, magic and reconciliation',
      summary: [
        "Prospero, the rightful Duke of Milan, lives on an island with his daughter Miranda. Twelve years earlier his brother Antonio, helped by the King of Naples, had seized his dukedom and set Prospero and the infant Miranda adrift. Gonzalo secretly gave them food, clothes and Prospero's books of magic.",
        'Prospero uses his magic to free the spirit Ariel and makes the witch\'s son Caliban his servant. He raises a storm at sea that brings his enemies\' ship to the island. The King\'s son Ferdinand is separated from the others and meets Miranda; the two fall in love.',
        'After tests and tricks, Prospero confronts his enemies, forgives them and regains his dukedom. He frees Ariel, gives up magic, and returns to Milan with Miranda and Ferdinand.',
      ],
      characters: [
        { name: 'Prospero', role: 'Duke of Milan and magician', traits: 'Powerful, wise and finally forgiving' },
        { name: 'Miranda', role: "Prospero's daughter", traits: 'Compassionate, innocent, honest' },
        { name: 'Ariel', role: 'Chief spirit', traits: 'Obedient, playful, faithful' },
        { name: 'Caliban', role: 'Son of the witch Sycorax', traits: 'Savage, resentful, treated as a slave' },
      ],
      shortQuestions: [
        { q: 'Who were the inhabitants of the island before the shipwreck?', a: 'The island was inhabited by Prospero and his daughter Miranda, the spirit Ariel, other gentle spirits and the monster Caliban.' },
        { q: 'How did Prospero lose his dukedom?', a: 'His brother Antonio, with the help of the King of Naples, seized Milan and set Prospero and the infant Miranda adrift in an open boat, intending that they should perish.' },
        { q: 'Who helped Prospero when he was set adrift?', a: 'Gonzalo, an honest old councillor, secretly provided him with food and water, clothes and the books of magic that later gave him power.' },
        { q: 'Why did Prospero raise the storm?', a: 'He raised the storm to bring his enemies\' ship to the island so that he could bring about reconciliation and recover his dukedom.' },
      ],
      paragraphQuestions: [
        {
          q: 'How did Prospero regain his dukedom?',
          a: 'Prospero used his magic to raise a tempest that wrecked the ship carrying his enemies near the island. He separated Ferdinand from his father, tested his love for Miranda, and frightened Antonio and the King of Naples. Through Ariel and his other spirits, he brought the guilty men to a state of repentance. Then he revealed himself as the wronged Duke of Milan. He forgave them, restored the dukedom, and secured the marriage of Miranda and Ferdinand. Finally he set Ariel free and gave up his magic book. His forgiveness completed his return to power.',
        },
        {
          q: 'Sketch the character of Prospero.',
          a: 'Prospero is the rightful Duke of Milan who has been wronged by his brother. He is a scholar and a magician whose power comes from his books. He is also a loving father who has watched over Miranda on the island. Though he can be stern and uses tricks to punish his enemies, his final act is forgiveness. He gives up his magic and returns to his rightful place. He is wise, powerful and ultimately magnanimous.',
        },
      ],
    },
    grammar: [
      {
        title: 'Parts of Speech',
        concepts: ['Noun, pronoun, verb, adjective, adverb, preposition, conjunction, interjection', 'Changing one part of speech into another without changing meaning'],
        examples: [
          { sentence: 'The seagull screamed with joy.', note: '"joy" is an abstract noun' },
          { sentence: 'The seagull uttered a joyful scream.', note: '"joyful" is an adjective modifying "scream"' },
          { sentence: 'The seagull screamed joyfully.', note: '"joyfully" is an adverb modifying "screamed"' },
        ],
      },
      {
        title: 'Modals',
        concepts: ['Can/could (ability, permission)', 'May/might (possibility, permission)', 'Will/would, shall/should, must, ought to, need, dare, used to'],
        examples: [
          { sentence: 'When I was a child, I could climb trees easily.', note: '"could" shows past ability' },
          { sentence: 'You should buy this book; it is worth reading.', note: '"should" gives advice' },
          { sentence: 'You must do as I say!', note: '"must" expresses command or strong obligation' },
        ],
      },
      {
        title: 'Passive Voice',
        concepts: ['Simple present: am/is/are + past participle', 'Simple past: was/were + past participle', 'Perfect and modal passives', 'Commands: Let + object + be + past participle'],
        examples: [
          { sentence: 'Please call him at once.', note: 'Passive: You are requested to call him at once.' },
          { sentence: 'Do not walk on the grass.', note: 'Passive: You are advised not to walk on the grass.' },
          { sentence: 'Have you invited Raman to the party?', note: 'Passive: Has Raman been invited to the party (by you)?' },
        ],
      },
    ],
  },
  {
    id: 2,
    theme: 'Humour & Contentment',
    tagline: 'Laughing at chaos, choosing joy',
    month: 'July',
    accent: '#7D8F5A',
    prose: {
      title: 'The Night the Ghost Got In',
      author: 'James Grover Thurber',
      authorBio:
        'James Grover Thurber (1894–1961) was an American humourist, cartoonist and writer. His stories often blend everyday family life with absurd exaggeration.',
      theme: 'Humour born out of confusion and exaggeration',
      summary: [
        "At about a quarter past one in the morning, the narrator hears rhythmic footsteps circling the dining-room table. Convinced it is a ghost, he wakes his mother and his brother Herman.",
        "In her panic, his mother throws a shoe through the window of the neighbours' house to call for help. The neighbours think it is a burglar and telephone the police.",
        "Police officers arrive and enter the house. Meanwhile, the grandfather, who sleeps in the attic, wakes up, mistakes the policemen for burglars, and shoots one of them in the shoulder. The 'ghost' is never found, and the family is left to explain the absurd chain of events.",
      ],
      characters: [
        { name: 'The narrator', role: 'Observer', traits: 'Curious, excitable, humorous' },
        { name: 'Grandfather', role: 'Prankster figure', traits: 'Sleepy, fiery, childlike imagination' },
        { name: 'Mother and Herman', role: 'Family', traits: 'Panic-stricken, act without thinking' },
        { name: 'Policemen and neighbours', role: 'Unwitting participants', traits: 'Alarmed, suspicious, clumsy' },
      ],
      keyPoints: [
        'The story is a first-person account of a chaotic night.',
        'The narrator hears footsteps downstairs and jumps to a supernatural conclusion.',
        'The mother creates a bigger panic by throwing a shoe through the neighbour\'s window.',
        'The grandfather shoots a policeman, mistaking the police for burglars.',
        'Comedy arises from misunderstanding, exaggeration and the calm, understated tone of the narrator.',
      ],
      glossary: [
        { word: 'hullabaloo', meaning: 'a lot of loud noise and excitement' },
        { word: 'patrolman', meaning: 'a police officer who patrols a beat' },
        { word: 'attic', meaning: 'a room or space under the roof of a building' },
        { word: 'slammed', meaning: 'shut forcefully and loudly' },
        { word: 'intuitively', meaning: 'instinctively, without conscious reasoning' },
        { word: 'whammed', meaning: 'struck with great force' },
      ],
      shortQuestions: [
        { q: 'When and where did the "ghost" enter the house?', a: 'The "ghost" is said to have entered the house on the night of 17 November 1915. The narrator first heard its footsteps downstairs, circling the dining-room table.' },
        { q: 'Why did the narrator\'s mother throw a shoe through the window?', a: 'In her panic she wanted to raise an alarm. She threw a shoe through the neighbours\' window to wake them and make them call the police.' },
        { q: 'What made the neighbours call the police?', a: 'The neighbours heard the shoe crash through their window and thought there was a burglar. They telephoned the police, who came to the house.' },
        { q: 'Why did the grandfather shoot the patrolman?', a: 'The grandfather was asleep in the attic and was awakened by the commotion. Half-asleep and imagining burglars, he fired his old army revolver and wounded a patrolman in the shoulder.' },
      ],
      paragraphQuestions: [
        {
          q: 'How does the writer create humour in the story?',
          a: 'The humour comes from a chain of misunderstandings, exaggerated reactions and a calm, understated narration. The narrator treats a perfectly ordinary set of footsteps as a ghost. The mother, instead of investigating, wakes the household and throws a shoe through a neighbour\'s window. The neighbours assume burglars; the police arrive; the grandfather fires at them as if they were intruders. Each character acts logically from his or her own panic, but the combined result is absurd. Thurber also uses mock-serious language for trivial events and inconsistent behaviour for comic effect. The gap between the characters\' confidence and the reader\'s awareness that there is probably no ghost makes the story consistently funny.',
        },
        {
          q: 'Write a character sketch of the grandfather.',
          a: 'The grandfather is a humorous and unpredictable figure. He sleeps in the attic, is slow to grasp what is happening, and has a childlike imagination. When he hears noises downstairs in the middle of the night, he at once assumes that burglars are in the house. He acts on this assumption without checking facts. He fires on the suspicious figures and then appears bewildered by the consequences. His fierce, impulsive reaction contrasts with his harmless old age. He is not a dangerous man, but his presence turns a family panic into a farce. He is typical of Thurber\'s comic characters, who live in their own version of reality.',
        },
        {
          q: 'Justify the title "The Night the Ghost Got In".',
          a: 'The title is ironic and playful. The narrator begins by claiming that a ghost entered the house and caused an uproar. By the end, however, no ghost has been seen. The "ghost" is only a set of footsteps interpreted by excited minds. The real intruders are the police, the storm of misunderstandings and the family\'s own imagination. The title therefore invites the reader to expect a supernatural story and then delivers a comedy of errors. It also reflects the narrator\'s mock-serious conviction that the ghost "got in", even though nothing supernatural happened.',
        },
      ],
    },
    poem: {
      title: 'The Grumble Family',
      poet: 'L. M. Montgomery',
      poetBio:
        'Lucy Maud Montgomery (1874–1942) was a Canadian writer best known for "Anne of Green Gables". She wrote novels, short stories and hundreds of poems.',
      theme: 'The futility of complaining; the value of cheerfulness',
      summary: [
        'The poem describes a family that nobody likes to meet. They live on Complaining Street in the city of Never-Are-Satisfied, beside the River of Discontent. They growl at everything and are never satisfied, whether rich or poor.',
        'They complain about the weather, rain and sun, and would even complain if there were nothing to grumble about. No member admits the family name. Anyone who stays with them too long learns their ways and becomes a Grumbler too.',
        'The poet advises us to keep our feet away from Complaining Street, never to growl, and to walk with a smile and a song, whatever happens. Then, whether our station is high or humble, we will never belong to the family of Grumble.',
      ],
      stanzas: [
        {
          label: 'Stanza 1',
          lines: [
            "There's a family nobody likes to meet;",
            'They live, it is said, on Complaining Street',
            'In the city of Never-Are-Satisfied,',
            'The River of Discontent beside.',
          ],
        },
        {
          label: 'Stanza 2',
          lines: [
            'They growl at that and they growl at this;',
            'Whatever comes, there is something amiss;',
            'And whether their station be high or humble,',
            'They are all known by the name of Grumble.',
          ],
        },
        {
          label: 'Stanza 3',
          lines: [
            'The weather is always too hot or cold;',
            'Summer and winter alike they scold.',
            'Nothing goes right with the folks you meet',
            'Down on that gloomy Complaining Street.',
          ],
        },
        {
          label: 'Stanza 4',
          lines: [
            'They growl at the rain and they growl at the sun;',
            'In fact, their growling is never done.',
            "And if everything pleased them, there isn't a doubt",
            "They'd growl that they'd nothing to grumble about!",
          ],
        },
        {
          label: 'Stanza 5',
          lines: [
            'But the queerest thing is that not one of the same',
            'Can be brought to acknowledge his family name;',
            'For never a Grumbler will own that he',
            'Is connected with it at all, you see.',
          ],
        },
        {
          label: 'Stanza 6',
          lines: [
            'The worst thing is that if anyone stays',
            'Among them too long, he will learn their ways;',
            'And before he dreams of the terrible jumble',
            "He's adopted into the family of Grumble.",
          ],
        },
        {
          label: 'Stanza 7',
          lines: [
            'And so it were wisest to keep our feet',
            'From wandering into Complaining Street;',
            'And never to growl, whatever we do,',
            'Lest we be mistaken for Grumblers, too.',
          ],
        },
        {
          label: 'Stanza 8',
          lines: [
            'Let us learn to walk with a smile and a song,',
            'No matter if things do sometimes go wrong;',
            'And then, be our station high or humble,',
            "We'll never belong to the family of Grumble!",
          ],
        },
      ],
      figures: [
        { line: 'Complaining Street / city of Never-Are-Satisfied / River of Discontent', device: 'Metaphor / personification', explanation: 'Abstract habits are turned into places, making the grumblers\' world concrete and comic.' },
        { line: 'They growl at the rain and they growl at the sun', device: 'Anaphora / alliteration', explanation: 'Repeating "growl" stresses their non-stop complaining; the repeated "g"/"r" sounds make it sound like growling.' },
        { line: 'And whether their station be high or humble', device: 'Alliteration / antithesis', explanation: 'The repeated "h" sound and the opposite ideas of high and humble show that grumbling is not limited to any class.' },
        { line: "They'd growl that they'd nothing to grumble about", device: 'Irony / paradox', explanation: 'The complaint becomes absurd: they would complain even about having nothing to complain about.' },
        { line: "We'll never belong to the family of Grumble!", device: 'Personification / extended metaphor', explanation: 'Grumbling is presented as a family that one can join or avoid.' },
      ],
      memoriter: false,
      shortQuestions: [
        { q: 'Who are the Grumble family and where do they live?', a: 'They are a family of people who complain about everything. They live on Complaining Street in the city of Never-Are-Satisfied, beside the River of Discontent.' },
        { q: 'What is the "queerest thing" about the Grumblers?', a: 'No Grumbler will admit that he belongs to the Grumble family; each one refuses to acknowledge the family name.' },
        { q: 'What happens to a person who stays with the Grumble family too long?', a: 'He learns their ways and is soon adopted into the family of Grumble, becoming a grumbler himself.' },
        { q: 'What does the poet advise us to do?', a: 'She advises us to stay away from Complaining Street, never to growl whatever happens, and to walk through life with a smile and a song.' },
      ],
      paragraphQuestions: [
        {
          q: 'Write a paragraph on "The Grumble Family" and their attitude towards other folks.',
          a: 'The Grumble family is a tribe of perpetual complainers. They live on Complaining Street, in the city of Never-Are-Satisfied, beside the River of Discontent. Nothing pleases them: they growl at the weather, at the rain and the sun, and find something wrong with everything. Whether they are rich or poor, they are all known as Grumblers. They refuse to admit their own fault and will not acknowledge their family name. Anyone who spends too much time with them catches their habit and becomes a Grumbler. They are therefore unhappy themselves and unpleasant to others. The poet presents them as a warning against the habit of complaining.',
        },
        {
          q: 'If you were to live in Complaining Street, how would you deal with the people who grumble?',
          a: 'If I lived in Complaining Street, I would not argue with the Grumblers or let their mood infect me. I would listen politely but refuse to join in their complaints. I would try to look for the positive side of things and gently point out the good in a situation. I would keep my own company cheerful and spend time with people who have a constructive attitude. Above all, I would remember the poet\'s advice: walk with a smile and a song, no matter what goes wrong, so that I am never mistaken for a Grumbler myself.',
        },
      ],
    },
    supplementary: {
      title: 'Zigzag',
      author: 'Asha Nehemiah',
      authorBio:
        'Asha Nehemiah is a popular Indian children\'s writer known for humorous stories about families, pets and everyday adventures.',
      theme: 'Humour, misunderstanding and the joy of understanding others',
      summary: [
        "Dr Ashok Krishnan, a child specialist, tells his family that his friend Somu asked him to keep a pet called Zigzag while Somu leaves for Alaska. Dr Krishnan said no, but Somu heard yes. The children imagine Zigzag is a giant fighting beetle or a snake; their father explains it is a rare talking bird.",
        "Zigzag arrives with Somu's cook Visu. The bird refuses to speak, hides fruit around the room, and then falls asleep and snores so loudly that the whole family cannot rest. The neighbours telephone to complain, and Mrs Krishnan's painting is ruined by fruit falling from the ceiling fan.",
        "Dr Krishnan takes Zigzag to his clinic, where the bird becomes lively, soothes the frightened children and helps him have a peaceful morning. Somu's email reveals that Zigzag hardly ever sleeps; he was simply bored at home. Mrs Krishnan\'s ruined painting is praised and bought by an art critic, and the family decides to keep Zigzag on trial.",
      ],
      characters: [
        { name: 'Dr Ashok Krishnan', role: 'Child specialist', traits: 'Patient, kind, unable to say no to his friend' },
        { name: 'Mrs Krishnan', role: 'Painter', traits: 'Irritable, busy, practical, quick to change her mind' },
        { name: 'Zigzag', role: 'Talking bird', traits: 'Clever, mischievous, expressive; snores when bored' },
        { name: 'Maya and Arvind', role: 'Children', traits: 'Imaginative, excited, persistent' },
      ],
      shortQuestions: [
        { q: 'Who was Zigzag and why was he sent to Dr Krishnan?', a: 'Zigzag was a rare, talking, multilingual bird belonging to Dr Krishnan\'s friend Somu. Somu was leaving for Alaska and asked Dr Krishnan to keep the bird.' },
        { q: 'What did Maya and Arvind imagine Zigzag to be?', a: 'Maya thought Zigzag was a giant green-and-gold fighting beetle, while Arvind thought it was an African sidewinder snake. Their guesses were wrong.' },
        { q: 'What happened when Zigzag fell asleep at the Krishnans\' home?', a: 'When Zigzag fell asleep, he snored so loudly that it sounded like a dinosaur or a herd of elephants. The family could not rest and the neighbours telephoned to complain.' },
        { q: 'How did Zigzag behave at the clinic?', a: 'At the clinic Zigzag was lively and helpful. He soothed frightened patients, scolded naughty ones and made crying children smile with his songs and recitations.' },
      ],
      paragraphQuestions: [
        {
          q: "Narrate the chain of comic events in the story 'Zigzag'.",
          a: "The comedy begins with a misunderstanding: Dr Krishnan says no to keeping Somu's bird, but Somu hears yes. Each family member imagines Zigzag as something frightening or exotic. When the bird arrives, he refuses to talk, winks solemnly, hides fruit on the chandelier and ceiling fan, then starts snoring like a dinosaur. The neighbours ring up to demand peace, and Mrs Krishnan's painting is splattered with papaya when the fan is switched on. The exhausted family decides to send Zigzag away. At the clinic, however, the bird works wonders with the children and never sleeps. Soon the art critic buys the 'ruined' painting at a high price, and the family takes Zigzag back. The chain of disasters reverses into good fortune, creating a light-hearted comedy.",
        },
        {
          q: 'What kind of a person is Mrs Krishnan?',
          a: "Mrs Krishnan is a busy painter preparing for an exhibition. She is easily irritated by disturbance and complains about Zigzag when he upsets her work. But she is not cruel or unforgiving. She recognises that the family was unfair to Zigzag and willingly takes him back. She is practical and can laugh at unexpected good fortune, such as the high price paid for her 'ruined' painting. She is therefore a lively, realistic character.",
        },
      ],
    },
    grammar: [
      {
        title: 'Articles',
        concepts: ['A/an used with singular countable nouns', 'The used for a particular item or one already known', 'Zero article with plural and uncountable nouns in general sense'],
        examples: [
          { sentence: 'I think this is the house we saw online.', note: 'The speaker refers to a particular house already mentioned or known' },
          { sentence: 'It is in a nice neighbourhood.', note: '"a" introduces a neighbourhood for the first time' },
          { sentence: 'There is a lawn behind the house.', note: '"the house" is specific; "a lawn" is not' },
        ],
      },
      {
        title: 'Prepositions and Prepositional Phrases',
        concepts: ['Because of, owing to, due to', 'Instead of, in place of', 'Along with, in addition to', 'In spite of, irrespective of, except for'],
        examples: [
          { sentence: 'According to the weatherman, we can expect more cold weather.', note: '"according to" = as stated by' },
          { sentence: 'I wish I were going to the party instead of my brother.', note: '"instead of" = in place of' },
          { sentence: 'We stayed at home because of the bad weather.', note: '"because of" = on account of' },
        ],
      },
    ],
  },
  {
    id: 3,
    theme: 'Women Empowerment',
    tagline: 'Breaking barriers with courage and persistence',
    month: 'August',
    accent: '#B06A7A',
    prose: {
      title: 'Empowered Women Navigating the World',
      author: 'An interview with the All-Women Indian Navy Crew',
      authorBio:
        'This lesson is based on the achievements of the all-women Indian Navy crew of INSV Tarini, who circumnavigated the globe in 2017–18. It combines an article with an interview with the crew.',
      theme: 'Women power, teamwork, courage and perseverance',
      summary: [
        "An all-women Indian Navy crew — Lieutenant Commanders Vartika Joshi, Pratibha Jamwal, Swathi Patarapalli, Aishwarya Boddapati, Vijaya Devi and Payal Gupta — circumnavigated the world in 254 days on the sailboat INSV Tarini, a 55-foot indigenously built vessel.",
        "Their expedition, Navika Sagar Parikrama, began from Goa on 10 September 2017 and ended in Goa on 21 May 2018, with stops at Fremantle, Lyttelton, Port Stanley and Cape Town. The six women had never sailed before; they trained for nearly three years and learned to manage navigation, repairs, emergencies, food and water.",
        "In the interview the crew describe their training, their teamwork, the hardships of rough weather, the joy of seeing southern lights and celebrating festivals at sea, and the support and worries of their families. Their journey shows that women can achieve anything with determination and thorough preparation.",
      ],
      characters: [
        { name: 'Vartika Joshi', role: 'Skipper', traits: 'Confident, determined, leads by example' },
        { name: 'Aishwarya Boddapati', role: 'Crew member', traits: 'Candid, practical, honest about fears' },
        { name: 'The six-member crew', role: 'Team', traits: 'Disciplined, cooperative, resilient' },
      ],
      keyPoints: [
        'INSV Tarini is the second sailboat of the Indian Navy, built in Goa and commissioned on 18 February 2017.',
        'Navika Sagar Parikrama began on 10 September 2017 and returned on 21 May 2018.',
        'The crew had no prior sailing experience and trained for about three years.',
        'They faced rough seas, leaks, shortages and emergencies but worked as a team.',
        'The expedition promoted Nari Shakti and proved that women can handle any challenge.',
      ],
      glossary: [
        { word: 'circumnavigate', meaning: 'to travel all the way around the Earth' },
        { word: 'indigenously', meaning: 'naturally; built within the country' },
        { word: 'consonance', meaning: 'agreement or harmony' },
        { word: 'skippered', meaning: 'acted as captain of a vessel' },
        { word: 'expedition', meaning: 'a journey undertaken for a particular purpose' },
        { word: 'replenishment', meaning: 'restoring supplies to a former level' },
        { word: 'apprehensive', meaning: 'anxious that something bad may happen' },
      ],
      shortQuestions: [
        { q: 'Mention the special features of INSV Tarini.', a: 'INSV Tarini is a 55-foot sailing vessel built indigenously in Goa. It has an advanced Raymarine navigation suite and satellite communication systems for navigation anywhere in the world. It was commissioned on 18 February 2017.' },
        { q: 'What does "circumnavigation" mean?', a: 'Circumnavigation means sailing or travelling all the way around the Earth, usually by sea.' },
        { q: 'When did the crew start and finish their voyage?', a: 'They started from Goa on 10 September 2017 and returned to Goa on 21 May 2018, completing the voyage in 254 days.' },
        { q: 'What kind of training did the crew undergo?', a: 'They had theoretical classes in navigation, communication and weather prediction, followed by hands-on training in repairs, emergencies, tactical sailing and survival. They trained for about three years and sailed on INSV Mhadei to Mauritius and Cape Town.' },
      ],
      paragraphQuestions: [
        {
          q: 'Highlight the factors responsible for the success of the all-women Indian Navy crew.',
          a: 'The crew\'s success rested on several factors. First, they were selected from thirty applicants on the basis of their survival skills and then trained for nearly three years. Their training covered navigation, communication, weather prediction, repairs, medical emergencies and hands-on sailing. Second, they worked as a disciplined team, sharing duties and supporting one another in rough weather. Third, they were mentored by Commander Dilip Donde and had the support of the Indian Navy. Fourth, they were determined and persistent, even when they felt afraid. They learned to manage food, water and electricity, coped with leaks and storms, and remained calm during emergencies. Their courage, preparation and unity made the 254-day circumnavigation a historic success.',
        },
        {
          q: 'Write in detail about the selection and training process of the crew.',
          a: 'Thirty women applied for the expedition. Six were shortlisted on the basis of small survival demonstrations. They were mentored by Commander Dilip Donde. Their training began with classroom courses in navigation, communication and weather prediction. Since classroom learning was not enough, they received practical training in repairing equipment, handling emergencies, managing rough weather and medical situations, and in tactical aspects of sailing. They trained at the Indian Naval Watermanship Training Centre in Mumbai and at schools in the southern naval base in Kochi. They also sailed on INSV Mhadei to Mauritius and back and to Cape Town in 2016. The old boat had leaks and shortages, so the training itself taught them to manage food, water and electricity. The process was long and demanding but prepared them well.',
        },
      ],
    },
    poem: {
      title: 'I Am Every Woman',
      poet: 'Rakhi Nariani Shirke',
      poetBio:
        'Rakhi Nariani Shirke is an academician and poet with a passion for writing poetry as a means of self-expression. She holds a postgraduate degree and a Bachelor\'s degree in Education.',
      theme: 'The strength, dignity and multifaceted nature of women',
      summary: [
        'The poem celebrates woman as beauty, power and strength. She risks her life, is real and not fake, and remains fearless even while caring for those near her.',
        'She is strong in faith and belief, persistent despite sighs and groans, and fierce like a lioness when her pride or self-respect is threatened. She is today\'s woman, who deserves love, respect and companionship.',
      ],
      stanzas: [
        {
          label: 'Stanza 1',
          lines: ['A woman is beauty innate,', 'A symbol of power and strength.', 'She puts her life at stake,', "She's real, she's not fake!"],
        },
        {
          label: 'Stanza 2',
          lines: [
            "The summer of life she's ready to see in spring.",
            'She says, "Spring will come again, my dear.',
            'Let me care for the ones who\'re near."',
            "She's The Woman – she has no fear!",
          ],
        },
        {
          label: 'Stanza 3',
          lines: [
            'Strong is she in her faith and beliefs.',
            '"Persistence is the key to everything," says she.',
            'Despite the sighs and groans and moans,',
            "She's strong in her faith, firm in her belief!",
          ],
        },
        {
          label: 'Stanza 4',
          lines: [
            "She's a lioness; don't mess with her.",
            "She'll not spare you if you're a prankster.",
            "Don't ever try to saw her pride, her self-respect.",
            "She knows how to thaw you, saw you – so beware!",
          ],
        },
        {
          label: 'Stanza 5',
          lines: [
            "She's today's woman. Today's woman, dear.",
            'Love her, respect her, keep her near...',
          ],
        },
      ],
      figures: [
        { line: 'A woman is beauty innate', device: 'Metaphor', explanation: 'Beauty is identified with the woman; it is an inborn quality, not something external.' },
        { line: 'The summer of life she\'s ready to see in spring', device: 'Metaphor', explanation: 'Summer stands for the later, warmer phase of life and spring for youth or renewal; she faces the future with hope.' },
        { line: "She's a lioness; don't mess with her.", device: 'Metaphor', explanation: 'A woman is directly called a lioness, suggesting her courage and fierce protectiveness.' },
        { line: "She's strong in her faith, firm in her belief!", device: 'Alliteration', explanation: 'The repeated "s" and "f" sounds emphasise her firmness and determination.' },
        { line: 'She knows how to thaw you, saw you', device: 'Pun / wordplay', explanation: '"thaw" and "saw" play on sound and meaning, suggesting both melting and cutting through pretence.' },
      ],
      memoriter: true,
      shortQuestions: [
        { q: 'What does the poet mean by "beauty innate"?', a: 'She means that a woman\'s beauty is inborn and natural, not artificial or put on.' },
        { q: 'Why does the woman have no fear?', a: 'She has faith and hope. Even in the "summer of life" she looks forward to "spring", caring for those near her, and remains fearless.' },
        { q: 'What does she say is the key to everything?', a: 'She says that persistence is the key to everything.' },
        { q: 'How does the poet describe today\'s woman?', a: 'She is strong, faithful, persistent, fearless and fierce when her self-respect is threatened. She is a lioness who will not tolerate pranks against her dignity.' },
      ],
      paragraphQuestions: [
        {
          q: 'How does the poem "I Am Every Woman" celebrate womanhood?',
          a: 'The poem celebrates every woman as a symbol of innate beauty, power and strength. She is real, not fake, and is willing to risk her life for what matters. She faces life with hope, seeing spring even in the summer of life, and cares for those near her without fear. Her strength comes from faith and persistence; despite sighs, groans and moans, she remains firm in her belief. She is like a lioness when her pride and self-respect are attacked. The poet ends by asking everyone to love, respect and stay close to today\'s woman. The poem thus presents womanhood as multifaceted, brave, caring and resolute.',
        },
        {
          q: 'What message does the poet convey through the poem?',
          a: 'The poet conveys that women are not weak or inferior but strong, capable and deserving of respect. A woman should be valued for her innate beauty, courage, faith and persistence. Society should love her, respect her and support her instead of trying to hurt her dignity. The poem also encourages women to believe in themselves and to stand up for their self-respect. Its message is one of equality, empowerment and admiration for today\'s woman.',
        },
      ],
    },
    supplementary: {
      title: 'The Story of Mulan',
      author: 'Retold from the Chinese legend of Hua Mulan',
      authorBio:
        'The story is based on the traditional Chinese legend of Hua Mulan, a young woman who disguises herself as a soldier to save her father. It has been retold in many versions and adapted into films.',
      theme: 'Courage, filial duty, gender equality and leadership',
      summary: [
        "The Emperor orders that one man from every family must join the army. Mulan's old father prepares to go, but Mulan knows he is not well and her brother is too young. She cuts her hair, dresses as a man and joins the army in her father's place.",
        "Mulan fights bravely and becomes a respected general. When the soldiers fall sick after drinking polluted water, she gives them medicine and saves them. When a doctor discovers that the general is a woman, Mulan faces the threat of punishment.",
        "The Emperor is impressed by her courage and service. He offers her a place as his royal adviser, but she asks only for a horse to return home. The village celebrates her return, and Mulan shows that women are equal to men in courage and ability.",
      ],
      characters: [
        { name: 'Mulan', role: 'Protagonist', traits: 'Brave, dutiful, clever, modest' },
        { name: 'Mulan\'s father', role: 'Aged soldier', traits: 'Honourable, loving, weak with age' },
        { name: 'The Emperor', role: 'Ruler', traits: 'Just, grateful, progressive' },
      ],
      shortQuestions: [
        { q: 'What was the Emperor\'s order?', a: 'The Emperor ordered that one man from each Chinese family must leave his family and join the army.' },
        { q: 'Why did Mulan disguise herself as a man?', a: 'Her father was old and unwell, and her brother was too young to go. Mulan disguised herself as a man so that she could join the army in her father\'s place.' },
        { q: 'How did the soldiers become sick?', a: 'The soldiers drank water from a polluted stream or pond, and many of them fell sick.' },
        { q: 'How did the Emperor reward Mulan?', a: 'The Emperor offered her gifts and a place in the palace as his royal adviser. Mulan asked for a horse to return home, and he honoured her with fine gifts.' },
      ],
      paragraphQuestions: [
        {
          q: 'Sketch the character of Mulan.',
          a: 'Mulan is a brave, dutiful and resourceful young woman. When the Emperor orders one man from every family to join the army, she sees that her old father cannot go and her brother is too young. She cuts her hair, dresses as a man and takes her father\'s place. In the army she proves herself as a capable soldier and leader. She saves her sick soldiers with medicine, and she faces the truth about her identity with courage. When offered a high position in the palace, she remains modest and chooses to return home. She is a symbol of filial love and women\'s strength.',
        },
        {
          q: 'Do you agree with Mulan\'s decision to go to war? Justify.',
          a: 'Yes, Mulan\'s decision is justified. Her father was old and unwell, and her younger brother was not old enough to fight. If no one went, the family would be punished and her father might die in battle. By going in his place, Mulan showed love and duty towards her family. She also proved that women can serve the country with courage and skill. Her decision was not reckless; she trained in Kung Fu and fought bravely. Though she had to hide her identity, her intention was noble. Her action challenges the unfair idea that only men can protect a nation.',
        },
      ],
    },
    grammar: [
      {
        title: 'Idioms and Phrases',
        concepts: ['An idiom is a group of words whose meaning is not literal', 'Idioms must be learnt as a unit', 'Common idioms: once in a blue moon, on the ball, out of the blue, in hot water'],
        examples: [
          { sentence: 'Lalitha takes a late-night walk on the beach once in a blue moon.', note: '"once in a blue moon" = very rarely' },
          { sentence: 'The women cricketers were on the ball in the last over.', note: '"on the ball" = alert and effective' },
        ],
      },
      {
        title: 'Tenses',
        concepts: ['Simple present, present continuous, present perfect', 'Simple past, past continuous, past perfect', 'Simple future, future continuous, future perfect', 'Time clauses with when, by the time, before, after'],
        examples: [
          { sentence: 'I am working hard day and night.', note: 'Present continuous' },
          { sentence: 'The Moon revolves around the Earth.', note: 'Simple present (universal truth)' },
          { sentence: 'Keerthi will have done his work by next week.', note: 'Future perfect' },
        ],
      },
      {
        title: 'Letter Writing',
        concepts: ['Formal and informal letters', 'Letter of enquiry and letter of complaint/order', 'Sender\'s address, date, salutation, subject, body, subscription'],
        examples: [
          { sentence: 'Subject: Order for English Oxford Dictionaries – Reg.', note: 'A clear subject line starts a formal letter' },
          { sentence: 'Yours faithfully,', note: 'Used in formal letters when the salutation is Dear Sir/Madam' },
        ],
      },
    ],
  },
  {
    id: 4,
    theme: 'Values & Wisdom',
    tagline: 'Prudence, honesty and respect for the aged',
    month: 'September',
    accent: '#A67C52',
    prose: {
      title: 'The Attic',
      author: 'Satyajit Ray',
      authorBio:
        'Satyajit Ray (1921–1992) was an Indian filmmaker, screenwriter, graphic artist, music composer and author. He wrote short stories and novels for young readers and revived the children\'s magazine "Sandesh". He received the Bharat Ratna in 1992. "The Attic" is translated from his Bengali story "Chilekotha".',
      theme: 'Mistakes, conscience, restitution and memory',
      summary: [
        "Aditya and his business partner are returning from Deodarganj when they turn towards Bramhapur, the town of Aditya's ancestors. At Nagen Uncle's tea shop they meet Sasanka Sanyal, a poor, half-crazy old man who recites Tagore's poem 'Panraksha'.",
        "Aditya's expression changes. He insists on visiting his ancestral house, now a dilapidated school building. In the attic he finds a medal hidden twenty-nine years earlier inside a ventilator.",
        "At Jogesh Kabiraj's house, they meet Sanyal, who reveals that Aditya had taken his recitation prize medal as a child and never returned it. Aditya gives him ₹150 as the present value of the silver medal. Sanyal says money will be spent but the medal would restore his childhood memory. Aditya returns the medal, and Sanyal is overjoyed.",
      ],
      characters: [
        { name: 'Aditya Narayan Chowdhury', role: 'Businessman', traits: 'Successful, guilty, honest enough to make amends' },
        { name: 'Sasanka Sanyal', role: 'Old friend and rival', traits: 'Poor, proud, sharp memory, sensitive' },
        { name: 'Nagen Uncle', role: 'Tea shop owner', traits: 'Observant, kind, talkative' },
        { name: 'The narrator', role: 'Aditya\'s friend and partner', traits: 'Curious, patient, understanding' },
      ],
      keyPoints: [
        'The story is set in Bramhapur, Aditya\'s ancestral town.',
        'Aditya and Sanyal were childhood rivals; Aditya was jealous of Sanyal\'s recitation prize.',
        'Aditya stole the medal and hid it in the attic twenty-nine years earlier.',
        'The medal is recovered and returned to its rightful owner.',
        'The story shows that true repentance means correcting a wrong, not just paying compensation.',
      ],
      glossary: [
        { word: 'bifurcated', meaning: 'divided into two branches' },
        { word: 'revive', meaning: 'to bring back to life or memory' },
        { word: 'rustic', meaning: 'typical of the countryside; simple' },
        { word: 'dilated', meaning: 'widened' },
        { word: 'ascertained', meaning: 'found out or confirmed' },
        { word: 'overwrought', meaning: 'very upset or excited' },
        { word: 'attic', meaning: 'a room at the top of a house under the roof' },
        { word: 'affluent', meaning: 'wealthy' },
      ],
      shortQuestions: [
        { q: 'Who were Aditya\'s ancestors?', a: 'Aditya\'s ancestors were the zamindars of Bramhapur. His father later left the ancestral home and moved to Kolkata to set up a business.' },
        { q: 'What was the condition of the attic?', a: 'The attic was the worst-hit part of the ruined house. A wall had crumbled, the floor was covered with twigs, straw and pigeon droppings, and it contained a broken cricket bat, an old armchair and a packing case.' },
        { q: 'Why did Aditya\'s expression change at the tea shop?', a: 'He recognised Sasanka Sanyal, the boy who had won the recitation prize in school. Aditya remembered that he had stolen Sanyal\'s medal out of jealousy and hidden it in the attic.' },
        { q: 'What did the jeweller say about the medal?', a: 'The jeweller said that it was an antique and that silver was now much more valuable than before.' },
      ],
      paragraphQuestions: [
        {
          q: 'Why did Aditya visit his ancestral house and what did he do there?',
          a: 'Aditya visited his ancestral house because he had recognised Sasanka Sanyal at Nagen Uncle\'s tea shop. The meeting revived a guilty memory from his childhood. Aditya had stolen Sanyal\'s recitation medal and hidden it in the attic. Feeling ashamed, he decided to make amends. At the ruined house he climbed to the attic, his old favourite room. He climbed on a packing case and pushed his hand into the ventilator, disturbing a sparrow\'s nest. He found the medal he had hidden twenty-nine years ago. He took it to a jeweller to find its weight and value, then went to Sanyal to return what he had taken.',
        },
        {
          q: 'In what way was Sanyal\'s behaviour strange?',
          a: 'Sanyal sat alone at the tea shop without eating or drinking, his head bent as if asleep. He was hard of hearing and could not see well. He suddenly stood up, stretched himself, raised his arm and began to recite Tagore\'s poem "Panraksha" with dilated eyes. Then he left, making a Namaste gesture to nobody in particular. At home he lived in a small room with only a charpoy, recited verses alone and did not expect visitors. His strange behaviour hides a sharp memory and wounded self-respect.',
        },
        {
          q: 'Why did Sanyal recite the poem at the tea shop, and what did Aditya learn from the incident?',
          a: 'Sanyal had recognised Aditya by the mole on his right cheek. To test whether Aditya remembered him, he recited the same poem he had recited on the school prize-giving day. Aditya realised that Sanyal had never forgotten the injustice done to him. The incident teaches Aditya that childhood cruelty can leave a lifelong wound. Money alone cannot repay such a loss; only honest acknowledgement and the return of what was taken can heal it.',
        },
      ],
    },
    poem: {
      title: 'The Ant and the Cricket',
      poet: 'Adapted from Aesop\'s Fables',
      poetBio:
        'Aesop was a storyteller believed to have lived in ancient Greece between 620 and 564 BCE. His fables use animals to teach moral lessons and have been retold for centuries.',
      theme: 'The importance of hard work and planning for the future',
      summary: [
        'A young cricket spends the warm summer and spring singing and enjoying himself. When winter comes, he has no food and no shelter. He goes to a miserly ant and asks to borrow a mouthful of grain, promising to repay it the next day.',
        'The ant asks what he did during the warm weather. The cricket says he sang day and night because nature looked cheerful. The ant replies that since he sang all summer, he can dance the winter away. The poem ends with the moral that some humans, like the cricket, also fail to plan for hard times.',
      ],
      stanzas: [
        {
          label: 'Stanza 1',
          lines: [
            'A silly young cricket, accustomed to sing',
            'Through the warm, sunny months of gay summer and spring,',
            'Began to complain when he found that, at home,',
            'His cupboard was empty, and winter was come.',
            'Not a crumb to be found',
            'On the snow-covered ground;',
            'Not a flower could he see,',
            'Not a leaf on a tree.',
            '"Oh! what will become," says cricket, "of me?"',
          ],
        },
        {
          label: 'Stanza 2',
          lines: [
            'At last by starvation and famine made bold,',
            'All dripping with wet, and all trembling with cold,',
            'Away he set off to a miserly ant,',
            'To see if, to keep him alive, he would grant',
            'Him shelter from rain.',
            'And a mouthful of grain.',
            'He wished only to borrow;',
            "He'd repay it tomorrow;",
            'If not, he must die of starvation and sorrow.',
          ],
        },
        {
          label: 'Stanza 3',
          lines: [
            'Says the ant to the cricket, "I\'m your servant and friend,',
            'But we ants never borrow; we ants never lend.',
            'But tell me, dear cricket,',
            'Did you lay anything by',
            'When the weather was warm?"',
            'Quoth the cricket, "Not I!"',
            'My heart was so light',
            'That I sang day and night,',
            'For all nature looked gay."',
            '"For all nature looked gay".',
            '"You sang, Sir, you say?',
            'Go then", says the ant, "and dance the winter away".',
          ],
        },
        {
          label: 'Stanza 4',
          lines: [
            'Thus ending, he hastily lifted the wicket,',
            'And out of the door turned the poor little cricket.',
            "Folks call this a fable. I'll warrant it true:",
            'Some crickets have four legs, and some have two.',
          ],
        },
      ],
      figures: [
        { line: 'A silly young cricket, accustomed to sing', device: 'Personification', explanation: 'The cricket is given human habits such as singing and later complaining and borrowing.' },
        { line: 'His cupboard was empty', device: 'Metaphor / imagery', explanation: 'The cricket is imagined as a householder with a cupboard, making his lack of food vivid and human.' },
        { line: 'All dripping with wet, and all trembling with cold', device: 'Alliteration / imagery', explanation: 'The repeated "w" and "t" sounds and the picture of the shivering insect create sympathy and humour.' },
        { line: 'My heart was so light', device: 'Metaphor', explanation: 'A light heart suggests carefree happiness; it explains why the cricket did not save food.' },
        { line: 'Some crickets have four legs, and some have two', device: 'Metaphor / irony', explanation: 'Human beings who sing away their time and do not plan for the future are compared to crickets.' },
      ],
      memoriter: false,
      shortQuestions: [
        { q: 'What was the routine of the cricket?', a: 'The cricket was accustomed to singing through the warm, sunny months of summer and spring. He did not work or store food.' },
        { q: 'Why was the cricket\'s cupboard empty in winter?', a: 'Because he had spent the warm months singing and had not stored any food for the winter.' },
        { q: 'Why did the cricket go to the ant?', a: 'He was starving and trembling with cold. He went to the miserly ant to ask for shelter from the rain and a mouthful of grain.' },
        { q: 'What reply did the ant give to the cricket?', a: 'The ant said that ants neither borrow nor lend. When the cricket admitted that he had only sung all summer, the ant told him to dance the winter away and turned him out.' },
      ],
      paragraphQuestions: [
        {
          q: 'What is the moral of the poem "The Ant and the Cricket"?',
          a: 'The poem teaches the value of hard work, foresight and planning. The cricket sings happily through summer and spring but never stores food. When winter comes, he suffers from cold and hunger and has to beg from the ant. The ant, who worked hard and saved for the future, refuses to lend to him. The concluding lines point out that some human beings behave like the cricket: they waste their time and money in good days and have nothing for difficult times. The moral is that we should work diligently and save for the future instead of living only for present pleasure.',
        },
        {
          q: 'Compare the characters of the ant and the cricket.',
          a: 'The cricket is carefree, silly and short-sighted. He sings through the warm months and makes no provision for winter. He lives for the present and suffers later. The ant is hardworking, prudent and miserly. He works during the warm months and saves grain for winter. When the cricket asks for help, the ant refuses, reminding him that he should have worked when he could. The ant is unsympathetic, but his reply is just in the logic of the fable. Together the two characters contrast foolish improvidence with wise preparation.',
        },
      ],
    },
    supplementary: {
      title: 'The Aged Mother',
      author: 'Matsuo Basho',
      authorBio:
        'Matsuo Basho was a Japanese poet and writer, best known as a master of haiku. This Japanese folktale, also known as "The Story of the Aged Mother", celebrates the wisdom of old people and the love between a mother and her son.',
      theme: 'Filial love and the wisdom of the aged',
      summary: [
        'A despotic governor in the province of Shining orders that all aged people must be put to death. A poor farmer loves his aged mother and cannot bear to abandon her, but he carries her up the mountain as the custom demands.',
        'On the way, his mother drops small twigs to mark the path so that he can find his way home. The farmer is moved by her love and hides her in his home.',
        'The governor later demands a rope made of ashes. The farmer\'s mother advises him to twist a rope of straw and burn it on flat stones. The governor is astonished and asks how it was done. When he learns that the farmer\'s aged mother gave the idea, he realises the worth of old people and abolishes the cruel law.',
      ],
      characters: [
        { name: 'The farmer', role: 'Son', traits: 'Loving, obedient, resourceful, protective' },
        { name: 'The aged mother', role: 'Mother', traits: 'Wise, loving, practical, selfless' },
        { name: 'The governor', role: 'Ruler', traits: 'Despotic at first, then humbled and just' },
      ],
      shortQuestions: [
        { q: 'What cruel order did the governor pass?', a: 'The governor ordered that all aged people in the province of Shining must be put to death immediately.' },
        { q: 'Why did the mother drop twigs on the way?', a: 'She dropped twigs as markers so that her son would be able to find his way back down the mountain in the dark.' },
        { q: 'What task did the governor set for the farmer?', a: 'The governor demanded that the farmer make a rope out of ashes.' },
        { q: 'How did the farmer make the rope of ashes?', a: 'Following his mother\'s advice, he twisted a rope of straw, laid it on flat stones and burnt it, leaving the shape of a rope in ashes.' },
      ],
      paragraphQuestions: [
        {
          q: 'Narrate the circumstances that led the governor to abolish the cruel law.',
          a: 'The governor of Shining was a despotic ruler who feared old age and ordered all aged people to be killed. A poor farmer loved his mother and could not bring himself to kill her. He carried her up the mountain to abandon her, but she dropped twigs to mark the path for his return. Moved by her love, he hid her at home. Later the governor demanded a rope of ashes, hoping to trap the farmer. The aged mother advised her son to burn a rope of straw on flat stones, and the farmer succeeded. When the governor asked how he had done it, the farmer confessed that his aged mother had given him the idea. The governor realised that old people possess valuable wisdom and abolished the cruel law.',
        },
        {
          q: 'What kind of a person was the aged mother?',
          a: 'The aged mother was wise, loving and selfless. Even when her son was taking her away to abandon her, she thought of his safety and dropped twigs to guide him home. She did not complain or blame him. Later, when the governor set a difficult task, she used her practical wisdom to save her son. Her love and intelligence change the governor\'s attitude towards old people. She represents the value of experience and the quiet strength of mothers.',
        },
      ],
    },
    grammar: [
      {
        title: 'Compound Words',
        concepts: ['Two or more words joined to make a new word', 'Closed, hyphenated and open compound words', 'The meaning of the compound may differ from the parts'],
        examples: [
          { sentence: 'classroom, playground, bus stop, mother-in-law', note: 'Examples of closed, open and hyphenated compounds' },
          { sentence: 'The iron gates were open.', note: '"iron gates" is an open compound phrase; "gatekeeper" is a closed compound' },
        ],
      },
      {
        title: 'Conjunctions',
        concepts: ['Coordinating: and, but, or, nor, for, yet, so', 'Subordinating: because, although, if, when, since, unless', 'Correlative: either…or, neither…nor, not only…but also, both…and'],
        examples: [
          { sentence: 'Many writers make incorrect sentences because they try to put sentences together carelessly.', note: 'Subordinating conjunction "because" shows reason' },
          { sentence: 'Not only the children but also the teacher was excited.', note: 'Correlative conjunction; verb agrees with the nearer subject' },
        ],
      },
      {
        title: 'Phrases and Clauses',
        concepts: ['A phrase is a group of words without a subject-verb pair', 'A clause has a subject and a predicate', 'Adverb, adjective and noun clauses'],
        examples: [
          { sentence: 'an intelligent boy', note: 'Phrase: no finite verb' },
          { sentence: 'She worked in an enthusiastic manner.', note: '"in an enthusiastic manner" is an adverb phrase' },
        ],
      },
    ],
  },
  {
    id: 5,
    theme: 'Technology & Inclusion',
    tagline: 'Machines serve us — when we use them wisely',
    month: 'October',
    accent: '#5E8A96',
    prose: {
      title: 'Tech Bloomers',
      author: 'Article on assistive technology',
      authorBio:
        'This lesson is an informational article about how technology has changed everyday life and how assistive technology helps persons with disabilities to communicate, learn and live independently.',
      theme: 'Technology as a boon, inclusion and independence',
      summary: [
        "Technology has made life easier for everyone: refrigerators can order milk, smart TVs respond to voice commands, kettles can be started from a distance and water and energy can be managed automatically. India has about 2.7 crore people with disabilities, and assistive technology can be life-changing for them.",
        "Alisha, who found typing difficult, uses Dragon Dictate voice-recognition software to write and study independently. David, who was born with Athetoid Cerebral Palsy, communicates with a Liberator Communication Device controlled by eye movements. He also uses an ACTIV controller, an ECO2 with ECO point and a foot switch, and takes part in sports and performing arts.",
        "Indian innovations such as Lechal Shoes, the Blee Watch and IGEST, along with A.P.J. Abdul Kalam's lightweight prosthetics, show how technology can empower people. Assistive technology gives confidence, independence, education and work opportunities, creating an inclusive society.",
      ],
      characters: [
        { name: 'Alisha', role: 'Student', traits: 'Determined, ambitious, independent' },
        { name: 'David', role: 'Student and sports leader', traits: 'Sporty, expressive, confident' },
        { name: 'Kim', role: 'Assistive technologist', traits: 'Helpful, patient, skilled' },
      ],
      keyPoints: [
        'Technology makes daily tasks easier through automation and voice control.',
        'Assistive technology helps people with disabilities to communicate, learn and work.',
        'Alisha uses Dragon Dictate; David uses a Liberator, ECO2 and eye-gaze technology.',
        'Indian innovations include Lechal Shoes, Blee Watch and IGEST.',
        'Technology should be used to build an inclusive society.',
      ],
      glossary: [
        { word: 'assistive technologist', meaning: 'a person who helps people use technology to overcome disability' },
        { word: 'cerebral palsy', meaning: 'a condition causing difficulty in muscle movement and control' },
        { word: 'gaze', meaning: 'to look steadily at something' },
        { word: 'Liberator Communication Device', meaning: 'a device that helps a person communicate using eye movements' },
        { word: 'Dragon Dictate', meaning: 'speech-recognition software that converts speech into text' },
        { word: 'inclusion', meaning: 'the act of including and accepting everyone' },
        { word: 'cloistered', meaning: 'kept apart or enclosed from others' },
      ],
      shortQuestions: [
        { q: 'What are the benefits of the internet to the common man?', a: 'The internet helps people stay informed, communicate with friends and family, access entertainment, shop, manage home appliances and find information quickly and easily.' },
        { q: 'How does David operate computers with the Liberator Communication Device?', a: 'He controls the Liberator with his eye movements. A Bluetooth adaptor lets him send commands to any PC or Mac through the device.' },
        { q: 'Which devices are controlled using the ACTIV controller?', a: 'The ACTIV controller, fitted in the headrest of David\'s chair, controls his TV, Blu-Ray player and music players.' },
        { q: 'Name some Indian innovations helpful to the disabled.', a: 'Lechal Shoes (GPS and Bluetooth-enabled shoes), the Blee Watch (converts sound into vibrations and colours for the hearing impaired), IGEST (tracks gestures and speaks for speech-impaired people) and lightweight prosthetics developed by A.P.J. Abdul Kalam\'s team.' },
      ],
      paragraphQuestions: [
        {
          q: 'How has technology changed the lives of Alisha and David?',
          a: 'Technology has given Alisha and David independence and confidence. Alisha found studying difficult because someone else had to type everything for her. Her assistive technologist introduced her to Dragon Dictate, voice-recognition software that converts her speech into text. Now she studies on her own and is working towards her GCSE. David was born with Athetoid Cerebral Palsy. He uses a Liberator Communication Device with eye movements to talk and operate computers, and an ACTIV controller to manage his TV and music. He uses an ECO2 with ECO point and a foot switch to study, send messages and listen to music. He is even a sports leader and has been chosen to work with the Olympic opening ceremony team. Technology has opened up the world for both of them.',
        },
        {
          q: 'What is assistive technology? Explain its importance with examples.',
          a: 'Assistive technology is any device or software that helps a person with a disability to communicate, learn, work and live independently. It can range from simple switches to speech-recognition software and eye-gaze systems. For example, Dragon Dictate lets Alisha write with her voice; David\'s Liberator communication device uses eye movements to speak for him; the Blee Watch converts sound into vibrations for the hearing impaired; and IGEST speaks for speech-impaired people. Assistive technology gives confidence, reduces dependence, creates educational and work opportunities and builds an inclusive society.',
        },
      ],
    },
    poem: {
      title: 'The Secret of the Machines',
      poet: 'Rudyard Kipling',
      poetBio:
        'Rudyard Kipling (1865–1936) was born in Bombay, India, and educated in England. He is famous for "The Jungle Book" and received the Nobel Prize in Literature in 1907. His works often explore the relationship between humans and their inventions.',
      theme: 'The power and limitations of machines',
      summary: [
        'The machines speak in the first person. They describe how they are made from ore and coal, melted, cast, hammered, cut and filed to shape. They need only water, coal, oil and a tiny allowance for play, and they serve humans day and night.',
        'They can pull, haul, push, lift, drive, print, plough, weave, heat, light, run, race, swim, fly, see, hear, count, read and write. But they warn that they follow a law: they cannot understand a lie, love, pity or forgive. Careless handling can kill.',
        'Their smoke may hide the heavens, but it will vanish and the stars will shine again. For all their power and size, they are nothing more than children of the human brain.',
      ],
      stanzas: [
        {
          label: 'Stanza 1',
          lines: [
            'We were taken from the ore-bed and the mine,',
            'We were melted in the furnace and the pit',
            'We were cast and wrought and hammered to design,',
            'We were cut and filed and tooled and gauged to fit.',
            'Some water, coal, and oil is all we ask,',
            'And a thousandth of an inch to give us play:',
            'And now, if you will set us to our task,',
            'We will serve you four and twenty hours a day!',
          ],
        },
        {
          label: 'Stanza 2',
          lines: [
            'We can pull and haul and push and lift and drive,',
            'We can print and plough and weave and heat and light,',
            'We can run and race and swim and fly and dive,',
            'We can see and hear and count and read and write!',
          ],
        },
        {
          label: 'Stanza 3',
          lines: [
            'But remember, please, the Law by which we live,',
            'We are not built to comprehend a lie,',
            'We can neither love nor pity nor forgive,',
            'If you make a slip in handling us you die!',
          ],
        },
        {
          label: 'Stanza 4',
          lines: [
            'Though our smoke may hide the Heavens from your eyes,',
            'It will vanish and the stars will shine again,',
            'Because, for all our power and weight and size,',
            'We are nothing more than children of your brain!',
          ],
        },
      ],
      figures: [
        { line: 'We were taken from the ore-bed and the mine', device: 'Personification', explanation: 'Machines speak as if they were living beings narrating their own birth.' },
        { line: 'We can pull and haul and push and lift and drive', device: 'Personification / asyndeton', explanation: 'Machines are given human abilities and the list of verbs without conjunctions conveys non-stop energy.' },
        { line: 'We are not built to comprehend a lie', device: 'Personification', explanation: 'Machines are described as incapable of understanding lies, as if they had a moral sense.' },
        { line: 'We can neither love nor pity nor forgive', device: 'Personification / paradox', explanation: 'Machines are given human emotions only to deny that they possess them, highlighting their difference from humans.' },
        { line: 'We are nothing more than children of your brain!', device: 'Metaphor', explanation: 'Machines are called the children of the human brain, showing that human intelligence created them.' },
        { line: 'Thousandth of an inch to give us play', device: 'Technical imagery', explanation: 'The precise measurement suggests that machines need allowance for movement and reveals Kipling\'s mechanical detail.' },
      ],
      memoriter: true,
      shortQuestions: [
        { q: 'Who does "we" refer to in the poem?', a: '"We" refers to machines, which speak collectively as the speakers of the poem.' },
        { q: 'Who are the speakers and listeners of the poem?', a: 'The speakers are machines, and the listeners are human beings who make and use them.' },
        { q: 'What do machines ask for?', a: 'They ask only for some water, coal and oil for fuel and a thousandth of an inch of play, that is, a small allowance for movement.' },
        { q: 'What does the poet mean by "we are nothing more than children of your brain"?', a: 'Machines, however powerful, are only products of human intelligence. Humans invented them, so they are the creations — the children — of the human brain.' },
      ],
      paragraphQuestions: [
        {
          q: 'Explain the central idea of the poem "The Secret of the Machines".',
          a: 'The poem presents machines as tireless servants of humanity but also as warnings. The machines narrate how they are made from raw materials and how, with a little fuel, they work day and night. They can perform an astonishing range of tasks: pulling, lifting, printing, weaving, flying, counting and writing. Yet they have no moral sense. They cannot understand a lie, love, pity or forgive, and careless handling can cause death. Their smoke may darken the sky, but it will clear and the stars will return. The deepest secret they reveal is that they are not superior to humans: they are children of the human brain. The poem therefore celebrates human ingenuity while warning against reckless use of technology.',
        },
        {
          q: 'Why does the poet personify machines in the poem?',
          a: 'Kipling makes machines speak in the first person to bring them to life and to show their power. Through personification, the machines describe their own creation and boast of their abilities. They also state their limits: they cannot lie, love, pity or forgive. This makes the message more vivid and dramatic than a plain description would. It also creates a warning: humans must handle these powerful servants responsibly, because machines have no conscience. The final image of machines as children of the human brain is possible only because of this personification.',
        },
      ],
    },
    supplementary: {
      title: 'A Day in 2889 of an American Journalist',
      author: 'Jules Verne',
      authorBio:
        'Jules Verne (1828–1905) was a French novelist regarded as a pioneer of science fiction. He wrote in 1889 about the year 2889, imagining a world of advanced technology and futuristic inventions.',
      theme: 'Technology and the future of humanity',
      summary: [
        "Francis Bennett, managing editor of the Earth Herald, the world's largest newspaper, wakes in a bad temper because his wife has been in France for eight days. He switches on his phonotelephote and sees and speaks with her.",
        "He is dressed by a mechanized dressing room, has lunch delivered through pneumatic tubes while talking to his wife by phonotelephote, reads phototelegrams from Mercury, Venus and Mars, and travels in an aero-car. He visits his accumulator works at Niagara, sells or hires out energy, and returns to Centropolis.",
        "Bennett hears proposals from inventors, including one who wants to turn the moon round, and another who wants to move a whole city to the seaside. He relaxes by listening to a Central Concert, speaks to his wife again and prepares for bed. Verne imagines a world where technology has transformed work, travel, communication and daily life.",
      ],
      characters: [
        { name: 'Francis Bennett', role: 'Managing editor of the Earth Herald', traits: 'Powerful, restless, curious, practical' },
        { name: 'Edith Bennett', role: 'His wife', traits: 'Affectionate, modern, travels by tube' },
        { name: 'Cash and Corley', role: 'Astronomical reporters', traits: 'Exact, ambitious, observant' },
      ],
      shortQuestions: [
        { q: 'Why did Francis Bennett wake up with a bad temper?', a: 'He had been feeling lonely because his wife had been in France for eight days.' },
        { q: 'What was a mechanized dressing room?', a: 'It was a room where a machine washed, shaved, dressed and buttoned Bennett from top to toe in about two minutes, without the help of a valet.' },
        { q: 'How was food served to him?', a: 'Food was delivered to his dining room through pneumatic tubes from a central supply company.' },
        { q: 'How did Bennett travel?', a: 'He travelled in an aero-car that flew at about four hundred miles an hour. His wife used submarine tubes to travel between Paris and Centropolis.' },
      ],
      paragraphQuestions: [
        {
          q: 'Give three instances from the story that show how mechanization had changed life in 2889.',
          a: 'First, Bennett\'s mechanized dressing room washed, shaved, dressed and buttoned him in two minutes without a valet. Second, his lunch was delivered through pneumatic tubes from a central food-supply society, and he could talk to his wife face-to-face on a phonotelephote while eating. Third, news was gathered by phototelegrams and spoken or shown to subscribers, and reporters could communicate with other planets. Travel was by aero-car or submarine tube, and advertisements were projected onto clouds. These details show a world in which machines had taken over almost every daily task.',
        },
        {
          q: 'How does the story reflect Jules Verne\'s vision of the future?',
          a: 'Jules Verne wrote the story in 1889, imagining the world a thousand years later. He predicted technologies that resemble modern inventions: video calls, voice-controlled homes, automated delivery, high-speed transport and global communication. He also imagined a media world dominated by a huge newspaper and non-stop information. Some of his ideas, such as turning the moon round or moving a whole city, remain fantastical. The story thus combines remarkable foresight with playful speculation. It shows both the excitement and the excess of a technological future.',
        },
      ],
    },
    grammar: [
      {
        title: 'Abbreviations, Acronyms and Contractions',
        concepts: ['Abbreviations are shortened forms of words', 'Acronyms are initials that form a new word', 'Contractions combine words with an apostrophe'],
        examples: [
          { sentence: 'Dr., Prof., etc., km', note: 'Common abbreviations' },
          { sentence: 'radar, scuba, UNESCO', note: 'Acronyms pronounced as words' },
          { sentence: "I'm, we're, can't, didn't", note: 'Contractions in everyday speech and informal writing' },
        ],
      },
      {
        title: 'Pronouns',
        concepts: ['Personal pronouns: I, you, he, she, it, we, they', 'Possessive and reflexive pronouns', 'Relative and demonstrative pronouns'],
        examples: [
          { sentence: 'Whom did you meet at the station?', note: '"Whom" is the object form' },
          { sentence: 'This is the book that I wanted.', note: '"that" is a relative pronoun' },
        ],
      },
      {
        title: 'Reported Speech',
        concepts: ['Direct speech uses quotation marks', 'Reported speech changes tense, pronouns and time words', 'Questions, commands and requests in reported speech'],
        examples: [
          { sentence: '"Did you go to Coakers Walk?" Suganthi said.', note: 'Reported: Suganthi asked whether I had gone to Coakers Walk.' },
          { sentence: 'He said, "I am tired."', note: 'Reported: He said that he was tired.' },
        ],
      },
    ],
  },
  {
    id: 6,
    theme: 'Patriotism & Humanity',
    tagline: 'One earth, one family, one mother tongue',
    month: 'November',
    accent: '#8A6D5B',
    prose: {
      title: 'The Last Lesson',
      author: 'Alphonse Daudet',
      authorBio:
        'Alphonse Daudet (1840–1897) was a French novelist and short-story writer. "The Last Lesson" is set during the Franco-Prussian War and reflects his concern for national identity and language.',
      theme: 'Love for one\'s mother tongue, regret and patriotism',
      summary: [
        "Franz starts for school very late and is afraid of being scolded by his teacher, M. Hamel, who has said he will question the class on participles. Franz is tempted to skip school because the day is warm and bright, but he resists.",
        "At the town hall he sees a crowd around the bulletin board. At school everything is unusually quiet. M. Hamel wears his finest Sunday clothes, and the village elders sit at the back. He announces that an order has come from Berlin: only German will be taught in Alsace and Lorraine. This is the last French lesson.",
        "Franz is shocked and ashamed for not having learned his language. M. Hamel says that a language is the key to a people's freedom and blames parents, teachers and pupils for neglecting it. At the end, he writes 'Vive La France!' on the blackboard and dismisses the class with a gesture.",
      ],
      characters: [
        { name: 'Franz', role: 'Student and narrator', traits: 'Careless at first, then ashamed and attentive' },
        { name: 'M. Hamel', role: 'French teacher', traits: 'Strict, patriotic, dignified, sorrowful' },
        { name: 'The villagers', role: 'Elders and listeners', traits: 'Repentant, respectful, patriotic' },
      ],
      keyPoints: [
        'The story is set in Alsace during the Franco-Prussian War.',
        'The order from Berlin replaces French with German in schools.',
        'Franz\'s late arrival and fear of participles contrast with the great loss he is about to face.',
        'M. Hamel\'s Sunday clothes and the silent class show the solemnity of the last lesson.',
        'The story stresses the value of one\'s mother tongue and national identity.',
      ],
      glossary: [
        { word: 'chirping', meaning: 'making short, sharp, high-pitched sounds' },
        { word: 'dread', meaning: 'great fear' },
        { word: 'participles', meaning: 'verb forms used as adjectives or in perfect tenses' },
        { word: 'bulletin-board', meaning: 'a board for public notices' },
        { word: 'Alsatians', meaning: 'people of Alsace, a region of France' },
        { word: 'solemn', meaning: 'serious and dignified' },
        { word: 'Vive La France!', meaning: 'Long live France!' },
      ],
      shortQuestions: [
        { q: 'Why was Franz late for school and afraid?', a: 'He was late because he had waited for the weather to clear and had been tempted by the warm, bright day and the birds. He was afraid because M. Hamel had said he would question them on participles, and Franz did not know the first word about them.' },
        { q: 'What was the news on the bulletin board?', a: 'The bulletin board carried the order from Berlin that only German would be taught in the schools of Alsace and Lorraine.' },
        { q: 'Why was the school unusually quiet?', a: 'It was the last French lesson. The villagers had come to attend it, and everyone was silent and serious, as if in mourning for the language they were losing.' },
        { q: 'Why did M. Hamel wear his finest Sunday clothes?', a: 'He wore his Sunday clothes to show respect for the last French lesson and to mark the solemnity of the occasion, as if attending a ceremony.' },
      ],
      paragraphQuestions: [
        {
          q: 'How does Franz\'s attitude change during the story?',
          a: 'At first Franz is careless and reluctant. He is late, has not learned his participles and is tempted to run away. When he hears the order from Berlin and sees the silent class and the villagers, he is shocked. He realises with shame that he has neglected his own language. He listens attentively as M. Hamel teaches the lesson, feeling that the grammar has never been so easy or so precious. He understands that the French language is a key to freedom and that his teacher is writing his last lesson. His regret and new love for his mother tongue show his growth.',
        },
        {
          q: 'What message does M. Hamel give to the class on the last day?',
          a: 'M. Hamel tells the class that the French language is the most beautiful and logical language in the world and that they must guard it. He says that when a people are enslaved, as long as they hold fast to their language, it is as if they held the key to their prison. He also blames himself and the parents for not insisting that the children learn well. He urges them to value what they have before it is taken away. His final act is to write "Vive La France!" on the blackboard.',
        },
        {
          q: 'What is the significance of the title "The Last Lesson"?',
          a: 'The title refers to the final French lesson taught by M. Hamel before the German order takes effect. It is also a lesson about love for one\'s mother tongue, the pain of losing one\'s language and the importance of learning while one can. For Franz, it becomes a lesson in regret and self-respect. For the villagers, it is a lesson in repentance. The title therefore carries both literal and deeper meanings.',
        },
      ],
    },
    poem: {
      title: 'No Men Are Foreign',
      poet: 'James Falconer Kirkup',
      poetBio:
        'James Falconer Kirkup (1918–2009) was an English poet, translator and travel writer. He wrote more than thirty books, including poetry, novels, plays and autobiographies. He spent many years in Japan and wrote against war and prejudice.',
      theme: 'The unity of all human beings and the futility of war',
      summary: [
        'The poet reminds us that no men are strange and no countries foreign. Beneath all uniforms, a single body breathes like ours, and the earth we walk on is the same earth in which we all shall lie.',
        'People everywhere see the same sun and share air and water; they are fed by peaceful harvests and starved by war\'s long winter. Their hands and eyes are like ours, and their strength can be won by love.',
        'Whenever we are told to hate our brothers, we harm ourselves and dispossess, betray and condemn our own humanity. War defiles the human earth and outrages the innocent air. Therefore, we must remember: no men are foreign and no countries strange.',
      ],
      stanzas: [
        {
          label: 'Stanza 1',
          lines: [
            'Remember, no men are strange, no countries foreign',
            'Beneath all uniforms, a single body breathes',
            'Like ours: the land our brothers walk upon',
            'Is earth like this, in which we all shall lie.',
          ],
        },
        {
          label: 'Stanza 2',
          lines: [
            'They, too, aware of sun and air and water,',
            "Are fed by peaceful harvests, by war's long winter starv'd.",
            'Their hands are ours, and in their lines we read',
            'A labour not different from our own.',
          ],
        },
        {
          label: 'Stanza 3',
          lines: [
            'Remember they have eyes like ours that wake',
            'Or sleep, and strength that can be won',
            'By love. In every land is common life',
            'That all can recognise and understand.',
          ],
        },
        {
          label: 'Stanza 4',
          lines: [
            'Let us remember, whenever we are told',
            'To hate our brothers, it is ourselves',
            'That we shall dispossess, betray, condemn.',
            'Remember, we who take arms against each other',
          ],
        },
        {
          label: 'Stanza 5',
          lines: [
            'It is the human earth that we defile.',
            'Our hells of fire and dust outrage the innocence',
            'Of air that is everywhere our own,',
            'Remember, no men are foreign, and no countries strange.',
          ],
        },
      ],
      figures: [
        { line: "by war's long winter starv'd", device: 'Transferred epithet', explanation: 'The epithet "starv\'d" describes people who starve in war, but it is placed beside "winter".' },
        { line: 'Beneath all uniforms, a single body breathes', device: 'Metaphor / synecdoche', explanation: 'The uniform stands for the soldier and for national differences; a single body stands for shared humanity.' },
        { line: 'It is the human earth that we defile', device: 'Metaphor / personification', explanation: 'The earth is imagined as a sacred human space that war pollutes.' },
        { line: 'Our hells of fire and dust', device: 'Metaphor', explanation: 'The fire and dust of war are compared to hell.' },
        { line: 'Remember, no men are foreign, and no countries strange', device: 'Repetition', explanation: 'The line, repeated with a reversal of word order, emphasises the poem\'s central message.' },
      ],
      memoriter: true,
      shortQuestions: [
        { q: 'What is found beneath all uniforms?', a: 'Beneath all uniforms breathes a single body like ours, showing that all human beings share the same physical nature.' },
        { q: 'What is common for all people everywhere?', a: 'All people are aware of the sun, air and water. They are fed by peaceful harvests and share the same earth, hands, eyes and capacity for love.' },
        { q: 'What happens when we hate our brothers?', a: 'We dispossess, betray and condemn ourselves, because all human beings are one. Taking arms against others means harming our own humanity.' },
        { q: 'What does the poet mean by "no men are foreign"?', a: 'He means that all people belong to one human family. Differences of country, colour, language or uniform are superficial; beneath them, we are the same.' },
      ],
      paragraphQuestions: [
        {
          q: 'What is the central theme of the poem "No Men Are Foreign"?',
          a: 'The central theme is the unity and brotherhood of all human beings. The poet argues that no person is a foreigner and no country is strange, because all people share the same body, earth, sun, air and water. They work with hands like ours, see with eyes like ours and can be won by love. War and hatred are therefore unnatural, for they harm the very human family to which we belong. When we hate others, we betray ourselves and defile the earth. The poem appeals for peace, understanding and love across nations.',
        },
        {
          q: 'Why is the poem relevant today?',
          a: 'The poem is highly relevant today because the world is still divided by wars, terrorism, racism and narrow nationalism. People continue to hate others in the name of country, religion or power, ignoring their shared humanity. Kirkup reminds us that war destroys the innocent and pollutes the earth we all share. In a globalised world where information and ideas cross borders instantly, the poem\'s call to remember that no man is foreign is more important than ever. It teaches tolerance, empathy and respect for all human beings.',
        },
      ],
    },
    supplementary: {
      title: 'The Little Hero of Holland',
      author: 'Mary Mapes Dodge (adapted)',
      authorBio:
        'Mary Mapes Dodge (1831–1905) was an American children\'s author and editor, best known for the novel "Hans Brinker". This story, adapted from the Blaisdell readers, tells of a Dutch boy\'s courage in saving his country from a flood.',
      theme: 'Courage, duty and selfless service',
      summary: [
        'Peter, a Dutch boy, lives in a country partly below sea level, protected by walls called dikes. One day his mother sends him to take cakes to his blind friend, and he returns home as evening falls.',
        'Hearing water trickling, Peter finds a small hole in the dike. If the water enlarges the hole, the whole country could be flooded. He plugs the hole with his finger and stays there all night, cold and frightened, determined to keep the water back.',
        'The next morning a man going to work finds Peter clinging to the dike. The alarm is raised, people come with shovels, and the hole is repaired. Peter is carried home, and the town never forgets the brave little hero of Holland.',
      ],
      characters: [
        { name: 'Peter', role: 'Dutch boy', traits: 'Brave, responsible, selfless, persistent' },
        { name: 'Peter\'s mother', role: 'Mother', traits: 'Caring, concerned for his safety' },
        { name: 'Peter\'s father', role: 'Dike worker', traits: 'Hardworking, aware of the danger of the "angry waters"' },
      ],
      shortQuestions: [
        { q: 'What are the little children of Holland aware of?', a: 'They are aware that the dikes hold back the sea and that even a small hole in a dike can let water in and flood the whole country.' },
        { q: 'What was the work assigned to Peter\'s father?', a: 'Peter\'s father worked on the dikes, keeping the walls strong to hold back the "angry waters".' },
        { q: 'Why did Peter\'s mother call him?', a: 'She called him to go across the dike and take cakes to his blind friend.' },
        { q: 'How did Peter spend the night at the dikes?', a: 'He kept his finger in the hole all night, cold and frightened, refusing to leave because he knew the water would break through if he did.' },
      ],
      paragraphQuestions: [
        {
          q: 'Narrate in your own words the circumstances that led Peter to be a brave little hero.',
          a: 'Peter was returning home after taking cakes to his blind friend when he heard the sound of water trickling. He saw a small hole in the dike, and he knew that any child in Holland would be frightened at the thought of a leak. If the water ran through, the hole would soon become larger and the whole country would be flooded. Peter threw away his flowers, climbed down the side of the dike and thrust his finger into the hole. He stayed there all night, trembling with cold and fear, but he refused to leave. In the morning, a man on his way to work found him and raised the alarm. The villagers repaired the hole, and Peter was carried home as a hero.',
        },
        {
          q: 'What qualities of Peter do we admire?',
          a: 'We admire Peter\'s courage, sense of duty and selflessness. He is only a boy, yet when he sees the leak he understands the danger to the whole country and acts at once. He stays all night in the cold, putting the safety of others above his own comfort. He is persistent and responsible, refusing to give up even though he is frightened. His brave act saves the town, and he becomes an example of how even a small person can make a big difference.',
        },
      ],
    },
    grammar: [
      {
        title: 'Subject–Verb Agreement',
        concepts: ['Two singular subjects joined by and take a plural verb', 'With as well as, the verb agrees with the first subject', 'Each, every, either, neither take a singular verb', 'Collective nouns and quantities considered as a whole take a singular verb'],
        examples: [
          { sentence: 'You and I love music.', note: 'Plural subject takes plural verb' },
          { sentence: 'Her cousins as well as she are hard working.', note: 'The verb agrees with "cousins"' },
          { sentence: 'Each of them is lovable.', note: '"Each" takes a singular verb' },
        ],
      },
      {
        title: 'Non-finites',
        concepts: ['Gerund: verb + ing used as a noun', 'Participle: verb form used as adjective or to form continuous/perfect tenses', 'Infinitive: to + verb'],
        examples: [
          { sentence: 'Children love playing in the rain.', note: '"playing" is a gerund, object of "love"' },
          { sentence: 'The crying child was comforted.', note: '"crying" is a participle modifying "child"' },
          { sentence: 'He wants to learn French.', note: '"to learn" is an infinitive' },
        ],
      },
      {
        title: 'Road Map and Notice Writing',
        concepts: ['Road maps show landmarks, turns and distances', 'Notice writing: name of institution, date, heading, body, signature', 'A notice is brief, formal and informative'],
        examples: [
          { sentence: 'Walk forward along Main Street and cross Smith Street at the zebra crossing.', note: 'Giving directions using landmarks' },
          { sentence: 'NOTICE — Inter-school Quiz Competition', note: 'A clear heading is essential in a notice' },
        ],
      },
    ],
  },
  {
    id: 7,
    theme: 'Investigations & Mystery',
    tagline: 'Looking closely, thinking clearly',
    month: 'December',
    accent: '#7C6C8A',
    prose: {
      title: 'The Dying Detective',
      author: 'Arthur Conan Doyle',
      authorBio:
        'Sir Arthur Ignatius Conan Doyle (1859–1930) was a British writer best known for his detective stories featuring Sherlock Holmes. He published "A Study in Scarlet" in 1887 and wrote four novels and many short stories about Holmes and Dr Watson.',
      theme: 'Intelligence, observation and justice',
      summary: [
        "Mrs Hudson, Sherlock Holmes's landlady, comes to Dr Watson and tells him that Holmes is dying. Holmes has refused to see a doctor for three days and has asked for Watson instead. Watson hurries to 221B Baker Street and finds Holmes gaunt, feverish and delirious.",
        "Holmes refuses Watson's medical help and sends him to fetch Culverton Smith, a planter and expert on tropical diseases, whose nephew Victor Savage had died of a similar illness. Watson brings Smith, hides as instructed, and hears Smith confess that he poisoned Holmes through a fake ivory box.",
        "Holmes then reveals that he is not dying: he had fasted for three days and used make-up to look ill. He had set a trap to make Smith confess to murdering Victor Savage. Smith is arrested, and Holmes asks Watson for food.",
      ],
      characters: [
        { name: 'Sherlock Holmes', role: 'Detective', traits: 'Brilliant, observant, theatrical, brave' },
        { name: 'Dr John Watson', role: 'Friend and narrator', traits: 'Loyal, honest, concerned' },
        { name: 'Culverton Smith', role: 'Murderer', traits: 'Clever, suspicious, cruel' },
        { name: 'Mrs Hudson', role: 'Landlady', traits: 'Caring, worried, loyal' },
      ],
      keyPoints: [
        'Holmes pretends to be dying to trap Culverton Smith.',
        'Watson is used as a witness and messenger without knowing the plan.',
        'Smith poisoned his nephew Victor Savage and then attempted to poison Holmes with an ivory box.',
        'Holmes\'s observation and acting force a confession.',
        'The story shows Holmes\'s detective method: observation, deduction and psychological insight.',
      ],
      glossary: [
        { word: 'gaunt', meaning: 'lean and haggard, especially because of suffering or hunger' },
        { word: 'twitched', meaning: 'gave short, sudden jerking movements' },
        { word: 'contagious', meaning: 'spreading from one person to another' },
        { word: 'delirious', meaning: 'in a disturbed state of mind with fever' },
        { word: 'frail', meaning: 'weak and delicate' },
        { word: 'scuffle', meaning: 'a short, confused fight' },
        { word: 'tongs', meaning: 'a tool with two arms for picking up objects' },
        { word: 'half-crown', meaning: 'an old British coin worth two shillings and sixpence' },
      ],
      shortQuestions: [
        { q: 'Why did Holmes refuse to let Watson examine him at first?', a: 'Holmes said he trusted no doctor and asked Watson to wait until his illness had become more advanced. His real reason was to keep Watson from discovering that he was not actually ill.' },
        { q: 'Who was Culverton Smith and why did Holmes want to see him?', a: 'Culverton Smith was a planter and an expert on tropical diseases. Holmes wanted him to come so that Smith would think he had succeeded in poisoning Holmes, and would confess.' },
        { q: 'How did Culverton Smith try to kill Holmes?', a: 'Smith had sent Holmes an ivory box containing a spring-loaded sharp point smeared with a deadly tropical poison. The wound gave Holmes an illness similar to the one that had killed Smith\'s nephew.' },
        { q: 'How did Holmes trap Smith?', a: 'Holmes pretended to be dying and asked for Smith. He refused Watson\'s help and hid him in the room. When Smith confessed to poisoning Holmes and to killing Victor Savage, Holmes called Watson out and had Smith arrested.' },
      ],
      paragraphQuestions: [
        {
          q: 'How did Holmes prove that he was not dying?',
          a: 'After Smith\'s confession, Holmes explained the trick. He had fasted for three days, which made him pale, weak and thin. He had used make-up to give himself a feverish flush and had acted delirious. He had refused Watson\'s help so that Watson would not discover the truth. He had also asked Watson to fetch Smith, knowing that Smith would believe his poison had worked. Once Smith had confessed and was arrested, Holmes admitted he was hungry and asked Watson for food.',
        },
        {
          q: 'Write a brief character sketch of Sherlock Holmes.',
          a: 'Sherlock Holmes is a brilliant detective with an extraordinary power of observation and deduction. He is highly intelligent, patient and theatrical. In this story he willingly endures hunger and danger to catch a murderer. He is also a master of psychology: he understands Smith\'s vanity and uses it to make him confess. Though he seems cold and rude to Watson, he trusts him completely. Holmes is observant, resourceful and committed to justice.',
        },
        {
          q: 'Why did Smith confess so readily to Holmes?',
          a: 'Smith believed that Holmes was dying and that he had successfully poisoned him. He was vain and proud of his method, and he wanted to gloat over his enemy. He also trusted that Holmes had no way to punish him. He did not know that Watson was hidden in the room listening. His own arrogance and cruelty made him confess openly.',
        },
      ],
    },
    poem: {
      title: 'The House on Elm Street',
      poet: 'Nadia Bush',
      poetBio:
        'Nadia Bush is a contemporary poet. This poem captures the eerie atmosphere of an abandoned house and the way fear and rumour feed the human imagination.',
      theme: 'Mystery, fear and the unknown',
      summary: [
        'The speaker describes a mysterious house that sits alone on Elm Street. No one knows what happened there. Inside it seems spacious yet bare to the bone. At night the house seems alive, with flickering lights, tempting the speaker to go inside, though fear holds them back.',
        'Beside the house stands a tree that never grows leaves in any season. Rumours about the house keep spreading, and the house seems to fade every day. The speaker admits that the mystery of what happened inside will always remain.',
      ],
      stanzas: [
        {
          label: 'Stanza 1',
          lines: [
            'It sat alone.',
            'What happened there is still today unknown.',
            'It is a very mysterious place,',
            'And inside you can tell it has a ton of space,',
            'But at the same time it is bare to the bone.',
          ],
        },
        {
          label: 'Stanza 2',
          lines: [
            'At night the house seems to be alive,',
            'Lights flicker on and off.',
            'I am often tempted to go to the house,',
            'To just take a look and see what it is really about,',
            'But fear takes over me.',
          ],
        },
        {
          label: 'Stanza 3',
          lines: [
            'I drive past the house almost every day.',
            'The house seems to be a bit brighter',
            'On this warm summer day in May.',
            'It plays with your mind.',
            'To me I say, it is one of a kind.',
          ],
        },
        {
          label: 'Stanza 4',
          lines: [
            'Beside the house sits a tree.',
            'It never grows leaves,',
            'Not in the winter, spring, summer or fall.',
            'It just sits there, never getting small or ever growing tall,',
            'How could this be?',
          ],
        },
        {
          label: 'Stanza 5',
          lines: [
            'Rumors are constantly being made,',
            'And each day the house just begins to fade.',
            'What happened inside that house?',
            "I really don't know.",
            'I guess it will always be a mystery.',
          ],
        },
      ],
      figures: [
        { line: 'It sat alone.', device: 'Personification', explanation: 'The house is given the human ability to sit alone, creating a sense of loneliness and mystery.' },
        { line: 'bare to the bone', device: 'Idiom / imagery', explanation: 'The phrase suggests that the house is completely empty and stripped of warmth.' },
        { line: 'At night the house seems to be alive', device: 'Personification', explanation: 'The house is described as living, which makes the atmosphere eerie.' },
        { line: 'It plays with your mind.', device: 'Personification', explanation: 'The house is credited with the human action of playing with the speaker\'s thoughts.' },
        { line: 'Rumors are constantly being made', device: 'Alliteration', explanation: 'The repeated "r" sound reinforces the spread of gossip and mystery.' },
      ],
      memoriter: false,
      shortQuestions: [
        { q: 'What does the speaker know about the house on Elm Street?', a: 'The speaker knows that the house sits alone, looks bare inside yet spacious, seems alive at night with flickering lights, and is the subject of rumours. What happened inside it remains unknown.' },
        { q: 'Why does the speaker not go inside the house?', a: 'The speaker is tempted to go inside, but fear overcomes them.' },
        { q: 'What is strange about the tree beside the house?', a: 'The tree never grows leaves in any season. It neither grows tall nor becomes small, which adds to the mystery.' },
        { q: 'What is the mood of the poem?', a: 'The mood is mysterious, eerie and slightly fearful. The unknown and the unexplained create suspense.' },
      ],
      paragraphQuestions: [
        {
          q: 'Describe the house on Elm Street and the atmosphere around it.',
          a: 'The house on Elm Street is a lonely, mysterious place. It sits alone, and nobody knows what happened there. Inside it looks spacious yet bare to the bone. At night it seems to be alive, with lights that flicker on and off, and it seems to play with the speaker\'s mind. The speaker is tempted to enter but fear holds them back. Beside the house stands a tree that never grows leaves in any season. Rumours about the house keep spreading, and it seems to fade a little every day. The poem creates an eerie atmosphere of fear, curiosity and unanswered questions.',
        },
        {
          q: 'How does the poet create a sense of mystery in the poem?',
          a: 'The poet creates mystery through unanswered questions, personification and a haunting atmosphere. The house "sat alone" and seems "alive" at night; its lights flicker; it "plays with your mind". The tree beside it never grows leaves, which defies nature. Nobody knows what happened inside. The repeated questions and the speaker\'s fear keep the reader guessing. The poem ends without solving the mystery, which leaves a lasting sense of unease.',
        },
      ],
    },
    supplementary: {
      title: 'A Dilemma',
      author: 'Silas Weir Mitchell',
      authorBio:
        'Silas Weir Mitchell (1829–1914) was an American neurologist and writer. He is considered a pioneer of neurology and wrote novels and short stories with psychological insight. "A Dilemma" combines humour with the psychology of fear and greed.',
      theme: 'Greed, fear and the self-made trap',
      summary: [
        "Tom, a poor clerk, is sent for by his uncle Philip, a wealthy inventor and collector of precious stones. The uncle dies and leaves Tom his heir, but on condition that Tom pay for his funeral. Tom happily agrees, hoping for a fortune.",
        "At the trust company Tom finds an iron box and a letter. The letter says the box contains priceless rubies, diamonds and pearls, but is rigged with dynamite: if it is unlocked or shaken, it will explode. Tom spends all his savings on the funeral and becomes obsessed with opening the box safely.",
        "He consults experts, worries about burglars and earthquakes, and grows more and more fearful. Two years pass; he is rich in theory but poor in reality, and his fiancée breaks off the engagement. The box is never opened, and Tom hides it, changes his name and occupation, and lives in constant fear.",
      ],
      characters: [
        { name: 'Tom (the narrator)', role: 'Nephew and heir', traits: 'Poor, hopeful, later obsessed and fearful' },
        { name: 'Uncle Philip', role: 'Inventor and gem collector', traits: 'Clever, eccentric, malicious, possibly cruel' },
        { name: 'Professor Clinch and Dr Schaff', role: 'Experts', traits: 'Cautious, sceptical, unwilling to risk themselves' },
      ],
      shortQuestions: [
        { q: 'What did Uncle Philip do as soon as he bought a stone?', a: 'He carried the new stone in his pocket for a month, took it out now and then to look at it, and then added it to the collection in his safe at the trust company.' },
        { q: 'What did Uncle Philip bequeath to the narrator?', a: 'He left Tom his heir, including a collection of precious stones in an iron box at the trust company, but only on condition that Tom pay for his funeral.' },
        { q: 'What was the condition laid by the uncle to inherit his property?', a: 'Tom had to pay the cost of his uncle\'s burial. The uncle also warned him to read the letter on the box carefully and never to shake the box.' },
        { q: 'What did the letter in the box say?', a: 'The letter said that the box contained very fine rubies, diamonds and pearls, but it was arranged with dynamite to explode when the key was used to unlock it or if the box was shaken.' },
      ],
      paragraphQuestions: [
        {
          q: 'Describe briefly the contents of the letter written by Tom\'s uncle.',
          a: 'The uncle\'s letter told Tom that the iron box contained a large number of very fine pigeon-blood rubies, a fair lot of diamonds including a blue beauty, hundreds of pearls including a famous green pearl and a necklace of blue pearls. It also contained several other precious stones. However, the box was set with a mechanism that would explode if it was unlocked or shaken. The letter therefore offered Tom enormous wealth but warned that any attempt to take it could kill him. The uncle\'s malicious joke turned the inheritance into a trap of fear.',
        },
        {
          q: 'Explain the efforts taken by Tom to open the iron box. Did he succeed? Why?',
          a: 'Tom planned to explode the box from a safe distance using wires, but he gave up the idea because the explosion would scatter the rubies and leave him no richer. He consulted Professor Clinch, who said there was no safe method and refused to test the box himself. Dr Schaff also advised him to stop thinking about it. Tom considered hiring someone else but feared treachery. He hid the key, worried about burglars, earthquakes and vibrations, and even put the box on a down pillow. He advertised for ideas and received absurd schemes. He never opened the box because fear of the dynamite, and greed for the jewels, paralysed him.',
        },
      ],
    },
    grammar: [
      {
        title: 'Simple, Complex and Compound Sentences',
        concepts: ['Simple sentence: one finite verb and one independent clause', 'Compound sentence: two or more independent clauses joined by coordinating conjunctions', 'Complex sentence: one main clause and one or more subordinate clauses', 'Transformation without changing meaning'],
        examples: [
          { sentence: 'Ramu is very poor and he cannot buy a bicycle.', note: 'Compound sentence' },
          { sentence: 'On seeing the teacher, the children stood up.', note: 'Simple sentence with a participial phrase' },
          { sentence: 'As Varun is a voracious reader, he buys a lot of books.', note: 'Complex sentence with a subordinate clause of reason' },
        ],
      },
      {
        title: 'Letter of Enquiry',
        concepts: ['Formal letter asking for information', 'Clear subject line and polite tone', 'Sender\'s address, date, salutation, body, subscription'],
        examples: [
          { sentence: 'Subject: Enquiry about a newly launched broadband scheme – regarding.', note: 'States the purpose clearly' },
          { sentence: 'Yours faithfully,', note: 'Formal subscription when the recipient is not personally known' },
        ],
      },
      {
        title: 'Review and Pamphlet',
        concepts: ['Review presents a critical assessment of a book, film, play or event', 'Pamphlet is a small booklet giving information about a single subject', 'Both use attractive headings and short, clear text'],
        examples: [
          { sentence: 'Book Review: The Jungle Book', note: 'Includes title, author, summary and opinion' },
          { sentence: 'Pamphlet: Dengue Awareness — Causes, Symptoms, Prevention', note: 'Uses sections, slogans and pictures' },
        ],
      },
    ],
  },
];

export const UNITS_BY_ID = Object.fromEntries(UNITS.map((unit) => [unit.id, unit])) as Record<UnitNumber, UnitData>;

function flattenUnit(unit: UnitData): FlatQuestion[] {
  const out: FlatQuestion[] = [];
  const add = (section: 'prose' | 'poem' | 'supplementary', sectionTitle: string, marks: 2 | 5, items: { q: string; a: string }[]) => {
    items.forEach((item, index) => {
      out.push({
        id: `u${unit.id}-${section}-${marks}-${index + 1}`,
        unit: unit.id,
        section,
        marks,
        q: item.q,
        a: item.a,
        sectionTitle,
        unitTheme: unit.theme,
      });
    });
  };

  add('prose', unit.prose.title, 2, unit.prose.shortQuestions);
  add('prose', unit.prose.title, 5, unit.prose.paragraphQuestions);
  add('poem', unit.poem.title, 2, unit.poem.shortQuestions);
  add('poem', unit.poem.title, 5, unit.poem.paragraphQuestions);
  add('supplementary', unit.supplementary.title, 2, unit.supplementary.shortQuestions);
  add('supplementary', unit.supplementary.title, 5, unit.supplementary.paragraphQuestions);
  return out;
}

export const ALL_QUESTIONS: FlatQuestion[] = UNITS.flatMap(flattenUnit);

export function getQuestionById(id: string) {
  return ALL_QUESTIONS.find((question) => question.id === id);
}

export const MEMORITER_POEMS = UNITS.filter((unit) => unit.poem.memoriter);
