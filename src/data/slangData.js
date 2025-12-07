// slangData.js
// FULL DATASET – One question per slang term, realistic tone
// Glossary grouped by category

export const categories = [

  // =========================
  // GEN Z / TRENDY RIGHT NOW
  // =========================
  {
    id: "genz",
    name: "Gen Z / Trendy Right Now",
    questions: [
      {
        id: "rizz-1",
        term: "rizz",
        utterance:
          "A: Bro walked in and instantly got her number.\nB: Yeah, his rizz is crazy.",
        options: [
          { id: "A", text: "He’s extremely shy." },
          { id: "B", text: "He’s got a lot of charisma / flirting skill." },
          { id: "C", text: "He’s really tall." },
          { id: "D", text: "He’s being rude." },
        ],
        correctOptionId: "B",
        shortDefinition: "Charisma or flirting ability.",
        locution: "Calling someone’s charisma 'rizz.'",
        illocution:
          "Expressing admiration for someone’s smoothness or flirting.",
        speechActType: "Expressive / Compliment",
        contextNotes:
          "Often used jokingly, but can be serious  depending on tone.",
      },
      {
        id: "bet-1",
        term: "bet",
        utterance:
          "A: Let’s meet at 7 to review the slides.\nB: Bet.",
        options: [
          { id: "A", text: "No, that doesn’t work." },
          { id: "B", text: "Sounds good, I agree." },
          { id: "C", text: "I’m confused." },
          { id: "D", text: "Maybe, I’ll think about it." },
        ],
        correctOptionId: "B",
        shortDefinition: "Used to agree or confirm quickly.",
        locution: "A wager",
        illocution: "Accepting the proposal.",
        speechActType: "Commissive / Acceptance",
        contextNotes:
          "Can also mean 'I accept your challenge' if said competitively.",
      },
      {
        id: "nocap-1",
        term: "no cap",
        utterance:
          "That lecture was actually interesting today, no cap.",
        options: [
          { id: "A", text: "I’m joking." },
          { id: "B", text: "I’m being serious / not lying." },
          { id: "C", text: "I’m exaggerating." },
          { id: "D", text: "I didn’t attend." },
        ],
        correctOptionId: "B",
        shortDefinition: "No lie; I’m being honest.",
        locution: "Could be understood as there is no hat",
        illocution: "Intending to reinforce an idea",
        speechActType: "Expressive / Emphasis",
        contextNotes:
          "Often signals alignment with the listener by stressing honesty.",
      },
      {
        id: "cap-1",
        term: "cap",
        utterance:
          "A: I can run a mile in five minutes.\nB: Bro, that’s cap.",
        options: [
          { id: "A", text: "That’s fully true." },
          { id: "B", text: "That’s a lie or huge exaggeration." },
          { id: "C", text: "That’s confusing." },
          { id: "D", text: "That’s impressive." },
        ],
        correctOptionId: "B",
        shortDefinition: "A lie or exaggeration.",
        locution: "A hat",
        illocution: "Rejecting the truth of the statement.",
        speechActType: "Representative / Disbelief",
        contextNotes:
          "Can be playful or serious depending on the way it is said.",
      },
      {
        id: "slay-1",
        term: "slay",
        utterance:
          "You walked in with that fit? Slayy",
        options: [
          { id: "A", text: "You look terrible." },
          { id: "B", text: "You look amazing / did great." },
          { id: "C", text: "You’re late." },
          { id: "D", text: "You’re confused." },
        ],
        correctOptionId: "B",
        shortDefinition: "To do something extremely well.",
        locution: "To defeat something",
        illocution: "Complimenting appearance or performance.",
        speechActType: "Expressive / Praise",
        contextNotes:
          "Common in digital communities; often exaggerated for fun.",
      },
      {
        id: "ate-1",
        term: "ate",
        utterance:
          "That presentation? Yeah, she ate.",
        options: [
          { id: "A", text: "She messed up badly." },
          { id: "B", text: "She performed exceptionally well." },
          { id: "C", text: "She didn’t prepare." },
          { id: "D", text: "She was confused." },
        ],
        correctOptionId: "B",
        shortDefinition:
          "Performed exceptionally, especially with confidence.",
        locution: "To have eaten food",
        illocution:
          "Praising someone’s performance.",
        speechActType: "Expressive / Praise",
        contextNotes:
          "Often paired with 'no crumbs' to intensify praise.",
      },
      {
        id: "itsgiving-1",
        term: "it’s giving",
        utterance:
          "This outfit? It’s giving main character energy.",
        options: [
          { id: "A", text: "It looks boring." },
          { id: "B", text: "It’s giving off a strong vibe." },
          { id: "C", text: "It’s too expensive." },
          { id: "D", text: "It doesn’t fit." },
        ],
        correctOptionId: "B",
        shortDefinition:
          "Used to describe the vibe or energy of something.",
        locution: "Something is being handed to someone",
        illocution:
          "Classifying something with a specific aesthetic meaning.",
        speechActType: "Expressive / Evaluation",
        contextNotes:
          "Part of vibe based talk. Common in online culture.",
      },
      {
        id: "sus-1",
        term: "sus",
        utterance:
          "He closed all his tabs the second I walked in. Kinda sus.",
        options: [
          { id: "A", text: "Totally normal." },
          { id: "B", text: "Suspicious." },
          { id: "C", text: "Really exciting." },
          { id: "D", text: "Super impressive." },
        ],
        correctOptionId: "B",
        shortDefinition: "Suspicious or questionable.",
        locution: "Calling someone suspicious",
        illocution:
          " Accusing someone of sketchy behavior.",
        speechActType: "Expressive / Implicit accusation",
        contextNotes:
          "Less harsh than saying suspicious directly.",
      },
      {
        id: "bruh-1",
        term: "bruh",
        utterance:
          "*Drops their phone on their face*\nB: Bruh.",
        options: [
          { id: "A", text: "A serious insult." },
          { id: "B", text: "A reaction to something dumb or surprising." },
          { id: "C", text: "A greeting." },
          { id: "D", text: "An apology." },
        ],
        correctOptionId: "B",
        shortDefinition:
          "A casual reaction to something surprising or annoying.",
        locution: "Could be understood as shortened for brother",
        illocution:
          "Expressing disbelief, annoyance, or secondhand embarrassment.",
        speechActType: "Expressive / Reaction",
        contextNotes:
          "Tone determines whether it’s playful or critical.",
      },
      {
        id: "lowkey-1",
        term: "lowkey",
        utterance:
          "Lowkey, I kinda liked that movie even though everyone hated it.",
        options: [
          { id: "A", text: "I’m loudly announcing this." },
          { id: "B", text: "Quietly / secretly." },
          { id: "C", text: "I haven’t seen it." },
          { id: "D", text: "I hated it." },
        ],
        correctOptionId: "B",
        shortDefinition: "Quietly or secretly.",
        locution: "Something in a low key tone",
        illocution:
          " An opinion, revealing it as private.",
        speechActType: "Expressive / Disclosure",
        contextNotes:
          "Often used to protect the speaker’s social face.",
      },
      {
        id: "highkey-1",
        term: "highkey",
        utterance:
          "Highkey, I think we should skip the review session and just study ourselves.",
        options: [
          { id: "A", text: "Secretly." },
          { id: "B", text: "Very openly / obviously." },
          { id: "C", text: "I’m unsure." },
          { id: "D", text: "I don’t care at all." },
        ],
        correctOptionId: "B",
        shortDefinition: "Very openly or obviously.",
        locution: "Something in a high key tone",
        illocution:
          "Framing the statement as direct.",
        speechActType: "Expressive / Direct stance",
        contextNotes:
          "Opposite of 'lowkey'; signals openness.",
      },
      {
        id: "mid-1",
        term: "mid",
        utterance:
          "Everyone hyped that place up, but it was lowkey mid.",
        options: [
          { id: "A", text: "Amazing." },
          { id: "B", text: "Average / disappointing." },
          { id: "C", text: "Terrible in every way." },
          { id: "D", text: "Free." },
        ],
        correctOptionId: "B",
        shortDefinition: "Something average or disappointing.",
        locution: "Something being in the middle of things",
        illocution:
          "Downplaying quality. Average.",
        speechActType: "Expressive / Negative evaluation",
        contextNotes:
          "Often used as a social stance move.",
      },
      {
        id: "delulu-1",
        term: "delulu",
        utterance:
          "She thinks he’s gonna text back in 30 seconds. She’s delulu.",
        options: [
          { id: "A", text: "Extremely logical." },
          { id: "B", text: "Playfully delusional." },
          { id: "C", text: "Really angry." },
          { id: "D", text: "Super tired." },
        ],
        correctOptionId: "B",
        shortDefinition: "Delusional in a funny way.",
        locution: "Could be considered as calling someone crazy",
        illocution:
          "Playfully teasing someone’s unrealistic expectation.",
        speechActType: "Expressive / Teasing",
        contextNotes:
          "Usually affectionate but can be rude if misused.",
      },
      {
        id: "goated-1",
        term: "goated",
        utterance:
          "That new sandwich at the café? Lowkey goated.",
        options: [
          { id: "A", text: "Terrible." },
          { id: "B", text: "Elite / one of the best." },
          { id: "C", text: "Basic." },
          { id: "D", text: "Undercooked." },
        ],
        correctOptionId: "B",
        shortDefinition:
          "Considered the best or elite at something.",
        locution: "Something being great",
        illocution:
          "Strong praise, marking something as top-tier.",
        speechActType: "Expressive / Praise",
        contextNotes:
          "Derived from GOAT (Greatest Of All Time).",
      },
      {
        id: "boujee-1",
        term: "boujee",
        utterance:
          "She only drinks bottled water from France. She’s boujee like that.",
        options: [
          { id: "A", text: "Low effort." },
          { id: "B", text: "Fancy / high-maintenance." },
          { id: "C", text: "Clumsy." },
          { id: "D", text: "Lazy." },
        ],
        correctOptionId: "B",
        shortDefinition: "Fancy, expensive, high-maintenance.",
        locution: "Fancy taste",
        illocution:
          "Commenting on someone’s expensive taste or habits.",
        speechActType: "Expressive / Evaluation",
        contextNotes:
          "Can be playful or critical depending on tone.",
      },
      {
        id: "cooked-1",
        term: "cooked",
        utterance:
          "Bro studied for 8 hours straight. He’s cooked right now.",
        options: [
          { id: "A", text: "Fully awake." },
          { id: "B", text: "Mentally exhausted or overwhelmed." },
          { id: "C", text: "Really hungry." },
          { id: "D", text: "Angry." },
        ],
        correctOptionId: "B",
        shortDefinition:
          "Mentally exhausted, overwhelmed, or embarrassed.",
        locution: "Something is finished cooking",
        illocution:
          "Describing burnout or mental fatigue.",
        speechActType: "Expressive / State description",
        contextNotes:
          "Common in gaming/online talk for being overwhelmed.",
      },
      {
        id: "skibidi-1",
        term: "skibidi",
        utterance:
          "He answered the question with a whole skibidi speech. I don’t know what he was on.",
        options: [
          { id: "A", text: "It was perfectly logical." },
          { id: "B", text: "It was chaotic / unserious / meme-like." },
          { id: "C", text: "It was rude." },
          { id: "D", text: "It was emotional." },
        ],
        correctOptionId: "B",
        shortDefinition:
          "A meme word for chaotic, unserious behavior.",
        locution: "Chaotic behavior",
        illocution:
          "Evaluating someone’s response as goofy or chaotic.",
        speechActType: "Expressive / Mock evaluation",
        contextNotes:
          "Derived from meme culture, meaning shifts with tone.",
      },
      {
        id: "fanum-1",
        term: "fanum tax",
        utterance:
          "Don’t leave food out around him, he’ll take a bite. Fanum tax is crazy.",
        options: [
          { id: "A", text: "He pays all the time." },
          { id: "B", text: "He steals people’s food as a joke." },
          { id: "C", text: "He cooks for everyone." },
          { id: "D", text: "He refuses to eat." },
        ],
        correctOptionId: "B",
        shortDefinition:
          "Taking someone’s food without asking, jokingly.",
        locution: "Something getting taken as being owed to someone named fanum",
        illocution:
          "Teasing someone for grabbing food casually.",
        speechActType: "Expressive / Teasing accusation",
        contextNotes:
          "Internet slang from streamer culture.",
      },
    ],
  },
  // =================================
// TECH JARGON
// =================================
{
  id: "tech",
  name: "Tech Jargon",
  questions: [
    {
      id: "lag-1",
      term: "lag",
      utterance:
        "My game froze for like three seconds, the lag is actually insane today.",
      options: [
        { id: "A", text: "My controller broke." },
        { id: "B", text: "The connection delayed everything." },
        { id: "C", text: "The screen brightness was too high." },
        { id: "D", text: "I fell asleep mid-game." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "A delay in response time due to slow connection or processing.",
      locution: "Something being slow",
      illocution:
        "Complaining or explaining poor performance caused by connection issues.",
      speechActType: "Expressive / Complaint",
      contextNotes:
        "Lag often shifts blame away from the speaker toward the connection.(video games)",
    },
    {
      id: "ping-1",
      term: "ping",
      utterance:
        "What’s your ping right now? Mine keeps jumping above 120.",
      options: [
        { id: "A", text: "My monitor refresh rate." },
        { id: "B", text: "The delay between sending and receiving signals." },
        { id: "C", text: "My WiFi password." },
        { id: "D", text: "The volume level on my headset." },
      ],
      correctOptionId: "B",
      shortDefinition: "A test that measures connection speed and responsiveness.",
      locution: "A connection",
      illocution:
        "Requesting information to diagnose connection quality.",
      speechActType: "Directive / Information request",
      contextNotes:
        "Used heavily in online gaming, high ping = delayed actions.",
    },
    {
      id: "cache-1",
      term: "cache",
      utterance:
        "Try clearing your cache, your browser might be loading old data.",
      options: [
        { id: "A", text: "Restart your whole computer." },
        { id: "B", text: "Remove saved temporary files." },
        { id: "C", text: "Delete your downloads folder." },
        { id: "D", text: "Turn off your WiFi." },
      ],
      correctOptionId: "B",
      shortDefinition: "Stored temporary data used to load things faster.",
      locution: "A storage place",
      illocution:
        "Giving technical advice to solve a loading or display issue.",
      speechActType: "Directive / Instruction",
      contextNotes:
        "Cache explanations are common among tech users trying to help others troubleshoot.",
    },
    {
      id: "firewall-1",
      term: "firewall",
      utterance:
        "I can’t access the site. The school’s firewall blocks everything.",
      options: [
        { id: "A", text: "The WiFi is slow." },
        { id: "B", text: "A security system is blocking the site." },
        { id: "C", text: "The site doesn’t exist anymore." },
        { id: "D", text: "My laptop battery is dead." },
      ],
      correctOptionId: "B",
      shortDefinition: "A security system that blocks unauthorized access.",
      locution: "A security measure for connection",
      illocution:
        "Explaining lack of access by appealing to network restrictions.",
      speechActType: "Representative / Explanation",
      contextNotes:
        "Often used to explain institutional control of internet content.",
    },
    {
      id: "bug-1",
      term: "bug",
      utterance:
        "There’s a bug in the app, it crashes every time I try to submit.",
      options: [
        { id: "A", text: "My phone is overheating." },
        { id: "B", text: "There’s an error in the software." },
        { id: "C", text: "The internet is out city-wide." },
        { id: "D", text: "I typed the wrong password." },
      ],
      correctOptionId: "B",
      shortDefinition: "An error or flaw in software.",
      locution: "An insect",
      illocution:
        "Reporting a problem while implying developers should fix it.",
      speechActType: "Representative / Complaint",
      contextNotes:
        "A 'bug' frames the user as not at fault.",
    },
    {
      id: "glitch-1",
      term: "glitch",
      utterance:
        "My camera glitched and froze on the worst frame possible.",
      options: [
        { id: "A", text: "It overheated permanently." },
        { id: "B", text: "It had a temporary malfunction." },
        { id: "C", text: "I forgot to turn it on." },
        { id: "D", text: "I muted myself." },
      ],
      correctOptionId: "B",
      shortDefinition: "A temporary malfunction.",
      locution: "A freeze in software",
      illocution:
        "Explaining something awkward while downplaying responsibility.",
      speechActType: "Expressive / Explanation",
      contextNotes:
        "Used humorously when a glitch happens at a bad moment.",
    },
    {
      id: "serverside-1",
      term: "server-side",
      utterance:
        "The issue isn’t on your device, it’s server-side. Everyone’s getting the same error.",
      options: [
        { id: "A", text: "Only your computer is broken." },
        { id: "B", text: "The problem is happening on the big remote server." },
        { id: "C", text: "Your WiFi password changed." },
        { id: "D", text: "You need a new phone." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Work done or issues caused on a remote server.",
      locution: "Something is happening on the server",
      illocution:
        "Reassuring someone that the issue is not their fault.",
      speechActType: "Representative / Explanation",
      contextNotes:
        "Common in IT talk when many users experience the same issue.",
    },
    {
      id: "clientside-1",
      term: "client-side",
      utterance:
        "It’s not the website, the issue is client-side. Try restarting your browser.",
      options: [
        { id: "A", text: "The remote server is down." },
        { id: "B", text: "The issue is on your device." },
        { id: "C", text: "The website was deleted." },
        { id: "D", text: "Your WiFi router exploded." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Processes or issues happening on the user's device.",
      locution: "Something is wrong with the client",
      illocution:
        "Pointing out that the user must make a fix locally.",
      speechActType: "Representative / Explanation",
      contextNotes:
        "'Client-side' and 'server-side' contrast is key in web troubleshooting.",
    },
    {
      id: "bandwidth-1",
      term: "bandwidth",
      utterance:
        "I don’t have the bandwidth to look at that assignment right now.",
      options: [
        { id: "A", text: "I don't have enough internet speed." },
        { id: "B", text: "I don't have the mental capacity or time." },
        { id: "C", text: "I need a new laptop." },
        { id: "D", text: "I forgot how to log in." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Amount of data a connection can handle, metaphorically used for mental capacity.",
      locution: "Strength of a connection",
      illocution:
        "Admitting inability or overload in ones head",
      speechActType: "Expressive / Disclosure",
      contextNotes:
        "Shows how tech jargon becomes everyday emotional language.",
    },
    {
      id: "cloud-1",
      term: "cloud",
      utterance:
        "Don’t delete it, it's saved in the cloud, you can just re-download it.",
      options: [
        { id: "A", text: "It’s on your USB drive." },
        { id: "B", text: "It’s stored online on remote servers." },
        { id: "C", text: "It’s in your download folder." },
        { id: "D", text: "It’s on the desktop." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Online storage and computing instead of local devices.",
      locution: "A white mass in the sky/a storage place",
      illocution:
        "Assuring someone they still have access to their file.",
      speechActType: "Representative / Reassurance",
      contextNotes:
        "The cloud metaphor hides the physical servers doing the work.",
    },
    {
      id: "ui-1",
      term: "UI",
      utterance:
        "This app looks good but the UI is confusing. I can’t find the settings.",
      options: [
        { id: "A", text: "The internal code is messy." },
        { id: "B", text: "The visual layout is confusing." },
        { id: "C", text: "The app is too expensive." },
        { id: "D", text: "My phone storage is full." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "User Interface — the visual layout of an app.",
      locution: "Graphics of the app",
      illocution:
        "Complaining about usability and navigation.",
      speechActType: "Expressive / Evaluation",
      contextNotes:
        "Common critique among tech users and designers.",
    },
    {
      id: "api-1",
      term: "API",
      utterance:
        "The app can’t load the weather because the API isn’t responding.",
      options: [
        { id: "A", text: "The phone screen is cracked." },
        { id: "B", text: "The system that lets apps talk to each other is down." },
        { id: "C", text: "Your WiFi name changed." },
        { id: "D", text: "The storage is full." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "A tool that lets different software systems communicate.",
      locution: "Blaming the issue on the API.",
      illocution:
        "Explaining that the failure is due to a technical backend issue.",
      speechActType: "Representative / Explanation",
      contextNotes:
        "APIs power modern apps; failures are often visible to users.",
    },
  ],
},

// =================================
// SPORTS JARGON
// =================================
{
  id: "sports",
  name: "Sports Jargon",
  questions: [
    {
      id: "goat-1",
      term: "GOAT",
      utterance:
        "After that performance, she’s the GOAT, no debate.",
      options: [
        { id: "A", text: "She’s new to the sport." },
        { id: "B", text: "She’s the Greatest Of All Time." },
        { id: "C", text: "She’s the worst player." },
        { id: "D", text: "She’s injured." },
      ],
      correctOptionId: "B",
      shortDefinition: "The Greatest Of All Time.",
      locution: "An animal/the best",
      illocution:
        "Giving high praise for athletic performance.",
      speechActType: "Expressive / Praise",
      contextNotes:
        "Used across sports to crown a top athlete.",
    },
    {
      id: "clutch-1",
      term: "clutch",
      utterance:
        "He hit the game winner with two seconds left, that was clutch.",
      options: [
        { id: "A", text: "He panicked under pressure." },
        { id: "B", text: "He performed perfectly under pressure." },
        { id: "C", text: "He got fouled out." },
        { id: "D", text: "He benched himself." },
      ],
      correctOptionId: "B",
      shortDefinition: "Performing well under pressure.",
      locution: "A car part/something important",
      illocution:
        "Recognizing the importance of performance in a high-pressure moment.",
      speechActType: "Expressive / Praise",
      contextNotes:
        "A 'clutch' moment implies situational importance.",
    },
    {
      id: "assist-1",
      term: "assist",
      utterance:
        "That pass was perfect, easy bucket. Nice assist.",
      options: [
        { id: "A", text: "You blocked the shot." },
        { id: "B", text: "You helped set up the score." },
        { id: "C", text: "You committed a foul." },
        { id: "D", text: "You lost the ball." },
      ],
      correctOptionId: "B",
      shortDefinition: "Helping set up someone else to score.",
      locution: "To help",
      illocution:
        "Acknowledging someone's contribution to a scoring play.",
      speechActType: "Expressive / Recognition",
      contextNotes:
        "Common in basketball, hockey, soccer, video games.",
    },
    {
      id: "dime-1",
      term: "dime",
      utterance:
        "Bro threw a dime, right between two defenders.",
      options: [
        { id: "A", text: "A terrible pass." },
        { id: "B", text: "A perfect pass." },
        { id: "C", text: "A lucky bounce." },
        { id: "D", text: "A penalty." },
      ],
      correctOptionId: "B",
      shortDefinition: "A perfect pass.",
      locution: "A coin",
      illocution:
        "Praising precision and skill in the pass.",
      speechActType: "Expressive / Praise",
      contextNotes:
        "Common in basketball and football talk.",
    },
    {
      id: "hailmary-1",
      term: "Hail Mary",
      utterance:
        "Last play of the game. They threw a Hail Mary and somehow caught it.",
      options: [
        { id: "A", text: "A short safe pass." },
        { id: "B", text: "A desperate long-shot attempt." },
        { id: "C", text: "A timeout call." },
        { id: "D", text: "A penalty flag." },
      ],
      correctOptionId: "B",
      shortDefinition: "A desperate long-shot attempt.",
      locution: "To praise someone named mary/a long shot",
      illocution:
        "Highlighting how risky and unlikely the success was.",
      speechActType: "Representative / Evaluation",
      contextNotes:
        "Used metaphorically outside sports too.",
    },
    {
      id: "picksix-1",
      term: "pick-six",
      utterance:
        "He got the interception and took it all the way, pick-six!",
      options: [
        { id: "A", text: "A fumble recovery." },
        { id: "B", text: "An interception returned for a touchdown." },
        { id: "C", text: "A kick return." },
        { id: "D", text: "A penalty for six yards." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "An interception taken all the way for a touchdown.",
      locution: "To pick six things",
      illocution:
        "Highlighting a major momentum-shifting play.",
      speechActType: "Representative / Excited report",
      contextNotes:
        "High-energy term in football commentary.",
    },
    {
      id: "walkoff-1",
      term: "walk-off",
      utterance:
        "She hit a walk-off homer, the whole place went crazy.",
      options: [
        { id: "A", text: "A strikeout to end the game." },
        { id: "B", text: "A game-ending winning play." },
        { id: "C", text: "A routine ground ball." },
        { id: "D", text: "A foul ball." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "A game-ending winning play.",
      locution: "To walk away from something",
      illocution:
        "Emphasizing the dramatic ending.",
      speechActType: "Representative / Highlight",
      contextNotes:
        "Mostly baseball, sometimes used metaphorically.",
    },
    {
      id: "hattrick-1",
      term: "hat trick",
      utterance:
        "She scored again, that’s a hat trick!",
      options: [
        { id: "A", text: "Three fouls in a row." },
        { id: "B", text: "Three goals in one match." },
        { id: "C", text: "Three missed shots." },
        { id: "D", text: "Three assists." },
      ],
      correctOptionId: "B",
      shortDefinition: "Three goals in one match.",
      locution: "A trick coming from a hat",
      illocution:
        "Recognizing a big scoring achievement.",
      speechActType: "Expressive / Praise",
      contextNotes:
        "Used in soccer, hockey.",
    },
    {
      id: "form-1",
      term: "form",
      utterance:
        "He’s been in great form lately, scoring every game.",
      options: [
        { id: "A", text: "He changed teams." },
        { id: "B", text: "He’s performing extremely well." },
        { id: "C", text: "He’s injured." },
        { id: "D", text: "He’s retiring." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "The condition or performance level of a player.",
      locution: "Someone is doing the action correctly",
      illocution:
        "Evaluating current performance positively.",
      speechActType: "Expressive / Evaluation",
      contextNotes:
        "Form can be good or bad depending on recent performance.",
    },
    {
      id: "bench-1",
      term: "bench",
      utterance:
        "He kept turning the ball over, so coach benched him.",
      options: [
        { id: "A", text: "He switched positions." },
        { id: "B", text: "He was taken out of the game." },
        { id: "C", text: "He scored." },
        { id: "D", text: "He broke his shoe." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "To remove a player from the game or not start them.",
      locution: "A place to sit down",
      illocution:
        "Reporting a disciplinary or strategic decision.",
      speechActType: "Representative / Report",
      contextNotes:
        "Used metaphorically in dating/work contexts too.",
    },
    {
      id: "scrimmage-1",
      term: "scrimmage",
      utterance:
        "We’re not playing a full game today, just a quick scrimmage.",
      options: [
        { id: "A", text: "A playoff match." },
        { id: "B", text: "A practice or simulated game." },
        { id: "C", text: "A rest day." },
        { id: "D", text: "A penalty drill." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "A practice game or simulation.",
      locution: "A practice game",
      illocution:
        "Setting expectations for a lower-stakes match.",
      speechActType: "Representative / Explanation",
      contextNotes:
        "Used in team sports for training."
    },
  ],
},

// =================================
// CAR JARGON
// =================================
{
  id: "cars",
  name: "Car Jargon",
  questions: [
    {
      id: "rev-1",
      term: "rev",
      utterance:
        "He kept revving his engine at the light like he wanted to race.",
      options: [
        { id: "A", text: "Turning the car on and off." },
        { id: "B", text: "Increasing engine speed while stopped." },
        { id: "C", text: "Cleaning the windshield." },
        { id: "D", text: "Changing gears." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Increasing engine speed while the car is in neutral.",
      locution: "To press on the gas pedal",
      illocution:
        "Implying they’re showing off or hinting at racing.",
      speechActType: "Expressive / Evaluation",
      contextNotes:
        "Revving is often social signalling.",
    },
    {
      id: "turbo-1",
      term: "turbo",
      utterance:
        "This model has a turbo, so it feels way quicker than the base version.",
      options: [
        { id: "A", text: "It gets worse mileage." },
        { id: "B", text: "It has a device that boosts engine power." },
        { id: "C", text: "It’s electric." },
        { id: "D", text: "It’s manual." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "A device that boosts engine power by forcing in more air.",
      locution: "A car part",
      illocution:
        "Positioning the car as faster or more desirable.",
      speechActType: "Representative / Evaluation",
      contextNotes:
        "Turbo often appears in enthusiast talk.",
    },
    {
      id: "horsepower-1",
      term: "horsepower",
      utterance:
        "This thing’s got way more horsepower than my old car, you can feel it.",
      options: [
        { id: "A", text: "It uses horses for fuel." },
        { id: "B", text: "It has more engine strength or output." },
        { id: "C", text: "It’s really slow." },
        { id: "D", text: "It’s electric only." },
      ],
      correctOptionId: "B",
      shortDefinition: "A measurement of engine strength.",
      locution: "Talking about a car’s strength",
      illocution:
        "Highlighting superior performance.",
      speechActType: "Representative / Evaluation",
      contextNotes:
        "Horsepower is widely used even by non-experts.",
    },
    {
      id: "torque-1",
      term: "torque",
      utterance:
        "Electric cars have crazy torque, they launch instantly.",
      options: [
        { id: "A", text: "They steer better." },
        { id: "B", text: "They have strong low-end pulling power." },
        { id: "C", text: "They get worse mileage." },
        { id: "D", text: "Their brakes last longer." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Rotational power that affects acceleration.",
      locution: "A twisting force",
      illocution:
        "Describing fast acceleration and power.",
      speechActType: "Representative / Evaluation",
      contextNotes:
        "Torque is big in truck and EV conversations.",
    },
    {
      id: "stickshift-1",
      term: "stick shift",
      utterance:
        "I can’t drive that, it’s a stick shift. I only learned automatic.",
      options: [
        { id: "A", text: "A self-driving car." },
        { id: "B", text: "A manual transmission car." },
        { id: "C", text: "A broken car." },
        { id: "D", text: "A tiny compact car." },
      ],
      correctOptionId: "B",
      shortDefinition: "Manual transmission vehicle.",
      locution: "A manual transmission",
      illocution:
        "Explaining inability to drive manual due to lack of knowledge.",
      speechActType: "Representative / Explanation",
      contextNotes:
        "Knowledge of manual driving is fading, making this slang more niche.",
    },
    {
      id: "oversteer-1",
      term: "oversteer",
      utterance:
        "Careful on wet roads, this car oversteers pretty easily.",
      options: [
        { id: "A", text: "The rear turns too sharply." },
        { id: "B", text: "The front won’t turn enough." },
        { id: "C", text: "The brakes lock up." },
        { id: "D", text: "The tires pop." },
      ],
      correctOptionId: "A",
      shortDefinition:
        "When the rear of the car turns more than intended.",
      locution: "Goes to the way steered more than usual",
      illocution:
        "Giving safety advice based on vehicle behavior.",
      speechActType: "Directive / Caution",
      contextNotes:
        "Common in racing and car enthusiast communities.",
    },
    {
      id: "understeer-1",
      term: "understeer",
      utterance:
        "It understeers in tight corners, you kinda have to slow down more.",
      options: [
        { id: "A", text: "The rear slides out." },
        { id: "B", text: "The front wheels don’t turn enough." },
        { id: "C", text: "The transmission slips." },
        { id: "D", text: "The exhaust is loud." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "When the front wheels don’t turn enough.",
      locution: "The car doesnt turn enough when turned",
      illocution:
        "Describing handling limitations.",
      speechActType: "Representative / Evaluation",
      contextNotes:
        "Opposite of oversteer; important in driving technique.",
    },
    {
      id: "aftermarket-1",
      term: "aftermarket",
      utterance:
        "Those wheels aren’t stock, they’re aftermarket.",
      options: [
        { id: "A", text: "Made by the car’s manufacturer." },
        { id: "B", text: "Added later from another brand." },
        { id: "C", text: "Broken and replaced." },
        { id: "D", text: "Illegal to use." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Car parts added that aren’t from the original manufacturer.",
      locution: "Something that comes from a different manufacturer",
      illocution:
        "Labeling the part as customized or modified.",
      speechActType: "Representative / Classification",
      contextNotes:
        "Aftermarket culture is tied to car personalization.",
    },
    {
      id: "exhaust-1",
      term: "exhaust",
      utterance:
        "His exhaust is loud for no reason, you can hear him a block away.",
      options: [
        { id: "A", text: "His engine is silent." },
        { id: "B", text: "His car’s exhaust system is extremely loud." },
        { id: "C", text: "He broke the bumper." },
        { id: "D", text: "The AC is broken." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "System that releases engine fumes.",
      locution: "Someones car part that controls sound",
      illocution:
        "Evaluating the car as obnoxious.",
      speechActType: "Expressive / Complaint",
      contextNotes:
        "Loud exhaust = controversial in communities.",
    },
    {
      id: "drift-1",
      term: "drift",
      utterance:
        "He tried to drift the corner and almost hit the curb.",
      options: [
        { id: "A", text: "Drive normally." },
        { id: "B", text: "Slide sideways while turning." },
        { id: "C", text: "Park perfectly." },
        { id: "D", text: "Speed on a straight road." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Sliding the car sideways while turning.",
      locution: "A car skill",
      illocution:
        "Framing the action as risky or showy.",
      speechActType: "Expressive / Mild criticism",
      contextNotes:
        "Drifting is a motorsport and meme concept.",
    },
    {
      id: "idle-1",
      term: "idle",
      utterance:
        "Let the car idle for a bit. The engine needs to warm up.",
      options: [
        { id: "A", text: "Drive fast." },
        { id: "B", text: "Leave the engine running while parked." },
        { id: "C", text: "Turn the car off completely." },
        { id: "D", text: "Hit the gas hard." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Engine running while car is not moving.",
      locution: "To be still",
      illocution:
        "Giving simple mechanical advice for someone to let the car sit.",
      speechActType: "Directive / Instruction",
      contextNotes:
        "Idling has environmental debates.",
    },
    {
      id: "redline-1",
      term: "redline",
      utterance:
        "Don’t redline it, you’re gonna blow the engine.",
      options: [
        { id: "A", text: "Drive really slow." },
        { id: "B", text: "Hit the engine’s maximum safe RPM." },
        { id: "C", text: "Drive downhill." },
        { id: "D", text: "Change lanes too fast." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Maximum safe RPM the engine can reach.",
      locution: "A part of the speedometer",
      illocution:
        "Cautioning against damaging the engine.",
      speechActType: "Directive / Warning",
      contextNotes:
        "Car enthusiasts use this often.",
    },
  ],
},

// =================================
// SLANG FROM THE PAST
// =================================
{
  id: "past",
  name: "Slang from the Past",
  questions: [
    {
      id: "groovy-1",
      term: "groovy",
      utterance:
        "Everyone was vibing, the whole place felt groovy.",
      options: [
        { id: "A", text: "Boring." },
        { id: "B", text: "Cool or stylish (1960s)." },
        { id: "C", text: "Dangerous." },
        { id: "D", text: "Empty." },
      ],
      correctOptionId: "B",
      shortDefinition: "Cool or stylish (1960s).",
      locution: "A type of texture",
      illocution:
        "Positively evaluating a retro or fun atmosphere.",
      speechActType: "Expressive / Praise",
      contextNotes:
        "Now often used ironically or nostalgically.",
    },
    {
      id: "farout-1",
      term: "far out",
      utterance:
        "That magic trick was far out. I still don’t get how he did it.",
      options: [
        { id: "A", text: "Lame." },
        { id: "B", text: "Impressive or unbelievable (1970s)." },
        { id: "C", text: "Expected." },
        { id: "D", text: "Super quick." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Impressive or unbelievable (1970s slang).",
      locution: "Something that is far away",
      illocution:
        "Expressing amazement.",
      speechActType: "Expressive / Surprise",
      contextNotes:
        "Vintage slang making a comeback online.",
    },
    {
      id: "rad-1",
      term: "rad",
      utterance:
        "That skateboard trick was rad, you landed it clean.",
      options: [
        { id: "A", text: "Terrible." },
        { id: "B", text: "Awesome or cool (1980s)." },
        { id: "C", text: "Annoying." },
        { id: "D", text: "Slow." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Awesome or cool (1980s).",
      locution: "Something cool",
      illocution:
        "Complimenting skill.",
      speechActType: "Expressive / Praise",
      contextNotes:
        "Used in skater/surfer culture.",
    },
    {
      id: "gnarly-1",
      term: "gnarly",
      utterance:
        "That wipeout was gnarly, are you good?",
      options: [
        { id: "A", text: "Mild." },
        { id: "B", text: "Intense or dangerous (1980s)." },
        { id: "C", text: "Slow and boring." },
        { id: "D", text: "Expected." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Intense, sometimes dangerous (1980s).",
      locution: "Twisted tree branches",
      illocution:
        "Reacting to something extreme.",
      speechActType: "Expressive / Shock",
      contextNotes:
        "Still used in extreme sports.",
    },
    {
      id: "phat-1",
      term: "phat",
      utterance:
        "Those sneakers are phat, where’d you get them?",
      options: [
        { id: "A", text: "Ugly." },
        { id: "B", text: "Excellent or stylish (1990s)." },
        { id: "C", text: "Cheap." },
        { id: "D", text: "Old." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Excellent or appealing (1990s).",
      locution: "Calling something cool",
      illocution:
        "Giving strong positive evaluation.",
      speechActType: "Expressive / Praise",
      contextNotes:
        "Hip-hop influenced slang.",
    },
    {
      id: "wassup-1",
      term: "wassup",
      utterance:
        "He walked in like, 'Wassup, everybody?'",
      options: [
        { id: "A", text: "Goodbye." },
        { id: "B", text: "A casual greeting (2000s)." },
        { id: "C", text: "I’m angry." },
        { id: "D", text: "Be quiet." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Casual greeting popularized in the 2000s.",
      locution: "Changed version of whats up. Pretty much hi.",
      illocution:
        "Greeting the group casually.",
      speechActType: "Expressive / Greeting",
      contextNotes:
        "Iconic from TV ads and hip-hop culture.",
    },
    {
      id: "dawg-1",
      term: "dawg",
      utterance:
        "What’s good, dawg? Haven’t seen you in forever.",
      options: [
        { id: "A", text: "Insulting them." },
        { id: "B", text: "Friendly address (1990s–2000s)." },
        { id: "C", text: "Threatening them." },
        { id: "D", text: "Ignoring them." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Friendly way of addressing someone.",
      locution: "A dog",
      illocution:
        "Marking solidarity / friendship.",
      speechActType: "Expressive / Greeting",
      contextNotes:
        "Still used in hip-hop culture.",
    },
    {
      id: "dope-1",
      term: "dope",
      utterance:
        "That new track is dope, adding it to my playlist.",
      options: [
        { id: "A", text: "Awful." },
        { id: "B", text: "Really good or cool." },
        { id: "C", text: "Too long." },
        { id: "D", text: "Out of tune." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Really good or cool (1980s–2000s).",
      locution: "Calling something cool/a drug",
      illocution:
        "Complimenting strongly.",
      speechActType: "Expressive / Praise",
      contextNotes:
        "One of the longest-lasting slang terms.",
    },
    {
      id: "psych-1",
      term: "psych!",
      utterance:
        "I saved the last slice for you… psych! I ate it earlier.",
      options: [
        { id: "A", text: "Confirming the gift." },
        { id: "B", text: "Retracting the statement as a joke." },
        { id: "C", text: "Starting a fight." },
        { id: "D", text: "Saying sorry." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Used to retract a statement as a joke.",
      locution: "Someones soul/spirit/mind",
      illocution:
        "Flipping the meaning into a prank.",
      speechActType: "Expressive / Joke",
      contextNotes:
        "Classic 90s prank language.",
    },
    {
      id: "tubular-1",
      term: "tubular",
      utterance:
        "Those waves were tubular, perfect for surfing.",
      options: [
        { id: "A", text: "Terrible." },
        { id: "B", text: "Extremely good or exciting (1980s surfer slang)." },
        { id: "C", text: "Shallow." },
        { id: "D", text: "Fake." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Extremely good or exciting (1980s).",
      locution: "Shaped like a tube",
      illocution:
        "Expressing enthusiasm.",
      speechActType: "Expressive / Praise",
      contextNotes:
        "Surf culture slang.",
    },
    {
      id: "boogie-1",
      term: "boogie",
      utterance:
        "Come on, let’s boogie the band just started.",
      options: [
        { id: "A", text: "Leave." },
        { id: "B", text: "Dance / move around." },
        { id: "C", text: "Sit quietly." },
        { id: "D", text: "Argue." },
      ],
      correctOptionId: "B",
      shortDefinition: "To dance or move around.",
      locution: "To dance",
      illocution:
        "Encouraging someone to dance.",
      speechActType: "Directive / Invitation",
      contextNotes:
        "70s funk/disco culture.",
    },
    {
      id: "chillax-1",
      term: "chillax",
      utterance:
        "Bro, chillax it’s not that serious.",
      options: [
        { id: "A", text: "Get angry." },
        { id: "B", text: "Relax and calm down." },
        { id: "C", text: "Run away." },
        { id: "D", text: "Explain again." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "To relax and calm down.",
      locution: "To relax/calm down'",
      illocution:
        "Soothing or reducing social tension.",
      speechActType: "Directive / Soften command",
      contextNotes:
        "Blend of 'chill' + 'relax.'",
    },
  ],
},

// =================================
// SPORTS BETTING
// =================================
{
  id: "betting",
  name: "Sports Betting",
  questions: [
    {
      id: "parlay-1",
      term: "parlay",
      utterance:
        "I’m running a five-leg parlay, could turn $5 into $250 if it hits.",
      options: [
        { id: "A", text: "Five separate bets." },
        { id: "B", text: "One bet combining multiple picks; all must win." },
        { id: "C", text: "A bet on one team only." },
        { id: "D", text: "A random guess." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "A combined bet where all picks must win.",
      locution: "Turn something into something else",
      illocution:
        "Describing a high-risk/high-reward strategy.",
      speechActType: "Representative / Explanation",
      contextNotes:
        "Common among casual and experienced bettors.",
    },
    {
      id: "leg-1",
      term: "leg",
      utterance:
        "One leg lost, so my whole parlay is cooked.",
      options: [
        { id: "A", text: "One player got injured." },
        { id: "B", text: "One part of the parlay lost." },
        { id: "C", text: "The game got delayed." },
        { id: "D", text: "My account locked." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "A single part of a parlay bet.",
      locution: "A body part",
      illocution:
        "Explaining why the bet failed.",
      speechActType: "Representative / Explanation",
      contextNotes:
        "One failed leg = full loss.",
    },
    {
      id: "moneyline-1",
      term: "moneyline",
      utterance:
        "I’m taking them on the moneyline. I just need them to win.",
      options: [
        { id: "A", text: "I need them to win by 10+ points." },
        { id: "B", text: "I’m betting on who wins straight up." },
        { id: "C", text: "I’m betting on total points." },
        { id: "D", text: "I’m betting on a player prop." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "A bet on which team/player will win straight up.",
      locution: "A bet",
      illocution:
        "Explaining bet simplicity (just win).",
      speechActType: "Representative / Explanation",
      contextNotes:
        "More predictable than spreads.",
    },
    {
      id: "spread-1",
      term: "spread",
      utterance:
        "They’re -7.5 on the spread, so they gotta win by eight.",
      options: [
        { id: "A", text: "They must win by exactly seven." },
        { id: "B", text: "They must win by more than 7.5 points." },
        { id: "C", text: "They must lose by 7." },
        { id: "D", text: "They must tie." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Bet based on margin of victory or loss.",
      locution: "Something spread",
      illocution:
        "Clarifying the betting condition for winning.",
      speechActType: "Representative / Explanation",
      contextNotes:
        "Spreads balance uneven matchups.",
    },
    {
      id: "overunder-1",
      term: "over/under",
      utterance:
        "The total is 221.5. I’m taking the over, feels like a high-scoring game.",
      options: [
        { id: "A", text: "Betting on the exact score." },
        { id: "B", text: "Betting on total points above or below a set number." },
        { id: "C", text: "Betting on which team scores first." },
        { id: "D", text: "Betting on turnovers." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Bet on whether total points exceed or fall below a number.",
      locution: "Calling the bet the over or under.",
      illocution:
        "Predicting game pace or scoring rate.",
      speechActType: "Representative / Prediction",
      contextNotes:
        "Totals are popular in NBA/NFL betting.",
    },
    {
      id: "prop-1",
      term: "prop",
      utterance:
        "I took a prop on him scoring 25, hope he shows up tonight.",
      options: [
        { id: "A", text: "A bet on a specific stat or event." },
        { id: "B", text: "A spread bet." },
        { id: "C", text: "A moneyline bet." },
        { id: "D", text: "A team future." },
      ],
      correctOptionId: "A",
      shortDefinition:
        "A bet on a specific event or stat.",
      locution: "To support something",
      illocution:
        "Stating interest in an individual performance.",
      speechActType: "Representative / Prediction",
      contextNotes:
        "Props are huge in fantasy sports culture.",
    },
    {
      id: "sgp-1",
      term: "Same Game Parlay (SGP)",
      utterance:
        "I made an SGP, all from the same matchup.",
      options: [
        { id: "A", text: "A futures bet." },
        { id: "B", text: "A parlay built from one single game." },
        { id: "C", text: "A random multi-sport parlay." },
        { id: "D", text: "A prop-only bet." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "A parlay entirely from one game.",
      locution: "A bet from one game",
      illocution:
        "Labeling the parlay as matchup-specific.",
      speechActType: "Representative / Explanation",
      contextNotes:
        "DraftKings/FanDuel popularized this.",
    },
    {
      id: "boost-1",
      term: "boost",
      utterance:
        "The app boosted the odds on the over, might as well try it.",
      options: [
        { id: "A", text: "Lowered the payout chance." },
        { id: "B", text: "Increased the payout odds as a promo." },
        { id: "C", text: "Canceled the bet." },
        { id: "D", text: "Made it free." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "When the app increases payout odds to promote a bet.",
      locution: "Something made to go higher/faster",
      illocution:
        "Inviting the idea that the bet has extra value.",
      speechActType: "Representative / Suggestion",
      contextNotes:
        "Boosts encourage risk-taking.",
    },
    {
      id: "hammer-1",
      term: "hammer",
      utterance:
        "Everyone’s hammering the under tonight, they think it’s gonna be slow.",
      options: [
        { id: "A", text: "Avoiding the bet." },
        { id: "B", text: "Betting heavily on it." },
        { id: "C", text: "Not watching the game." },
        { id: "D", text: "Requesting a refund." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "To bet heavily or confidently on something.",
      locution: "Using a tool to do something",
      illocution:
        "Noting collective public confidence.",
      speechActType: "Representative / Stance",
      contextNotes:
        "Often hype-driven.",
    },
    {
      id: "chalk-1",
      term: "chalk",
      utterance:
        "Yeah, it’s chalk, the favorite should win easily.",
      options: [
        { id: "A", text: "The risky pick." },
        { id: "B", text: "The obvious favorite." },
        { id: "C", text: "A random pick." },
        { id: "D", text: "A prop bet." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "The favorite or obvious pick.",
      locution: "A tool used to write on a board",
      illocution:
        "Predicting a straightforward outcome.",
      speechActType: "Representative / Prediction",
      contextNotes:
        "Old betting slang still widely used.",
    },
    {
      id: "dog-1",
      term: "dog",
      utterance:
        "They’re big dogs tonight, nobody expects them to win.",
      options: [
        { id: "A", text: "The best team." },
        { id: "B", text: "The underdog." },
        { id: "C", text: "A team with no fans." },
        { id: "D", text: "A team with a new coach." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Short for underdog; expected to lose.",
      locution: "An animal",
      illocution:
        "Predicting low odds of winning.",
      speechActType: "Representative / Prediction",
      contextNotes:
        "Common across betting communities.",
    },
    {
      id: "hedge-1",
      term: "hedge",
      utterance:
        "I hedged the last leg so I wouldn’t lose everything.",
      options: [
        { id: "A", text: "I doubled my bet." },
        { id: "B", text: "I placed an opposite bet to reduce risk." },
        { id: "C", text: "I canceled the bet." },
        { id: "D", text: "I changed the team I follow." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Placing an opposite bet to reduce risk.",
      locution: "A type of grass fixture",
      illocution:
        "Explaining a risk-management decision.",
      speechActType: "Representative / Explanation",
      contextNotes:
        "A strategy common among serious bettors.",
    },
    {
      id: "cashout-1",
      term: "cash out",
      utterance:
        "I cashed out early, didn’t want to risk losing it all.",
      options: [
        { id: "A", text: "I lost instantly." },
        { id: "B", text: "I took the partial winnings before the game ended." },
        { id: "C", text: "I bet more money." },
        { id: "D", text: "I deleted my account." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Taking partial winnings early before the bet settles.",
      locution: "To take money out",
      illocution:
        "Explaining a cautious move.",
      speechActType: "Representative / Explanation",
      contextNotes:
        "Cashing out avoids risk at the cost of lower payout.",
    },
    {
      id: "badbeat-1",
      term: "bad beat",
      utterance:
        "I had the under and they hit a meaningless three at the buzzer, absolute bad beat.",
      options: [
        { id: "A", text: "A lucky win." },
        { id: "B", text: "A painful last-second loss." },
        { id: "C", text: "A tie." },
        { id: "D", text: "A refund." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Losing in a painful or unlucky way at the end.",
      locution: "Losing bad",
      illocution:
        "Expressing frustration and misfortune.",
      speechActType: "Expressive / Complaint",
      contextNotes:
        "Used often in recaps and betting forums.",
    },
    {
      id: "sharps-1",
      term: "sharps",
      utterance:
        "Sharps are hitting the under, might follow their lead.",
      options: [
        { id: "A", text: "Beginner bettors." },
        { id: "B", text: "Professional or highly skilled bettors." },
        { id: "C", text: "Random fans." },
        { id: "D", text: "Friends." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Professional or highly skilled bettors.",
      locution: "A group of people",
      illocution:
        "Pointing to expert influence.",
      speechActType: "Representative / Report",
      contextNotes:
        "Sharps influence betting lines.",
    },
    {
      id: "square-1",
      term: "square",
      utterance:
        "Most squares are taking the favorite — not surprising.",
      options: [
        { id: "A", text: "Expert bettors." },
        { id: "B", text: "Casual or inexperienced bettors." },
        { id: "C", text: "Referees." },
        { id: "D", text: "Coaches." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Inexperienced bettors who make obvious picks.",
      locution: "A shape",
      illocution:
        "Dismissing predictable public betting behavior.",
      speechActType: "Representative / Evaluation",
      contextNotes:
        "Squares vs sharps is major betting slang.",
    },
    {
      id: "handle-1",
      term: "handle",
      utterance:
        "The handle on this game is huge, everyone’s betting it.",
      options: [
        { id: "A", text: "The total amount wagered." },
        { id: "B", text: "The number of fouls." },
        { id: "C", text: "The odds boost." },
        { id: "D", text: "The referee calls." },
      ],
      correctOptionId: "A",
      shortDefinition:
        "Total amount of money wagered on a game.",
      locution: "Used to open a door",
      illocution:
        "Commenting on game popularity.",
      speechActType: "Representative / Report",
      contextNotes:
        "High handle = high interest.",
    },
    {
      id: "unit-1",
      term: "unit",
      utterance:
        "I only put a half unit on it, not super confident.",
      options: [
        { id: "A", text: "A random amount." },
        { id: "B", text: "A bettor’s personal standardized bet size." },
        { id: "C", text: "A timeout." },
        { id: "D", text: "A free bet." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "A bettor’s personal measurement of bet size.",
      locution: "An individual item",
      illocution:
        "Indicating risk level.",
      speechActType: "Representative / Evaluation",
      contextNotes:
        "1 unit differs per person.",
    },
    {
      id: "bankroll-1",
      term: "bankroll",
      utterance:
        "Don’t blow your whole bankroll on one game.",
      options: [
        { id: "A", text: "Your total betting money." },
        { id: "B", text: "Your savings account." },
        { id: "C", text: "Your credit score." },
        { id: "D", text: "Your income." },
      ],
      correctOptionId: "A",
      shortDefinition:
        "Money set aside specifically for betting.",
      locution: "Roll of paper money",
      illocution:
        "Warning against poor risk management.",
      speechActType: "Directive / Warning",
      contextNotes:
        "Important in responsible gambling talk.",
    },
    {
      id: "fade-1",
      term: "fade",
      utterance:
        "Everyone’s on the favorite, so I’m fading the public.",
      options: [
        { id: "A", text: "Betting with the public." },
        { id: "B", text: "Betting against the popular pick." },
        { id: "C", text: "Not betting at all." },
        { id: "D", text: "Betting on the exact score." },
      ],
      correctOptionId: "B",
      shortDefinition:
        "Betting against a popular pick or certain bettor.",
      locution: "Dissapear slowly",
      illocution:
        "Taking a contrarian stance.",
      speechActType: "Representative / Strategy",
      contextNotes:
        "Used by bettors who mistrust hype.",
    },
  ],
},

]; // END OF ALL CATEGORIES



export const allQuestions = categories.flatMap((cat) =>
  cat.questions.map((q) => ({
    ...q,
    categoryId: cat.id,
    categoryName: cat.name,
  }))
);

