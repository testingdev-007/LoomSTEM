// File version: 6
/* Loom sySTEM Logs — chapter registry.
   Each entry is Loom's own plain-text script format (same as DEMO_SCRIPT),
   parsed by parseScript() exactly like any loaded/pasted story. Loaded via
   ?story=<id> in loom.html's URL, which the bootstrap checks before falling
   back to the default demo.

   The one new trick each of these uses: a card's body text contains a
   plain loomstem.html URL (with a returnTo pointing back to
   loom.html?story=<id>, percent-encoded), which Loom's renderer turns into
   a real clickable link. When the player solves the puzzle in LoomSTEM and
   sends the answer back, this same story reloads fresh with ?clue=<answer>
   in the URL, and the next card's {requires} clauses branch on it.
*/
window.LOOM_STORIES = window.LOOM_STORIES || {};

window.LOOM_STORIES['farce1'] = {
  title: "Cynthia's Great Escape",
  series: "Snodsworth Hall", chapter: 1,
  blurb: "A prize pig, a hundred flowerpots, and a Great-Aunt with famously sharp eyes.",
  script: `:: start
Pip had exactly one job this afternoon: keep Lord Snodsworth's prize pig, Cynthia, out of trouble until Great-Aunt Agatha's motorcar came up the drive.

Pip had exactly one job. Pip had already lost the pig.

+ [Search the vegetable garden] -> garden
+ [Search the greenhouse] -> greenhouse

:: garden
The vegetable garden was empty of pig, but distinctly short one row of prize marrows. The gardener, Mrs. Tuttle, stood over the wreckage with the calm of someone who has seen worse.

"She went that way," said Mrs. Tuttle, waving vaguely at the greenhouse, the orchard, and possibly Belgium. "Fast little devil. Tell you what though — she's hiding behind one of my hundred numbered flowerpots down the potting-shed row, and I'm not walking the whole row myself to check. You seem a clever sort. Higher or lower's the best I'll give you."

+ [Work out which pot] -> puzzle

:: greenhouse
The greenhouse was warm, humid, and — Pip noted with rising panic — scattered with broken glass and a trail of extremely muddy trotter-prints leading straight through Lady Snodsworth's prize orchids.

From somewhere outside came Mrs. Tuttle's voice: "She's behind one of my hundred flowerpots! Higher or lower, that's all I'll tell you — haven't got all afternoon!"

+ [Work out which pot] -> puzzle

:: puzzle
Mrs. Tuttle folds her arms and waits. "Go on then. Higher or lower, same as always."

A hundred pots is a lot to check one at a time — but not if you're clever about which ones you ask after.

loomstem.html?world=lab&experiment=search&returnTo=loom.html%3Fstory%3Dfarce1

+ [Go back to Mrs. Tuttle] -> reveal {clue == 0}
+ [Pot number {clue} — go and check] -> reveal_high {clue > 50}
+ [Pot number {clue} — go and check] -> reveal_low {clue > 0, clue <= 50}

:: reveal
Mrs. Tuttle taps her foot. "Well? I haven't had a number off you yet."

+ [Go and work it out properly] -> puzzle

:: reveal_high
Mrs. Tuttle marches over to pot number {clue} and lifts it. Cynthia is sitting in it — or rather, on the flattened remains of it — looking extremely pleased with herself, and faintly orange, having apparently eaten every marigold within reach.

"Well," says Mrs. Tuttle, "at least she's found." She does not sound entirely delighted.

+ [Try to smuggle an orange, marigold-stained pig back to her sty before anyone notices] -> ending_caught

:: reveal_low
Mrs. Tuttle marches over to pot number {clue} and lifts it. No pig — but the pot is suspiciously warm, and a fresh trail of trotter-prints leads directly toward the garden party marquee, where a very large, very shiny motorcar has just crunched up the gravel drive.

+ [Run for the marquee before Cynthia gets there first] -> ending_marquee

:: ending_caught (ending: Caught Orange-Handed)
Pip very nearly makes it. Very nearly. Lord Snodsworth's Great-Aunt Agatha, it turns out, has remarkably sharp eyes for a woman of eighty-one, and the first thing she says as her motorcar door opens is: "Bertram. Why is there a pig the colour of a satsuma sitting on your shoes."

To be continued — next time, Pip has approximately four seconds to explain the inexplicable.

:: ending_marquee (ending: Beaten to the Marquee)
Pip runs. Pip does not run fast enough. By the time he skids into the marquee, Cynthia has already upended the entire trestle table of Victoria sponges, and Great-Aunt Agatha is standing in the wreckage of the Battenberg, lorgnette raised, saying absolutely nothing at all — which everyone agrees afterward was considerably worse than shouting.

To be continued — next time, Pip has to explain this to Lord Snodsworth before Great-Aunt Agatha does.`
};

