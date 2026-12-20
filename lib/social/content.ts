// Everything the daily social post can say, plus the photos it may use.
// Photos are hand-picked paths under /public (no bathrooms, laundry rooms or
// map screenshots). Edit freely: each entry is one post.
//
// Keep the wording true: direct bookings DO carry a cleaning fee and a 3.6%
// processing fee, so never claim "no fees" here.

export type SocialHome = {
  slug: string; // matches lib/content.ts
  photos: string[]; // cover first, then a tour: outside, living, kitchen, bedroom, hot tub
  perks: string[]; // closing "What you get" slide
  hooks: string[]; // opening caption lines, used in turn
};

// "01@left" keeps the left side when the photo is cropped tall.
const at = (slug: string, ...n: string[]) => n.map((x) => x.split("@")).map(([f, side]) => `homes/${slug}/${f}.jpg${side ? `@${side}` : ""}`);

// Left out on purpose: the two combined listings (same photos as their parts)
// and Sea Glass Cottage (monthly stays only, and its photos are too small).
export const HOMES: SocialHome[] = [
  {
    slug: "ocean-peak-ridge",
    photos: ["photos/photo-14.jpg", "photos/photo-01.jpg", "photos/photo-16.jpg", "photos/photo-04.jpg", "photos/photo-03.jpg", "photos/photo-05.jpg"],
    perks: ["Ocean views from every floor", "Private hot tub", "Several decks", "Fireplace", "King suite with its own deck"],
    hooks: ["Three floors, and every one of them can see the ocean. 🌊", "Coffee on this deck, with the Pacific right there. ☕"],
  },
  {
    slug: "heron-house",
    photos: at("heron-house", "32", "05", "21", "11", "03", "35", "40"),
    perks: ["Water views over Siletz Bay", "Private hot tub", "Two firepits", "Kayaks included", "Big wraparound deck"],
    hooks: ["Four blue chairs and all of Siletz Bay to look at. 💙", "The kayaks come with the house. 🛶"],
  },
  {
    slug: "americana",
    photos: at("americana", "01", "03", "18", "12", "05", "23"),
    perks: ["Private hot tub", "Four beach cruisers", "Fireplace", "Ocean-view decks", "Foosball and board games"],
    hooks: ["Four stories of beach house, with bikes in the garage. 🚲", "Yes, that's a hammock. Yes, you can have it all week."],
  },
  {
    slug: "searenity-now",
    photos: at("searenity-now", "38", "03", "04", "06", "05", "01"),
    perks: ["Private hot tub", "Community pool", "Bunk room for the kids", "Fireplace", "Steps from the beach"],
    hooks: ["Red chairs, blue house, beach nearby. ❤️💙", "Bunks for the kids, a hot tub for you."],
  },
  {
    slug: "ebb-and-flow",
    photos: at("ebb-and-flow", "09", "10", "23", "16", "03", "06"),
    perks: ["Right on Siletz Bay", "Private hot tub", "Kayaks and crab traps", "Beach bikes", "Pet-friendly"],
    hooks: ["Step off the deck and you're on the beach. 🐚", "Yes, the dog can come to this one. 🐾"],
  },
  {
    slug: "barefoot-bungalow",
    photos: at("barefoot-bungalow", "01", "03", "04", "05", "02", "06"),
    perks: ["3-minute walk to the beach", "Private hot tub", "Gas fireplace", "Claw-foot soaking tub", "Beach toys"],
    hooks: ["Three minutes to the sand. We've walked it plenty.", "The front porch alone is worth the drive."],
  },
  {
    slug: "beach-bungalow-by-the-sea",
    photos: at("beach-bungalow-by-the-sea", "04", "07", "05", "17", "02", "23"),
    perks: ["All on one level", "Private hot tub", "Gas fireplace", "Outdoor shower", "Steps to the Pacific"],
    hooks: ["No stairs, no fuss, one very good deck.", "A little cottage under a big old pine. 🌲"],
  },
  {
    slug: "americanas-paris-suite",
    photos: at("americanas-paris-suite", "08", "01@left", "11", "04", "19"),
    perks: ["King bed", "Hot tub", "Fireplace", "Kitchenette", "Your own private entrance"],
    hooks: ["Two chairs, one blue door, nobody else. 💙", "Just the two of you this time."],
  },
  {
    slug: "barefoot-carriage-house",
    photos: at("barefoot-carriage-house", "03", "01", "11", "02", "10"),
    perks: ["Queen bed", "Private hot tub", "Private deck", "Beach access", "Your own private entrance"],
    hooks: ["Small place, big hot tub. Made for two.", "This path ends at the ocean. 🌊"],
  },
];

