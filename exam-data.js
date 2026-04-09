window.EXAM_DATA = {
  meta: { testNumber: 16 },

  r1: {
    segs: [
      "Scientists have long been fascinated by the deep ocean, a realm that covers more than half of Earth's surface yet remains largely unexplored.",
      " submarines ",
      " enabled ",
      " to ",
      " extraordinary ",
      " living far below the reach of sunlight. ",
      " organisms ",
      " in ",
      " darkness, ",
      " on ",
      " released by hydrothermal vents on the ocean floor.",
      " These discoveries remind us how much of our own planet remains a mystery. Further research into deep-sea environments may unlock new insights in medicine, biology, and climate science."
    ],
    blanks: [
      { prefix: "Mod",  suffix: "ern",   ans: "modern"      },
      { prefix: "ha",   suffix: "ve",    ans: "have"        },
      { prefix: "resear", suffix: "chers", ans: "researchers" },
      { prefix: "docu", suffix: "ment",  ans: "document"    },
      { prefix: "crea", suffix: "tures", ans: "creatures"   },
      { prefix: "str",  suffix: "ange",  ans: "strange"     },
      { prefix: "thr",  suffix: "ive",   ans: "thrive"      },
      { prefix: "comp", suffix: "lete",  ans: "complete"    },
      { prefix: "fee",  suffix: "ding",  ans: "feeding"     },
      { prefix: "mine", suffix: "rals",  ans: "minerals"    }
    ]
  },

  r2: {
    texts: [
      {
        title: "Author Talk at Riverside Library",
        tag: "Email",
        content: "Dear Library Members, We are delighted to invite you to an exclusive author talk featuring bestselling writer Clara Hammond this Saturday, March 22nd, at 3:00 PM. Clara will discuss her latest novel, The Quiet Harbor, and take questions from the audience. Light refreshments will be served. Signed copies of her books will be available for purchase after the event. As seating is limited, we encourage you to confirm your attendance by Thursday. Please reply to this email or visit our front desk. We look forward to seeing you. — The Riverside Library Team",
        qi: [0, 1, 2]
      },
      {
        title: "Green Bowl Café — Today's Selections",
        tag: "Menu",
        content: "Starters: Garden Soup (V) $5 | Avocado Toast $7. Mains: Grilled Chicken Bowl $13 | Mushroom Risotto (V) $12 | Soba Noodle Salad (V) $11. Desserts: Matcha Panna Cotta $6 | Seasonal Fruit Crumble $5. (V) = Vegan-friendly. Note: Today's specials use locally sourced ingredients. Menu items are subject to change based on seasonal availability. Allergen info available upon request. No modifications to dishes during peak hours (12–2 PM).",
        qi: [3, 4, 5]
      },
      {
        title: "Hidden Gem in Kyoto",
        tag: "Social Media Post",
        content: "@journeywithjulia Just discovered the most underrated spot in Kyoto — Fushimi Momoyama Castle! Unlike the tourist-packed Fushimi Inari just minutes away, this castle is almost always quiet. Breathtaking views, centuries of history, and zero waiting in line. If you're planning a Kyoto trip, skip the crowds and head here first thing in the morning for the best light. Pro tip: The surrounding neighborhoods have amazing local food stalls that most tourists never find. Drop a comment if you're adding this to your itinerary! #Kyoto #HiddenGems #TravelJapan",
        qi: [6, 7, 8]
      },
      {
        title: "Community Pool Schedule Update",
        tag: "Announcement",
        content: "GREENFIELD RECREATION CENTER — IMPORTANT NOTICE. Effective Monday, April 14th, the community pool will operate under a revised schedule. Morning lap swimming (6–8 AM) is now open to all residents, not just members. Public recreational sessions will run from 10 AM to 6 PM daily. The heated pool will be closed for maintenance every Tuesday from 8–10 AM. Please note that children under 12 must be accompanied by an adult at all times. Towel rental is available at the front desk for $2. We apologize for any inconvenience caused by these changes.",
        qi: [9, 10, 11]
      },
      {
        title: "City Plans to Replace Traffic Lights with Smart Signals",
        tag: "News Article",
        content: "The city of Harborview has announced plans to gradually replace traditional traffic lights with AI-powered smart signals over the next three years. The new system uses real-time traffic data to dynamically adjust signal timing, potentially reducing average commute times by up to 20%, according to city planners. The pilot program, launching in the downtown district this summer, will monitor results before a citywide rollout. Residents have expressed mixed reactions. While most welcome the efficiency improvements, some critics argue that the city should prioritize fixing potholes and improving public transit before investing in new technology. The project is estimated to cost $14 million.",
        qi: [12, 13, 14]
      }
    ],
    qs: [
      {
        q: "What is the primary purpose of this email?",
        opts: [
          "To request members to purchase books before the event",
          "To inform library members about a scheduled author event",
          "To announce a temporary change in library operating hours",
          "To promote a new library membership benefit program"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about Riverside Library based on this email?",
        opts: [
          "The library sells books exclusively by local authors",
          "It is likely a small private institution with very limited resources",
          "The library values community engagement beyond traditional book lending",
          "The library charges admission fees for all special events"
        ],
        ans: 2
      },
      {
        q: "What does asking members to confirm attendance by Thursday most likely imply?",
        opts: [
          "The library needs advance notice to arrange space and resources properly",
          "The event will be cancelled if fewer than ten people respond",
          "The author requires a complete guest list before agreeing to speak",
          "Only confirmed guests will be eligible to purchase signed books"
        ],
        ans: 0
      },
      {
        q: "What is the main purpose of this menu?",
        opts: [
          "To advertise the café's commitment to environmental sustainability",
          "To help customers understand and choose from available food offerings",
          "To announce a limited-time grand opening promotion",
          "To explain the café's ingredient sourcing partnerships"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about Green Bowl Café from the menu?",
        opts: [
          "It only serves food during the lunch rush hours",
          "It charges higher prices specifically for vegan options",
          "It is likely to appeal to customers with different dietary needs",
          "It imports most of its ingredients from outside the country"
        ],
        ans: 2
      },
      {
        q: "What does 'Menu items are subject to change based on seasonal availability' most likely suggest?",
        opts: [
          "The café relies on fresh, seasonal ingredients that may not always be in stock",
          "The café frequently adjusts its prices without advance notice",
          "Customers may request off-menu dishes at any time of year",
          "The entire menu is replaced with completely new items every season"
        ],
        ans: 0
      },
      {
        q: "What is the main purpose of this social media post?",
        opts: [
          "To compare the historical significance of two Kyoto landmarks",
          "To recommend a lesser-known destination to followers",
          "To provide a detailed historical overview of a Japanese castle",
          "To advertise a local food tour service in Kyoto"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about the author's general approach to travel?",
        opts: [
          "The author prefers well-known destinations backed by strong online reviews",
          "The author avoids traveling to Japan during the peak tourist season",
          "The author values unique, uncrowded experiences over popular attractions",
          "The author works professionally as a travel guide based in Japan"
        ],
        ans: 2
      },
      {
        q: "What does the author most likely mean by 'head here first thing in the morning for the best light'?",
        opts: [
          "The castle's interior rooms are better illuminated during morning hours",
          "Morning offers ideal natural lighting conditions for photography",
          "The castle's history is easier to appreciate in the quiet early hours",
          "The nearby food stalls only open during the early morning"
        ],
        ans: 1
      },
      {
        q: "What is the main purpose of this announcement?",
        opts: [
          "To promote a new membership program at the recreation center",
          "To inform residents about updated community pool operating hours",
          "To explain the reasons for recent pool maintenance problems",
          "To advertise reduced pricing for recreational swimming sessions"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about the previous pool schedule from this announcement?",
        opts: [
          "Morning lap swimming was previously restricted to paying members only",
          "The pool previously had no dedicated lap swimming hours at all",
          "Children under 12 were previously permitted to swim without supervision",
          "The pool previously operated with no scheduled maintenance closures"
        ],
        ans: 0
      },
      {
        q: "What does the phrase 'We apologize for any inconvenience' most likely imply?",
        opts: [
          "The recreation center expects widespread complaints about price increases",
          "Some residents may find the revised schedule less convenient than before",
          "The maintenance work will noticeably reduce the pool's water quality",
          "The new hours will make it harder for children to access the pool"
        ],
        ans: 1
      },
      {
        q: "What is the primary purpose of this news article?",
        opts: [
          "To argue that the city is wasting funds on unnecessary technology",
          "To compare traffic management systems used in different cities",
          "To report on a new infrastructure initiative planned by the city",
          "To investigate why traffic congestion in Harborview has recently worsened"
        ],
        ans: 2
      },
      {
        q: "What can be inferred about the city's approach to this project?",
        opts: [
          "City officials are confident the system will succeed without any prior testing",
          "The city plans to test the technology in one area before expanding it citywide",
          "The project has already received full approval from all residents",
          "The city intends to replace all traffic lights within the first year"
        ],
        ans: 1
      },
      {
        q: "What does the phrase 'mixed reactions' most likely reveal about residents?",
        opts: [
          "Most residents are entirely unaware of the city's infrastructure plans",
          "Residents generally distrust any technology introduced by the city",
          "The project reflects a broader disagreement about how public funds should be spent",
          "Residents are primarily concerned about construction disruptions in the near term"
        ],
        ans: 2
      }
    ]
  },

  r3: {
    passages: [
      {
        title: "The Columbian Exchange: Connecting Two Worlds",
        sub: "History",
        qi: [0, 1, 2, 3, 4],
        content: "When Christopher Columbus arrived in the Americas in 1492, he set in motion one of the most consequential biological and cultural transfers in human history, now known as the Columbian Exchange. This was not simply a trade of goods but a sweeping reorganization of plants, animals, diseases, and peoples between the Eastern and Western Hemispheres.\n\nFoods native to the Americas — including potatoes, tomatoes, maize, and cacao — gradually transformed diets across Europe, Africa, and Asia. The potato alone is credited by historians with fueling population growth in Ireland and parts of northern Europe, where it became a dietary staple. In return, Europeans introduced wheat, sugarcane, and livestock such as horses and cattle to the Americas, fundamentally reshaping indigenous agricultural practices.\n\nThe exchange, however, was far from equal. European diseases such as smallpox and measles, to which indigenous populations had no prior immunity, devastated communities across the Americas. Some estimates suggest that up to 90 percent of certain indigenous populations perished within a century of contact, a catastrophe with no parallel in recorded history.\n\nThe Columbian Exchange thus illustrates how seemingly isolated worlds, once connected, can experience irreversible transformation — a lesson that carries implications well beyond the fifteenth century."
      },
      {
        title: "Underground Networks: How Forests Communicate",
        sub: "Life Sciences",
        qi: [5, 6, 7, 8, 9],
        content: "Beneath the forest floor lies an invisible infrastructure as complex as any city network. Tree roots form partnerships with fungi in a relationship called mycorrhiza, from the Greek words for fungus and root. In this arrangement, fungi extend their thread-like structures, called hyphae, far beyond the reach of tree roots, dramatically increasing the tree's ability to absorb water and minerals. In return, the tree provides the fungi with sugars produced through photosynthesis.\n\nWhat makes this system remarkable is not just the exchange between individual partners but the way it connects entire forests. Multiple trees can be linked through a shared fungal network, sometimes called the 'wood wide web.' Through these connections, trees have been observed to share nutrients with neighboring trees, particularly with seedlings growing in low-light conditions where photosynthesis is limited.\n\nResearch suggests that larger, older trees — sometimes called 'mother trees' — play a disproportionately large role in supporting younger trees through these networks. When a mother tree is removed, seedlings in the surrounding area often show reduced growth rates, suggesting a dependency relationship. This discovery has had practical implications for forestry management, as clear-cutting large areas may disrupt these networks and slow forest recovery far more than previously understood."
      },
      {
        title: "The Power of Social Norms: Why People Conform",
        sub: "Social Sciences",
        qi: [10, 11, 12, 13, 14],
        content: "Conformity — the tendency to align one's behavior and beliefs with those of a group — is among the most extensively studied phenomena in social psychology. Classic experiments by Solomon Asch in the 1950s demonstrated that individuals often give clearly incorrect answers to simple questions when surrounded by others giving the same wrong response. Asch's findings suggested that social pressure could override even straightforward perceptual judgment.\n\nResearchers distinguish between two primary drivers of conformity. Informational conformity occurs when individuals look to others for cues about how to behave in uncertain situations, assuming the group possesses information they lack. Normative conformity, by contrast, is driven not by a desire for accuracy but by the need for social acceptance; individuals comply to avoid rejection or ridicule, even when privately disagreeing.\n\nThe implications extend beyond laboratory settings. Marketing campaigns routinely exploit normative conformity through messages like 'four out of five people choose...' to encourage adoption. Public health campaigns have similarly used social norms to promote behaviors such as vaccination or energy conservation.\n\nHowever, conformity is not absolute. Research shows that even a single dissenting voice in a group significantly reduces conformity rates among others, a finding that underscores the importance of minority voices in preventing groupthink. Understanding why people conform — and when they do not — remains central to fields ranging from organizational behavior to political science."
      }
    ],
    qs: [
      {
        q: "What is the main idea of this passage?",
        opts: [
          "The Columbian Exchange was primarily a beneficial trade agreement between Europe and the Americas",
          "The Columbian Exchange triggered a sweeping and deeply unequal transformation across newly connected worlds",
          "Christopher Columbus was motivated mainly by a desire to exchange food crops with indigenous peoples",
          "The Columbian Exchange was largely limited to the transfer of agricultural products between continents"
        ],
        ans: 1
      },
      {
        q: "The word 'staple' in the second paragraph most nearly means:",
        opts: [
          "A crop grown in large quantities specifically for export to foreign markets",
          "A dish considered a luxury item in wealthy European households",
          "A food that forms a basic and essential part of a regular diet",
          "An ingredient that requires special preparation before it can be consumed"
        ],
        ans: 2
      },
      {
        q: "What can be inferred about indigenous populations in the Americas before European contact?",
        opts: [
          "They had developed immunity to most infectious diseases through earlier epidemics",
          "They had no prior exposure to the diseases that arriving Europeans carried with them",
          "They had willingly exchanged medical knowledge with traders from other continents",
          "They had already established trade networks that included goods of European origin"
        ],
        ans: 1
      },
      {
        q: "Why does the author open the third paragraph with 'The exchange, however, was far from equal'?",
        opts: [
          "To introduce a counterargument against historians who view the exchange as entirely positive",
          "To signal a shift in focus toward the catastrophic consequences that followed European contact",
          "To compare the specific economic benefits received by Europe versus those received by the Americas",
          "To suggest that Columbus had deliberately planned to cause harm to indigenous communities"
        ],
        ans: 1
      },
      {
        q: "What does the final sentence of the passage most likely suggest?",
        opts: [
          "The Columbian Exchange is best understood as an example of successful and cooperative global exchange",
          "The consequences of connecting previously isolated worlds are, in the long run, always beneficial",
          "The patterns of transformation seen in the Columbian Exchange offer lessons that remain broadly relevant today",
          "The fifteenth century was uniquely vulnerable to disruptions caused by cross-cultural global contact"
        ],
        ans: 2
      },
      {
        q: "What is the primary purpose of this passage?",
        opts: [
          "To argue that forests should be fully protected from all human activity",
          "To explain how tree-fungal partnerships form and support entire forest ecosystems",
          "To describe how different species of fungi compete for resources in forests",
          "To investigate why seedlings frequently fail to thrive in dense, shaded forests"
        ],
        ans: 1
      },
      {
        q: "As used in the passage, 'disproportionately' most closely means:",
        opts: [
          "At a rate that is expected and directly proportional to physical size",
          "At a level much greater than one's size or number alone would suggest",
          "In a way that causes measurable harm to surrounding vegetation over time",
          "Distributed equally and evenly across every part of the forest floor"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about seedlings growing in low-light conditions?",
        opts: [
          "They are entirely incapable of absorbing any nutrients from the soil",
          "They tend to grow faster than seedlings located in areas with full sunlight",
          "They may depend on nutrients shared through fungal networks in order to survive",
          "They form their own independent fungal partnerships earlier than mature trees"
        ],
        ans: 2
      },
      {
        q: "Why does the author place the term 'wood wide web' in quotation marks?",
        opts: [
          "To signal it is an informal, metaphorical label rather than a formal scientific term",
          "To indicate that scientists still fundamentally disagree about whether the network exists",
          "To emphasize that the fungal network functions in exactly the same way as the internet",
          "To clarify that the term was invented by the specific researchers cited in the passage"
        ],
        ans: 0
      },
      {
        q: "What does the research on mother trees most likely imply for forestry management practices?",
        opts: [
          "Forest managers should concentrate protection efforts solely on the oldest trees present",
          "The selective removal of individual trees has no measurable effect on surrounding vegetation",
          "Removing large sections of forest may cause broader ecological damage than previously assumed",
          "Mother trees actively prevent young seedlings from gaining access to the shared fungal network"
        ],
        ans: 2
      },
      {
        q: "What is the main argument of this passage?",
        opts: [
          "Solomon Asch proved conclusively that most people cannot make correct judgments under pressure",
          "Conformity is a harmful social behavior that marketing companies routinely exploit for profit",
          "Conformity is a complex, multi-driver behavior with significant real-world applications and implications",
          "Social norms are tools primarily used by governments to regulate and control public behavior"
        ],
        ans: 2
      },
      {
        q: "As used in the passage, 'normative' most nearly means:",
        opts: [
          "Related to the analysis of numerical data and statistical patterns",
          "Driven by the desire to meet social expectations and gain acceptance from others",
          "Motivated by the need to obtain accurate information from a reliable source",
          "Occurring naturally in social groups without any external pressure or influence"
        ],
        ans: 1
      },
      {
        q: "What can be inferred about why people engage in normative conformity?",
        opts: [
          "They sincerely believe the group's opinion is more accurate than their own",
          "They have been directly instructed by an authority figure to agree with the majority",
          "They prioritize maintaining social belonging over openly expressing their personal views",
          "They are entirely unaware that their behavior is being shaped by group pressure"
        ],
        ans: 2
      },
      {
        q: "Why does the author reference marketing campaigns in the third paragraph?",
        opts: [
          "To criticize companies that deliberately manipulate consumers through deceptive advertising",
          "To demonstrate that conformity produces measurable financial returns for businesses",
          "To provide real-world examples of how conformity principles operate outside the laboratory",
          "To draw a contrast between consumer psychology and experimental social science findings"
        ],
        ans: 2
      },
      {
        q: "What does the research finding about dissenting voices suggest about group dynamics?",
        opts: [
          "Every group naturally produces at least one individual willing to challenge the majority",
          "A single person who openly disagrees can meaningfully reduce pressure to conform among others",
          "Conformity rates actually increase significantly when only one person in a group disagrees",
          "The positive effect of minority voices applies only in controlled laboratory settings"
        ],
        ans: 1
      }
    ]
  },

  w1: [
    {
      ctx: "How do you usually start your day?",
      words: ["morning", "up", "I", "six", "every", "at", "wake"],
      ans: "I wake up at six every morning."
    },
    {
      ctx: "What is most important when giving a presentation?",
      words: ["confidence", "and", "clearly", "with", "Speak"],
      ans: "Speak clearly and with confidence."
    },
    {
      ctx: "How do you handle a disagreement with a friend?",
      words: ["see", "always", "I", "their", "perspective", "to", "try"],
      ans: "I always try to see their perspective."
    },
    {
      ctx: "What is one benefit of regular exercise?",
      words: ["mood", "help", "your", "can", "improve", "activity", "Physical"],
      ans: "Physical activity can help improve your mood."
    },
    {
      ctx: "How would you describe a good leader?",
      words: ["good", "them", "around", "inspires", "others", "A", "leader"],
      ans: "A good leader inspires others around them."
    },
    {
      ctx: "What do you enjoy most about city life?",
      words: ["shops", "to", "easy", "local", "love", "I", "access"],
      ans: "I love easy access to local shops."
    },
    {
      ctx: "What should someone do when feeling stressed?",
      words: ["breathe", "and", "short", "deeply", "Take", "regular", "breaks"],
      ans: "Take regular short breaks and breathe deeply."
    },
    {
      ctx: "How do you stay focused while studying?",
      words: ["studying", "turn", "while", "phone", "my", "I", "off"],
      ans: "I turn off my phone while studying."
    },
    {
      ctx: "What makes an effective team member?",
      words: ["willingly", "shares", "good", "team", "member", "responsibilities", "A"],
      ans: "A good team member shares responsibilities willingly."
    },
    {
      ctx: "How does technology affect education today?",
      words: ["more", "gives", "to", "access", "students", "information", "Technology"],
      ans: "Technology gives students access to more information."
    }
  ],

  w2: {
    situation: "You recently attended a three-day online professional development workshop organized by your company. Participants were told that all sessions would be recorded and shared afterward. It has now been two weeks since the workshop ended and you have not received any recordings or follow-up communication. You found one particular session highly relevant to a project you are currently working on, and you are struggling to move forward without the materials.",
    tasks: [
      "Express appreciation for a specific session from the workshop that you found especially useful.",
      "Describe the difficulty you are currently experiencing trying to apply what you learned without access to the recordings.",
      "Ask about the current status of the recording distribution and when participants can expect to receive them."
    ],
    toLine: "workshops@companylearning.org",
    subLine: "Follow-Up: Workshop Session Recordings",
    range: [80, 120],
    rubric: "A workshop participant writing a professional email to request promised session recordings that have not yet been delivered, while expressing appreciation and explaining their practical need for the materials."
  },

  w3: {
    course: "Introduction to Urban Planning",
    prof: {
      name: "Prof. Hartman",
      msg: "This week we are examining how cities should address growing housing shortages. Some planners argue that the most effective solution is to build high-rise apartment buildings in city centers, concentrating density near jobs and transit. Others believe that expanding the city outward into suburban areas is a more practical and affordable approach. What do you think is the more effective strategy for tackling urban housing shortages, and why?"
    },
    sa: {
      name: "Marcus",
      txt: "I strongly believe building upward is the better solution. High-rise developments in city centers place more residents close to employment, public transit, and essential services, which reduces car dependency and makes cities more environmentally sustainable. Urban sprawl, by contrast, only increases infrastructure costs, extends commute times, and contributes to long-term land degradation."
    },
    sb: {
      name: "Diana",
      txt: "I disagree with Marcus. Suburban expansion is often far more affordable to develop and allows for lower-density living that many families genuinely prefer. Not everyone wants to live in a high-rise apartment, and aggressively pushing urban density can drive up property values, ultimately pricing out the lower-income residents these policies are supposed to help."
    },
    inst: "Share your own perspective on this debate. Support your position with at least one specific reason or real-world example. Your response should be between 100 and 150 words.",
    range: [100, 150],
    rubric: "Student contributing to an academic discussion on whether cities should address housing shortages through high-rise urban development or outward suburban expansion."
  }
};