window.LOOM_STORIES['mystery1'] = {
  title: "The Hargreaves Business",
  series: "Kate Elliot Investigates", chapter: 1,
  blurb: "A death at the village fete, three suspects with a reason each, and a stain on the windowsill that could point three different ways.",
  script: `:: start
The Michaelmas Fete had barely got past the raffle when the scream came from the direction of the study.

Kate Elliot put down her teacup — carefully, because rationing meant there wasn't a second cup coming — and went to see what had happened to Mr. Hargreaves.

+ [Go to the study] -> study

:: study
Mr. Hargreaves was slumped over his ledger at the desk, quite still, as if he'd simply nodded off over the church accounts and never woken up again. Dr. Pryce, who happened to be at the fete, knelt beside him for a long moment before standing and shaking his head.

"Heart, most likely," he said. "Though I'll want to be sure before anyone says so officially." He glanced at the untouched sherry glass by Hargreaves's elbow — and then at a faint grey-green stain on the windowsill, already dried. "That's not damp, whatever it is. Worth testing, if you've a mind to."

The study door had been locked from the inside. The only other way in was the window — open a crack, overlooking the herb garden.

+ [Ask who saw Hargreaves last] -> suspects

:: suspects
Three people admit to being near the study before the scream: the vicar, who keeps the church's old lead pipework in repair himself and was fetching chairs from the vestry; Miss Pratt the postmistress, who develops her own photographs in a cupboard behind the counter and was cutting through the herb garden on her way to the tea urn; and young Alec, the evacuee billeted with the Hargreaves household, who collects scrap metal for the wartime salvage drive and was — by his own admission — "just looking" through the study window.

Any one of them might have a perfectly innocent reason for that stain to exist. Or not.

Kate takes a sample of the residue to test against a set of common metals — whichever one reacts the way the stain's edges suggest tells her which of the three is worth a much closer look.

loomstem.html?world=lab&experiment=reactivity&returnTo=loom.html%3Fstory%3Dmystery1

+ [Go back and test it properly] -> suspects_wait {clue == 0}
+ [The reaction was vigorous — that points toward developing chemicals] -> trail_pratt {clue >= 7}
+ [The reaction was steady, not fierce — that points toward old plumbing] -> trail_vicar {clue >= 2, clue < 7}
+ [Barely any reaction at all — this stain doesn't match anyone's story] -> trail_deadend {clue >= 1, clue < 2}

:: suspects_wait
Testing one metal at random and hoping isn't detective work, Kate reminds herself. That's a coin toss with extra steps.

+ [Test it properly] -> suspects

:: trail_pratt (ending: A Different Trail)
Whatever made that stain reacted the way something in a photographer's darkroom might. Kate finds Miss Pratt exactly where she always is, behind the counter — and asks, as casually as she can manage, how business in the darkroom cupboard has been lately.

Miss Pratt's smile doesn't move. Her hands, sorting the post, do — just slightly.

To be continued — next time, Kate finds out what's really being developed back there.

:: trail_vicar (ending: A Different Trail)
Whatever made that stain reacted the slow, steady way old lead pipework does. Kate finds the vicar in the vestry, and asks, mildly, how the church's plumbing has been holding up.

"Badly," he says, entirely too quickly, "as it happens."

To be continued — next time, Kate takes a closer look at exactly what "badly" means.

:: trail_deadend (ending: Back to the Beginning)
Whatever made that stain, it isn't a match for anything Kate can pin on the vicar, Miss Pratt, or young Alec. Which means either the stain means nothing at all — or Kate has been asking the wrong three people from the start.

To be continued — next time, Kate widens the list of who was actually at the fete that afternoon.`
};

window.LOOM_STORIES['farce2'] = {
  title: "The Marmalade Incident",
  series: "Snodsworth Hall", chapter: 2,
  blurb: "An emergency lamp, an unknown number of very old batteries, and a rating nobody wrote down.",
  script: `:: start
The bonfire was set, the marquee was full, and Lord Snodsworth had just remembered — rather too late — that the estate's emergency signal lamp hadn't worked properly since approximately 1938.

"Pip," he said, in the tone of a man handing over a live grenade, "do be a good chap and get it working before dark. There's a drawer of old glass-cell batteries in the potting shed. Can't say exactly how many you'll need. Old lamp. Do be careful — the last fellow who overdid it took out half the greenhouse glass."

+ [Go and look at the lamp] -> lamp

:: lamp
The lamp itself looks perfectly ordinary — a great brass thing on a post by the ha-ha, clearly built in an age when "safety margin" was a phrase nobody had invented yet. A handwritten note taped to the base, in handwriting that isn't Lord Snodsworth's, simply says: "MIND THE RATING."

Nobody has ever written down what the rating actually is.

loomstem.html?world=lab&experiment=circuit&returnTo=loom.html%3Fstory%3Dfarce2

+ [Go back and think about it] -> lamp_wait {clue == 0}
+ [Wire it up the way you tested it] -> ending_blown {clue == 1}
+ [Wire it up the way you tested it] -> ending_lit {clue == 2}

:: lamp_wait
Pip stares at the lamp. Guessing seems like exactly the sort of thing that ends with no eyebrows.

+ [Go and test it properly first] -> lamp

:: ending_blown (ending: Half the Greenhouse Glass, Again)
The lamp gives one magnificent, blinding flash — genuinely impressive, in its way — and then nothing at all, forever, accompanied by the unmistakable smell of a great deal of money turning into smoke. From somewhere in the marquee, Great-Aunt Agatha's voice carries clearly across the lawn: "Was that meant to happen?"

It was not meant to happen.

To be continued — next time, Pip explains to Lord Snodsworth exactly what "mind the rating" was apparently for.

:: ending_lit (ending: One Thing Goes Right)
The lamp catches with a warm, steady glow — no flash, no smoke, no eyebrows lost. For one entire, glorious minute, Pip is the only person at Snodsworth Hall who has done something correctly today.

Then the lamp's light falls across the hedge by the ha-ha, and something small, orange, and extremely pleased with itself blinks back at Pip from the shadows.

To be continued — next time, Pip discovers exactly where Cynthia has been hiding this whole time.`
};