// Tuesday: something to do here. `months` (1-12) keeps it in season.
export const LOCAL: { label: string; title: string; note: string; photo: string; months?: number[]; caption: string }[] = [
  {
    label: "On the beach", title: "Find a glass float. Keep it.", note: "Hidden on Lincoln City beaches all year",
    photo: "events/glass-floats.jpg",
    caption: "All year long, hand-blown glass floats get hidden on the beach in Lincoln City. Find one and it's yours. 🔮\n\nOur tip: look above the high tide line, and bring a kid. They're better at this than we are.",
  },
  {
    label: "Offshore", title: "The gray whales are going by.", note: "Best odds late December into January",
    photo: "homes/barefoot-carriage-house/11.jpg", months: [12, 1],
    caption: "Thousands of gray whales are swimming past us on their way south. 🐋\n\nPick a calm, clear morning, bring binoculars, and head to the seawall in Depoe Bay. Look for the puff first.",
  },
  {
    label: "Winter", title: "Storm season has great seats.", note: "Depoe Bay, just south of us",
    photo: "homes/barefoot-carriage-house/13.jpg", months: [11, 12, 1, 2],
    caption: "When the big swells roll in, the seawall at Depoe Bay puts on a show. 🌊\n\nStay well back, never turn your back on the ocean, then go home to the hot tub.",
  },
  {
    label: "In town", title: "Go hunting for old things.", note: "Antique shops all over Lincoln City",
    photo: "events/retro-expo.jpg", months: [1, 2],
    caption: "Rainy afternoon plan: antique shops, then chowder. 🏺\n\nLincoln City's Retro Expo fills shops all over town each February. Check the dates with Explore Lincoln City before you come.",
  },
  {
    label: "Beachcombing", title: "How to spot an agate.", note: "Get low and look toward the light",
    photo: "homes/barefoot-carriage-house/14.jpg",
    caption: "Agate trick from around here: get down low and look toward the light. Wet agates glow. Everything else just sits there. ✨\n\nStart in the patches of small gravel near river mouths and rocky points.",
  },
  {
    label: "Siletz Bay", title: "The bay does sunsets too.", note: "The quiet end of Lincoln City",
    photo: "homes/barefoot-carriage-house/17.jpg",
    caption: "Everyone heads to the ocean for sunset. We like the bay. 🌅\n\nSiletz Bay is calmer, quieter and just as pink. Bring a jacket and stay till it's dark.",
  },
  {
    label: "All yours", title: "Seven miles of sand.", note: "Lincoln City, Oregon",
    photo: "homes/barefoot-carriage-house/18.jpg",
    caption: "Seven miles of public beach in Lincoln City. 🏖️\n\nWalk as far as you feel like. You do have to walk back.",
  },
  {
    label: "Bring a kite", title: "There’s always enough wind.", note: "D River beach, Lincoln City",
    photo: "events/kite-festival.jpg", months: [4, 5, 6, 7, 8, 9],
    caption: "Good news about the wind here: it's perfect for kites. 🪁\n\nThe D River beach is wide, flat and right in town. It's also home to the summer and fall kite festivals.",
  },
];

// Wednesday: why book with us directly.
export const DIRECT = [
  { layout: "steps", photo: "", caption: "Booking with us takes about three steps, and the last one is the beach. 🏖️\n\nPick a home, check your dates and the full price, and book it. No middleman, just us." },
  { layout: "questions", photo: "homes/ebb-and-flow/10.jpg", caption: "Ask us anything about a house. We take care of these homes ourselves, so we'll know. 💬\n\nCall or text (541) 921-8885." },
  { layout: "call", photo: "", caption: "Book direct and you get a phone number with a family on the other end. 📞\n\n(541) 921-8885. Save it for when you're craving the coast." },
] as const;

