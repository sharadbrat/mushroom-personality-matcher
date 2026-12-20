# Shroomarium Content Reference

Full personality-matching questionnaire and mushroom roster, as of the P01-P38 photo batch being fully resolved (2026-09-27). Source of truth is `src/data/mushrooms.ts` and `src/utils.ts` — this file is a human-readable snapshot of that data.

## 1. The Personality Quiz

Shown per-mushroom in the detail modal ("Take the Personality Test"). A random 5 of the 11-question pool below are drawn fresh each time the quiz starts (`pickQuizQuestions` in `src/utils.ts`) — retaking the test reshuffles again. Four options each, purely for flavor/reveal — the quiz always ends on the mushroom you opened, and the reveal shows a random 85-99% match.

| # | Question | Options |
|---|---|---|
| 1 | What's your perfect vacation? | Cabin · City trip · Beach · Backpacking |
| 2 | What's your perfect weekend? | Reading · With friends · Spontaneous · Cleaning |
| 3 | What's your perfect dinner? | Comfort food · Fancy restaurant · Home made · Grilled cheese |
| 4 | What's your favorite marine animal? | Octopus · Dolphin · Turtle · Jellyfish |
| 5 | What's your favorite colour? | Morning-brown · Screaming pink · Mossy green · Mushroom |
| 6 | What is your favorite song? | Justin Bieber - Baby · Drake - Hotline Bling · Nickelback - Photograph · Celine Dion - My Heart Will Go On |
| 7 | What is your favourite holiday? | Labor day · German unity day · St. Patrick's day · Thursday |
| 8 | What is your favourite hobby? | Frisbee · Fishing · Watching "The Bachelor" · Brushing teeth |
| 9 | What is your favourite hat? | Cap · Fancy cap · Funny cap · Cat |
| 10 | What is your favorite material? | Clay · Dirt · Sand · Mushroom |
| 11 | What is your birthday? | 1st of January · Spring · Tuesday · None of the above |

## 2. The "Find My Mushroom" Trait Picker

The other entry point ("Not sure? Find my mushroom") shows every trait in use, grouped into four buckets, and matches on overlap with the 3 traits assigned to each mushroom.

| Bucket | Traits |
|---|---|
| Bold & Energetic | alert · confident · curious · energetic · playful · sassy · silly · surprised |
| Warm & Social | cheerful · cozy · friendly · gentle · happy · sweet |
| Calm & Grounded | calm · chill · dreamy · mysterious · quiet · serene · sleepy · wise |
| Careful & Steady | angry · frustrated · grumpy · nervous · quirky · sad · serious · stubborn |

30 traits total, fixed pool — every mushroom (new or old) draws its 3 tags from this list only, so match results stay meaningful across the whole roster.

## 3. Live Mushroom Roster (156 named cards)

Legend: **New** = brand-new character, first appearance in the 2026-08-15 photo set or the P01-P38 batch · **Refreshed** = same character, new single photo, description/traits unchanged · **Multi-piece** = multiple clay pieces sharing one name/description/traits (all cards say e.g. "Fungary", ids differ: `fungary-1` / `fungary-2` / ...) · **Restored** = older `.webp` photo brought back after being temporarily hidden by the photo-set sync; description/traits unchanged.

