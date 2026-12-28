// =============================================================================
// Blog posts. Add a new entry to publish a post at /blog/<slug>.
// `cover` is an optional image path under /public (e.g. "photos/photo-14.jpg").
// =============================================================================

export type BlogPost = {
  slug: string;
  title: string;
  date: string; // ISO, e.g. "2026-08-01"
  author: string;
  excerpt: string;
  cover?: string;
  body: string[]; // paragraphs; start one with "## " for a subheading, link with [label](/path) or [label](https://…)
  seoTitle?: string; // overrides the search <title> (on-page title is unchanged)
  seoDescription?: string; // overrides the search meta description
  relatedHomes?: string[]; // property slugs to feature at the end of the post
};

export const posts: BlogPost[] = [
  {
    slug: "skip-the-big-booking-sites-book-direct-oregon-coast",
    title: "Book Direct, Stay Better: The Case for Skipping the Big Booking Sites",
    date: "2026-12-20",
    author: "Step Away Lodging",
    excerpt:
      "Why the best Oregon Coast stays start with booking direct: no platform service fee, a real person to talk to, and a host who knows the coast.",
    cover: "homes/heron-house.jpg",
    seoTitle: "Book Direct: Oregon Coast Vacation Rentals",
    seoDescription:
      "Why book an Oregon Coast vacation rental direct instead of through a big booking site? No platform service fee, a real person to ask, and a local host.",
    // Direct bookings DO carry a cleaning fee, lodging tax and a 3.6% processing
    // fee, so keep the price wording here to "no platform service fee".
    body: [
      "Everybody knows the big names. You type in \"Oregon Coast vacation rental,\" you land on one of the giant platforms, and you book. It feels normal — it's what most of us have always done. But if you've stayed at a few vacation rentals, you may have noticed that booking through a massive third-party site doesn't always get you a massive experience. Sometimes it's the opposite.",
      "At Step Away Lodging, we think the best stays start with a simple decision: book direct. Here's the honest case for why.",
      "## The part nobody puts on the sticker price",
      "The large platforms are convenient, but that convenience is often sold back to you. Guest service fees can pile onto your total — sometimes 10% or more on top of the price of the stay.",
      "Booking direct strips that away. There's no platform service fee, so you're not paying extra for the act of reserving. Cleaning, lodging tax, and card processing still apply, and you'll see the full total before you book.",
      "## Direct means a direct line to us",
      "This is the piece we care about most. When you book one of our homes — whether it's an ocean-view escape, a bayfront retreat, or one of our coziest Lincoln City hideaways — you're not messaging an app. You're talking to the actual people who manage the property.",
      "That matters more than it sounds. Need an early check-in? Traveling with a grandparent who can't do stairs? Want to know if you'll hear the surf from the primary bedroom? Ask us. We answer, because we're the ones who know. A third-party platform can't give you that, no matter how slick the interface.",
      "## Flexibility you don't get through a third party",
      "When something comes up — and over enough trips, something always does — being a direct guest means you're dealing with a human who can actually help, not a support queue. We can work with you on timing, on questions, on the little adjustments that turn a good trip into an easy one. That relationship simply doesn't exist when a booking site sits between us and you. (Our [booking and cancellation policies](/policies) are all in one place, too.)",
      "## Your host actually knows the coast",
      "We don't manage homes all over the country from a laptop somewhere. We're on the Oregon Coast. We know when the tide's right for [hunting agates](/blog/beachcombing-oregon-coast-agates-sea-glass-driftwood), which nights the town fills up for a festival, and [where to send you for a good meal](/blog/where-to-eat-in-lincoln-city-oregon). Book direct, and that local knowledge comes standard with your stay.",
      "## Where to find and book our homes",
      "You can reserve [any of our homes](/homes) straight through this site — that's always the most direct route, and usually the best price. If you like to compare options across the coast first, we're proud to be featured on [BeachCombers NW](https://www.beachcombersnw.com/homes/oregon-coast-vacation-rentals), a book-direct marketplace for Pacific Northwest coast rentals. It lets you browse homes from managers who want you to book direct — like us — all in one place, then connect straight to the people behind each property.",
      "Either way, you end up where you should: booking with the host, not the middleman.",
      "## The bottom line",
      "Booking direct isn't about being anti-technology or chasing a coupon. It's about getting a better stay — a fair price, a real person to talk to, and a host who's genuinely invested in your trip because it's our name on the door, not a platform's.",
      "So next time the coast is calling, step away from the big booking sites. Come straight to us.",
      "[See our Oregon Coast homes and book direct →](/homes)",
    ],
    relatedHomes: ["ocean-peak-ridge", "heron-house"],
  },
  {
    slug: "whale-watching-oregon-coast-lincoln-city",
    title: "Whale Watching on the Oregon Coast: A Lincoln City Guide",
    date: "2026-12-07",
    author: "Step Away Lodging",
    excerpt:
      "Winter is prime time for gray whales off the central Oregon coast. Here's when and where to spot them near Lincoln City and Depoe Bay.",
    cover: "photos/photo-06.jpg",
    seoTitle: "Whale Watching Near Lincoln City, Oregon",
    seoDescription:
      "When and where to see gray whales on the central Oregon coast near Lincoln City and Depoe Bay — the winter migration, Whale Watch Week, and the best viewpoints.",
    body: [
      "One of the best things about a winter trip to the Oregon coast is happening just offshore: around 20,000 gray whales stream past on their way south to the warm lagoons of Baja. The migration builds through December and peaks in the stretch between late December and early January, which makes a Lincoln City getaway and a little whale watching a perfect pair.",
      "You don't have to go far to join in. Just south of Lincoln City, Depoe Bay is known as the whale-watching capital of the Oregon coast, with the state's Whale Watching Center right on the seawall and knowledgeable volunteers on hand. Nearby viewpoints like Boiler Bay and Cape Foulweather sit up high with wide ocean views — ideal for scanning the horizon for a telltale spout. Closer to town, the headlands and open beaches of Lincoln City give you plenty of room to watch, too.",
      "A few tips: pick a calm, clear morning when the water is flat and spouts are easy to see, bring binoculars, and give it time — once you spot your first blow, you'll start seeing them everywhere. During the week between Christmas and New Year's, Oregon State Parks runs its Winter Whale Watch Week, stationing trained volunteers at viewpoints up and down the coast to help you find and understand what you're seeing.",
      "Then warm up back at the house. Several Step Away Lodging homes have ocean- or bay-view decks and a private hot tub, so you can keep an eye on the water with a hot soak after a brisk morning on the shore — whale watching and storm watching, Oregon-coast style. Browse our homes and plan your winter escape.",
    ],
    relatedHomes: ["ocean-peak-ridge", "ebb-and-flow", "heron-house"],
  },
  {
    slug: "glass-floats-guide-lincoln-city",
    title: "A Local's Guide to Finding Glass Floats in Lincoln City",
    date: "2026-07-20",
    author: "Step Away Lodging",
    excerpt:
      "Lincoln City hides hand-blown glass floats on the beach year-round. Here's how to find one.",
    cover: "photos/photo-06.jpg",
    body: [
      "Since 1999, Lincoln City has hidden thousands of hand-blown glass floats along its seven miles of public beach. Find one above the high-tide line and it's yours to keep — the longest-running treasure hunt on the Oregon Coast.",
      "The best time to hunt is early morning, especially after a high tide or a bit of wind, which shifts the sand and driftwood where floats like to hide. Walk slowly, scan the base of the dune grass and driftwood, and bring the kids — they're often the best spotters.",
      "Staying in a beachfront [Lincoln City vacation rental](/lincoln-city-vacation-rentals) gives you a head start: you can be on the sand at first light, before the crowds, when the floats are freshest. Watch the Explore Lincoln City calendar for special drops throughout the year, too.",
    ],
  },
  {
    slug: "things-to-do-in-lincoln-city-oregon",
    title: "Things to Do in Lincoln City, Oregon: A Local's Guide",
    date: "2026-07-28",
    author: "Step Away Lodging",
    excerpt:
      "Beaches, glass floats, kite festivals, tide pools, chowder, and more — how to spend a perfect few days on the central Oregon coast.",
    cover: "events/kite-festival.jpg",
    body: [
      "Lincoln City packs a lot of Oregon coast into seven miles of shoreline. Whether you're here for a long weekend or a full week, there's an easy rhythm to a great stay: beach in the morning, a good meal midday, and something memorable in the afternoon. Here's how we'd spend it.",
      "Start on the sand. The beach is the main event, and it's wonderful year-round — long walks, tide pools at low tide, driftwood forts, and the famous Finders Keepers glass-float hunt, where hand-blown floats are hidden along the beach for you to keep. Kite flying is practically a local sport thanks to the steady coastal wind, and twice a year the sky fills with giant show-kites at the Summer and Fall Kite Festivals.",
      "When you're ready to warm up, Lincoln City's food scene punches above its weight: fresh Pacific seafood and clam chowder, cozy coffee roasters and bakeries, and casual spots with a view. Rainy day? Browse the antique and vintage shops (they take over the whole town during February's Retro Expo), catch a show at Chinook Winds Casino Resort, or explore Devil's Lake for kayaking and paddleboarding.",
      "Beyond town, the central coast opens up: whale-watching in Depoe Bay (the self-proclaimed whale-watching capital of the Oregon coast), the trails and dramatic headland of Cascade Head, tide pools and lighthouses down toward Newport, and the dory boats of Pacific City to the north. Nearly all of it is within an easy drive.",
      "Best of all, every Step Away Lodging home has a hot tub — so however you spend the day, there's a warm soak and an ocean breeze waiting when you get back. Browse our homes and start planning your Lincoln City escape.",
    ],
  },
  {
    slug: "oregon-coast-vacation-rentals-with-hot-tub",
    title: "Oregon Coast Vacation Rentals with a Hot Tub",
    date: "2026-07-10",
    author: "Step Away Lodging",
    excerpt:
      "There's nothing like a soak under the coastal sky after a day on the sand. Every Step Away Lodging home comes with a private hot tub.",
    cover: "photos/photo-03.jpg",
    body: [
      "The Oregon coast is beautiful in every season — and often a little brisk. That's exactly why a private hot tub turns a good beach trip into a great one. After a windy walk on the sand or an afternoon chasing glass floats, there's nothing better than warming up under the stars with the sound of the surf in the background.",
      "It's a small thing that changes the whole feel of a stay. Couples love it for a quiet, romantic evening; families love it for warming up the kids after the beach; and on a classic stormy Oregon night, a hot soak while the rain comes down is pure magic.",
      "Every single home in the Step Away Lodging collection comes with a private hot tub — from romantic suites for two like Americana's Paris Suite and the Barefoot Carriage House, to family houses that sleep ten like Ocean Peak Ridge, Americana, and Ebb and Flow. Many also pair the hot tub with ocean-view decks, fireplaces, and fire pits for the full cozy-coast experience.",
      "Ready to plan your soak? Browse our homes, check your dates, and book direct — and don't forget to look up once you're in the water. The coastal night sky is worth it.",
    ],
  },
  {
    slug: "pet-friendly-oregon-coast-getaway",
    title: "Planning a Pet-Friendly Oregon Coast Getaway",
    date: "2026-06-25",
    author: "Step Away Lodging",
    excerpt:
      "The Oregon coast is one of the most dog-friendly places around. Here's how to plan a trip your whole family — furry members included — will love.",
    cover: "homes/ebb-and-flow.jpg",
    body: [
      "Few places welcome dogs like the Oregon coast. Miles of open, leash-friendly beach, easy trails, and a relaxed, come-as-you-are attitude make it one of the best spots around for a getaway with your pup. If your family includes a four-legged member, the coast is calling.",
      "The beach is the star. Dogs are welcome on Oregon's public beaches (keep them leashed and pick up after them), and there's endless room to run, splash in the surf, and chase driftwood. Beyond the sand, you'll find dog-friendly trails, patios, and shops throughout Lincoln City and the surrounding towns.",
      "A few tips for a smooth trip: bring a towel (or three) for sandy paws, pack your dog's food and a favorite blanket, and check tide tables so you catch the beach at its widest. Early mornings and late afternoons are the calmest times for a walk.",
      "We keep pet-friendly homes in our collection so your whole family can come along — just look for the pet-friendly note when you book, and review the simple pet policy (leashed, not left unattended, one dog with a 50 lb limit). Browse our homes to find the right fit, and we'll see you — and your dog — on the sand.",
    ],
  },
  {
    slug: "whale-watching-oregon-coast-when-and-where",
    title: "Whale Watching on the Oregon Coast: When & Where",
    date: "2026-09-11",
    author: "Step Away Lodging",
    excerpt:
      "Gray whales pass right by Lincoln City — and some stay all summer. Here's when to look, where to go, and how to spot them.",
    cover: "hero.jpg",
    body: [
      "One of the best things about a stay on the central Oregon coast is that whale watching is often as simple as looking up from the beach. Gray whales travel this stretch of coastline in the thousands, and with a little timing you have an excellent chance of seeing a spout, a fluke, or a barnacled back breaking the surface.",
      "There are two big migrations each year. In late December, around 18,000 gray whales head south toward Baja — the peak falls right around the week between Christmas and New Year's. Then in late March, they come back north with their calves, hugging the shore even closer as they go. Oregon celebrates both with Whale Watch Week, when trained volunteers set up at lookout points up and down the coast to help you spot them.",
      "The real secret, though, is summer. A group of roughly 200 'resident' gray whales skips the long trip to Alaska and feeds just offshore from about mid-June through mid-November — which means you can watch whales on a warm, calm day, not only in the winter surf. Depoe Bay, a short drive south of Lincoln City, calls itself the whale-watching capital of the Oregon coast, with a free Whale Watching Center right on the seawall and boat tours that head out from the world's smallest navigable harbor.",
      "To spot them yourself: pick a clear day, find a high vantage point or an ocean-view deck, bring binoculars, and scan the horizon slowly for the puff of a spout — that's usually what you see first. Early morning, when the water is calm, tends to be best.",
      "Many of our homes look straight out at the water, so you can pour a coffee, step onto the deck, and start scanning without leaving the house. Browse our ocean-view homes and plan your whale-watching escape.",
    ],
  },
  {
    slug: "beachfront-vs-ocean-view-oregon-coast-rental",
    title: "Beachfront vs. Ocean-View: Choosing Your Coast Rental",
    date: "2026-09-08",
    author: "Step Away Lodging",
    excerpt:
      "'Oceanfront,' 'ocean view,' 'steps to the sand' — the labels can be confusing. Here's what they really mean, so you book the stay you're picturing.",
    cover: "photos/photo-11.jpg",
    body: [
      "When you're browsing coast rentals, the location words all start to blur together — oceanfront, ocean view, beachfront, steps to the sand. They describe genuinely different experiences, and knowing the difference is the easiest way to make sure the home matches what you're imagining.",
      "'Oceanfront' or 'beachfront' means the property sits right on the beach or bluff, with the sand just outside — often with private or community beach access a short walk away. 'Ocean view' means you can see the water from the home, though there may be a road, a row of houses, or a short walk between you and the sand. Both can be wonderful; they just suit different trips.",
      "Ask yourself how you'll spend your days. If you want to walk straight out to the beach with the kids, hunt for glass floats at first light, or fall asleep to the surf, prioritize being close to the sand. If you'd rather have a big, comfortable home with a sweeping view to enjoy from the deck or hot tub — and don't mind a short stroll to the water — an ocean-view home often gives you more house for the money and a higher, wider outlook.",
      "A few things to check either way: which direction the home faces (west and southwest catch the sunset over the water), how many steps or what kind of path leads to the beach, and whether the view is from the main living area or just a bedroom. We describe each home honestly on its page, with a map of the general area and photos of the actual outlook.",
      "Not sure which of our homes fits your group? Send us an inquiry — we know each one personally and we're happy to point you to the right one. Browse our homes to compare.",
    ],
  },
  {
    slug: "storm-watching-lincoln-city-oregon",
    title: "Storm Watching in Lincoln City: The Coast's Cozy Secret",
    date: "2026-09-04",
    author: "Step Away Lodging",
    excerpt:
      "Winter on the Oregon coast is dramatic, moody, and surprisingly cozy. Here's how to enjoy storm season from the warm side of the window.",
    cover: "photos/photo-12.jpg",
    body: [
      "Ask a local for their favorite season on the Oregon coast and plenty will tell you: winter. From about November through February, big Pacific storms roll in and put on a show — towering waves, wind-whipped spray, driftwood tossed high on the sand, and skies that shift from silver to gold in minutes. It's raw and beautiful, and the crowds are long gone.",
      "The trick is to enjoy it from the warm side of the glass. A home with an ocean view, a fireplace, and a hot tub turns a stormy night into the coziest getaway of the year: watch the waves crash while you're wrapped in a blanket, then step out for a soak with the rain coming down and the surf roaring below. It's the kind of evening people drive hours for.",
      "Time your visit around a 'king tide' — the year's highest tides, which stack up with winter swells for the most dramatic surf — and keep an eye on the forecast for the day after a storm, when the beach is scattered with fresh driftwood and, often, more glass floats than usual. Just watch the water from a safe distance: never turn your back on the ocean, and steer clear of logs in the swash zone.",
      "Bundle up for a bracing walk between squalls, warm up with a bowl of clam chowder in town, and settle in for the evening light show. It's the Oregon coast at its most cinematic.",
      "Every Step Away Lodging home has a hot tub, and many pair it with a fireplace and ocean views — the perfect base for storm season. Browse our homes and book your cozy winter escape.",
    ],
  },
  {
    slug: "weekend-in-bend-from-the-oregon-coast",
    title: "Coast to High Desert: A Weekend in Bend",
    date: "2026-08-30",
    author: "Step Away Lodging",
    excerpt:
      "Oregon packs the ocean and the high desert into one road trip. Here's how to pair a coast stay with a weekend in Bend and central Oregon.",
    cover: "bend.jpg",
    body: [
      "One of the joys of an Oregon trip is how much changes in a few hours of driving. Leave the misty coast, climb over the Cascades, and you drop into the high desert around Bend — all sunshine, ponderosa pines, volcanic rock, and the sparkling Deschutes River. It makes for a fantastic two-part vacation: salt air one half, alpine light the other.",
      "Bend is an outdoor-lover's basecamp. In summer, float the Deschutes right through town, hike among the lakes and waterfalls of the Cascade Lakes Scenic Byway, or scramble the trails at Smith Rock State Park, one of the birthplaces of American rock climbing. In winter, Mt. Bachelor delivers some of the best skiing and riding in the Northwest. Year-round, the town itself is famous for its breweries — the Bend Ale Trail strings together more than a dozen of them.",
      "It's an easy add-on to a coast stay. Plan a scenic drive over the mountains (the passes are gorgeous, and you'll want to check winter road conditions), spend a couple of nights exploring the high desert, then loop back to the ocean — or the other way around. Kids love the High Desert Museum and the lava caves at Newberry National Volcanic Monument.",
      "Step Away Lodging is growing into central Oregon, so you can enjoy the same personal, locally-managed hospitality on both sides of the mountains. Explore our Central Oregon page to see what's coming, and browse our coast homes to plan the ocean half of your trip.",
    ],
  },
  {
    slug: "three-day-lincoln-city-itinerary",
    title: "The Perfect 3-Day Lincoln City Itinerary",
    date: "2026-08-26",
    author: "Step Away Lodging",
    excerpt:
      "Only have a long weekend? Here's a relaxed, local-approved plan for three perfect days on the central Oregon coast.",
    cover: "events/sandcastle-contest.jpg",
    body: [
      "Three days is just enough to fall for the central Oregon coast. This is the unhurried, local rhythm we'd recommend — beach mornings, good food, and one memorable outing a day, with plenty of time to do nothing at all.",
      "Day one: settle in and go straight to the sand. Take a long walk on Lincoln City's seven miles of beach, hunt for a hand-blown glass float along the high-tide line, and let the kids build a driftwood fort. Grab clam chowder for lunch, pick up groceries for the house, and spend the evening watching the sunset from the deck before a soak in the hot tub.",
      "Day two: explore a little farther. Drive south to Depoe Bay to look for whales from the seawall, tour the tide pools and lighthouse near Newport, or head to the Connie Hansen Garden and the shops in town if the weather turns. Fly a kite in the afternoon wind — it's practically the local sport — then come home to warm up.",
      "Day three: pick your pace. Rent a paddleboard or kayak on Devil's Lake, browse the antique and vintage shops, or simply have a slow beach morning before checkout. Squeeze in one more chowder and one more walk on the sand for the road.",
      "The beauty of staying in a home base with a kitchen and a hot tub is that you set the tempo — no rushing, no crowds, just the coast on your schedule. Browse our homes and start planning your three days.",
    ],
  },
  {
    slug: "best-oregon-coast-rentals-for-large-groups",
    title: "The Best Oregon Coast Rentals for Large Groups",
    date: "2026-08-22",
    author: "Step Away Lodging",
    excerpt:
      "Family reunion, friends' trip, or a multi-generation getaway? Here's how to pick a coast home that fits everyone — comfortably.",
    seoTitle: "Best Oregon Coast Vacation Rentals for Large Groups (Sleeps 8–10)",
    seoDescription:
      "Planning a family reunion or friends' trip on the Oregon coast? Compare our large-group vacation rentals that sleep 8–10 near Lincoln City — big kitchens, multiple decks, and a private hot tub. Book direct.",
    relatedHomes: ["ocean-peak-ridge", "americana", "ebb-and-flow", "barefoot-bungalow"],
    cover: "photos/photo-13.jpg",
    body: [
      "There's something special about getting everyone together on the coast — the whole family under one roof, meals around a big table, and the beach out the door. Booking for a large group just takes a little more planning, and the right home makes all the difference between cramped and carefree.",
      "Start with how people actually sleep. Look past the headline 'sleeps 10' and check the bedroom count and bed types, so couples have real bedrooms and kids have their own space. Bathrooms matter just as much for a big group — the more, the smoother your mornings. Then think about the gathering spaces: an open living and kitchen area, a large dining table, and outdoor decks are what make a group home feel generous instead of tight.",
      "A few of our homes are built for exactly this. Ocean Peak Ridge spreads three floors of living and ocean views across sleeping for ten. Americana and Ebb and Flow are roomy family houses with big kitchens and plenty of common space — and every one comes with a hot tub for winding down together at the end of the day. Traveling as two couples or a few families? Some of our properties sit right next to each other, so you can book neighboring homes and still share the beach and the evenings.",
      "Our best advice: tell us about your group and we'll help you match the right home — or the right combination of homes. We manage each one personally, so we know which layout suits a reunion, a friends' weekend, or a multi-generation holiday.",
      "Browse our homes to see the whole collection, or send us an inquiry and we'll help you gather everyone on the coast.",
    ],
  },
  {
    slug: "should-you-hire-a-vacation-rental-property-manager",
    title: "Should You Hire a Property Manager for Your Vacation Rental?",
    date: "2026-08-16",
    author: "Step Away Lodging",
    excerpt:
      "Thinking about renting out your Oregon coast home? Here's an honest look at what a property manager actually does — and when it's worth it.",
    cover: "photos/photo-05.jpg",
    body: [
      "Owning a vacation home on the Oregon coast is a wonderful thing — and turning it into a short-term rental can help it pay for itself. But managing that rental well is a real job. Before you decide to go it alone or bring in help, it's worth understanding everything the work actually involves.",
      "A good property manager handles the whole guest journey: professional photos and listings, pricing that flexes with the seasons, bookings and calendars across every platform, guest communication at all hours, cleaning and laundry between stays, restocking, routine maintenance, and the inevitable 'the hot tub isn't heating' call at 9pm. Done right, it means more bookings, better reviews, higher nightly rates — and none of the late-night texts landing on you.",
      "The question to ask isn't just 'what does it cost?' but 'what is my time and peace of mind worth?' If you live nearby, love hosting, and have the hours to spare, self-managing can work. If you're out of the area, short on time, or simply want to enjoy owning the home without running a small hospitality business, a local manager usually more than pays for itself in occupancy, rates, and stress saved.",
      "That's exactly what we do. Step Away Lodging is a family-owned team with more than 30 years on the Oregon coast, and we treat every owner's home like our own — full-service management, personal attention, and guests who leave five-star reviews. We handle everything; you collect the income and keep the peace of mind.",
      "Curious what your home could do? Visit our For Owners page or reach out for a no-pressure conversation about your property.",
    ],
  },
  {
    slug: "where-to-eat-in-lincoln-city-oregon",
    title: "Where to Eat in Lincoln City: Chowder, Seafood & More",
    date: "2026-09-01",
    author: "Step Away Lodging",
    excerpt:
      "Fresh Pacific seafood, legendary clam chowder, cozy bakeries and brewpubs — a local's take on eating well in Lincoln City.",
    cover: "photos/photo-07.jpg",
    body: [
      "Sea air has a way of making you hungry, and Lincoln City delivers. For a town of its size, the food scene punches well above its weight — built around the fresh Pacific seafood landed just down the coast, plus a growing cast of bakeries, coffee roasters, food carts, and brewpubs. Here's how we'd eat our way through a stay.",
      "Start with chowder, because you have to. Clam chowder is the coast's signature comfort food, and you'll find rich, steaming bowls of it all over town — including at Mo's, the beloved Oregon institution that's been serving the coast since 1946. Pair it with fish and chips or a fresh Dungeness crab roll and you've got the perfect post-beach lunch.",
      "For dinner, you're spoiled for fresh seafood — halibut, salmon, rockfish, oysters, and crab straight from local waters — alongside options for every mood, from casual family spots to a nicer night out with an ocean view. Grab-and-go is easy too: pick up fresh catch from a seafood market and cook it back at the house (every one of our homes has a full kitchen), or graze the food carts for a low-key evening.",
      "Don't skip breakfast and the in-between moments: local coffee roasters and cozy bakeries make for a slow, happy start to a beach day, and the area's brewpubs and tasting rooms are a fine way to end one. Rainy afternoon? The restaurants at Chinook Winds Casino Resort sit right on the beach, so you can watch the waves while you eat.",
      "Menus and hours change with the seasons on the coast, so when in doubt, just ask us — we live here and we're always happy to point you to what's good right now. Browse our homes to plan your stay, and come hungry.",
    ],
  },
  {
    slug: "beachcombing-oregon-coast-agates-sea-glass-driftwood",
    title: "Beachcombing the Oregon Coast: Agates, Sea Glass & Driftwood",
    date: "2026-09-14",
    author: "Step Away Lodging",
    excerpt:
      "Long before the glass-float hunt, beachcombers came to the Oregon coast for agates, sea glass, and driftwood. Here's how to find your own treasures on the sand.",
    cover: "homes/beach-bungalow-by-the-sea.jpg",
    body: [
      "There's a particular kind of quiet joy in walking the beach with your eyes on the sand instead of the horizon. Oregon's beaches are all public land, protected for everyone to walk and explore under the state's 1967 Beach Bill, so there's no shortage of shoreline to search — just seven miles of it right here in Lincoln City, and hundreds more up and down the coast.",
      "Agates are the classic prize. These translucent quartz stones wash out of eroding headlands and get tumbled smooth by the surf, often turning up in patches of small gravel near river mouths and rocky points. The trick locals swear by: get down low and look toward the light. Wet agates catch and glow where opaque rocks stay dull, so a bright patch in a field of gray pebbles is usually worth a second look. Newport's own Agate Beach earned its name honestly, but you'll find them scattered along much of the central coast too.",
      "Driftwood is the other constant. Whole logs and sun-bleached branches pile up above the tideline all winter, perfect for building a fort with the kids, or just hauling home a striking piece for the mantle. Sea glass turns up less often on the Pacific than on some other coastlines, but it does happen — old bottle glass, worn frosty and soft-edged by years in the surf, is a genuine little thrill when you spot it.",
      "Timing matters more than luck. The best hunting tends to follow a storm or a big tide, when the surf has reworked the beach and turned up material that's been buried for months. Early morning, right after low tide, is prime time — the sand is freshly rinsed and you'll beat both the crowds and the next high water. Bring a small bag, keep an eye on the surf line (never turn your back on the ocean), and if you find a live sand dollar — gray or purple and slightly fuzzy, rather than bleached white — the kind thing is to leave it right where the water can reach it.",
      "A beachcombing walk pairs perfectly with a slow coastal stay: no schedule to keep, just tide charts and curiosity. Come back to a warm home, rinse off your finds on the deck, and settle into the hot tub while you sort through the day's haul. Browse our homes and book direct at stepawaylodging.com for your next treasure hunt on the sand.",
    ],
  },
  {
    slug: "fall-mushroom-foraging-oregon-coast",
    title: "Fall Mushroom Foraging on the Oregon Coast",
    date: "2026-09-21",
    author: "Step Away Lodging",
    excerpt:
      "When the fall rains return, the forests behind Lincoln City come alive with mushrooms. Here's a beginner-friendly guide to foraging season on the Oregon coast.",
    seoTitle: "Fall Mushroom Foraging on the Oregon Coast: A Beginner's Guide",
    seoDescription:
      "Chanterelle season on the central Oregon coast — where and when to forage near Lincoln City, beginner safety tips, and how to cook your finds. Plan a cozy fall stay with a hot tub.",
    relatedHomes: ["ebb-and-flow", "ocean-peak-ridge"],
    cover: "photos/photo-09.jpg",
    body: [
      "There's a particular kind of magic that settles over the coast once the fall rains arrive. The crowds thin out, the light turns soft and golden in the afternoons, and just inland, the damp forest floor along the Coast Range starts to wake up. For anyone who loves a reason to get outside in the cooler months, mushroom season is one of the central coast's best-kept secrets.",
      "The star of the show is the Pacific golden chanterelle, Oregon's official state mushroom. These trumpet-shaped beauties range from pale yellow to deep gold, with wavy, ruffled caps and forking, gill-like ridges running down the stem rather than true gills. They favor the mossy floor of Douglas fir, western hemlock, and Sitka spruce forests, and they tend to appear in the same general spots year after year once the ground has had a good soaking from the season's first steady rains.",
      "If you're new to foraging, the single most important rule is simple: never eat a wild mushroom you can't identify with complete confidence. Some toxic species can look surprisingly similar to good edibles to an untrained eye, and the consequences of a mistake range from an upset stomach to much worse. The safest way to start is to go out with an experienced forager, join a guided walk through a local mycological or naturalist group, or simply treat your first outings as a scouting mission and leave the tasting for another day. If you're foraging on public land, it's also worth checking with the local ranger district beforehand, since personal-use rules and seasonal closures can vary from forest to forest.",
      "You don't need much gear to get started — a woven basket or mesh bag (so spores can scatter as you walk), a small knife for a clean cut at the base of the stem, and a good pair of waterproof boots for the inevitably soggy undergrowth. Move slowly and look low: chanterelles have a habit of hiding under sword fern and salal, peeking out from the duff rather than standing tall. A misty morning after a good rain, with the forest quiet and dripping, is about as pleasant a way as any to spend a fall day on the coast.",
      "Whatever you bring home, the fun continues in the kitchen. A simple sauté in butter with a little garlic and thyme is all a good chanterelle really needs, and every Step Away Lodging home has a full kitchen ready for exactly that kind of evening. Clean your finds on the deck, get them sizzling on the stove, and then take the rest of the night easy in the private hot tub while the rain taps on the trees outside.",
      "Fall is one of our favorite times to have guests on the coast — fewer crowds, moody skies, and the forest and beach both putting on a show. Browse our [Lincoln City vacation rentals](/lincoln-city-vacation-rentals) and book direct at stepawaylodging.com for your next Oregon coast escape.",
    ],
  },
  {
    slug: "pacific-city-day-trip-cape-kiwanda",
    title: "A Day Trip to Pacific City: Cape Kiwanda, Dory Boats & Big Views",
    date: "2026-09-28",
    author: "Step Away Lodging",
    excerpt:
      "Twenty minutes north of Lincoln City, Pacific City packs a giant dune, a beach-launched dory fleet, and a brewery with a view into one easy afternoon.",
    cover: "photos/photo-01.jpg",
    body: [
      "If you only have one afternoon to spare during a Lincoln City stay, we'd point you north up Highway 101 to Pacific City. It's a short, scenic drive — call it 20 to 25 minutes — and it delivers a different flavor of the central coast: a little wilder, a little quieter, and built around one of the most striking headlands in Oregon.",
      "That headland is Cape Kiwanda, a sandstone bluff carved by wind and surf, fronted by a massive dune that visitors have been climbing for generations. The view from the top takes in the whole curve of Pacific City's beach and, just offshore, the hulking sea stack locals simply call Haystack Rock — a different, lesser-known cousin of the more famous one up in Cannon Beach. The dune itself is a workout, and the sandstone bluffs above it are actively eroding, so admire them from a safe distance and heed any posted warnings rather than climbing out onto the edges.",
      "Down on the sand, keep an eye out for Pacific City's dory fleet — one of the few in the country still launched and landed straight through the surf rather than from a harbor. These flat-bottomed boats have been doing it this way for decades, and watching a dory punch out through the breakers (or come surfing back in) is a genuinely unique bit of working-coast tradition you won't see anywhere else on this stretch of Oregon.",
      "Once you've worked up an appetite, Pelican Brewing sits right at the foot of the dune, an easy, welcoming spot to grab a bite and watch the waves roll in — it's been a fixture of Cape Kiwanda since the 1990s and has picked up more than a few brewing awards along the way. Wherever you land for a meal, it's hard to beat eating with that view in front of you.",
      "Pacific City pairs nicely with a broader central-coast loop — stop in Neskowin or Cascade Head on the way, or save it for the return leg after a morning in Lincoln City — but it's every bit worth the trip on its own. Pack layers, watch the tide and wind, and give yourself more time than you think you'll need; this is a place that's easy to linger.",
      "However you spend the day, there's a warm home and a private hot tub waiting for you back in Lincoln City. Browse our homes and book direct at stepawaylodging.com for your next central Oregon coast getaway.",
    ],
  },
  {
    slug: "newport-oregon-day-trip-aquarium-lighthouses",
    title: "A Newport Day Trip: Aquarium, Lighthouses & Historic Bayfront",
    date: "2026-10-05",
    author: "Step Away Lodging",
    excerpt:
      "World-class sea life, two historic lighthouses, and a working waterfront full of barking sea lions — Newport packs a lot into one easy day trip from Lincoln City.",
    cover: "photos/photo-16.jpg",
    body: [
      "Thirty minutes south of Lincoln City, Newport is the kind of town that rewards a full day of wandering. It's got a world-class aquarium, two very different historic lighthouses, a working fishing harbor, and an arts-district beach neighborhood — all within a few miles of each other along Highway 101. If you're looking for a day trip that goes beyond the beach, this is the one we send our guests on most often.",
      "Start with the Oregon Coast Aquarium, which has introduced visitors to Pacific marine life since the early 1990s. Sea otters, giant Pacific octopus, leafy sea dragons, and a mesmerizing jellyfish gallery are the highlights, along with an outdoor seabird aviary and walk-through underwater tunnels. It's a full morning on its own, and a perfect plan for a drizzly day when the beach isn't calling quite as loudly.",
      "Newport is also one of the few towns anywhere with two working lighthouses. Yaquina Head, just north of town, is the tallest lighthouse on the Oregon coast and still an active aid to navigation; the surrounding BLM-managed headland has excellent tide pools at its base and a noisy summer colony of nesting seabirds. Down at the harbor mouth, the squat, white Yaquina Bay Lighthouse is Newport's oldest standing structure and the only Oregon lighthouse that still has its original keeper's quarters attached — a quick, free stop with sweeping views over the bay.",
      "From there, head down to the Historic Bayfront, where the fishing fleet still unloads its catch and sea lions haul out on the docks to bark at anyone who'll listen. It's a great stretch for browsing seafood markets, picking up fresh catch for the kitchen back at the house, or grabbing fish and chips with a water view. Rogue Ales, one of the better-known names in Pacific Northwest craft beer, has its flagship brewery and pub right on the Bayfront as well.",
      "Save some time for Nye Beach, Newport's walkable little arts district a short drive up the coast from the harbor. It's a relaxed mix of bookstores, galleries, and cafes a block from the sand, anchored by the Newport Performing Arts Center — a nice, unhurried way to close out the afternoon before the drive back north.",
      "However you spend the day in Newport, there's a hot tub waiting for you back in Lincoln City when you return. Browse our homes and book direct at stepawaylodging.com for your next central Oregon coast getaway.",
    ],
  },
  {
    slug: "razor-clamming-oregon-coast-guide",
    title: "Razor Clamming on the Oregon Coast: A Beginner's Guide",
    date: "2026-10-12",
    author: "Step Away Lodging",
    excerpt:
      "As the big fall and winter minus tides roll in, razor clamming season turns the beach into a treasure hunt of its own. Here's how to dig your first limit.",
    cover: "photos/photo-15.jpg",
    body: [
      "Once the glass-float hunters and sandcastle builders thin out for the season, a different crowd starts showing up on the beach at odd hours, armed with shovels, clam guns, and mesh bags. They're after razor clams — one of the Oregon coast's great low-tech, high-reward outdoor traditions, and a genuinely fun thing to try during a fall or winter stay.",
      "Razor clams live just beneath the sand on open, sandy beaches up and down the coast, and they're most accessible during a 'minus tide' — a low tide that drops below the average low-water line, exposing more beach than usual. Fall and winter bring the year's biggest minus tides, which is why clamming season picks up right as the crowds thin out. Check a tide table before you go and plan to be on the sand an hour or two before the lowest point of the tide.",
      "You'll need a shellfish license (Oregon requires one for anyone 14 and older) and either a clam gun — a tube-shaped digger made for this exact job — or a narrow, long-handled shovel. Watch the sand near the waterline for a small dimple or 'show,' which is the clam's neck pulling down as it senses you approaching; dig quickly and gently alongside it, since razor clams can burrow surprisingly fast. It takes a few tries to get the knack, so don't be discouraged on your first outing.",
      "Before you dig anywhere on the Oregon coast, check the Oregon Department of Fish and Wildlife's shellfish safety page or hotline. Clamming beaches are tested regularly for marine biotoxins like domoic acid, and ODFW closes specific beaches whenever levels run too high — rules and limits can also change beach by beach and season by season, so it's always worth a quick look before you head out.",
      "Bring a bucket of seawater to keep your clams cold and happy until you get home, and clean them as soon as you can — a quick online search turns up plenty of simple cleaning guides if it's your first time. From there, a classic pan-fry in butter or a pot of chowder is about as good as a coastal dinner gets, especially eaten with the sound of the surf still in your ears.",
      "A clamming morning pairs perfectly with a slow coastal stay: an early start on the beach, a hot shower back at the house, and a soak in your private hot tub while dinner simmers on the stove. Browse our homes and book direct at stepawaylodging.com for your next Oregon coast adventure.",
    ],
  },
  {
    slug: "best-beaches-lincoln-city-oregon",
    title: "The Best Beaches in Lincoln City, Oregon",
    date: "2026-10-16",
    author: "Step Away Lodging",
    excerpt:
      "Seven miles of public sand, and every stretch has its own character. Here are the best beaches in Lincoln City and what makes each one worth a visit.",
    seoTitle: "Best Beaches in Lincoln City, Oregon: A Local's Guide",
    seoDescription:
      "From the D River wayside to Roads End and Siletz Bay — a local's guide to the best beaches in Lincoln City, Oregon, what to do at each, and where to stay nearby.",
    relatedHomes: ["ocean-peak-ridge", "ebb-and-flow"],
    cover: "photos/photo-06.jpg",
    body: [
      "Lincoln City runs for seven miles along the central Oregon coast, and thanks to Oregon's 1967 Beach Bill, every inch of that shoreline is public land — free to walk, explore, and enjoy. It's all 'the beach,' but each stretch has its own personality, from busy central access points to quiet headlands and a calm, seal-dotted bay. Here's how we'd help you pick your spot.",
      "For easy access and plenty of room, head to the D River State Recreation Site, smack in the middle of town where the short D River meets the sea. There's a big parking lot right off Highway 101, restrooms, and a wide, flat beach that's perfect for kite-flying — it's also the home of Lincoln City's famous Summer and Fall Kite Festivals. It's the most convenient beach in town and a great default when you just want sand underfoot quickly.",
      "For something quieter and more dramatic, drive to the north end and the Roads End State Recreation Site. At low tide you can walk north toward the headland and explore tide pools full of sea stars and anemones, and even reach a hidden 'secret' cove when the tide cooperates (always check a tide table first and keep an eye on the water so you don't get cut off). It's a favorite for beachcombing and a noticeably calmer scene than the central beaches.",
      "At the south end, the shoreline softens into Siletz Bay, where the surf gives way to calmer water, driftwood, and a sandbar where harbor seals often haul out to rest. The nearby Olivia Beach and Taft neighborhoods offer gentle, walkable sand that's great for young kids and sunset strolls. This is also prime glass-float territory — hand-blown floats are hidden along the beach year-round for finders to keep.",
      "A few universal tips: check a tide table before you go (low tide opens up tide pools and firm walking sand), bring layers because the coast is breezy even on sunny days, and never turn your back on the ocean — sneaker waves are a real hazard on this coast. Whichever beach becomes your favorite, every Step Away Lodging home is a short drive or walk from the sand, with a private hot tub waiting for when you get back. Browse our homes and book direct at stepawaylodging.com.",
    ],
  },
  {
    slug: "things-to-do-lincoln-city-when-raining",
    title: "Things to Do in Lincoln City When It Rains",
    date: "2026-10-23",
    author: "Step Away Lodging",
    excerpt:
      "Rain is part of the coast's charm — and Lincoln City has plenty to do when the weather turns. Here's how to have a great rainy day.",
    seoTitle: "Rainy Day in Lincoln City? The Best Indoor Things to Do",
    seoDescription:
      "Rain on the Oregon coast is part of the charm. The best indoor things to do in Lincoln City — blow your own glass float, the casino, museums, chowder, and cozy nights in.",
    relatedHomes: ["barefoot-bungalow", "beach-bungalow-by-the-sea"],
    cover: "photos/photo-12.jpg",
    body: [
      "Let's be honest: it rains on the Oregon coast, especially from late fall through spring. But a rainy day here is part of the magic — the beaches go moody and dramatic, the crowds disappear, and there's a whole list of cozy, indoor things to do in Lincoln City to fill the hours between squalls. Here's how we'd spend a wet one.",
      "Top of our list: make your own glass art. At the Jennifer Sears Glass Art Studio in the Taft district, you can book a session and blow your own glass float, ornament, or paperweight with the help of a resident artist — a genuinely memorable, hands-on souvenir and a perfect rainy-afternoon activity for all ages. It ties right into Lincoln City's famous Finders Keepers glass-float tradition.",
      "For more under one roof, Chinook Winds Casino Resort sits right on the beach with gaming, an arcade, dining, and regular live entertainment — you can watch the waves crash while you stay perfectly dry. History buffs can duck into the North Lincoln County Historical Museum, and browsers will love the town's antique and vintage shops (they take over Lincoln City entirely during February's Retro Expo).",
      "Rain is also the perfect excuse to eat well. Clam chowder is the coast's signature comfort food, and a steaming bowl at Mo's or another local spot is exactly what a gray afternoon calls for. Pick up fresh seafood from a market to cook back at the house, linger over coffee at a local roaster, or browse the Lincoln City Outlets if the group is in a shopping mood.",
      "Honestly, though, our favorite rainy-day plan is the simplest: stay in. Every Step Away Lodging home has a full kitchen, a cozy living room, and a private hot tub — and there's little better than soaking in warm water with the rain tapping overhead and the surf in the distance. Browse our [Lincoln City vacation rentals](/lincoln-city-vacation-rentals) and book direct at stepawaylodging.com for your next cozy coast escape.",
    ],
  },
  {
    slug: "lincoln-city-with-kids-family-guide",
    title: "Lincoln City with Kids: A Family-Friendly Guide",
    date: "2026-10-30",
    author: "Step Away Lodging",
    excerpt:
      "Glass-float hunts, kite flying, tide pools, and go-karts — Lincoln City is a dream for families. Here's how to plan a trip the kids will remember.",
    seoTitle: "Lincoln City with Kids: Family-Friendly Things to Do",
    seoDescription:
      "Beaches, glass floats, kite flying, tide pools, and more — a family-friendly guide to the best things to do in Lincoln City, Oregon with kids of all ages.",
    relatedHomes: ["americana", "ebb-and-flow"],
    cover: "events/kite-festival.jpg",
    body: [
      "Lincoln City is one of those rare spots that keeps every age happy, from toddlers to teenagers to the grandparents who came along. The beach does most of the heavy lifting, but there's plenty more to fill a few days — and the best part is how much of it is free and outdoors. Here's how we'd plan a family trip.",
      "Start on the sand. The beach is the main event: building driftwood forts, splashing in the shallows, and hunting for the hand-blown glass floats hidden along the shore year-round as part of the Finders Keepers program — kids are usually the best spotters. Kite-flying is practically a local sport thanks to the steady coastal wind, and the wide beach at the D River wayside is the perfect launch pad. At low tide, drive up to Roads End to explore tide pools full of sea stars, crabs, and anemones.",
      "When everyone needs a change of pace, Devil's Lake, right in town, is a freshwater playground for paddling, swimming, and easy shoreline fun. There are go-karts, mini-golf, and an arcade in town for the classic beach-vacation afternoon, plus the arcade and family dining at Chinook Winds. Rainy day? Book a session to blow your own glass float at the Jennifer Sears Glass Art Studio — a hands-on activity kids talk about long after the trip.",
      "A few tips from hosting lots of families: pack layers and rain jackets no matter the forecast, keep a tide table handy so beach walks and tide-pooling line up with low water, and always keep an eye on the ocean, since sneaker waves can catch little ones off guard. Mornings on the beach and afternoons for activities (or naps) tends to be the winning rhythm.",
      "It helps to have a home with room to spread out, too. Several of our homes are built for families — Americana even comes with four beach cruisers, and Ebb and Flow has beach bikes, kayaks, and a ping-pong table — and every one has a private hot tub for warming up chilly kids after the beach. Browse our homes and book direct at stepawaylodging.com.",
    ],
  },
  {
    slug: "oregon-coast-in-winter-off-season-guide",
    title: "Oregon Coast in Winter: Why Off-Season Is the Best Season",
    date: "2026-11-06",
    author: "Step Away Lodging",
    excerpt:
      "Fewer crowds, dramatic surf, migrating whales, and cozy nights by the fire — here's the case for visiting the Oregon coast in winter.",
    seoTitle: "Oregon Coast in Winter: Why the Off-Season Is the Best Season",
    seoDescription:
      "Storm watching, whale migration, razor clamming, empty beaches, and cozy nights by the fire — why winter might be the best time to visit the Oregon coast and Lincoln City.",
    relatedHomes: ["ocean-peak-ridge", "ebb-and-flow"],
    cover: "photos/photo-14.jpg",
    body: [
      "Most people picture the Oregon coast in summer — blue skies, kites, bare feet in the sand. But ask the locals, and plenty of us will tell you winter is the real secret. The crowds vanish, the coast turns wild and cinematic, and some of the year's best experiences only happen in the cooler months. Here's the case for an off-season coast trip.",
      "First, the drama. Winter storms roll in off the Pacific and put on a show — towering surf, wind-whipped spray, and the biggest tides of the year. 'Storm watching' is a genuine coastal pastime: you bundle up for a walk when the weather breaks, or simply watch the surf from a warm window with a cup of coffee. The 'king tides' of winter push the ocean higher than any other time of year, reshaping the beach overnight.",
      "Winter is also prime time for wildlife and foraging. Gray whales migrate past the Oregon coast by the thousands, and the state's organized Whale Watch Weeks around the late-December and spring breaks station volunteers at headlands to help you spot them. The year's biggest minus tides open up razor clamming and tide-pooling, and a good storm often reworks the sand to turn up fresh agates, driftwood, and the occasional glass float.",
      "Then there's the simple math of a quieter coast: lower rates, easy restaurant tables, empty beaches that feel like your own, and a slower pace everywhere you go. The towns stay open and welcoming — Lincoln City's chowder, shops, casino, and glass-art studio are all happy to see you in January — without the summer bustle.",
      "Of course, winter on the coast is best enjoyed with a cozy home base. A fireplace, a full kitchen for chowder nights, and a private hot tub to soak in while the rain comes down turn a stormy evening into the whole point of the trip — and every Step Away Lodging home has all three. Browse our homes and book direct at stepawaylodging.com for your off-season escape.",
    ],
  },
  {
    slug: "lincoln-city-kite-festivals-guide",
    title: "Lincoln City Kite Festivals: A Guide to Summer & Fall",
    date: "2026-11-13",
    author: "Step Away Lodging",
    excerpt:
      "Twice a year the sky over Lincoln City fills with giant show kites. Here's your guide to the Summer and Fall Kite Festivals.",
    seoTitle: "Lincoln City Kite Festivals: Summer & Fall Guide",
    seoDescription:
      "Lincoln City is the kite capital of the Oregon coast. A guide to the Summer and Fall Kite Festivals at the D River beach — what to expect, when they happen, and how to plan.",
    relatedHomes: ["ocean-peak-ridge", "americana"],
    cover: "photos/photo-16.jpg",
    body: [
      "Lincoln City calls itself the kite capital of the Oregon coast, and it has earned the title. The steady ocean wind and the wide, flat beach at the D River wayside make it one of the best places in the Northwest to fly a kite — and twice a year, the town throws a festival that fills the sky with enormous, jaw-dropping show kites.",
      "The tradition runs to two big weekends: the Summer Kite Festival, typically held in late June, and the Fall Kite Festival, usually in early October. Both center on the D River State Recreation Site right in the middle of town, and both are free to watch. Professional kite teams come from around the region to launch giant inflatable creatures — octopuses, whales, dragons, and geometric show kites the size of a house — while choreographed stunt-kite teams fly in formation to music.",
      "You don't need to do anything but show up and look up. Bring beach chairs, blankets, and layers (it's breezy by definition on a good kite day), and settle in for a few hours of pure spectacle. There are usually running demonstrations, kite-making activities for kids, and vendors on hand — and the festival atmosphere spills happily onto the surrounding sand.",
      "A couple of practical notes: parking near the D River wayside fills up fast on festival mornings, so arrive early or plan to walk a bit, and check the Explore Lincoln City events calendar before your trip to confirm the exact dates for the year, since they shift slightly each season. And if you catch the bug, Lincoln City's kite shops can set you up to fly your own any day of the year — the wind is almost always obliging.",
      "Festival weekends are popular, so book your stay early. Our homes put you minutes from the D River beach, with a private hot tub to unwind in after a day in the wind. Browse our homes and book direct at stepawaylodging.com to plan your kite-festival weekend.",
    ],
  },
  {
    slug: "devils-lake-lincoln-city-guide",
    title: "Devil's Lake, Lincoln City: Kayaking, Paddleboarding & More",
    date: "2026-11-20",
    author: "Step Away Lodging",
    excerpt:
      "Minutes from the surf, Devil's Lake is Lincoln City's freshwater playground — paddle, swim, fish, and soak up calm water with a view.",
    seoTitle: "Devil's Lake, Lincoln City: Kayaking, Paddleboarding & Swimming",
    seoDescription:
      "Just off the beach in Lincoln City, Devil's Lake is a freshwater playground for kayaking, paddleboarding, swimming, and fishing. Here's how to make the most of it.",
    relatedHomes: ["ebb-and-flow", "ocean-peak-ridge"],
    cover: "homes/ebb-and-flow.jpg",
    body: [
      "Everyone comes to Lincoln City for the ocean, but tucked right behind town is a quieter kind of water worth knowing about: Devil's Lake, a freshwater lake ringed by homes, parks, and forest. When the surf is too cold or too rough for the kids, the lake's calm, warmer water is the perfect plan B — and a destination in its own right.",
      "Paddling is the main draw. The lake's sheltered water is ideal for kayaking and stand-up paddleboarding, whether you bring your own or rent from an outfitter in town. You can spend a lazy afternoon exploring the shoreline, gliding past lily pads and waterfowl, with none of the waves or currents you'd face on the ocean — a great way for beginners and kids to get comfortable on the water.",
      "In the warmer months, Devil's Lake is also one of the few places on the immediate coast where you can comfortably swim. Regatta Grounds Park and East Devil's Lake State Recreation Area offer day-use access, grassy picnic spots, and boat ramps, and the state recreation area is a popular launch point for a day on the water. Anglers do well here too — the lake holds trout, bass, catfish, and panfish, and it's an easy, relaxed spot to drop a line.",
      "As for the name, local legend tells of a creature that once lived in the lake's depths — a story passed down from the area's Indigenous history. These days the only thing lurking is the occasional jumping trout, but the name gives the place a bit of fun folklore to share with the kids on the dock.",
      "Devil's Lake is minutes from any Step Away Lodging home, and some of ours make a day on the water especially easy — Ebb and Flow comes with kayaks and sits right on the water at nearby Siletz Bay. Paddle in the morning, beach in the afternoon, and finish with a soak in your private hot tub. Browse our homes and book direct at stepawaylodging.com.",
    ],
  },
  {
    slug: "crabbing-siletz-bay-oregon-coast-guide",
    title: "Crabbing on Siletz Bay: A Beginner's Guide to Dungeness Crab",
    date: "2026-10-19",
    author: "Step Away Lodging",
    excerpt:
      "No boat required — Siletz Bay is one of the easiest places on the Oregon coast to catch your own Dungeness crab for dinner. Here's how to get started.",
    seoTitle: "Crabbing on Siletz Bay, Lincoln City: A Beginner's Guide",
    seoDescription:
      "How to catch Dungeness crab from the dock on Siletz Bay near Lincoln City — gear, bait, tides, and Oregon's shellfish rules. Stay at a Siletz Bay home with crab traps included.",
    relatedHomes: ["ebb-and-flow"],
    cover: "photos/photo-10.jpg",
    body: [
      "Of all the ways to bring home dinner from the Oregon coast, crabbing has to be the most approachable. You don't need a boat, a fishing rod, or much skill at all to start — just a dock, a ring or a trap, and a little patience. On the south end of Lincoln City, the calm, sheltered water of Siletz Bay makes it one of the friendliest spots on the whole coast to give it a try.",
      "Dungeness crab is the prize here, named for the Washington harbor where it was first commercially caught and prized ever since for its sweet, tender meat. Unlike ocean crabbing, which usually means a boat and open water, bay crabbing is wonderfully simple: drop a baited ring or pot off a dock or jetty, let it sink to the bottom, and wait. Crab rings (a flat, collapsible hoop of mesh) and box-style pots both work well in a bay like Siletz; a long-handled dip net is an old-fashioned backup for grabbing crab you spot in shallow water near the shoreline.",
      "Bait is the easy part — crab aren't picky. A chicken leg or two, a fish carcass, or a bit of oily bait tied or clipped inside the ring is usually enough to draw them in. Lower your ring to the bottom, give it a few minutes to work, then pull up quickly and steadily so the crab doesn't have time to climb out before it clears the surface. An incoming tide, especially the couple of hours before and after high tide, tends to bring the best action, since that's when crab move with the water in search of food.",
      "Before you drop a single ring, it's worth a quick check of Oregon Department of Fish and Wildlife's current shellfish regulations. Rules cover who needs a shellfish license, which crab you're allowed to keep (size and sex limits apply, and only male Dungeness crab of legal size may be harvested), and how many you can take per day. ODFW also tests for marine biotoxins from time to time, so it's always worth a look at their shellfish safety page before you head out, the same way you would before a razor-clamming trip.",
      "Once you've got a bucket of keepers, the fun continues at the house. A big pot of boiling water, a few minutes per crab, and you're cracking fresh Dungeness on the deck with butter and lemon — about as coastal a dinner as it gets. Our Ebb and Flow cottage sits right on Siletz Bay and comes stocked with crab traps and instructions, so you can walk straight from the back door to your first ring of the trip.",
      "Ready to try your luck on the bay? Browse our homes and book direct at stepawaylodging.com for your next Oregon coast crabbing trip.",
    ],
  },
  {
    slug: "hiking-cascade-head-trail-guide",
    title: "Hiking Cascade Head: Wildflower Meadows & Ocean Views Near Lincoln City",
    date: "2026-10-26",
    author: "Step Away Lodging",
    excerpt:
      "Just north of Lincoln City, Cascade Head climbs from old-growth forest to windswept wildflower meadows with some of the best views on the coast. Here's how to plan the hike.",
    seoTitle: "Hiking Cascade Head Near Lincoln City: Trail Guide & Tips",
    seoDescription:
      "A guide to hiking Cascade Head near Lincoln City, Oregon — old-growth forest, rare wildflower meadows, seasonal trail closures, and views over the Salmon River estuary.",
    relatedHomes: ["ocean-peak-ridge", "ebb-and-flow"],
    cover: "photos/photo-08.jpg",
    body: [
      "A few minutes' drive north of Lincoln City, past the mouth of the Salmon River, a steep green headland rises straight out of the Pacific — Cascade Head. It's one of the most striking natural areas on this stretch of coast, protected as a U.S. Forest Service Scenic-Research Area and, on its upper slopes, by The Nature Conservancy. If you're looking for a hike that trades sand for forest and finishes with one of the best views on the central coast, this is it.",
      "The trail climbs through a hushed old-growth forest of Sitka spruce and western hemlock, the ground carpeted in ferns and moss, before breaking out onto open, grassy headland balds high above the water. It's a real change of scenery from the beach — cool and green below, then suddenly wide open, with the wind picking up and the Pacific spread out in every direction. On a clear day you can see well up and down the coastline and look straight down over the Salmon River estuary, where the river winds out to meet the ocean.",
      "Those open meadows are rare and worth protecting: they're one of the last remaining patches of native coastal prairie on the Oregon coast, home to wildflowers and grasses found almost nowhere else, along with habitat for a rare, federally protected butterfly, the Oregon silverspot. Because of that, the upper meadow trail is closed seasonally — generally from the start of the year into mid-summer — to give the butterflies and the blooming wildflowers a chance to do their thing undisturbed. It's worth checking current trail status before you plan your visit, especially if that headland meadow view is the whole point of the trip. Dogs typically aren't allowed on this upper stretch either, even when it's open.",
      "If the upper trail is closed, don't scrap the hike altogether — a lower forest route through the old growth is typically open year-round and still delivers a beautiful walk beneath the big trees, even without the meadow payoff at the top. Either way, come prepared: the trail can be steep, root-covered, and muddy depending on the season, so wear real hiking shoes, bring layers for the wind once you're up top, and pack some water. Give yourself a couple of hours, more if you want to linger at the viewpoints.",
      "It's a wonderful change of pace from a beach-and-chowder kind of day, and it's close enough to fold into any Lincoln City stay — pair it with a stop to look down over the Salmon River estuary, or simply treat it as your one real hike of the trip. Either way, you'll earn the soak that follows.",
      "Come back to a warm home and a private hot tub waiting in every Step Away Lodging property — the perfect way to loosen up tired legs after a morning on the headland. Browse our homes and book direct at stepawaylodging.com for your next Oregon coast getaway.",
    ],
  },
  {
    slug: "depoe-bay-day-trip-whale-watching-spouting-horn",
    title: "A Day Trip to Depoe Bay: Whale Watching, the Spouting Horn & the World's Smallest Harbor",
    date: "2026-11-02",
    author: "Step Away Lodging",
    excerpt:
      "Just south of Lincoln City, Depoe Bay packs whale watching, a dramatic spouting horn, and the world's smallest navigable harbor into one easy afternoon.",
    seoTitle: "Depoe Bay Day Trip from Lincoln City: Whale Watching & the Spouting Horn",
    seoDescription:
      "A local's guide to a Depoe Bay day trip from Lincoln City — the free Whale Watching Center, the Spouting Horn, nearby scenic viewpoints, and where to eat on the seawall.",
    cover: "photos/photo-04.jpg",
    body: [
      "If you've got half a day free during a Lincoln City stay, point the car south on Highway 101 and make for Depoe Bay. It's a short, scenic drive — call it fifteen minutes — and it packs some of the central coast's biggest highlights into one tiny town you can walk from end to end.",
      "Depoe Bay is famous for its harbor, often called the smallest navigable harbor in the world. Boats squeeze through a narrow channel cut into the basalt seawall to reach the open ocean, and on a day with any swell at all, the real show happens right at the seawall itself: the Spouting Horn, a natural crevice in the rock that catches incoming waves and shoots spray — sometimes dramatically high — into the air. It's one of those simple, free things that never gets old, for kids or grown-ups.",
      "Depoe Bay has long called itself the whale-watching capital of the Oregon coast, and it backs up the claim. The free Whale Watching Center, run by Oregon State Parks, sits right on the seawall with interpretive displays and, often, a volunteer on hand to help you spot a spout on the water. If you'd rather get out on the water yourself, whale-watching charter boats depart straight from the harbor for a closer look. Prefer to stay on dry land? Boiler Bay State Scenic Viewpoint, just north of town, and Rocky Creek State Scenic Viewpoint, just south, are both easy pull-offs for scanning the horizon without needing a boat at all.",
      "The seawall itself is made for a slow wander. It's lined with little shops selling the fudge and saltwater taffy Depoe Bay is known for, along with casual seafood spots where you can eat with a harbor view and watch the fishing and crabbing boats come and go. Low tide also exposes tide pools along the rocky shoreline near the bay, worth a careful look if you're willing to watch your footing on the basalt.",
      "Depoe Bay pairs easily with a bigger loop down the coast — continue on to Newport for the aquarium and the historic bayfront, or save it as a stop on the way back from a day exploring farther south. However you work it in, bring layers; the wind off that seawall can be brisk even on a sunny day, and the spray from the Spouting Horn has a way of finding you if you get too close.",
      "However you spend your afternoon in Depoe Bay, there's a warm home and a private hot tub waiting back in Lincoln City. Browse our homes and book direct at stepawaylodging.com for your next central Oregon coast getaway.",
    ],
  },
  {
    slug: "things-to-do-in-bend-oregon-central-oregon-guide",
    title: "Things to Do in Bend, Oregon: A Guide to Oregon's High Desert Playground",
    date: "2026-11-09",
    author: "Step Away Lodging",
    excerpt:
      "Sunshine, volcanic rock, and the Deschutes River running right through town — here's a local-style guide to Bend, Oregon, as we expand into Central Oregon.",
    seoTitle: "Things to Do in Bend, Oregon: A Central Oregon Travel Guide",
    seoDescription:
      "Planning a Bend, Oregon trip? A guide to the Old Mill District, floating the Deschutes, Smith Rock State Park, Mt. Bachelor, and the Bend Ale Trail — from Step Away Lodging's Central Oregon expansion.",
    cover: "bend.jpg",
    body: [
      "After more than thirty years on the Oregon coast, we're excited to be putting down roots on the other side of the Cascades too, in and around Bend. It's a different Oregon out there — sunnier, drier, and built around volcanic rock and a famous river — but it has that same easy, outdoor-first personality we love about the coast. If you haven't spent time in Bend yet, here's a local-style starting point.",
      "Start in town, right along the Deschutes River. The Old Mill District, a former lumber-mill site turned shopping and dining hub, sits along the water with walking paths, patios, and views of the old smokestacks that still mark the skyline. A little upstream, Drake Park anchors downtown Bend with green lawns and a calm stretch of river known as Mirror Pond — a favorite for a picnic or an easy stroll. In summer, floating the Deschutes is practically a rite of passage: rent a tube or paddle a raft and drift lazily right through the middle of town.",
      "For bigger scenery, Smith Rock State Park is a short drive north near Terrebonne. Its orange-red rhyolite cliffs rise dramatically over a bend in the Crooked River, and it's considered one of the birthplaces of American sport climbing — you'll see climbers dotting the cliff faces most days of the year. Even if you don't climb, the rim-top trails offer some of the best views in Central Oregon, and golden eagles are a common sight overhead.",
      "Bend is also an outdoor basecamp in every season. In winter, Mt. Bachelor delivers some of the best skiing and snowboarding in the Pacific Northwest, with a long season thanks to its elevation. Come summer, the Cascade Lakes Scenic Byway strings together a chain of alpine lakes — Elk Lake, Sparks Lake, and more — perfect for hiking, paddling, and fishing with the Cascades as a backdrop. History and families alike tend to gravitate toward the High Desert Museum, with its live-animal exhibits and exhibits on the region's natural and cultural history, and toward Newberry National Volcanic Monument south of town, where you can walk into real lava tube caves and climb Lava Butte for a 360-degree view of the Cascade peaks.",
      "And then there's the beer. Bend has one of the highest concentrations of breweries per capita anywhere in the country, and the self-guided Bend Ale Trail is a fun way to sample your way through downtown, the Old Mill, and beyond — pick up a passport and collect a stamp at each stop if you want to make a game of it.",
      "Step Away Lodging is growing into Central Oregon — Bend, Sunriver, Redmond, and Sisters — so you'll soon be able to get the same personal, locally-managed hospitality on the high-desert side of the state that you already know from our coast homes. Explore our Central Oregon page to see what's coming, and browse our homes to plan the ocean half of an Oregon trip that truly has it all.",
    ],
  },
  {
    slug: "tide-pooling-oregon-coast-guide",
    title: "Tide Pooling on the Oregon Coast: A Family Guide",
    date: "2026-11-16",
    author: "Step Away Lodging",
    excerpt:
      "A falling tide turns the rocky stretches of the central coast into a living aquarium. Here's how to time it right and what you'll find.",
    seoTitle: "Tide Pooling on the Oregon Coast Near Lincoln City: A Family Guide",
    seoDescription:
      "When and where to go tide pooling on the central Oregon coast near Lincoln City — what you'll find, viewing etiquette, and safety tips for the whole family.",
    relatedHomes: ["ocean-peak-ridge", "ebb-and-flow"],
    cover: "photos/photo-06.jpg",
    body: [
      "There's a particular kind of quiet thrill in crouching over a rocky tide pool and watching it slowly reveal itself — a sea star tucked in a crevice, a crab skittering for cover, an anemone closing up tight at the touch of a shadow. Tide pooling is one of the simplest, most rewarding things to do on the Oregon coast, and it costs nothing more than good timing and a willingness to get your shoes wet.",
      "Timing is everything. Tide pools are only exposed as the water pulls back, so the best hunting happens in the hour or two around low tide, and especially during a 'minus tide' — a low tide that drops below the average low-water line and exposes far more of the rocky shoreline than usual. Check a tide table before you head out, and aim to arrive while the tide is still falling, so you have a window to explore before the water starts creeping back in.",
      "Once you're down among the rocks, slow down and look closely. Ochre sea stars in shades of purple and burnt orange cling to crevices, giant green anemones wait with their tentacles retracted until the water returns, and hermit crabs shuffle between pools faster than you'd expect. Look for chitons and limpets grazing on the rock surface, barnacles clamped tight to anything stationary, and the occasional small sculpin darting between shadows — patient eyes tend to spot the most.",
      "On the central coast near Lincoln City, the north end of town is a good place to start: at low tide, Roads End State Recreation Site opens up tide pools around its headland that are full of sea stars and anemones. Worth the half-hour drive south is Yaquina Head Outstanding Natural Area in Newport, where the rocky shelf at the base of Oregon's tallest lighthouse holds some of the richest tide pools on this stretch of coast.",
      "A little etiquette goes a long way toward keeping these spots special. Step on bare rock rather than on mussels, barnacles, or anemones, and resist the urge to pry anything loose or take a sea star home — these are living creatures in a fragile habitat, and they do best left exactly where you found them. Wear shoes with real grip, since wet rock and seaweed get slick fast, and keep a steady eye on the ocean itself; never turn your back on the surf, and keep track of the incoming tide so you don't get cut off from shore.",
      "A morning spent tide pooling pairs perfectly with a slow coastal stay — cold hands and sandy shoes are easily fixed with a warm house and a soak in your private hot tub once you're back. Browse our homes and book direct at stepawaylodging.com for your next Oregon coast adventure.",
    ],
  },
  {
    slug: "romantic-getaway-oregon-coast-couples-guide",
    title: "Planning a Romantic Getaway on the Oregon Coast: A Couples' Guide",
    date: "2026-11-23",
    author: "Step Away Lodging",
    excerpt:
      "From a cozy suite with a private hot tub to a slow sunset walk on the sand, here's how to plan an unforgettable romantic escape in Lincoln City.",
    seoTitle: "Romantic Oregon Coast Getaway: A Couples' Guide to Lincoln City",
    seoDescription:
      "Planning a honeymoon, anniversary, or just a weekend away together? A local's guide to a romantic Oregon coast getaway in Lincoln City — where to stay, when to go, and what to do.",
    relatedHomes: ["americanas-paris-suite", "barefoot-carriage-house"],
    cover: "photos/photo-02.jpg",
    body: [
      "There's a reason so many couples choose the Oregon coast for a honeymoon, an anniversary, or simply a weekend to reconnect. The scenery does a lot of the work on its own — long stretches of empty sand, dramatic headlands, and a sky that puts on a different show every evening. Add a quiet little home of your own, and you've got the makings of a genuinely memorable trip together.",
      "The first decision that matters most is the home itself. A couple doesn't need ten bedrooms and a big group kitchen — a small, private space often makes for the more romantic stay. Americana's Paris Suite tucks a king bed, a fireplace, and a kitchenette into a cozy retreat with its own private deck, while the Barefoot Carriage House offers a similarly intimate setup with a queen bed and a private entrance. Both share hot tub access with their main houses, so it's worth checking in with us on dates and availability as you plan, since each books alongside the main home it sits beside.",
      "Timing is entirely up to the mood you're after. Summer brings long evenings for sunset walks on the sand and the steady coastal wind that makes flying a kite together surprisingly fun for two. The off-season has its own quiet romance: fewer crowds, moody gray skies, and the kind of stormy night that's made for watching the surf from a warm window before slipping out to the hot tub. Either way, the coast rewards a slower pace — there's no wrong season for a couple's getaway here.",
      "Keep the days simple. A long beach walk at low tide, a bowl of chowder shared at a table with a water view, a slow afternoon browsing the little shops in town — none of it needs to be elaborate to feel special. Save the evening for the parts that are easy to take for granted elsewhere: no phone, no schedule, just the sound of the surf and a soak under the stars.",
      "If you'd rather not choose between the suites, just ask — we know both of these little retreats personally and are glad to help you find the right fit for your dates. Browse our homes and book direct at stepawaylodging.com for your next Oregon coast getaway, just the two of you.",
    ],
  },
  {
    slug: "antique-vintage-shopping-lincoln-city-retro-expo",
    title: "Antique & Vintage Shopping in Lincoln City: A Guide to the Retro Expo",
    date: "2026-11-30",
    author: "Step Away Lodging",
    excerpt:
      "Lincoln City's antique malls and vintage shops turn a gray afternoon into a treasure hunt — and every February, the whole town joins in for the Retro Expo. Here's how to shop it like a local.",
    seoTitle: "Antique & Vintage Shopping in Lincoln City, Oregon: Retro Expo Guide",
    seoDescription:
      "A local's guide to antique and vintage shopping in Lincoln City, Oregon, including the town-wide February Retro Expo — what to expect, where to look, and tips for a great day of thrifting on the coast.",
    cover: "events/retro-expo.jpg",
    body: [
      "Not every treasure on the central Oregon coast turns up in the sand. Tucked along Highway 101 and its side streets, Lincoln City has quietly built a reputation among regulars as one of the better antiquing stops on this stretch of coast — a town where a gray, blustery afternoon is every bit as good an excuse to go hunting as a sunny one is for the beach.",
      "The appeal is the variety. Lincoln City's antique malls and vintage shops are the kind of places where you can lose an hour without meaning to: cases of vintage glassware and costume jewelry, shelves of retro kitchenware, mid-century furniture, old maritime and fishing gear, stacks of vinyl, and the occasional genuinely odd curiosity that makes the whole trip worth it. Half the fun is that you never quite know what you'll find — it's a different shop every visit.",
      "The season really peaks every February, when the shops lean into it together for the town-wide Retro Expo. Dealers and sellers put out their best finds, extra booths and sidewalk displays spill out of the regular shops, and collectors make the trip from well beyond Lincoln City to dig through it all. It also happens to land square in the quiet off-season, when rates are lower and the beaches are empty — a package deal for anyone who likes bargains with their bargains.",
      "If you already know the particular thrill of spotting a hand-blown glass float half-buried in the sand during our year-round Finders Keepers hunt, antiquing here will feel familiar. It's the same instinct — scanning, slowing down, trusting your eye to catch the one interesting shape in a sea of ordinary ones — just indoors, out of the wind, and with a price tag instead of a rule about finders keepers.",
      "A few tips from guests who've made a day of it: wear shoes you can wander in, bring a tote or an empty box in the car for whatever comes home with you, and keep a little cash on hand since smaller sellers often prefer it. Weekday mornings tend to be the calmest time to browse, especially outside Retro Expo weekend itself, and a bowl of chowder partway through makes a fine excuse to compare notes on what you've found so far.",
      "Whatever you bring back to the house, there's a full kitchen to show it off on and a private hot tub to end the day in — every Step Away Lodging home has both. Browse our homes and book direct at stepawaylodging.com for your next Lincoln City treasure hunt, indoors or out.",
    ],
  },
  {
    slug: "when-to-visit-oregon-coast-month-by-month-guide",
    title: "When to Visit the Oregon Coast: A Month-by-Month Guide to Lincoln City",
    date: "2026-12-07",
    author: "Step Away Lodging",
    excerpt:
      "Every season on the central Oregon coast has its own character. Here's a month-by-month look at what to expect in Lincoln City, so you can time your trip to whatever you're chasing.",
    cover: "homes/heron-house.jpg",
    body: [
      "One of the questions we hear most from first-time visitors is a simple one: when's the best time to come? The honest answer is that the central Oregon coast doesn't really have a bad season, just different ones, each with its own mood and its own short list of things worth planning around. Here's how we'd break down the year in Lincoln City, so you can pick the stretch that matches what you're after.",
      "Summer (June–August) is the classic postcard version of the coast: long daylight, the driest stretch of the year, and a steady breeze that makes Lincoln City the self-proclaimed kite capital of Oregon. The Summer Kite Festival typically lands in late June, filling the sky over the D River beach with giant show kites, and a pod of 'resident' gray whales skips the long trip to Alaska and feeds just offshore from about mid-June into fall, so you can spot a spout on a warm, calm day instead of only in the winter surf. It's also the busiest and priciest season, so if the classic beach-day experience is what you're after, plan to book well ahead.",
      "Fall (September–November) is our favorite kind of secret. The summer crowds thin out, rates ease, and the weather turns moody and golden by turns, perfect for long beach walks, a bowl of chowder, and the Fall Kite Festival that usually arrives in early October. Once the autumn rains settle in, the forests just inland wake up with chanterelles and other wild mushrooms, and the season's first big minus tides open up excellent tide pooling and the start of razor clamming season on the sand.",
      "Winter (December–February) is when the coast shows its wild side. Big Pacific storms roll in with towering surf and the year's highest 'king tides,' and storm watching from a warm window becomes a genuine local pastime. Late December brings the southbound gray whale migration, with Oregon's Whale Watch Week stationing volunteers at lookout points to help you spot them, and the deep minus tides of winter make for some of the best razor clamming and beachcombing of the year. February adds its own quirky draw, the town-wide Retro Expo, when Lincoln City's antique and vintage shops put out their best finds. Rates are at their lowest, the beaches are nearly empty, and a hot tub and a fireplace do a lot of the work.",
      "Spring (March–May) is the coast waking back up. Gray whales migrate north again, this time hugging the shore with new calves in tow, and the second Whale Watch Week of the year gives you another good shot at spotting them. The weather is still a toss-up, so bring layers either way, but the crowds haven't arrived yet, the light turns soft and green, and it's a lovely, uncrowded window before the summer kite festival and the first busy weekends of the season.",
      "There's really no wrong time to come, just a different coast waiting for you depending on when you show up. Whichever season calls to you, every Step Away Lodging home comes with a private hot tub to end the day in. Browse our homes and book direct at stepawaylodging.com to start planning your Lincoln City getaway.",
    ],
  },
  {
    slug: "festival-of-illusions-lincoln-city-spring-break",
    title: "The Festival of Illusions: Lincoln City's Spring Break Magic Week",
    date: "2026-12-14",
    author: "Step Away Lodging",
    excerpt:
      "Every spring break, Chinook Winds Casino Resort fills a full week with magicians and illusionists. Here's what to expect — and how to pair it with the rest of a Lincoln City getaway.",
    cover: "events/festival-of-illusions.jpg",
    seoTitle: "Festival of Illusions, Lincoln City: Spring Break Magic Show Guide",
    seoDescription:
      "A guide to the Festival of Illusions at Chinook Winds Casino Resort in Lincoln City, Oregon — a spring-break week of magicians and illusionists, plus how to plan the rest of your coastal trip.",
    body: [
      "Spring break on the Oregon coast means unpredictable weather and happily empty beaches, and Lincoln City has built one of its best cool-weather traditions around exactly that combination. Every year during spring break week, Chinook Winds Casino Resort hosts the Festival of Illusions — a stretch of shows built entirely around magicians, illusionists, and variety performers, and it's become a genuine local favorite for filling a gray afternoon or evening with something memorable.",
      "The lineup leans into every flavor of magic: close-up sleight of hand that has you leaning forward in your seat, big stage illusions with all the lights and theatrics, comedy magic for the kids, and plenty of audience participation that pulls a few lucky guests right up on stage. It's the kind of show that works for toddlers and grandparents in the same row, which is part of why it's stuck around as a spring-break staple.",
      "It's also a smart hedge against coastal weather. Late March on the Oregon coast can swing from sunny and calm to a passing squall within the same afternoon, and a festival week built around an indoor showroom means you've always got a solid plan when the rain rolls in. Chinook Winds Casino Resort sits right on the beach in Lincoln City, so you can easily split the day — a walk on the sand and a bowl of chowder before the show, then dry off and settle in for the illusions once the weather turns.",
      "A couple of practical notes if you're planning around it: exact dates and showtimes shift a little from year to year, so it's worth a quick check closer to your trip rather than penciling in an exact day too far ahead. Spring break overlaps across Oregon, Washington, and Idaho school calendars, which makes this one of the busier weeks on the coast — booking your home early goes a long way.",
      "It also pairs naturally with the rest of what late March has to offer here: the second Whale Watch Week of the year, as gray whales head back north with their calves close to shore, and the first stretch of quieter, uncrowded beach walks before the summer season ramps up.",
      "Whichever shows you catch, there's a private hot tub waiting back at the house to warm up in after a cool spring evening out. Browse our homes and book direct at stepawaylodging.com for your next Lincoln City getaway.",
    ],
  },
  {
    slug: "yachats-cape-perpetua-day-trip-thors-well",
    title: "A Day Trip to Yachats & Cape Perpetua: Thor's Well, Devil's Churn & Tide Pools",
    date: "2026-12-21",
    author: "Step Away Lodging",
    excerpt:
      "About an hour south of Lincoln City, Yachats and the Cape Perpetua Scenic Area pack dramatic ocean blowholes, old-growth forest, and tide pools into one unforgettable day on the central Oregon coast.",
    cover: "photos/photo-13.jpg",
    seoTitle: "Yachats & Cape Perpetua Day Trip from Lincoln City, Oregon",
    seoDescription:
      "A local's guide to a Yachats and Cape Perpetua day trip from Lincoln City — Thor's Well, Devil's Churn, old-growth forest trails, and tide pools on the central Oregon coast.",
    body: [
      "Most of our go-to day trips from Lincoln City stay close — Depoe Bay, Newport, Pacific City. But if you've got a full day to spend and don't mind a longer drive, it's worth continuing south past Newport and Waldport to Yachats and the Cape Perpetua Scenic Area. It's about an hour or so down Highway 101, and it delivers some of the most dramatic scenery anywhere on the Oregon coast.",
      "Cape Perpetua itself is a U.S. Forest Service scenic area built around one of the highest points you can reach by road directly on the Oregon coastline. A short drive or hike up to the overlook rewards you with a sweeping view up and down miles of coastline, and the surrounding forest is a hushed stand of old-growth Sitka spruce and western hemlock, laced with short, well-marked trails that make it easy to stretch your legs between stops. The Forest Service visitor center near the highway is a good first stop for trail maps and a feel for the area before you set out.",
      "The real showstoppers, though, are down at the water. Thor's Well is a saltwater sinkhole worn into the basalt shelf that appears, at the right tide, to be endlessly draining the ocean into itself — water rushes in, disappears, and surges back out in a hypnotic, slightly unnerving show. A short walk away, Devil's Churn is a narrow, steep-walled chasm where incoming waves get squeezed and explode into spray and foam. Both are spectacular, and both demand real respect: this stretch of shoreline has a history of rogue waves catching visitors off guard. View them from the established viewpoints and trails, keep well back from the edge, never turn your back on the ocean, and skip it entirely if the surf is rough or the tide is high.",
      "Yachats itself, the little town the whole area is named for, is worth slowing down for on its own. It's a compact, walkable place right on the water, with a rocky shoreline made for tide pooling at low tide and the well-loved 804 Trail tracing the coastline along the edge of town for an easy, scenic stroll. A handful of small shops and places to eat make it an easy spot to warm up with something hot before the drive back north.",
      "Because it's a longer drive than our usual day trips, give yourself the whole day rather than squeezing it into an afternoon, and check a tide table before you go — low tide opens up the tide pools, while the Thor's Well and Devil's Churn show is often best viewed on an incoming tide from a safe distance. Bring layers, since the exposed headland catches wind even on a calm day, and consider breaking up the drive with a stop in Newport or Depoe Bay along the way.",
      "However far south you wander, there's a warm home and a private hot tub waiting back in Lincoln City at the end of the day. Browse our homes and book direct at stepawaylodging.com for your next central Oregon coast adventure.",
    ],
  },
  {
    slug: "new-years-eve-oregon-coast-lincoln-city",
    title: "New Year's Eve & Day on the Oregon Coast: A Lincoln City Guide",
    date: "2026-12-28",
    author: "Step Away Lodging",
    excerpt:
      "No ball drop, no crowds — just the surf, a warm house, and a quiet stretch of sand to start the year right. Here's how we'd spend New Year's Eve and Day in Lincoln City.",
    cover: "photos/photo-03.jpg",
    seoTitle: "New Year's Eve on the Oregon Coast: Lincoln City Guide",
    seoDescription:
      "Thinking about ringing in the New Year on the Oregon coast? A local's guide to spending New Year's Eve and Day in Lincoln City — beach walks, cozy nights in, and the winter whale migration.",
    relatedHomes: ["heron-house", "ocean-peak-ridge"],
    body: [
      "There's a particular kind of New Year's Eve that only works on the Oregon coast. No countdown crowds, no finding parking downtown, no fighting for a cab at midnight — just the sound of the surf, a warm house, and as much or as little excitement as you want. For a lot of our guests, that's exactly the appeal of closing out the year in Lincoln City.",
      "A word on fireworks first, since it comes up every year: personal fireworks aren't allowed on Oregon's public beaches, both for safety and to protect the shorebirds and wildlife that call the sand home. If a fireworks show is part of your tradition, plan on watching one at an organized community display rather than setting anything off on the beach yourself. The upside is that the coast gives you a different kind of show for free — Chinook Winds Casino Resort sits right on the sand in Lincoln City and typically keeps its restaurants, gaming floor, and entertainment going well into the evening, so you can ring in the new year with a nice dinner and a window on the waves without needing to go anywhere else.",
      "Our favorite New Year's Eve plan, though, is the simple one: a bundled-up walk on the beach as the light fades, a good meal cooked in the kitchen back at the house, and a midnight toast from the hot tub with the ocean doing the work that fireworks usually do. It's quiet in the best way, and there's something fitting about watching the last waves of the old year roll in and the first ones of the new year roll out.",
      "New Year's Day has its own small tradition worth keeping: the first beach walk of the year. Take it slow, let the cold air clear your head, and keep an eye on the water — late December sits right in the thick of the southbound gray whale migration, and a spout offshore is a pretty good omen to start twelve months on. Winter's big tides and storms also tend to rework the sand overnight, so the morning after a blow is prime time to turn up a fresh agate, a piece of driftwood, or a hand-blown glass float along the high-tide line.",
      "It's worth knowing that the week spanning Christmas and New Year's is one of the most popular on the coast, so if a Lincoln City New Year's is on your calendar for next time, booking early makes all the difference. Rates the rest of winter settle back down, the crowds thin out, and the coast turns into one of the best-kept secrets of the year — we even have specials that run through the off-season for exactly that reason.",
      "However you ring it in, every Step Away Lodging home comes with a private hot tub and a full kitchen, so the whole night — countdown, toast, and all — can happen without ever leaving the house. Browse our homes and book direct at stepawaylodging.com for your New Year's getaway on the Oregon coast.",
    ],
  },
];

const nowDate = () => new Date();

// A post is live only once its date has arrived — this powers the scheduled
// "drip" so future-dated posts publish automatically on their day.
function isPublished(p: BlogPost): boolean {
  return new Date(p.date + "T00:00:00") <= nowDate();
}

export const publishedPosts = posts.filter(isPublished);

export const postsByDate = [...publishedPosts].sort((a, b) => (a.date < b.date ? 1 : -1));

export function getPost(slug: string): BlogPost | undefined {
  return publishedPosts.find((p) => p.slug === slug);
}