// Friday: who we are, and an invitation to owners.
export const HOST = [
  { layout: "family", photo: "homes/searenity-now/39.jpg", owners: false, caption: "Hi, we're Step Away Lodging. 👋\n\nWe're a family business on the Oregon Coast. Lisa Ward has been caring for vacation homes for more than 30 years, and the next generation works right beside her." },
  { layout: "owners", photo: "", owners: true, caption: "Do you own a vacation home on the Oregon Coast? We'd love to help you look after it. 🏡\n\nListings, pricing, guests, cleaning, repairs and taxes. You get a clear monthly statement and a real person to call." },
  { layout: "keys", photo: "homes/heron-house/37.jpg", owners: true, caption: "You bought the beach house to enjoy it, not to answer messages at midnight. 🔑\n\nWe manage vacation homes around Lincoln City, Lincoln Beach, Depoe Bay and Gleneden Beach. Let's talk about yours." },
] as const;

// Sunday: a line and a view.
export const INSPO: { line: string; photo: string; caption: string }[] = [
  { line: "Step away for a while.", photo: "hero.jpg", caption: "Step away for a while. The rest will keep. 🌅" },
  { line: "The ocean has no inbox.", photo: "homes/barefoot-carriage-house/11.jpg", caption: "The ocean has no inbox. We checked. 🌊" },
  { line: "Every day is hot tub weather.", photo: "homes/searenity-now/05.jpg", caption: "Sun, fog, sideways rain. Every day is hot tub weather. ♨️" },
  { line: "Sit here. Do\u00a0nothing.", photo: "homes/ebb-and-flow/09.jpg", caption: "Today's plan: sit here, do nothing, repeat after lunch. 🪑" },
  { line: "One more sunset.", photo: "homes/americanas-paris-suite/18.jpg", caption: "Just one more sunset, and then we'll pack the car. 🌅" },
];

// Dates ("MM-DD") that take over from the usual weekday post, every year.
export const HOLIDAYS: Record<string, { layout: "lights" | "tree"; photo: string; caption: string; tags: string[] }> = {
  "12-24": {
    layout: "lights", photo: "homes/barefoot-carriage-house/11.jpg", tags: ["christmaseve", "oregoncoastlife"],
    caption: "Silent night, loud ocean. 🌊\n\nWherever you are tonight, we hope the fire's going and somebody you love is in the next room. Merry Christmas Eve from the Oregon Coast.",
  },
  "12-25": {
    // Photo: Eugenia Pan'kiv on Unsplash (free licence). Not one of our homes, so don't say it is.
    layout: "tree", photo: "social/christmas-tree.jpg@top", tags: ["merrychristmas", "oregoncoastlife"],
    caption: "Merry Christmas from our family to yours. 🎄\n\nThank you to everyone who stayed with us this year, and to the owners who trust us with their homes.\n\nSee you at the beach.",
  },
};