window.LOOM_STORIES['mystery2'] = {
  title: "The Crates by the Wall",
  series: "Kate Elliot Investigates", chapter: 2,
  blurb: "A stack of apple crates under a study window — did it hold, quietly, or would it have given someone away?",
  script: `:: start
Two days after the fete, Kate Elliot is back at Hargreaves House, standing in the herb garden beneath the study window, looking at a stack of old apple crates pushed up against the garden wall.

Someone left them there. Nobody admits to it.

+ [Examine the crates] -> crates

:: crates
If someone stood on these crates, stacked high enough, they could reach the study window without needing to come through the house at all — which would explain how someone got in and out without the vicar, or Miss Pratt, or young Alec seeing them cross the lawn.

But apple crates aren't built for climbing. Stack them carelessly and they'd have gone over with a crash loud enough to be heard clean across the garden — which is exactly the kind of thing somebody, somewhere, would have mentioned by now.

Kate needs to know: would a stack like this actually have held, quietly, or would it have come down?

loomstem.html?world=lab&experiment=tower&returnTo=loom.html%3Fstory%3Dmystery2

+ [Go back and work it out properly] -> crates_wait {clue == 0}
+ [The stack would have held — someone could have climbed it silently] -> trail_climbed {clue == 2}
+ [The stack would have collapsed — nobody used this route] -> trail_noisy {clue == 1}

:: crates_wait
Kate frowns at the crates. Guessing at whether a stack of old apple crates could bear a grown adult's weight, quietly, is exactly the kind of thing that gets a detective the wrong answer with total confidence.

+ [Work it out properly] -> crates

:: trail_climbed (ending: A Quiet Way In)
The crates would have held — just. Which means somebody could have reached that window in complete silence, climbed down again, and walked away without a single person at the fete any the wiser.

That rules out needing to explain how someone crossed the open lawn in full view of a garden party. It also means Kate is now looking for someone quiet, careful, and not in the least bit clumsy.

To be continued — next time, Kate works out exactly who that description fits.

:: trail_noisy (ending: Ruled Out)
The crates would never have held — not stacked like that, not for a grown adult's weight. A collapse like that would have gone off like a shot, and not one person at the fete mentions hearing anything of the kind that afternoon.

Which means whoever was in that study got there the ordinary way — through the house, past somebody, in full view. Kate's list of who could possibly have done it just got a great deal shorter, and a great deal more uncomfortable.

To be continued — next time, Kate goes back through the house, one room at a time.`
};

window.LOOM_STORIES['finance1'] = {
  title: "The Coin Jar",
  series: "The Coin Jar", chapter: 1,
  blurb: "£100, a few years, and a real question: will compound interest actually get you to the bike you want?",
  script: `:: start
Nushka had been saving since half-term for a new bike — £100 in an old coin jar, plus whatever the Post Office savings account added on top each year. Dad said the account paid "a bit of interest," which didn't sound like much until Nushka actually worked out what "a bit" meant over several years.

The bike she wanted was £150. She had a few years before her birthday to find out whether the coin jar alone would get her there.

+ [Work out the numbers] -> savings_plan

:: savings_plan
The Post Office told her the rate and left the rest to her. All she needed to do was find out what £100 actually turns into after a few years of that rate compounding — not just added on flat, but growing a little faster each year, the same way it would in a real account.

loomstem.html?world=lab&experiment=savings&returnTo=loom.html%3Fstory%3Dfinance1

+ [Go back and calculate it properly] -> savings_wait {clue == 0}
+ [£150 or more — the bike is within reach] -> ending_enough {clue >= 150}
+ [Less than £150 — not quite enough yet] -> ending_short {clue > 0, clue < 150}

:: savings_wait
Nushka looks at the coin jar. It isn't going to tell her the answer just by staring at it.

+ [Work it out properly] -> savings_plan

:: ending_enough (ending: The Bike Is Hers)
£100 has genuinely turned into more than the bike costs — not through luck, just through leaving it alone long enough for the interest to compound on itself, year after year.

Nushka counts the coin jar twice, just to be sure the maths hadn't lied to her. It hadn't.

:: ending_short (ending: Not Yet, But Close)
The coin jar isn't quite there yet — the rate or the time wasn't enough to clear £150 on its own. Which isn't the end of the plan; it just means the birthday money will need to cover the rest, or the account needs longer to work.

Nushka doesn't put the coin jar away. She just runs the numbers again, with different ones.`
};