| Name | Status | Traits | Description |
|---|---|---|---|
| Antonio | New | confident · silly · energetic | Always singing. How about a duet? |
| Apocap | Refreshed | confident · playful · sassy | Embrace the chaos. Welcome shroomageddon. |
| Barney Mc Glee | New | sleepy · happy · cozy | Half asleep, fully delighted. |
| Bean | Restored | cheerful · cozy · happy | Perpetually pleased. Ask him why, he won't know. |
| Billy | New | nervous · quiet · sad | He needs a human touch. |
| Bitterbutton ×3 | Multi-piece | grumpy · sad · stubborn | Your tiny rage manager for everyday frustrations. |
| Blesshim | New | nervous · sweet · curious | Feel the rain on your skin! No one else can feel it for you! Only you can let it in |
| Brady | New | cheerful · happy · playful | Brady is a candy! |
| Bubbles | New | quirky · surprised · dreamy | Floats through life. |
| Caleb | Restored | calm · dreamy · serene | Off in his own galaxy. Send snacks. |
| Calmuel | New | calm · confident · wise | May your troubles turn to truffles! |
| Camille | New | curious · gentle · quirky | One eye says curious. The other says something else entirely. |
| Carrie | New | nervous · quirky · surprised | Always mid double-take. |
| Catshroom | New | playful · curious · quirky | Not a cat. Acts like one anyway. |
| Chancelina | New | serene · calm · dreamy | Elegant, aloof, unbothered by the moss. |
| Chaos Jr. | New | quirky · silly · confident | Stay unpredictable, you legend. |
| Charlie | New | nervous · alert · quiet | Charlie's fine. Charlie's just processing. |
| Chillbert ×7 | Multi-piece | chill · confident · playful | Fingers up, problems down. You're welcome. |
| Chillentano | New | chill · sleepy · cozy | Let the new year be mush better than you ever imagined |
| Chillford | New | chill · confident · sassy | Ho-ho-hold your horses and relax! |
| Chillip | New | chill · sleepy · quiet | Too blessed to be stressed. |
| Churo | Restored | cozy · gentle · sleepy | Naps professionally. Very good at it. |
| Cinnamon | New | curious · cozy · sweet | Small, sweet, a little bit spicy. |
| Claus | New | friendly · sweet · happy | What can I say, you're my favourite. |
| Clay | New | cheerful · playful · silly | Literally made of clay. Doesn't dwell on it. |
| Cosmo | New | mysterious · confident · quirky | Dotted like the night sky. Won’t elaborate. |
| Creed | New | serious · stubborn · alert | Has a creed. Won't share it. |
| Disco Shroo | New | confident · playful · silly | Born under a disco ball. Never left. |
| Dobby | New | nervous · sad · curious | May you always find parking. |
| Dolly | New | sweet · cozy · dreamy | Sweet, striped, and slightly in the clouds. |
| Don Worry | New | chill · cheerful · confident | Cause every little shroom is gonna be alright! |
| Doomshroom | Refreshed | angry · grumpy · serious | When life gives lemons, he throws them back screaming. |
| Echo | Restored | dreamy · quiet · sad | Feels everything, says nothing. |
| Elfie | New | playful · cheerful · quirky | Small, spotted, up to something festive. |
| Eligiah | New | surprised · alert · curious | Wide-eyed about literally everything. |
| Eric | New | nervous · quirky · silly | That mouth again. Never a good sign. |
| Eternity | Refreshed | calm · serene · wise | Closed her eyes once. Hasn't opened them since. |
| Ever | New | quiet · wise · serious | Ever watchful. Ever silent. Ever so slightly judging. |
| Faye | Restored | dreamy · gentle · sweet | Made of stardust and soft feelings. |
| Fern | Restored | curious · quirky · sassy | Knows something you don't. |
| Ferris | New | confident · playful · cheerful | Skipping today. Skipping every day. |
| Frustrashroom ×3 | Multi-piece | frustrated · grumpy · stubborn | I don't know what I'm doing either. |
| Fungary ×3 | Multi-piece | cheerful · curious · friendly | I'm fine, I'm fine. |
| Garlic | New | alert · nervous · quirky | Keeps vampires and small talk away. |
| Gill The Chill | New | chill · calm · friendly | No shiitake given. |
| Ginger | New | cheerful · sweet · playful | Sweet, a little spicy. Goes well with tea. |
| Grumplet ×4 | Multi-piece | grumpy · serious · stubborn | He judges the world so you can relax. Just let him speak to the manager. |
| Heaven | New | alert · mysterious · quirky | Cracked, spotted, faraway. Not from around here. |
| Hero | New | alert · curious · sweet | Hero, in name only. Still scared of the dark. |
| Honey | New | curious · gentle · sweet | Sweet as the name promises. Slightly nosy about it. |
| Infinity | Refreshed | calm · quirky · sleepy | All veins and no end in sight. Tracing them put her to sleep. |
| Jamie | Refreshed | curious · friendly · happy | Everyone's favorite new best friend. |
| Jimothy | New | serious · stubborn · calm | Not impressed. Rarely is. |
| Jingle | New | surprised · playful · friendly | Wide eyes, tiny mouth. Heard something. Won’t say what. |
| Johaness | Restored | calm · gentle · sweet | Quietly the nicest one here. |
| Kyle | New | cheerful · happy · silly | Grinning. No particular reason. |
| Lennard | Restored | confident · serious · stubborn | Not asking twice. |
| Leto | New | confident · gentle · sassy | One eyebrow up. Permanently unconvinced. |
| Lil Nosey | Restored | mysterious · quiet · quirky | He's lowkey low key. |
| Loopy Shroopy | New | playful · quirky · silly | Tongue out, eyes everywhere. Physically incapable of a serious photo. |
| Lord Giant | Restored | alert · curious · nervous | Big name. Bigger worries. |
| Lorelei | Restored | calm · serene · sleepy | Drifting off somewhere lovely. |
| Louis ×2 | Multi-piece | grumpy · serious · nervous | Louis has concerns. Several. |
| Lumen | Restored | alert · mysterious · serious | Watching. Always watching. |
| Mabel | Refreshed | alert · mysterious · nervous | Knows something. Isn't saying what. |
| Mark | Restored | curious · playful · silly | Found a ladybug. Life complete. |
| Maxie | New | curious · silly · surprised | Didn't see that coming. Never does. |
| Mikkey | New | happy · friendly · silly | Permanent grin. Has never had a bad day. |
| Monty | New | curious · quirky · silly | Nose first, questions later. |
| Morty | New | grumpy · alert · serious | Has a problem with it. Won’t say what. |
| Moss | Restored | calm · cozy · gentle | Settled in. Never leaving. |
| Muffin | New | sweet · cozy · quirky | Soft on the inside, swirly on top. |
| Mushmello ×2 | Multi-piece | cozy · sleepy · sweet | The one that keeps the nicest, sweetest dreams. The rest can burn. |
| Nemo | Restored | chill · dreamy · serene | Found Nemo. He wasn't lost, just chilling. |
| Nina | New | curious · happy · surprised | Delighted by absolutely everything, apparently. |
| Niuls | New | confident · sassy · playful | Hands on hips. Judging your outfit. |
| Norbert | New | calm · cozy · happy | Orange you glad he's this chill? |
| Noah | New | calm · quiet · cozy | Quiet company. The warm kind. |
| Nosewise ×2 | Multi-piece | alert · curious · quirky | You can rely on him, he's pretty damn serious. |
| Nugget | Refreshed | calm · mysterious · quiet | Says nothing. Somehow says everything. |
| Okayniel | New | confident · playful · cheerful | Gives the OK sign to absolutely everything. |
| Oliver | New | gentle · happy · sweet | Soft as a cloud, sweet as pie. |
| Olivia | New | cheerful · playful · friendly | Polka dots and good vibes only. |
| Onyx | New | serious · stubborn · alert | Cold as the stone. Twice as sharp. |
| Peach | New | curious · gentle · nervous | Soft, fuzzy, easily bruised. |
| Pesto | Restored | alert · curious · gentle | Sharp eyes, soft heart. |
| Peter | Restored | calm · gentle · sleepy | One eye open, just in case. |
| Pickle | Restored | curious · nervous · surprised | In a bit of a pickle. Always. |
| Pippa | New | alert · mysterious · quiet | Watches. Says nothing. Never blinks first. |
| Pixie | New | curious · quirky · sweet | Small, sweet, up to something. |
| Plotty | New | grumpy · stubborn · serious | This is going exactly as planned. |
| Poppy | New | cheerful · energetic · happy | Small, red, and thrilled to be here. |
| Professor Spore | Refreshed | calm · serious · wise | Ask anything. He'll nod knowingly. |
| Pudding | New | sad · gentle · quiet | Wishing you a year full of reasons to smile. |
| Raven | Restored | calm · gentle · serene | Peace, but make it pastel. |
| Ray | New | cheerful · happy · friendly | A literal ray of sunshine. Slightly damp. |
| Robert | New | serious · calm · quiet | Robert doesn't do small talk. |
| Roberto | New | surprised · curious · quiet | Said “oh” once. Still holding it. |
| Robin | New | sleepy · sad · quiet | Robin's had a day. Every day. |
| Sam | New | grumpy · nervous · quirky | Not a good day. Wasn't yesterday either. |
| Samson | New | confident · friendly · happy | All the confidence, none of the muscles. |
| Secret | Restored | cheerful · curious · playful | Can't tell you. Wouldn't be a secret. |
| Sheldon | New | cheerful · confident · friendly | Smug, but in the nice way. |
| Shhhroom | New | quiet · mysterious · nervous | Shhh. Or don't. Whatever. Shhh though. |
| Shiitake Happens | New | frustrated · surprised · quirky | He'll handle next year. You just enjoy. |
| Shroomita | Refreshed | alert · confident · mysterious | She just got here. It got exclusive. |
| Shroomothy | New | confident · sleepy · gentle | Fingers up, problems down. You're welcome. |
| Shroopsy ×4 | Multi-piece | energetic · quirky · silly | Shroopsy had a plan. This was not it. |
| Silly Billy | New | silly · sassy · chill | May you always find something to giggle about! |
| Skippy | Restored | calm · chill · confident | Too cool to rush. |
| Skittles | New | cheerful · silly · energetic | Sweet, bright, and a little too much sugar. |
| Slowrence | New | sleepy · sassy · dreamy | Too glam to give a damn |
| Spoon | Refreshed | cheerful · friendly · playful | Stirs up trouble. Sweetly. |
| Sporacle ×2 | Multi-piece | calm · mysterious · wise | Sporacle has seen the future. Sporacle is taking a moment. |
| Sporella | New | confident · sweet · mysterious | Sporella. Yes, like the ball. No, no prince. |
| Stroop | Restored | gentle · sleepy · sweet | Soft, sweet, slightly syrupy. |
| Sven | New | calm · gentle · quiet | Sven says little. Means all of it. |
| Ted | Restored | calm · confident · playful | Knows exactly what he's doing. |
| Teeny And Tiny | Restored | energetic · friendly · playful | Small, loud, inseparable. |
| Theo | New | curious · calm · alert | Theo's just here for the view. |
| Timmy | New | playful · friendly · curious | Little guy, big blue hat, zero worries. |
| Tofu | Restored | curious · friendly · gentle | Goes well with literally everyone. |
| Tove | Restored | chill · serene · sleepy | Basically already asleep. |
| Chillbert Mcclaus | New | serene · quiet · wise | Shiitake it easy |
| Tranquilliam | New | quirky · surprised · sweet | A special mushroom for a special person. |
| Troy | New | calm · friendly · gentle | Named after a legendary siege. Personally avoids conflict. |
| Twix | Restored | calm · cozy · sweet | Snack-sized comfort. |
| Victor | Restored | angry · grumpy · stubborn | Won the argument. Still mad. |
| Whisper | Restored | calm · quiet · serene | Barely there. Perfectly calm. |
| Whycelium ×2 | Multi-piece | energetic · silly · surprised | So what? Who cares? Whatever. Take Whycelium home, he handles all the nonsense. |
| Willy | New | happy · playful · sweet | Wears a candy-cane hat year-round. No regrets. |
| Winnie | New | cheerful · gentle · sweet | Blushes at everything. Means it every time. |
| Winter | New | dreamy · mysterious · quirky | Dreams in purple. Wakes up smiling. |
| Грибгорий | New | nervous · surprised · silly | Веселье приносит и вкус бодрящий! Праздник с грибом всегда настоящий! |
| Гриборис Ёлкин | New | mysterious · wise · serious | Веселье приносит и вкус бодрящий! Праздник с грибом всегда настоящий! |
| Грибрагим | New | sassy · sleepy · playful | желает вам огрибенного года! |
| Грибусик | New | cheerful · sweet · curious | Small, round, and pleased about it. |
| Григорь | New | quirky · surprised · sweet | Особенный гриб для особенного человека |

**Tally:** 84 new · 8 refreshed · 11 multi-piece characters (34 cards) · 30 restored = 156 cards.

## 4. P01-P38 batch, resolved

The 38 raw phone photos provisionally named `P01`-`P38` have all been sorted: 12 turned out to be more pieces of existing characters (`_N` files on the matching slug, e.g. `P01`/`P04` → `shroopsy_3`/`shroopsy_4`), 2 were a second piece of an existing single-photo character (`P13` → `louis_2`, `P14` → `whycelium_2`), 23 were brand-new characters given a real name, traits, and description per `MUSHROOM_CONTENT_GUIDE.md` (e.g. `P05` → `hero`), and 1 (`P38`) was a duplicate photo of `P34`/`heaven` from a different angle and was deleted. All resolved photos are folded into section 3 above; no photos from the batch remain unidentified.