// What people are searching for right now, by exact date. Each replaces that
// day's usual post once: a cover, three tips, then a home that suits the topic.
// Researched 2026-12-20 (Google suggestions, Explore Lincoln City, Oregon State
// Parks, Oregon King Tides Project, 2027 travel trend reports). Recheck event
// dates before reusing an entry.
export type Topic = {
  label: string; title: string; note: string; photo: string; // cover
  tipsTitle: string; tips: [string, string][]; // second slide
  home: string; // slug in HOMES
  caption: string; stay: string; tags: string[];
};
export const TOPICS: Record<string, Topic> = {
  "2026-12-27": {
    label: "December 27 to 31", title: "It’s Whale Watch Week.", note: "Depoe Bay and all along the Oregon Coast", photo: "homes/barefoot-carriage-house/18.jpg",
    tipsTitle: "How to spot a whale", tips: [["Go between 10 and 1", "Trained volunteers are at 15 spots along the coast."], ["Start in Depoe Bay", "The Whale Watching Center is open 10 to 4 this week."], ["Look for the puff", "Find the spout first, then bring up the binoculars."]],
    home: "americana", tags: ["whalewatching", "depoebay", "graywhale", "oregoncoastwinter"],
    caption: "Whale watching on the Oregon Coast doesn't get easier than this week. 🐋\n\nWinter Whale Watch Week runs through Thursday, December 31. Volunteers are out from 10 to 1 each day to help you spot gray whales heading south, and the Whale Watching Center in Depoe Bay is open 10 to 4.",
    stay: "Our Americana in Lincoln Beach is just up the road from Depoe Bay, with ocean-view decks and a hot tub for after.",
  },
  "2026-12-29": {
    label: "January 1 to 3", title: "100 glass floats. Finders, keepers.", note: "New Year’s weekend, Lincoln City beaches", photo: "events/glass-float-drop.jpg",
    tipsTitle: "Where to look", tips: [["Above the high tide line", "And below the beach embankment. Not in the grass."], ["Anywhere on seven miles", "From Roads End down to Siletz Bay."], ["One per household, per year", "Then leave the next one for somebody else."]],
    home: "searenity-now", tags: ["glassfloats", "finderskeepers", "lincolncity", "newyearsweekend"],
    caption: "Start 2027 with a treasure hunt. 🔮\n\nLincoln City is dropping 100 glass floats on the beach January 1 to 3 for the new Finders Keepers season. Find one and it's yours.\n\nMiss it? Floats get hidden all year, rain or shine. Drops pause for big surf, so check conditions first.",
    stay: "Searenity Now is steps from the beach in Olivia Beach, with a bunk room for your best float hunters.",
  },
  "2027-01-05": {
    label: "A quiet trip", title: "Go where nobody needs you.", note: "A big travel trend for 2027", photo: "hero.jpg",
    tipsTitle: "A very short to-do list", tips: [["Walk to the beach", "Leave the phone on the counter."], ["Walk back slowly", "Pick up a rock. Put it in your pocket."], ["Get in the hot tub", "That was the whole list."]],
    home: "barefoot-carriage-house", tags: ["quietgetaway", "slowtravel", "couplesgetaway", "oregoncoastwinter"],
    caption: "Quiet getaways are one of the big travel trends for 2027. The Oregon Coast in January has been doing this for years. 🤫\n\nWinter beach, wool socks, no plans.",
    stay: "Barefoot Carriage House is made for two: a queen bed, a private deck, a hot tub, and a path to the sand.",
  },
  "2027-01-07": {
    label: "Siletz Bay", title: "Catch your own crab dinner.", note: "Crabbing on Siletz Bay, Lincoln City", photo: "homes/heron-house/38.jpg",
    tipsTitle: "Before you drop a trap", tips: [["Check that it’s open", "Shellfish safety hotline: (800) 448-2474."], ["Get a shellfish license", "Then read up on the size and catch limits."], ["Clean crab before cooking", "Oregon recommends taking the guts out first."]],
    home: "ebb-and-flow", tags: ["crabbing", "dungenesscrab", "siletzbay", "oregoncoastcrabbing"],
    caption: "Is crabbing open on the Oregon Coast? That can change fast, so call the shellfish safety hotline the day you go: (800) 448-2474. 🦀\n\nIf it's open, Siletz Bay is a calm place to learn. Bring a license, warm gloves and some patience.",
    stay: "Ebb and Flow sits right on Siletz Bay, and the crab traps come with the house. So do the instructions.",
  },
  "2027-01-12": {
    label: "Rain in the forecast?", title: "Good. You have a hot tub.", note: "Lincoln City homes with private hot tubs", photo: "homes/heron-house/03.jpg",
    tipsTitle: "A rainy day, done right", tips: [["Morning: go look at the waves", "From somewhere high and dry."], ["Afternoon: shops and chowder", "Antiques, glass art, something hot in a bowl."], ["Evening: hot tub in the rain", "It’s better in the rain. Ask anyone here."]],
    home: "heron-house", tags: ["hottub", "lincolncity", "rainyday", "beachhousewithhottub"],
    caption: "Looking for a Lincoln City rental with a private hot tub? In January, that's the most important room in the house. ♨️\n\nRain on your face, warm everywhere else.",
    stay: "Heron House has a private hot tub, two firepits and big windows over the water, with room for the whole family.",
  },
  "2027-01-19": {
    label: "January 20 to 24", title: "The king tides are coming.", note: "The highest tides of the season", photo: "homes/barefoot-carriage-house/13.jpg",
    tipsTitle: "See them safely", tips: [["Watch from up high", "Stay off the beach, the rocks and the jetties."], ["Check your tide table", "Get there about an hour before high tide."], ["Try the Depoe Bay seawall", "Stand well back. Big waves come over the top."]],
    home: "ocean-peak-ridge", tags: ["kingtides", "depoebay", "stormwatching", "oregoncoastwinter"],
    caption: "King tides hit the Oregon Coast January 20 to 24. 🌊\n\nThese are some of the highest tides of the year. Watch from high ground, keep kids and dogs close, and never turn your back on the ocean.",
    stay: "Or watch the ocean with a blanket on. Ocean Peak Ridge has ocean views from all three floors.",
  },
  "2027-01-21": {
    label: "Lincoln City with kids", title: "Beach first. Naps later.", note: "Easy family days on the Oregon Coast", photo: "homes/barefoot-carriage-house/09.jpg",
    tipsTitle: "Three easy wins", tips: [["Hunt for glass floats", "They’re hidden on the beach all year."], ["Fly a kite", "We’ve never once run out of wind."], ["Bring dry clothes", "Then bring a second set of dry clothes."]],
    home: "americana", tags: ["familytravel", "oregoncoastwithkids", "beachwithkids", "familyvacation"],
    caption: "Things to do in Lincoln City with kids: throw rocks in the ocean, dig a hole, look for glass floats, repeat. 🪣\n\nYou don't need much of a plan. You do need extra socks.",
    stay: "Americana in Lincoln Beach has four beach cruisers, foosball and board games, and a hot tub for the grown-ups.",
  },
  "2027-01-26": {
    label: "Oregon Coast with dogs", title: "Yes, bring the dog.", note: "A dog-friendly beach house in Lincoln City", photo: "homes/ebb-and-flow/02.jpg",
    tipsTitle: "Packing for the dog", tips: [["Three towels", "One for the sand. Two for the second trip."], ["A leash and bags", "Dogs are welcome on Oregon’s public beaches."], ["Their own blanket", "So they know which spot is theirs."]],
    home: "ebb-and-flow", tags: ["dogfriendly", "petfriendlytravel", "oregoncoastwithdogs", "beachdog"],
    caption: "Looking for a pet-friendly vacation rental in Lincoln City? We know a good one. 🐾\n\nWe welcome one dog, up to 50 pounds, at our pet-friendly homes. Tell us their name when you book.",
    stay: "Ebb and Flow is right on Siletz Bay. Open the door and there's the beach.",
  },
  "2027-02-02": {
    label: "February 5 to 15", title: "Old treasures, new floats.", note: "Lincoln City Retro Expo", photo: "events/retro-expo.jpg",
    tipsTitle: "Two hunts in one trip", tips: [["In the shops", "Antique and vintage stores all over town."], ["On the beach", "100 Japanese antique-style glass floats."], ["At the house", "Show off what you found. Argue over who won."]],
    home: "beach-bungalow-by-the-sea", tags: ["retroexpo", "antiques", "vintagefinds", "glassfloats"],
    caption: "The Lincoln City Retro Expo is February 5 to 15. 🏺\n\nHunt through the antique shops, then hunt the beach for 100 Japanese antique-style glass floats dropped just for the event.",
    stay: "Beach Bungalow…by the Sea has two bedrooms, a fireplace and a hot tub for tired treasure hunters.",
  },
  "2027-02-04": {
    label: "February 14 is a Sunday", title: "Stay for the long weekend.", note: "Presidents’ Day is the Monday after Valentine’s", photo: "homes/americanas-paris-suite/16.jpg",
    tipsTitle: "Valentine’s, the easy way", tips: [["Skip the dinner rush", "Make pasta in your socks."], ["Catch the sunset", "It’s before six, so no late night needed."], ["Finish in the hot tub", "Phones stay inside."]],
    home: "americanas-paris-suite", tags: ["valentinesday", "romanticgetaway", "couplesgetaway", "oregoncoastgetaway"],
    caption: "Valentine's Day is a Sunday this year, and Monday is Presidents' Day. That's a whole long weekend on the Oregon Coast. 💛\n\nNo reservations, no shoes.",
    stay: "Americana's Paris Suite is a romantic little place for two, with a king bed, a fireplace and a hot tub.",
  },
};
