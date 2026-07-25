// File version: 6
/* Loom sySTEMs & ecosySTEMs — packaged lessons built from LoomSTEM Cells.
   Pure data, same philosophy as cells/*.js: no interpreter logic here,
   just a sequence of steps referencing Cells that already exist and work.

   Step shape:
     {type:'explain', text}                    — read this, then continue
     {type:'cell', cellId, task}                — go run a real Cell, then continue
     {type:'reflect', text}                     — a question to think about, then continue

   A sySTEM has one `subject`. An ecosySTEM has `subjects` (2 or more) —
   that's the only structural difference; the player renders both the
   same way.
*/
window.LOOM_SYSTEMS = window.LOOM_SYSTEMS || [];
window.LOOM_ECOSYSTEMS = window.LOOM_ECOSYSTEMS || [];

window.LOOM_SYSTEMS.push(
  {
    id: 'sy-shapes-angles',
    title: 'Shapes & Angles',
    subject: 'maths',
    keyStage: ['KS2', 'KS3'],
    blurb: 'Every shape LoomSTEM draws is really just angles and repeats — five short stops to see how predictable that makes them.',
    steps: [
      {type:'explain', text:'Every shape LoomSTEM draws is really just angles and repeats. Let\'s see how predictable that makes them, one shape at a time.'},
      {type:'cell', cellId:'square', task:'Run the square. Count the turns as it draws — why exactly 4, and why 90° each time?'},
      {type:'cell', cellId:'triangle', task:'Now the triangle. Before you press Run, predict the turn angle: 360 ÷ 3 = ?'},
      {type:'reflect', text:'The triangle turned 120° each time, not 60°. If a shape\'s interior angle feels like the "obvious" number, why is the turtle\'s turn angle actually the exterior angle instead?'},
      {type:'cell', cellId:'polygon', task:'Change "sides" to 6, predict the turn angle using 360 ÷ sides, then run it to check.'},
      {type:'reflect', text:'What\'s the rule connecting number of sides to turn angle? Would it still work for 100 sides? What would that shape basically look like?'},
      {type:'cell', cellId:'star', task:'The star breaks the simple pattern on purpose — predict what a 144° turn does before running it.'},
      {type:'reflect', text:'A pentagon (5 sides) turns 72° per step. The star also uses 5 points but turns 144° — exactly double. Why does doubling the turn angle turn a pentagon into a star?'}
    ]
  },
  {
    id: 'sy-real-physics',
    title: 'Real Physics, Real Numbers',
    subject: 'science',
    keyStage: ['KS3'],
    blurb: 'The falling object, the rollercoaster, and the reactivity series all run on real formulas and real data — not just "looks about right."',
    steps: [
      {type:'explain', text:'Every experiment in the Lab uses a real formula or real data, not just numbers that look plausible. This walk-through proves it to yourself, one experiment at a time.'},
      {type:'cell', cellId:'fall', task:'Run the falling object with the default settings. Before it finishes, guess roughly which tick it will land on.'},
      {type:'reflect', text:'Try doubling gravity and running it again. Did it land in roughly half the ticks, or something else? What does that tell you about how gravity affects falling time?'},
      {type:'cell', cellId:'coaster', task:'Run the rollercoaster as-is. It\'s deliberately tuned a little too wild — read the verdict at the end.'},
      {type:'reflect', text:'Try changing just the second track point (the big drop) to something gentler. What happened to the total thrill score, and why did that one number matter more than the others?'},
      {type:'cell', cellId:'reactivity', task:'Run the reactivity Cell as-is — potassium then copper, in the same acid.'},
      {type:'reflect', text:'Potassium is roughly 10x more reactive than copper on the scale this Cell uses. Does the temperature change you saw roughly match that ratio? Why might it not be exact?'}
    ]
  },
  {
    id: 'sy-code-reuse',
    title: 'Code That Reuses Itself',
    subject: 'technology',
    keyStage: ['KS2', 'KS3'],
    blurb: 'Three real ideas from computer science — reusable functions, Boolean logic, and efficient searching — each one genuinely running, not just described.',
    steps: [
      {type:'explain', text:'Sequence and loops get you a long way, but real programs lean on three more ideas: writing something once and reusing it, combining true/false conditions logically, and searching efficiently instead of just checking everything one at a time. This walk-through is all three.'},
      {type:'cell', cellId:'function', task:'Run the reusable shape Cell. Before it finishes, predict: will the second square look different from the first, and why, given it\'s the same defined shape both times?'},
      {type:'reflect', text:'The function was defined once but called twice with different sizes. What would you have had to do instead if LoomScript didn\'t have functions at all?'},
      {type:'cell', cellId:'logic', task:'Predict all three LED states (AND, OR, NOT A) before you press Run — then check.'},
      {type:'reflect', text:'The AND light only turns on when both sensors are true. Where else in real life — not just circuits — do you need two things to both be true before something happens?'},
      {type:'cell', cellId:'search', task:'Before you press Run, guess how many guesses binary search will need for a number between 1 and 100. Then run it and check.'},
      {type:'reflect', text:'A linear search checking one number at a time could need up to 100 guesses; binary search never needs more than 7. What would happen to that gap if the range were 1 to 1,000,000 instead of 1 to 100?'}
    ]
  },
  {
    id: 'sy-build-to-last',
    title: 'Build It to Last',
    subject: 'engineering',
    keyStage: ['KS2', 'KS3'],
    blurb: 'Gears, circuits, and towers all fail in a real, predictable way when you push past their limits — the same "design within constraints" thinking, in three different materials.',
    steps: [
      {type:'explain', text:'Engineering is really just design within real limits — a mechanism has to turn the right speed, a circuit has to carry the right voltage, a structure has to carry its own height. Push any of them too far and they fail in a genuine, predictable way, not a random one. This walk-through hits all three.'},
      {type:'cell', cellId:'gears', task:'Run the default 8/24 gear setup. Before it finishes, predict: will the second gear spin faster or slower than the first, and which direction?'},
      {type:'reflect', text:'A small gear driving a big one turns it slower but with more force. Where would you actually want that trade — and where would you want the opposite, a fast but weak turn?'},
      {type:'cell', cellId:'circuit', task:'Run the default circuit. Then try the "6 cells" palette button — predict whether the bulb survives before you run it.'},
      {type:'reflect', text:'The bulb has a fixed voltage rating and blows past it — that\'s not a bug, it\'s exactly how real components work. Why do real engineers deliberately rate components below their true breaking point, rather than right at it?'},
      {type:'cell', cellId:'tower', task:'Run the default tower (base 3, 8 blocks). Then try a base of 2 with the same 8 blocks — predict whether it survives before running.'},
      {type:'reflect', text:'All three — gears, circuit, tower — have one thing in common: a hard number where things stop working. Which of the three limits would be cheapest to redesign around in a real product, and which would be most expensive?'}
    ]
  },
  {
    id: 'sy-growing-patterns',
    title: 'Growing Patterns',
    subject: 'maths',
    keyStage: ['KS2', 'KS3'],
    blurb: 'Not every pattern is a fixed shape — some grow, one step at a time, by the same small rule applied over and over. A different kind of maths than angles: accumulation.',
    steps: [
      {type:'explain', text:'The Shapes & Angles sySTEM was about fixed rules — a square always turns 90°, always. This one is about patterns that grow: the same small rule, applied again and again, building into something much bigger than any single step.'},
      {type:'cell', cellId:'spiral', task:'Run the spiral. Watch the "len" value — before it finishes, predict whether the spiral keeps curling tighter, or opens outward, and why.'},
      {type:'reflect', text:'The spiral adds 4 to "len" every single loop — the rule never changes. So why does the shape look so different near the start compared to near the end, if the rule applied each time is identical?'},
      {type:'cell', cellId:'solar', task:'Let 10 years pass. Mercury and Neptune both follow one simple rule each tick (move forward by a fixed fraction of their orbit) — watch how differently that plays out for each.'},
      {type:'reflect', text:'A spiral growing by 4 each step and a planet orbiting by a fixed fraction each tick are the same underlying idea: repeat a fixed small change, many times. Where else — savings growing in a bank account, a rumour spreading, a plant growing — have you seen a fixed small rule add up to something big?'}
    ]
  },
  {
    id: 'sy-money-that-grows',
    title: 'Money That Grows Itself',
    subject: 'maths',
    keyStage: ['KS2', 'KS3'],
    blurb: 'Two ways of adding up over time — a fixed amount each step, and a fixed percentage each step — and why they end up nothing alike.',
    steps: [
      {type:'explain', text:'Saving £4 more each week and earning 5% interest each year both sound like "steady growth." They are not the same kind of growth at all. This walk-through proves it with real numbers, not just a claim.'},
      {type:'cell', cellId:'spiral', task:'Run the spiral. It adds exactly 4 to "len" every single loop — the same fixed amount, every time. That\'s what saving a flat amount each week looks like.'},
      {type:'reflect', text:'If you saved a fixed £4 a week for a year (52 weeks), how much would you have? It\'s just multiplication — work it out before moving on.'},
      {type:'cell', cellId:'savings', task:'Run the savings Cell with the default numbers. Watch the yearly amounts — is the balance going up by the same amount each year, or a different amount?'},
      {type:'reflect', text:'The balance goes up by more each year, even though the rate (5%) never changes. Why would a fixed percentage of a growing number produce a growing increase, when a fixed amount (like the spiral\'s +4) never does?'},
      {type:'cell', cellId:'savings', task:'Try doubling the rate to 10% using the palette button, same 10 years. Predict first: will the final balance simply double too?'},
      {type:'reflect', text:'Doubling the rate almost certainly did *not* just double the final balance — compounding doesn\'t work in straight multiples. What does that tell you about why banks (and adverts) talk about interest rates so carefully?'}
    ]
  },
  {
    id: 'sy-secretly-maths',
    title: 'Games That Are Secretly Maths',
    subject: 'maths',
    keyStage: ['KS2', 'KS3'],
    blurb: 'A bowling scoreboard and a pool shot both hide a strict mathematical rule inside something that doesn\'t look like maths at all.',
    steps: [
      {type:'explain', text:'Nobody thinks of bowling or pool as "doing maths" — but a bowling scoreboard is a real algorithm, and a pool shot is real angle geometry, whether anyone notices or not. This walk-through pulls both rules out into the open.'},
      {type:'cell', cellId:'bowling', task:'Run the default game. Before the scoreboard finishes, predict: will Frame 1 (a strike) show a score of 10, or something bigger?'},
      {type:'reflect', text:'Frame 1 scored 19, not 10 — a strike scores 10 plus whatever you roll on your next two balls. That means you can\'t always know a frame\'s score the moment it happens. Which frame in the default game couldn\'t be scored straight away, and why?'},
      {type:'cell', cellId:'pool', task:'Before running the default shot (15°), predict: will it go straight into a pocket, or bounce off a rail first?'},
      {type:'reflect', text:'Try the "bank shot" palette button (40°) next. It still pots — just after bouncing off a rail first. The ball always leaves a rail at the exact same angle it arrived at. Where else does that exact rule apply, outside of pool?'},
      {type:'reflect', text:'Bowling scoring and pool shots don\'t look anything alike on the surface — one\'s arithmetic, one\'s angles. What\'s the actual connection: both are real activities where a strict, unbending rule decides the outcome, whether or not anyone playing realises it.'}
    ]
  }
);

