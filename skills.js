// Adept — the skill library. One distinct skill per day, in order.
// Categories: practical, creative, mind, social, body, money
const SKILLS = [
  {
    day: 1, title: "Sabre open a champagne bottle", category: "body",
    why: "Sabrage is the showstopper of party tricks: you slide a blade up the seam of a champagne bottle and the top flies off, cork and all, in a clean burst. It looks like sorcery and takes one afternoon to learn. Done right it is safer than it looks, because the pressure does the work.",
    lesson: [
      "Chill the bottle well; cold glass and cold gas make it work. Remove the foil and the wire cage completely.",
      "Find the vertical seam running up the side of the bottle. Where it meets the lip at the top is the weak point you will strike.",
      "Hold the bottle at a 30-degree angle, pointed away from people and anything breakable. Rest the back (blunt) edge of a heavy knife or sabre flat against the glass.",
      "Slide the blade firmly and confidently up the seam into the lip. Do not chop; it is a smooth, committed slide. The lip snaps clean off and flies away with the cork."
    ],
    task: "Practise the slide motion on an empty, dry bottle first, slowly, ten times. Then do it for real with a cheap bottle of sparkling wine.",
    tip: "Confidence and a clean follow-through matter more than force. Point it well away from faces and windows, and never look down the neck."
  },
  {
    day: 2, title: "Pick a basic lock", category: "practical",
    why: "Lock picking is part magic trick, part eye-opener: once you have raked open a cheap padlock in thirty seconds you will never trust one again. It is a genuine dexterity skill, and understanding how locks fail makes you smarter about your own security.",
    lesson: [
      "Get a clear practice lock or a cheap padlock and a basic pick set with a tension wrench and a rake.",
      "Insert the tension wrench into the bottom of the keyhole and apply light, steady rotational pressure, the direction the key would turn. This is the most important and most underdone part.",
      "Insert the rake above it and scrub it in and out while keeping that gentle tension. You are bouncing the internal pins up to the shear line one by one.",
      "When enough pins set, the cylinder gives and rotates open. Feel for subtle clicks and feedback through the tension wrench; it is a listening game as much as a moving one."
    ],
    task: "Spend twenty minutes raking open a cheap padlock. Once it opens, do it five more times to feel the tension that works.",
    tip: "Only ever pick locks you own. Light tension is the secret; nearly everyone presses too hard and jams the pins."
  },
  {
    day: 3, title: "Solve a Rubik's cube", category: "mind",
    why: "The cube looks like raw genius and is actually a handful of memorised sequences. Learning the beginner method gives you a reliable trick for life and a small, satisfying proof that 'impossible' usually just means 'unlearned'.",
    lesson: [
      "Learn the language: each face (Up, Down, Left, Right, Front, Back) turns clockwise by its letter, or anticlockwise with an apostrophe. That is all the notation you need.",
      "Solve it in layers, not faces. First make a white cross, then the white corners to finish the top layer.",
      "Solve the middle layer edges with one mirrored algorithm. Then make the yellow cross and orient the last layer.",
      "Finish by positioning the last corners and edges with two more short algorithms. Seven stages, each a sequence you repeat until it is muscle memory."
    ],
    task: "Follow a beginner-method guide and solve the cube once, all the way, even if it takes an hour with notes. Then do it again.",
    tip: "Do not try to be clever. Trust the algorithms exactly as written; understanding why they work comes later, after your hands know them."
  },
  {
    day: 4, title: "Whistle loud enough to stop a taxi", category: "body",
    why: "The piercing two-finger whistle carries across a street, a field, or a noisy room. It is pure technique, not lung power, and it is genuinely useful for hailing a cab, calling a dog, or cutting through a crowd.",
    lesson: [
      "Make an A shape with the thumb and index finger of one hand, or use both index fingers meeting at a point.",
      "Pull your lips in over your teeth. Place your fingertips just inside, pushing your tongue back and curling its tip down.",
      "Your fingers pin your lower lip firm. Blow steadily down across the back of your fingers and your folded tongue, not straight out.",
      "Adjust your tongue by tiny amounts while blowing until you catch the shriek. The whole skill is finding that one sweet spot."
    ],
    task: "Spend ten focused minutes experimenting with tongue position. Most people get their first real whistle in a single session.",
    tip: "Keep your lips tight and dry, and aim the air downward. A breathy whoosh means your tongue is too far forward."
  },
  {
    day: 5, title: "Read the Cyrillic alphabet", category: "mind",
    why: "In an afternoon you can go from squiggles to actually sounding out Russian, Bulgarian, or Serbian words. It is enormously satisfying, brilliant for travel, and far easier than people assume because many letters are old friends in disguise.",
    lesson: [
      "Start with the freebies, letters that look and sound like English: А, К, М, О, Т sound roughly like a, k, m, o, t.",
      "Learn the false friends, letters that look familiar but sound different: В is 'v', Н is 'n', Р is 'r', С is 's', У is 'u'.",
      "Then the genuinely new shapes: Б 'b', Г 'g', Д 'd', Ж 'zh', П 'p', Ф 'f', Я 'ya', Ю 'yu'.",
      "Practise by decoding real words: РЕСТОРАН is restoran, ТАКСИ is taksi, МЕТРО is metro. Suddenly signs make sense."
    ],
    task: "Learn the alphabet in groups, then read ten real Cyrillic words (try metro maps or product names) out loud and check yourself.",
    tip: "Group letters by familiar / false-friend / new. The false friends are where everyone trips, so drill those hardest."
  },
  {
    day: 6, title: "Sign language: the alphabet and key phrases", category: "social",
    why: "Knowing the manual alphabet and a handful of signs lets you finger-spell any word and connect with Deaf people you would otherwise pass by. It is a beautiful, practical skill and the alphabet alone is learnable in one sitting.",
    lesson: [
      "Learn the manual alphabet first. With it you can spell out any word, which means you are never fully stuck even before you know vocabulary.",
      "Add the highest-value phrases: hello, thank you, please, sorry, my name is, nice to meet you, yes, no.",
      "Sign language is not just hands. Facial expression and body language carry grammar and tone, so let your face match your meaning.",
      "Note that sign languages differ by country (ASL, BSL, SASL). Pick the one used where you live so you can actually use it."
    ],
    task: "Learn the full manual alphabet and finger-spell your own name and three others smoothly. Then learn five everyday phrases.",
    tip: "Practise finger-spelling shop signs and number plates as you go about your day. Constant tiny reps beat one long session."
  },
  {
    day: 7, title: "Touch-type without looking", category: "practical",
    why: "Typing without looking is one of the highest-return skills of modern life: it frees your eyes and attention for thinking instead of hunting for keys. Most people peck for decades when a couple of weeks of practice would double their speed.",
    lesson: [
      "Find the home row. Rest your left fingers on A S D F and right on J K L semicolon. Feel for the raised bumps on F and J; they let you find home without looking.",
      "Every key has an assigned finger. Each finger reaches up or down to its own keys and always returns to home. Resist looking down, even when it is slow.",
      "Accuracy before speed. Type slowly and correctly; speed is a by-product of never having to glance down or fix mistakes.",
      "Use a typing tutor that drills weak keys. Fifteen minutes a day for two weeks rewires the habit completely."
    ],
    task: "Do a typing test to get your baseline words-per-minute, then do one fifteen-minute tutor session with your eyes off the keys.",
    tip: "Cover your hands with a cloth if you keep peeking. Slow-and-correct now becomes fast-and-automatic far quicker than you expect."
  },
  {
    day: 8, title: "Excel: lookups and pivot tables", category: "mind",
    why: "These two features separate people who fight spreadsheets from people who command them. A lookup pulls matching data across tables in seconds; a pivot table summarises thousands of rows with a few drags. This is the skill that quietly impresses every boss.",
    lesson: [
      "VLOOKUP or the newer XLOOKUP finds a value in one column and returns the matching value from another. 'Find this order number, give me its customer.' It replaces hours of manual cross-referencing.",
      "Build one slowly: tell it what to look up, where to look, and what to bring back. Get one working before you trust it on real data.",
      "A pivot table summarises a big table without formulas. Select your data, insert a pivot table, then drag fields into Rows, Columns, and Values.",
      "Drag 'Region' to Rows and 'Sales' to Values and instantly see totals per region. Rearrange the drags to ask new questions in seconds."
    ],
    task: "Take any list with categories and numbers, build one working lookup, and make one pivot table that totals a number by category.",
    tip: "Start with tiny, fake data you fully understand. Watching a lookup work on five rows teaches more than staring at five thousand."
  },
  {
    day: 9, title: "The keyboard shortcuts that save hours", category: "practical",
    why: "Reaching for the mouse a hundred times a day is a slow leak of your time and focus. A core set of shortcuts, the same across almost every program, makes you visibly faster and keeps you in flow instead of hunting through menus.",
    lesson: [
      "Master the universal core first (use Cmd on Mac, Ctrl on Windows): copy, cut, paste, undo, redo, save, select-all, find.",
      "Learn window and tab control: switch apps, switch tabs, close a tab, reopen a closed tab. These alone reclaim minutes every hour.",
      "Add text-editing power moves: jump word by word, select to the end of a line, delete a whole word. Editing without arrowing one character at a time is transformative.",
      "Learn screenshots and the emoji or clipboard tools your system offers. Each shortcut feels small; together they compound enormously."
    ],
    task: "Pick five shortcuts you do not currently use and force yourself to use them all day, no mouse for those actions.",
    tip: "Put a sticky note of your five target shortcuts on your monitor. After three days they stick and you remove the note."
  },
  {
    day: 10, title: "Speed-read and skim for the point", category: "mind",
    why: "You will never read everything you want to. Skimming well lets you extract the core of an article or report in a fraction of the time, so you can decide what deserves a proper read. It is a genuine superpower for study and work.",
    lesson: [
      "Read the title, headings, and the first and last paragraphs first. Writers put their main point at the top and the bottom.",
      "In each paragraph the first sentence usually carries the main idea. Reading first sentences across a section gives you the spine of the argument.",
      "Stop subvocalising, the inner voice that 'speaks' each word. Let your eyes take in chunks of three or four words at a time instead of one.",
      "Decide your purpose before you start: gist, one specific fact, or judging if it is worth a full read. Each needs a different scan."
    ],
    task: "Skim a long article in two minutes using this method, write its main point in one sentence, then read properly to check you were right.",
    tip: "Skimming is for deciding and extracting, not deep understanding. Know which one you actually need before choosing your pace."
  },
  {
    day: 11, title: "Sharpen a kitchen knife", category: "practical",
    why: "A dull knife is the dangerous one: it slips because you press harder. A sharp knife is safer, faster, and turns cooking from a chore into a pleasure. You do not need expensive gear, just a whetstone and the right angle.",
    lesson: [
      "Soak a water whetstone for ten minutes. Place it on a damp cloth so it cannot slide.",
      "Hold the blade at about a 20-degree angle to the stone, roughly two stacked coins of gap under the spine.",
      "Push the blade across the stone edge-first, as if shaving a thin layer off it, from heel to tip, keeping that angle dead constant.",
      "Do equal strokes each side, around ten per side, then test on a tomato or a sheet of paper. Finish on the smooth (fine) side of the stone."
    ],
    task: "Sharpen your most-used knife, then slice a ripe tomato. Feel the difference between before and after.",
    tip: "Consistency of angle beats pressure every time. Let the stone do the work with light, even strokes."
  },
  {
    day: 12, title: "Chop an onion fast and safely", category: "practical",
    why: "The onion is in almost every savoury dish, and the proper technique is faster, safer, and gives you even pieces that cook evenly. Watching someone dice an onion in fifteen seconds is the clearest sign they can actually cook.",
    lesson: [
      "Cut the onion in half through the root. Peel, and leave the root end intact; it holds the layers together while you cut.",
      "Lay a half flat. Make horizontal cuts toward the root, then vertical cuts down, still not cutting through the root.",
      "Now slice across and the onion falls apart into an even dice. Closer cuts mean a finer dice.",
      "Use the claw grip: curl the fingertips of your guiding hand under, knuckles forward, so the blade rides against your knuckles and never your fingertips."
    ],
    task: "Dice one onion using the root-anchor and claw-grip method. Then do a second one, a little faster, focusing on even pieces.",
    tip: "A sharp knife and the claw grip are what keep your fingers safe. Speed comes naturally once the technique is grooved."
  },
  {
    day: 13, title: "A versatile mother sauce", category: "creative",
    why: "Learn one base sauce and you can spin out dozens of meals from it. A roux-based white sauce becomes cheese sauce, the base of a lasagne, a creamy pasta, or a gratin. This is the lever that turns 'ingredients' into 'dinner'.",
    lesson: [
      "Make a roux: melt equal parts butter and flour in a pan and cook it for a minute, stirring, to lose the raw flour taste.",
      "Add milk slowly, a splash at a time, whisking constantly so it stays smooth. It will thicken into a silky bechamel.",
      "Season with salt, pepper, and a little nutmeg. This plain white sauce is your blank canvas.",
      "Now riff: stir in grated cheese for a cheese sauce, mustard and herbs for fish, or use it to layer a lasagne. One base, many dinners."
    ],
    task: "Make a bechamel from scratch, then turn it into a cheese sauce and pour it over pasta or vegetables.",
    tip: "Add the milk gradually and keep whisking. Lumps come from dumping cold milk in all at once; patience keeps it glossy."
  },
  {
    day: 14, title: "A showstopper dessert: lava cake", category: "creative",
    why: "The molten chocolate fondant looks like restaurant wizardry and is genuinely simple, with few ingredients and almost no technique. Pull one out at a dinner and you instantly look like you can cook, with about fifteen minutes of effort.",
    lesson: [
      "Melt dark chocolate with butter until smooth. Let it cool slightly so it does not cook the eggs.",
      "Whisk eggs and sugar until pale, then fold in the chocolate and a small amount of flour. The low flour is what keeps the centre molten.",
      "Pour into buttered, cocoa-dusted ramekins. You can chill them now and bake straight from the fridge later, which makes it dinner-party proof.",
      "Bake hot and short, around 12 minutes, until the edges are set but the middle still wobbles. Turn out and serve immediately."
    ],
    task: "Make two lava cakes. Bake one at the recipe time and check the centre; adjust by a minute next time to nail your oven.",
    tip: "The oven timing is everything: too long and the middle sets, too short and it collapses. Find your exact minute with a test run."
  },
  {
    day: 15, title: "Make proper barista coffee at home", category: "creative",
    why: "Café coffee is mostly technique, not a magic machine. Learning grind, ratio, and timing lets you make a genuinely excellent cup at home for a fraction of the price, and it is a daily ritual you will use forever.",
    lesson: [
      "Freshness and grind matter most. Use beans ground just before brewing; grind size should match your method, finer for espresso, coarser for a French press.",
      "Weigh, do not guess. A good starting ratio is about 1 gram of coffee to 16 grams of water for filter. Adjust to taste from there.",
      "Water should be just off the boil, around 92 to 96 degrees. Boiling water scorches the grounds and makes it bitter.",
      "For pour-over, wet the grounds first and let them bloom for 30 seconds, then pour in slow circles. Even saturation is the whole game."
    ],
    task: "Brew one cup paying attention to grind, ratio, and water temperature. Change one variable tomorrow and taste the difference.",
    tip: "Buy a cheap scale before anything else. Consistent weighing improves your coffee more than any expensive gadget."
  },
  {
    day: 16, title: "Fix a running or clogged toilet", category: "practical",
    why: "A toilet has three simple parts, and a running one wastes water and money daily. Knowing how to fix it yourself saves a call-out fee and the helpless feeling of standing over a problem you do not understand.",
    lesson: [
      "Lift the cistern lid. Inside are three things: the flapper or seal at the bottom, the fill valve, and the float that tells it when to stop.",
      "Constantly running usually means the flapper is not sealing. Check it is clean, sits flat, and that its chain is not too tight or tangled.",
      "Water running into the overflow tube means the float is set too high. Adjust it down so the water stops below the top of the overflow.",
      "For a clog, use a flange plunger: get a tight seal over the hole and push-pull firmly. Most clogs clear with steady plunging, not a single hard shove."
    ],
    task: "Take the lid off your cistern and identify all three parts by sight. Flush it and watch the full cycle so you understand what each does.",
    tip: "Turn off the small valve behind the toilet before any hands-on fix. A five-minute YouTube clip of your exact part seals the knowledge."
  },
  {
    day: 17, title: "Hang a picture or shelf dead straight", category: "practical",
    why: "A crooked shelf or a frame that rips out of the wall is the mark of a guess. Doing it properly, level, anchored, and at the right height, takes ten minutes and makes your space look instantly more put-together.",
    lesson: [
      "Find what is behind the wall. In a stud or brick wall, screw into the solid part; in plasterboard with nothing behind, use wall plugs or proper plasterboard anchors so it cannot pull out.",
      "Mark your fixing points with a pencil. Use a spirit level (or your phone's level app) to get them perfectly horizontal before you drill.",
      "Drill a pilot hole the size of your plug, tap the plug in flush, then drive the screw, leaving a little proud if you are hanging on it.",
      "Hang art at eye level: the centre of the picture about 145 to 150 cm from the floor, not tucked up near the ceiling as people tend to."
    ],
    task: "Hang one frame or shelf using a level and the right fixing for your wall type. Check it with the level once more before you trust it.",
    tip: "Match the plug and drill bit to the screw; the packet tells you the sizes. The wrong-size hole is why fixings spin loose."
  },
  {
    day: 18, title: "Sew on a button and fix a hem", category: "practical",
    why: "A lost button or fallen hem sends most people to the bin or the tailor. Five minutes with a needle saves the garment and the money. It is a calm, capable little skill that pays off the rest of your life.",
    lesson: [
      "Thread the needle and tie a knot in the end of a doubled thread. Doubling makes it stronger and faster.",
      "For a button, come up from underneath through one hole, down through the next, and repeat six to eight times. Lay a matchstick across the top first to leave a slack 'shank' so the button sits properly.",
      "Remove the matchstick, wind the thread around the slack threads under the button a few times to form the shank, then knot off underneath.",
      "For a fallen hem, use a slip stitch: tiny stitches that catch only a thread or two of the outer fabric so they are invisible from the front."
    ],
    task: "Sew a button onto a scrap or a shirt that needs one. Then repair one fallen hem with small, near-invisible stitches.",
    tip: "Leave a thread shank under the button so it has room to sit through the buttonhole. Buttons sewn flat are a nightmare to fasten."
  },
  {
    day: 19, title: "Iron a shirt properly", category: "practical",
    why: "A well-ironed shirt changes how you are seen and how you feel. It takes three minutes once you know the order, and the wrong order means re-creasing what you just smoothed.",
    lesson: [
      "Start with the collar, flat, ironing from the points inward. Then the cuffs, unbuttoned and opened out flat.",
      "Do the sleeves next: lay each flat, line up the seam, and press from shoulder to cuff. Then the yoke, the panel across the shoulders.",
      "Finally the body, working around from one front panel, across the back, to the other front. The big flat areas go last.",
      "Use steam or a light mist for stubborn creases, and match the iron's heat to the fabric or you will scorch it."
    ],
    task: "Iron one shirt in the order collar, cuffs, sleeves, yoke, body. Notice how doing the big panels last keeps them crisp.",
    tip: "Iron shirts slightly damp, or mist them first. Bone-dry cotton fights you; a little moisture lets creases drop out instantly."
  },
  {
    day: 20, title: "Pack a suitcase like a pro", category: "practical",
    why: "Good packing fits more in, arrives wrinkle-free, and means you breeze through with hand luggage while others wrestle bursting bags and wait at carousels. It is a small skill that removes a recurring travel headache.",
    lesson: [
      "Roll soft items (t-shirts, underwear, jeans) instead of folding. Rolling saves space and causes fewer hard creases.",
      "Lay structured items (blazers, smart shirts) flat on top, or use the bundle method, wrapping them around a core so they do not crease sharply.",
      "Put heavy things (shoes, toiletries) at the bottom near the wheels so the bag is stable and balanced. Stuff socks inside shoes to use dead space.",
      "Keep liquids, chargers, and one change of clothes in a separate accessible pouch. Packing cubes turn the whole bag into tidy, findable sections."
    ],
    task: "Pack for a real or pretend three-day trip using rolling and bottom-weighting. See how much smaller a bag you actually need.",
    tip: "Lay everything out, then remove a third. Almost everyone overpacks; you wear far less than you bring."
  },
  {
    day: 21, title: "Change a flat tyre", category: "practical",
    why: "A flat can happen anywhere, and waiting hours for roadside help is miserable when the fix is fifteen minutes of work you can do yourself. This is self-sufficiency at its most concrete.",
    lesson: [
      "Pull over somewhere flat and firm, well off the road. Put the handbrake on and hazard lights on. Get the spare, jack, and wheel brace from the boot.",
      "Loosen the wheel nuts about half a turn while the wheel is still on the ground, so it cannot spin. They are tight; use your bodyweight on the brace.",
      "Position the jack under the car's reinforced jacking point (check the manual), and raise the car until the flat tyre is just off the ground.",
      "Remove the nuts, swap the wheel, hand-tighten the nuts in a star pattern, lower the car, then fully tighten in that same crisscross order."
    ],
    task: "In your driveway, locate your jack, brace, and jacking points, and practise loosening (not removing) the nuts so they are not a mystery in an emergency.",
    tip: "Tighten nuts in a star pattern, not a circle, so the wheel seats evenly. A 'space-saver' spare is for limping to a garage, not for cruising."
  },
  {
    day: 22, title: "Jump-start a car", category: "practical",
    why: "A dead battery is one of the most common car failures and one of the easiest to fix, if you know the cable order. Get it wrong and you can spark, damage electronics, or hurt yourself. Get it right and you are moving in five minutes.",
    lesson: [
      "Park the working car nose to nose, engines off. Get your jump leads: one red (positive), one black (negative).",
      "Connect in strict order: red to the dead battery's positive, red to the good battery's positive, black to the good battery's negative, then black to an unpainted metal point on the dead car's engine block, away from the battery.",
      "Start the working car, let it run a minute, then start the dead car. That last black clamp on bare metal, not the battery, avoids igniting battery gas.",
      "Once running, remove the clamps in exact reverse order. Drive the revived car for at least twenty minutes to recharge the battery."
    ],
    task: "Read your jump leads' order until you can recite it: red dead, red good, black good, black metal. Locate your battery terminals under the bonnet.",
    tip: "The order matters for safety, not neatness. The final earth clamp goes on bare engine metal, never directly on the dead battery's negative."
  },
  {
    day: 23, title: "Parallel park", category: "practical",
    why: "Parallel parking is the manoeuvre that makes drivers sweat, and it is pure reference points. Once someone gives you the markers, you can slot into a tight space first try, every time, and stop circling the block.",
    lesson: [
      "Pull up alongside the car in front of your target space, leaving about half a metre gap, your back wheels roughly level with its back bumper.",
      "Reverse slowly while turning the wheel fully toward the kerb. Watch for the far car's headlight or the kerb to appear in your window.",
      "When your car is at about 45 degrees, straighten the wheel and keep reversing until your front clears the car ahead.",
      "Now turn the wheel fully the other way and reverse to bring the front in. Straighten up and adjust forward and back to centre."
    ],
    task: "Set up two boxes or bins as 'cars' in an empty car park and practise the reference points until you slot in cleanly five times.",
    tip: "Go slow, steer fast. The car barely moves while you can spin the wheel a lot, so speed only costs you precision."
  },
  {
    day: 24, title: "Tie a full Windsor and a bow tie", category: "practical",
    why: "A fat, symmetrical Windsor knot looks sharp for interviews and weddings, and tying a real bow tie (not a clip-on) quietly marks you as someone who has their act together. Both are simple sequences once shown.",
    lesson: [
      "Windsor: start with the wide end on your right, hanging much lower. Cross it over the narrow end, then up through the neck loop and down.",
      "Wrap the wide end around behind, up through the loop again on the other side, then across the front, up through the loop once more, and down through the front knot you have formed. Tighten and centre.",
      "Bow tie: it is literally tying a shoelace around your neck. Cross, loop one end through, then fold both ends into bows and tie them together.",
      "The bow tie looks messy at first and that is correct; a real one has slight imperfections. Adjust the loops until it sits even."
    ],
    task: "Tie a full Windsor and check it in the mirror for symmetry. Then attempt a bow tie three times; the third will look right.",
    tip: "For the Windsor, the wide end does all the moving. For the bow tie, remember it is just a shoelace bow at your throat."
  },
  {
    day: 25, title: "Take a photo that isn't boring", category: "creative",
    why: "Everyone has a camera and most photos are flat because of three fixable habits. A few composition rules instantly lift your shots from snapshots to images people stop to look at, with the phone already in your pocket.",
    lesson: [
      "Rule of thirds: imagine a nine-square grid (your phone can show it) and place your subject on a line or intersection, not dead centre.",
      "Find the light. Shoot with light behind you or to the side, not behind your subject. Soft window light or the golden hour beats harsh midday sun.",
      "Change your height and distance. Crouch, climb, get close, fill the frame. The boring photo is almost always taken standing, straight on, from too far.",
      "Check the background before you press. A pole growing out of someone's head ruins an otherwise good shot, and you only notice it later."
    ],
    task: "Take ten photos of one ordinary object from different angles, heights, and light. Pick the best and work out exactly why it wins.",
    tip: "Tap to focus, then drag to set exposure. Slightly darker is usually more atmospheric than a blown-out bright photo."
  },
  {
    day: 26, title: "Hand-lettering and better handwriting", category: "creative",
    why: "Neat, confident lettering makes cards, notes, and labels look intentional, and faux-calligraphy is a genuinely impressive party-and-gift skill. Improving your everyday handwriting is just as useful and surprisingly trainable as an adult.",
    lesson: [
      "Faux calligraphy: write a word in normal cursive, then go back and add a second line on every downstroke (the strokes where your pen moves down). Fill those gaps in.",
      "That single trick, thick downstrokes and thin upstrokes, is what makes lettering look elegant, and it works with any pen.",
      "For everyday handwriting, slow down and focus on consistency: even letter height, even slant, even spacing. Legibility is consistency, not speed.",
      "Drill the letters you write worst. Most people have three or four problem letters that drag the whole hand down."
    ],
    task: "Write your name and a short quote in faux calligraphy. Then write a sentence in your normal hand, slowly, focusing on even spacing.",
    tip: "Thick on the way down, thin on the way up. That one rule is the entire visual secret of beautiful lettering."
  },
  {
    day: 27, title: "Remember anyone's name", category: "social",
    why: "Forgetting names is not a memory defect, it is an attention gap: you never encoded the name because you were planning what to say next. A few seconds of deliberate attention fixes it, and people feel genuinely valued when you remember.",
    lesson: [
      "When you hear the name, say it back at once: 'Nice to meet you, Sarah.' This forces you to actually hear it.",
      "Use it once more within the next minute of conversation. Twice total is usually enough to lock it in.",
      "Make a quick mental link: an image, a rhyme, someone else with that name. Sarah with the red scarf.",
      "If you miss it, ask again immediately. 'Sorry, your name again?' is always fine and far better than avoiding the person for a year."
    ],
    task: "Today, repeat the name of every new person you meet at least once out loud. Notice how much better your recall is by evening.",
    tip: "Use their name again when you say goodbye. The end of an interaction is a free second chance to cement it."
  },
  {
    day: 28, title: "Tell a story that lands", category: "social",
    why: "People remember stories, not facts. A short, well-shaped story makes you better in interviews, toasts, pitches, and at the dinner table. Most people ramble because they hold no shape in mind. Give it a shape.",
    lesson: [
      "Start in the action, not the backstory. 'So I'm standing there holding a flaming pan' beats 'So last Tuesday I decided to cook.'",
      "Every story needs tension: something the listener wants resolved. State what is at stake or what could go wrong early.",
      "Cut everything that does not serve the point. Stray names, dates, and detours kill momentum; keep only what builds to the payoff.",
      "Land the ending on purpose. Know your last line before you begin. A story that fizzles trains people to stop listening to you."
    ],
    task: "Take a small thing that happened this week and tell it to someone in under a minute, opening in the action and ending on a clear line.",
    tip: "Rehearse out loud, alone, in the car. Hearing yourself ramble is the fastest way to learn what to cut."
  },
  {
    day: 29, title: "Negotiate a price or a salary", category: "money",
    why: "Most people accept the first number out of discomfort and quietly lose thousands over a lifetime. Negotiation is a learnable, polite skill, not a confrontation, and a single good conversation can be worth more than months of saving.",
    lesson: [
      "Do your homework. Know the market rate or the item's real value before you open your mouth; information is your strongest lever.",
      "Let the other side name a number first where you can. Then anchor: counter higher (or lower, if buying) than your true target, because the result usually lands between the two opening numbers.",
      "Use silence. After you state your number, stop talking. The discomfort of the pause pressures the other side to move, not you.",
      "Never negotiate against yourself or accept on the spot if it is big. 'Let me think about that' is a complete, powerful sentence."
    ],
    task: "Negotiate one real thing this week: a bill, a purchase, a fee. Open with a number, then go quiet and let them respond.",
    tip: "Whoever is more willing to walk away holds the power. Decide your walk-away point before you start and hold it."
  },
  {
    day: 30, title: "Mental maths: tips, splits and discounts", category: "money",
    why: "Fumbling with the calculator while everyone watches is a small, avoidable stress. Quick mental maths makes you the calm, capable one at the table, and the methods are embarrassingly simple once someone spells them out.",
    lesson: [
      "Ten percent is just moving the decimal one place left: 240 becomes 24. This is your anchor for everything else.",
      "For 15 percent, take the 10 percent and add half of it: 24 plus 12 is 36. For 20 percent, just double the 10 percent: 48.",
      "Discounts: 30 percent off means you pay 70 percent. Find 10 percent, multiply by 7. A 30-percent-off 240 item costs 168.",
      "To split a bill, round the total up to an easy number to divide, work out the per-person share, and let the rounding cover the change."
    ],
    task: "Next time you pay for anything, work out the 10, 15, and 20 percent figures, and any discount, in your head before reaching for your phone.",
    tip: "Always start by finding 10 percent. Every other percentage and discount is just built from that one easy move."
  }
];
