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
    label: "On the beach", title: "Find a glass float. Keep it.", note: "Hidden on Lincoln City beaches, fall through Memorial Day",
    photo: "events/glass-floats.jpg", months: [11, 12, 1, 2, 3, 4, 5],
    caption: "There are hand-blown glass floats hidden on the beach in Lincoln City right now. Find one and it's yours. 🔮\n\nOur tip: go early, go after a high tide, and bring a kid. They're better at this than we are.",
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