window.LOOM_ECOSYSTEMS.push(
  {
    id: 'eco-thrill-ride',
    title: 'Design a Thrill Ride',
    subjects: ['science', 'engineering', 'maths'],
    keyStage: ['KS3'],
    blurb: 'A real ride designer needs gear ratios for the lift hill, energy and forces for the drops, and structural stability for the supports — all three, together.',
    steps: [
      {type:'explain', text:'A real themepark engineer designing a rollercoaster needs three different kinds of thinking at once: mechanisms to haul the cart uphill, physics to make the drops thrilling but safe, and structural stability so the supports don\'t fail. This walk-through is all three, in the order a real design process would hit them.'},
      {type:'cell', cellId:'gears', task:'The lift hill motor drives a gear pair. Run the default 8/24 setup, then try swapping to a big jump (6, 30) using the palette button — what happens to the output speed?'},
      {type:'reflect', text:'A smaller driving gear made the output turn slower but (in a real motor) with more force — that trade-off is exactly why lift hills use gear-down motors rather than a direct drive. Why would a designer want a slow, high-force climb rather than a fast one?'},
      {type:'cell', cellId:'coaster', task:'Now design the actual drops. Adjust the track points until the verdict says thrilling, not sick — that\'s the real design constraint a ride engineer works within.'},
      {type:'cell', cellId:'tower', task:'The ride\'s support tower needs to hold its height. Try a base width of 3 with more than 9 blocks — does it survive?'},
      {type:'reflect', text:'Bring it together: the gear ratio decides how the cart gets up, the track points decide how thrilling and safe the ride down is, and the base width decides whether the whole structure stays standing. Which of the three would you adjust first if the ride were judged "too tame" — and which would you never compromise on, no matter what?'}
    ]
  },
  {
    id: 'eco-search-the-sky',
    title: 'Search the Sky',
    subjects: ['science', 'technology'],
    keyStage: ['KS2', 'KS3'],
    blurb: 'Real astronomy generates huge amounts of data — real orbital periods spanning years, and a real search technique for finding one signal in all of it.',
    steps: [
      {type:'explain', text:'An astronomer scanning for a signal, or tracking a planet\'s position, is dealing with genuinely huge numbers and huge ranges — not a handful of values you can just eyeball. This walk-through pairs a real solar system simulation with the same search technique astronomers actually rely on to narrow down a huge range fast.'},
      {type:'cell', cellId:'solar', task:'Let 10 years pass. Watch how many times Mercury laps the Sun compared to Neptune, in the exact same stretch of time.'},
      {type:'reflect', text:'Neptune\'s real year is about 165 Earth years long. If you were an astronomer trying to confirm Neptune\'s exact orbital period just by watching and waiting, roughly how many Earth-years of patient observation would that take?'},
      {type:'cell', cellId:'search', task:'Imagine this isn\'t "guess my number" — it\'s narrowing down which of 100 possible radio frequencies carries a real signal. Run it, and count the guesses.'},
      {type:'reflect', text:'Real sky surveys scan millions of possible signal frequencies, not 100. Binary search needs at most 7 guesses for a range of 100 — roughly how many would it need for a range of a million? (Hint: each guess still only halves the range, however big it starts.)'}
    ]
  },
  {
    id: 'eco-how-machines-work',
    title: 'How Machines Work',
    subjects: ['engineering', 'science'],
    keyStage: ['KS2', 'KS3'],
    blurb: 'A gear train and an electrical circuit are both "machines" in the KS2 sense — mechanisms and electricity, the two building blocks of most real devices, side by side.',
    steps: [
      {type:'explain', text:'Most real machines are built from just two kinds of parts: mechanisms that move (gears, levers, pulleys) and circuits that power them. This walk-through looks at one of each, using the real relationships that govern both.'},
      {type:'cell', cellId:'gears', task:'Run the gears with the default 8/24 setup, then try the "big jump" palette button (6, 30). What happens to the output speed as the size gap grows?'},
      {type:'reflect', text:'If you needed a mechanism to turn something very slowly but very powerfully — like a car jack — would you want a bigger or smaller gap between the two gear sizes?'},
      {type:'cell', cellId:'circuit', task:'Run the default circuit (2 cells). Then try 1 cell alone using the palette button — does the bulb still light, just dimmer, or does something else happen?'},
      {type:'reflect', text:'A gear train and a circuit both follow a strict rule — one about ratios, one about voltage. Which one would be more dangerous to get wrong in a real product, and why?'}
    ]
  },
  {
    id: 'eco-chemistry-by-numbers',
    title: 'Chemistry by the Numbers',
    subjects: ['science', 'maths'],
    keyStage: ['KS3'],
    blurb: 'The reactivity series and the pH scale both look like plain chemistry — but underneath, both are proportional reasoning wearing a lab coat.',
    steps: [
      {type:'explain', text:'Chemistry gets taught as facts to remember, but a lot of it is really proportional reasoning: how much more reactive, how much more acidic, how much hotter. This walk-through pulls the numbers out into the open.'},
      {type:'cell', cellId:'reactivity', task:'Run the reactivity Cell. Potassium is scored 10, copper is scored 1 on this Cell\'s reactivity scale — before running, predict roughly how many times bigger potassium\'s temperature rise will be.'},
      {type:'reflect', text:'The scale used here (0-10) is relative, not a real physical unit — real chemists rank reactivity by observation (how fast, how vigorous) rather than a single number. Why might reducing a whole reaction to one number lose something important?'},
      {type:'cell', cellId:'chemistry', task:'Run the default chemistry Cell. Before running, predict: after heating by 60° then cooling by 90°, will the final temperature be above or below where it started?'},
      {type:'reflect', text:'If you doubled every "add drops of acid" amount in this Cell, would the pH change by exactly double? Try changing the numbers and find out — what does that tell you about whether pH is a simple linear scale?'}
    ]
  },
  {
    id: 'eco-same-idea-different-scale',
    title: 'Same Idea, Different Scale',
    subjects: ['technology', 'engineering'],
    keyStage: ['KS2', 'KS3'],
    blurb: 'A reusable function and a gear ratio look like completely different subjects — but both are really "the same fixed rule, run at a different size."',
    steps: [
      {type:'explain', text:'A function you define once and a gear ratio you set once look nothing alike on the surface — one\'s code, one\'s a mechanism. But both do the exact same trick: apply one fixed rule, and get a different result just by changing the size you feed it. This walk-through makes that connection directly.'},
      {type:'cell', cellId:'function', task:'Run the reusable shape Cell. drawSquare(40) and drawSquare(80) both use the exact same defined rule — before it finishes, predict what stays identical between the two squares, and what\'s different.'},
      {type:'reflect', text:'Nothing about the drawSquare function itself changed between the two calls — only the size argument did. What\'s the actual rule inside drawSquare that stayed fixed no matter what size goes in?'},
      {type:'cell', cellId:'gears', task:'Run the default 8/24 gears, then try the "big jump" palette button (6, 30). The rule — output speed = input × teethA ÷ teethB — never changes between the two runs. Predict the new output speed before running.'},
      {type:'reflect', text:'A function takes a parameter (size) and a gear pair takes a ratio (teethA, teethB) — in both cases, one fixed rule produces a different real-world result depending on what number you hand it. Can you think of a rule from a completely different part of LoomSTEM — Art, Lab, anywhere — that works the exact same way?'}
    ]
  },
  {
    id: 'eco-saving-up',
    title: 'Saving Up: How Long Will It Take?',
    subjects: ['maths', 'technology'],
    keyStage: ['KS2', 'KS3'],
    blurb: 'Real compound interest, and the same halving trick that makes binary search fast, both aimed at one question: how long until you can actually afford it?',
    steps: [
      {type:'explain', text:'"How many years until I can afford this?" sounds like a maths question, but working it out efficiently is exactly the same skill as an efficient search — checking one year at a time works, but there\'s a faster way, and it\'s the same faster way either time.'},
      {type:'cell', cellId:'savings', task:'Run the savings Cell with the default numbers. Note the final balance after 10 years.'},
      {type:'reflect', text:'There\'s a rough real rule some people use to estimate doubling time: divide 72 by the interest rate. At 5%, that\'s about 14.4 years. Try changing "years" to 14 or 15 and see how close the balance gets to double the starting amount.'},
      {type:'cell', cellId:'search', task:'Imagine this isn\'t "guess my number" — a bank statement only tells you whether your balance crossed £500 before or after a given year, never the exact year outright. Narrow it down.'},
      {type:'reflect', text:'Checking year 1, then year 2, then year 3 one at a time would work eventually — but binary search never needs more than about 7 tries even across 100 possible years. Why does "is it before or after here" cut through the problem so much faster than "is it exactly here"?'}
    ]
  }
);
