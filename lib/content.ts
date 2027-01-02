// =============================================================================
// Step Away Lodging — site content
//
// Step Away Lodging is the brand. Each home is one entry in `properties`.
// The homepage shows a grid of all homes + a portfolio availability search.
// Each home also has its own page at /homes/<slug>.
//
// To add a home: copy a property block, set a new `slug`, drop its card image
// in /public/homes/<slug>.jpg (and any gallery photos in /public/homes/<slug>/),
// paste its OwnerRez booking widget IDs, and it appears everywhere automatically.
// =============================================================================

export const brand = {
  name: "Step Away Lodging",
  // Refundable damage hold, in dollars. Not part of the quoted total — it is
  // held and released after checkout. Set to 0 to leave it out of quotes
  // entirely; a single home can override it with its own `securityDeposit`.
  securityDeposit: 350,
  tagline: "Vacation homes on the Oregon Coast",
  logo: "logo.png", // white wordmark, shown in the dark header
  logoWidth: 210,
  phone: "(541) 921-8885",
  email: "stay@stepawaylodging.com",
  domain: "stepawaylodging.com",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61582624966628",
    instagram: "https://www.instagram.com/stepawaylodging",
    pinterest: "", // add when available
  },
};

// Seasonal specials shown on /specials. Nothing here is applied automatically —
// a guest calls to book and the special is applied by hand, so these are plain
// editable copy. Adjust the offers, dates and fine print to match the current
// season; remove an item to hide it.
export const specials = {
  intro: `Please call ${brand.phone} before making a reservation to receive any special.`,
  items: [
    {
      season: "Last-minute reservations",
      headline: "10% off",
      body: "Reserve a home within 72 hours of arrival and receive 10% off the nightly rate.",
    },
    {
      season: "Spring & fall",
      headline: "Fourth night free",
      body: "Reserve three nights and receive the fourth night free. Spring runs April 13–May 6; fall runs October 12–November 19.",
    },
    {
      season: "Winter",
      headline: "Third night free",
      body: "Reserve two nights and receive the third night free, for reservations December 1–February 6, excluding Winter Break (December 18–January 3).",
    },
    {
      season: "Midweek",
      headline: "10% off",
      body: "Stay midweek in the off-season — Monday, Tuesday or Wednesday nights — and receive 10% off the nightly rate.",
    },
  ],
  gift: {
    heading: "Gift certificates",
    body: `Looking for the perfect gift for that special family member or friend? Call ${brand.phone} for gift certificates, and a few minutes later we’ll email a personalized gift certificate.`,
  },
  // Each line renders as its own paragraph of fine print. Confirm the blackout
  // dates and any excluded homes before relying on this.
  finePrint: [
    "Specials apply to new reservations only and cannot be combined with other offers.",
    "Blackout dates and restrictions apply, including but not limited to: MLK Weekend, Valentine’s Day, President’s Day, Newport Seafood & Wine Festival, Easter Weekend, Mother’s Day, OR/WA/ID Spring Break, Winter Break (December 21–January 2) including Christmas and New Year’s, and other major holidays. Kite festivals and the summer season (starting in June) are excluded from most specials.",
  ],
};

export const ownerRezScript = "https://app.ownerrez.com/widget.js";

// Brand story shown on /our-story (the owner's own copy).
export const story = {
  tagline: "Find Your Place to Unwind",
  paragraphs: [
    "Step away from the everyday and discover your place to truly relax. At Step Away Lodging, we offer thoughtfully curated vacation rentals that blend comfort, character, and the welcoming touches of home.",
    "Whether you're visiting for a coastal escape or a high-desert retreat, you'll enjoy a peaceful atmosphere, genuine hospitality, and the space to simply be. From romantic getaways and family retreats to pet-friendly cottages and group stays, each property is professionally managed and personally cared for to ensure a seamless, stress-free experience.",
    "Explore Oregon's stunning landscapes — from sandy shores to mountain trails — and feel confident knowing your stay is supported by a local team who truly cares.",
  ],
  closing: "Recharge your spirit and experience the art of staying well — your perfect Oregon stay begins here.",
  // The family story (edit the kids' strengths once you tell us what they do).
  family: {
    heading: "A family business",
    paragraphs: [
      "Step Away Lodging is family owned and operated — and that shows in everything we do. This isn't a faceless management company; it's a family that genuinely loves welcoming people to the Oregon coast.",
      "At the heart of it is Lisa Ward, who has spent more than 30 years in the vacation-rental business. Three decades of caring for homes and hosting guests have given her a rare depth of experience and expertise — she knows this coast, she knows what turns a stay into a memory, and she looks after every owner's home as if it were her own.",
      "Working alongside her is the next generation of the family, bringing fresh energy and their own strengths to the table. Together they make property management feel less like a service and more like real hospitality — it's simply the perfect fit for the way this family works.",
      "For our guests, that means a stay cared for down to the smallest detail. For homeowners, it means your property — and your guests — are in the hands of people who treat them like family. That's the Step Away difference.",
    ],
  },
  values: [
    { title: "Thoughtfully curated", text: "Homes chosen for comfort, character, and the welcoming touches of home." },
    { title: "Personally cared for", text: "Every property is professionally managed and personally looked after." },
    { title: "Coast & high desert", text: "From sandy shores to mountain trails, across Oregon's best landscapes." },
    { title: "A local team who cares", text: "Genuine hospitality and real support throughout your stay." },
  ],
};

// Portfolio-wide availability / property search widget (shown on the homepage).
export const searchWidget = {
  widgetId: "95d5ae94b0fb47c485679d98580cc919",
  widgetType: "Availability/Property Search",
};

// Guest reviews widget (all properties).
export const reviewsWidget = {
  widgetId: "3a66a8e87fa14aeebb3d5fe623ae7018",
  widgetType: "Reviews",
};

export type OwnerRezWidgetConfig = {
  propertyId?: string; // omitted for the portfolio search widget
  widgetId: string;
  widgetType: string;
  // OwnerRez direct-booking token (the orp… value from a property's public
  // booking link). When set, the rate calendar deep-links to a date-pre-filled
  // quote; without it, it opens the booking form for the guest to enter dates.
  bookingToken?: string;
};

export type Photo = { file: string; alt: string }; // `file` is a path under /public

export type Property = {
  slug: string;
  name: string;
  location: string;
  mapQuery?: string; // town/area for the location map (not the exact address)
  headline: string;
  blurb: string; // short line for the homepage card
  card: string; // thumbnail path under /public for the homepage grid
  description: string[];
  stats: { sleeps: number; bedrooms: number; bathrooms: number };
  // Pet policy. Set false to show an explicit "no pets" note on the page;
  // omit for homes with no stated policy. Pet-friendly homes keep the
  // "Pet-friendly" amenity (see the homepage pets FAQ).
  petsAllowed?: boolean;
  highlights?: { icon: string; title: string; text: string }[];
  amenities?: string[];
  area?: { intro: string; things: { title: string; text: string }[] };
  // OwnerRez booking widget. Omitted for inquiry-only homes (e.g. monthly-only
  // rentals that aren't in OwnerRez) — those show a rate table + inquiry form.
  ownerRez?: OwnerRezWidgetConfig;
  // Monthly-only / inquiry-only homes: show these instead of the nightly
  // calendar + booking widget.
  monthlyOnly?: boolean;
  monthlyRates?: { period: string; price: string; note?: string }[];
  fees?: string[];
  photos: Photo[]; // gallery for the detail page
  securityDeposit?: number; // overrides the brand default when this home differs
};

// Bedrooms label that reads "Studio" for a zero-bedroom home.
export const bedLabel = (n: number) => (n === 0 ? "Studio" : `${n} bd`);

// Build a gallery from numbered files in /public/homes/<slug>/ (01.jpg … NN.jpg).
function gallery(slug: string, count: number, alt: string): Photo[] {
  return Array.from({ length: count }, (_, i) => ({
    file: `homes/${slug}/${String(i + 1).padStart(2, "0")}.jpg`,
    alt,
  }));
}

export const properties: Property[] = [
  {
    slug: "ocean-peak-ridge",
    name: "Ocean Peak Ridge",
    location: "Olivia Beach · Lincoln City, OR",
    petsAllowed: false,
    headline: "Three floors of coastal living with ocean views from every level — and a private hot tub.",
    blurb: "Three-level home with ocean views from every floor, a private hot tub, and multiple decks.",
    card: "homes/ocean-peak-ridge.jpg",
    mapQuery: "44.948961,-124.019762",
    description: [
      "Perched in the charming Olivia Beach community in Lincoln City, Ocean Peak Ridge offers three floors of coastal living with beautiful west and southwest ocean views from every level. The open living area centers on a cozy fireplace and a Smart TV, and opens straight onto an ocean-view deck.",
      "The master suite is a retreat of its own — a king bed, a spa bathroom with rainfall shower and deep soaking tub, and a private ocean-view deck. Two more bedrooms, flexible sleeping in the living spaces, and a fully equipped kitchen give everyone room to spread out. Step onto the multiple decks for the ocean air, then unwind in the private hot tub as the sun goes down.",
    ],
    stats: { sleeps: 10, bedrooms: 3, bathrooms: 3.5 },
    highlights: [
      { icon: "wave", title: "Ocean views everywhere", text: "West & southwest Pacific views from all three floors and the decks." },
      { icon: "fire", title: "Hot tub & fireplace", text: "A private hot tub outside and a cozy fireplace within." },
      { icon: "path", title: "Olivia Beach community", text: "Steps from the sand in a quiet Lincoln City neighborhood, with a community pool." },
      { icon: "paw", title: "Sleeps up to 10", text: "Three bedrooms plus flexible living-space sleeping for the whole group." },
    ],
    amenities: [
      "West & southwest ocean views",
      "Private hot tub",
      "Fireplace",
      "Community pool",
      "Fully equipped kitchen",
      "Fast Wi-Fi",
      "Smart TV / streaming",
      "Outdoor grill",
      "EV charger",
      "Washer & dryer",
      "Multiple ocean-view decks",
      "Free parking",
    ],
    area: {
      intro:
        "Ocean Peak Ridge sits in Olivia Beach, a quiet planned community on the south side of Lincoln City, Oregon — steps from the sand and minutes from everything the central Oregon coast is known for.",
      things: [
        { title: "Olivia Beach", text: "Walk down to the sandy shoreline for tide pools, kite-flying, and long sunset strolls." },
        { title: "Lincoln City", text: "Restaurants, the outlet mall, Devil's Lake, and the famous glass-float finds are minutes away." },
        { title: "Explore the coast", text: "Depoe Bay whale-watching, Cascade Head trails, and Pacific City are all short drives." },
      ],
    },
    ownerRez: {
      propertyId: "41ae2cd1cf4f432f94e601afba465119",
      widgetId: "1b6847fcb0cb4357b9e1224a43beb570",
      widgetType: "Ocean Peek Ridge Popup - Booking/Inquiry",
      bookingToken: "orp5b7506fx",
    },
    photos: [
      { file: "photos/photo-01.jpg", alt: "Open living room with vaulted ceiling and ocean-view windows" },
      { file: "photos/photo-05.jpg", alt: "Exterior of Ocean Peak Ridge, a three-story coastal home" },
      { file: "photos/photo-04.jpg", alt: "Kitchen island with barstools and ocean views" },
      { file: "photos/photo-03.jpg", alt: "Private hot tub on the deck" },
      { file: "photos/photo-12.jpg", alt: "Living room with fireplace and Smart TV" },
      { file: "photos/photo-14.jpg", alt: "Covered ocean-view deck with dining table" },
      { file: "photos/photo-02.jpg", alt: "Master spa bathroom with rainfall shower and soaking tub" },
      { file: "photos/photo-16.jpg", alt: "Bedroom with ocean-view windows" },
      { file: "photos/photo-07.jpg", alt: "Dining nook with ocean-view windows" },
      { file: "photos/photo-09.jpg", alt: "Open-plan kitchen and living area with ocean views" },
      { file: "photos/photo-11.jpg", alt: "Living room with sectional and ocean-view windows" },
      { file: "photos/photo-06.jpg", alt: "Aerial view of the Olivia Beach community and coastline" },
      { file: "photos/photo-10.jpg", alt: "Full kitchen with stainless range and stone backsplash" },
      { file: "photos/photo-08.jpg", alt: "Kitchen and entry with ocean views" },
      { file: "photos/photo-13.jpg", alt: "Living area with fireplace and open layout" },
      { file: "photos/photo-15.jpg", alt: "Guest bathroom vanity" },
    ],
  },
  {
    slug: "searenity-now",
    name: "Searenity Now",
    location: "Olivia Beach · Lincoln City, OR",
    petsAllowed: false,
    headline: "A Cape Cod–style coastal home with a private hot tub, community pool, and steps to the sand.",
    blurb: "Cape Cod–style home with a hot tub, community pool, and room for the whole family — steps from the beach.",
    card: "homes/searenity-now.jpg",
    mapQuery: "44.9479724,-124.0220319",
    description: [
      "Tucked into the Olivia Beach community on the south side of Lincoln City, Searenity Now is a Cape Cod–style retreat built for easy coastal living. The open main level pairs a fully equipped kitchen and dining space with a cozy gas fireplace and a Smart TV, and opens onto a deck made for morning coffee and ocean air.",
      "Three bedrooms give the whole group room to spread out — a king primary suite with its own full bath, a queen bedroom, and a fun bunk room for the kids — plus two and a half baths. Soak in the private hot tub after a beach day, fire up the grill on the deck, and enjoy the community pool and exercise room. You're just steps from the sand and minutes from everything Lincoln City has to offer.",
    ],
    stats: { sleeps: 7, bedrooms: 3, bathrooms: 2.5 },
    highlights: [
      { icon: "fire", title: "Hot tub & gas fireplace", text: "A private hot tub on the deck and a cozy gas fireplace within." },
      { icon: "path", title: "Olivia Beach community", text: "Steps from the sand in a quiet Lincoln City neighborhood, with a community pool." },
      { icon: "wave", title: "Room for everyone", text: "A king suite, a queen room, and a kids' bunk room — sleeps up to 7." },
      { icon: "paw", title: "Decks & extras", text: "Multiple decks, a full kitchen, exercise room, and free parking." },
    ],
    amenities: [
      "Private hot tub",
      "Gas fireplace",
      "Community pool",
      "Exercise room",
      "Fully equipped kitchen",
      "Fast Wi-Fi",
      "Two Smart TVs",
      "Outdoor grill",
      "Washer & dryer",
      "Multiple decks",
      "Steps to the beach",
      "Free parking",
    ],
    area: {
      intro:
        "Searenity Now sits in Olivia Beach, a quiet planned community on the south side of Lincoln City, Oregon — steps from the sand and minutes from everything the central Oregon coast is known for.",
      things: [
        { title: "Olivia Beach", text: "Walk down to the sandy shoreline for tide pools, kite-flying, and long sunset strolls." },
        { title: "Lincoln City", text: "Restaurants, the outlet mall, Devil's Lake, and the famous glass-float finds are minutes away." },
        { title: "Explore the coast", text: "Depoe Bay whale-watching, Cascade Head trails, and Pacific City are all short drives." },
      ],
    },
    ownerRez: {
      propertyId: "1e9cae3bd9c44b6493af969b647ef9bd",
      widgetId: "881752c91ee142148d60d00de7eeaf72",
      widgetType: "Searenity Now Popup - Booking/Inquiry",
    },
    photos: gallery("searenity-now", 52, "Searenity Now, a Cape Cod–style vacation home in Olivia Beach, Lincoln City"),
  },
  {
    slug: "heron-house",
    name: "Heron House",
    location: "Cutler City · Lincoln City, OR",
    petsAllowed: false,
    headline: "A coastal home near Siletz Bay with water views, a private hot tub, two firepits, and included kayaks.",
    blurb: "Coastal home near Siletz Bay with water views, a private hot tub, kayaks, and room for 8.",
    card: "homes/heron-house.jpg",
    mapQuery: "44.91519,-124.0184",
    description: [
      "Heron House is a spacious retreat in the Cutler City neighborhood on the south side of Lincoln City, just minutes from the beach and Siletz Bay. Walls of windows fill the open great room with light, and a wraparound deck wraps the home with a private hot tub, two firepits, outdoor dining, and plenty of seating for taking in the water views.",
      "Three bedrooms comfortably sleep up to eight — one family suite has two queen beds, another has a king plus a twin-with-trundle, and the third has a king bed. Both bathrooms have walk-in showers, and one adds a soaking tub. The chef's kitchen, two living areas, and a dining table for eight give everyone room to gather, and the included kayaks are ready for the nearby bay.",
    ],
    stats: { sleeps: 8, bedrooms: 3, bathrooms: 2 },
    highlights: [
      { icon: "wave", title: "Water & bay views", text: "Water and bay views from the wraparound deck and the great-room windows." },
      { icon: "fire", title: "Hot tub & two firepits", text: "A private hot tub and two firepits on the wraparound deck." },
      { icon: "path", title: "Near Siletz Bay", text: "Included kayaks for exploring the nearby bay." },
      { icon: "home", title: "Sleeps up to 8", text: "Three bedrooms, including two family suites, for the whole group." },
    ],
    amenities: [
      "Water & bay views",
      "Private hot tub",
      "Two firepits",
      "Included kayaks",
      "Chef's kitchen",
      "Fast Wi-Fi",
      "Smart TV / streaming",
      "Washer & dryer",
      "Wraparound deck",
      "Two family suites",
      "Free parking",
    ],
    area: {
      intro:
        "Heron House sits in Cutler City, a quiet neighborhood on the south side of Lincoln City, Oregon — near Siletz Bay and minutes from the beach and everything the central Oregon coast is known for.",
      things: [
        { title: "Siletz Bay", text: "Kayak and watch for herons and harbor seals right on the bay." },
        { title: "Lincoln City", text: "Restaurants, the outlet mall, Devil's Lake, and the famous glass-float finds are minutes away." },
        { title: "Explore the coast", text: "Depoe Bay whale-watching, Cascade Head trails, and Pacific City are all short drives." },
      ],
    },
    ownerRez: {
      propertyId: "85087afe85e04654a65c2fb8f9c3cb8d",
      widgetId: "9e0d9fbd148d443a894630255f4cb925",
      widgetType: "Heron House Popup - Booking/Inquiry",
      bookingToken: "orp5b7adbax",
    },
    photos: [
      { file: "homes/heron-house/01.jpg", alt: "Sunny wraparound deck with Adirondack seating and a view toward the water" },
      { file: "homes/heron-house/02.jpg", alt: "Shingled coastal home with a wraparound deck, firepit, and lounge seating" },
      { file: "homes/heron-house/05.jpg", alt: "Open living room with wood ceilings, a fireplace, and comfortable seating" },
      { file: "homes/heron-house/03.jpg", alt: "Private hot tub on the patio with outdoor dining alongside" },
      { file: "homes/heron-house/11.jpg", alt: "Dining area framed by windows with a sweeping water view" },
      { file: "homes/heron-house/04.jpg", alt: "Chef's kitchen with gas range, quartz island, and open flow to the living area" },
      { file: "homes/heron-house/16.jpg", alt: "Great room with a fireplace and windows framing the water view" },
      { file: "homes/heron-house/09.jpg", alt: "Kitchen island with bar seating, open to the dining area under wood ceilings" },
      { file: "homes/heron-house/12.jpg", alt: "Open living and dining space with wood ceilings and water views" },
      { file: "homes/heron-house/06.jpg", alt: "Full kitchen with stainless appliances and a breakfast bar off the entry" },
      { file: "homes/heron-house/10.jpg", alt: "Kitchen with a window over the sink and bar seating open to the living space" },
      { file: "homes/heron-house/07.jpg", alt: "Coffee bar with open wood shelving" },
      { file: "homes/heron-house/08.jpg", alt: "Open-shelf coffee station with wood shelving" },
      { file: "homes/heron-house/13.jpg", alt: "Living room with leather seating, coastal art, and wood ceilings" },
      { file: "homes/heron-house/14.jpg", alt: "Living room with a staircase to the loft and open flow to the dining area" },
      { file: "homes/heron-house/15.jpg", alt: "Sitting room with wood-beam ceilings, a leather sofa, and coastal artwork" },
      { file: "homes/heron-house/17.jpg", alt: "Bedroom with a king bed, wood ceilings, and a ceiling fan" },
      { file: "homes/heron-house/18.jpg", alt: "Bedroom with a comfortable bed and a ceiling fan near the living area" },
      { file: "homes/heron-house/21.jpg", alt: "Loft bedroom with two twin beds under a wood-plank ceiling" },
      { file: "homes/heron-house/22.jpg", alt: "Loft bedroom with a comfortable bed and a dormer window" },
      { file: "homes/heron-house/23.jpg", alt: "Loft bedroom with a king bed and wood-plank ceiling" },
      { file: "homes/heron-house/24.jpg", alt: "Loft nook with a desk workspace, TV, and extra sleeping" },
      { file: "homes/heron-house/25.jpg", alt: "Bedroom with two beds, a ceiling fan, and a dormer window" },
      { file: "homes/heron-house/26.jpg", alt: "Bedroom with two queen beds under a wood ceiling" },
      { file: "homes/heron-house/27.jpg", alt: "Bedroom with built-in storage and hallway access" },
      { file: "homes/heron-house/19.jpg", alt: "Bathroom with a tiled walk-in shower and vanity" },
      { file: "homes/heron-house/28.jpg", alt: "Bathroom with a vanity, soaking tub, and tiled finishes" },
      { file: "homes/heron-house/31.jpg", alt: "Soaking tub beneath a window with a water view" },
      { file: "homes/heron-house/29.jpg", alt: "Bathroom with a glass walk-in shower" },
      { file: "homes/heron-house/30.jpg", alt: "Bathroom vanity with a large mirror and tiled counter" },
      { file: "homes/heron-house/20.jpg", alt: "Laundry area with a full-size washer and dryer" },
      { file: "homes/heron-house/32.jpg", alt: "Expansive deck with Adirondack seating and open water views" },
      { file: "homes/heron-house/34.jpg", alt: "Large deck with outdoor dining and lounge seating facing the water" },
      { file: "homes/heron-house/35.jpg", alt: "Deck firepit lounge with chairs and a wide water view" },
      { file: "homes/heron-house/36.jpg", alt: "Spacious deck with dining and lounge seating and water views" },
      { file: "homes/heron-house/33.jpg", alt: "Deck and lawn with cornhole and a view across the water" },
      { file: "homes/heron-house/38.jpg", alt: "Grassy yard leading toward the bay with kayaks at the ready" },
      { file: "homes/heron-house/39.jpg", alt: "Bayside yard with seating and a wide water view" },
      { file: "homes/heron-house/40.jpg", alt: "Included kayaks stored and ready to use" },
      { file: "homes/heron-house/37.jpg", alt: "The home's multi-level deck and exterior with water just beyond" },
      { file: "homes/heron-house/43.jpg", alt: "The home's water-facing exterior with multi-level decks" },
      { file: "homes/heron-house/41.jpg", alt: "Exterior of the home with deck and driveway parking" },
      { file: "homes/heron-house/42.jpg", alt: "Side exterior and driveway parking area" },
    ],
  },
  {
    slug: "americana",
    name: "Americana",
    location: "Lincoln Beach, OR",
    headline: "A spacious four-story coastal cottage with hot tub and easy beach access.",
    blurb: "Four-story family cottage with hot tub access and direct beach proximity.",
    card: "homes/americana.jpg",
    mapQuery: "44.8613412,-124.0415961",
    description: [
      "It's never too early to start planning the perfect family vacation, and Americana is built for lifelong memories. This classic four-story beach home has southern exposure, a white-railed staircase, and an expansive front deck with seating and a swing.",
      "Inside are beach-cottage furnishings, an open layout, a fireplace, and a Smart TV. The main floor holds the living area, full kitchen, dining, and grilling deck; the second floor three bedrooms including a king master suite; and the third another queen bedroom plus a loft with games and an ocean-view deck. A private hot tub room, outdoor shower, and four beach cruisers complete it.",
    ],
    stats: { sleeps: 10, bedrooms: 4, bathrooms: 2.5 },
    amenities: ["Private hot tub", "Fireplace", "Fully equipped kitchen", "Smart TV & streaming", "Four beach cruisers", "Outdoor grill", "Washer & dryer", "Multiple ocean-view decks", "Outdoor shower", "Foosball & board games", "Fast Wi-Fi", "Garage & free parking"],
    ownerRez: {
      propertyId: "85235096f05c492f91c74bbfdeb88858",
      widgetId: "72bbd801b62846889ece089470cebb22",
      widgetType: "Americana Popup - Booking/Inquiry",
    },
    photos: gallery("americana", 24, "Americana coastal cottage"),
  },
  {
    slug: "americanas-paris-suite",
    name: "Americana's Paris Suite",
    location: "Lincoln Beach, OR",
    headline: "A private suite with a king bed, hot tub, and access to seven miles of Oregon beach.",
    blurb: "Romantic private suite for two with a king bed and hot tub access.",
    card: "homes/americanas-paris-suite.jpg",
    mapQuery: "44.8613412,-124.0415961",
    description: [
      "A charming suite for two, Americana's Paris Suite pairs a king bed and a cozy fireplace with a kitchenette and a private deck — a warm, romantic retreat.",
      "Tucked below the main Americana home, it shares access to the serene hot tub room and outdoor shower, moments from the Oregon coastline. Booking requires the main house to be vacant.",
    ],
    stats: { sleeps: 2, bedrooms: 1, bathrooms: 1 },
    amenities: ["King bed", "Private hot tub", "Fireplace", "Kitchenette", "Private deck", "Smart TV", "Outdoor shower", "Private entrance", "Beach access", "Fast Wi-Fi", "Free parking", "Linens & towels"],
    ownerRez: {
      propertyId: "41372be2b0504a2e89f2c223f600107c",
      widgetId: "ce203413e8c740d2b2046f15d25f0ee9",
      widgetType: "Americana's Paris Suite Popup - Booking/Inquiry",
    },
    photos: gallery("americanas-paris-suite", 19, "Americana's Paris Suite"),
  },
  {
    slug: "americana-and-paris-suite",
    name: "Americana & Paris Suite",
    location: "Lincoln Beach, OR",
    headline: "Book the whole estate — the four-story Americana home plus its private Paris Suite, sleeping up to 12.",
    blurb: "The full Americana estate — main house + Paris Suite, sleeps 12, with a private hot tub.",
    card: "homes/americana.jpg",
    mapQuery: "44.8613412,-124.0415961",
    description: [
      "Reserve the entire Americana estate — the four-story Americana beach home together with its private Paris Suite below — for your whole group. With room for up to twelve across five bedrooms and three and a half baths, it's made for big families and gatherings who want to be together with space to spread out.",
      "The main home brings a classic four-story layout with southern exposure, an expansive front deck with a swing, a full kitchen, a fireplace, and bedrooms across the upper floors, plus a loft with games and an ocean-view deck. The attached Paris Suite adds a romantic retreat for two with a king bed, fireplace, and kitchenette. A private hot tub room, outdoor shower, and four beach cruisers round it out — moments from seven miles of Oregon beach.",
    ],
    stats: { sleeps: 12, bedrooms: 5, bathrooms: 3.5 },
    highlights: [
      { icon: "wave", title: "The whole estate", text: "Book the Americana home and its Paris Suite together — sleeps up to 12." },
      { icon: "fire", title: "Hot tub & fireplaces", text: "A private hot tub room plus fireplaces in both the main home and the suite." },
      { icon: "path", title: "Steps to the beach", text: "Four beach cruisers and seven miles of Oregon coastline at your door." },
      { icon: "paw", title: "Room for everyone", text: "Five bedrooms, a loft, and flexible living-space sleeping for big groups." },
    ],
    amenities: ["Sleeps up to 12", "5 bedrooms · 3.5 baths", "Private hot tub", "Two fireplaces", "Full kitchen + suite kitchenette", "Four beach cruisers", "Smart TVs & streaming", "Outdoor grill", "Washer & dryer", "Multiple ocean-view decks", "Outdoor shower", "Foosball & board games", "Fast Wi-Fi", "Garage & free parking"],
    ownerRez: {
      propertyId: "a671bd1ffe5340938b4098d418160074",
      widgetId: "18df19e07dea4d69a9025c3bb504e515",
      widgetType: "Americana & Paris Suite Popup - Booking/Inquiry",
    },
    photos: [
      ...gallery("americana", 24, "Americana coastal cottage"),
      ...gallery("americanas-paris-suite", 19, "Americana's Paris Suite"),
    ],
  },
  {
    slug: "barefoot-bungalow",
    name: "Barefoot Bungalow",
    location: "Oregon Coast",
    headline: "A spacious beachside cottage with an open floor plan, hot tub, and steps to the sand.",
    blurb: "Open-plan beachside cottage with hot tub, steps from the community deck and ocean.",
    card: "homes/barefoot-bungalow.jpg",
    mapQuery: "44.8610153,-124.0409007",
    description: [
      "Be our guest at Barefoot Bungalow — a well-appointed home with an open floor plan made for families. A fully equipped kitchen, a big Smart TV with Roku, and a gas fireplace anchor the living space.",
      "The main-floor master suite has a king bed and a claw-foot soaking tub; upstairs are two more bedrooms with flexible sleeping. You're steps from the community green and a three-minute stroll to the main beach entrance, with beach toys, a grill, and a private back deck with a multi-jet hot tub.",
    ],
    stats: { sleeps: 8, bedrooms: 3, bathrooms: 2.5 },
    amenities: ["Private hot tub", "Gas fireplace", "Claw-foot soaking tub", "Fully equipped kitchen", "Smart TV with Roku", "Beach toys", "Gas grill", "Washer & dryer", "3-minute walk to the beach", "Fast Wi-Fi", "Free parking", "Linens & towels"],
    ownerRez: {
      propertyId: "730b592c0d68475a892eca3315061bdd",
      widgetId: "2d8c1d9f7e9f459d93c0484173fd3e9c",
      widgetType: "Barefoot Bungalow Popup - Booking/Inquiry",
    },
    photos: gallery("barefoot-bungalow", 24, "Barefoot Bungalow beachside cottage"),
  },
  {
    slug: "barefoot-carriage-house",
    name: "Barefoot Carriage House",
    location: "Oregon Coast",
    headline: "A cozy private carriage house with a queen bed, hot tub, and coastline at your door.",
    blurb: "Cozy private carriage house for two with a queen bed and hot tub.",
    card: "homes/barefoot-carriage-house.jpg",
    mapQuery: "44.86127478,-124.04086874",
    description: [
      "Unwind in the Barefoot Carriage House, a cozy retreat for two with a queen bed, a private deck, a mini fridge, and a hot tub to soak in after a day on the sand.",
      "Set beside the main Barefoot Bungalow, it puts seven miles of Oregon coastline at your doorstep. Booking requires the main home to be vacant.",
    ],
    stats: { sleeps: 2, bedrooms: 1, bathrooms: 1 },
    amenities: ["Queen bed", "Private hot tub", "Private deck", "Mini refrigerator", "Smart TV", "Full bath with shower", "Private entrance", "Ceiling fans", "Beach access", "Fast Wi-Fi", "Free parking", "Linens & towels"],
    ownerRez: {
      propertyId: "8b0f20fc5a46444fa7dfe6bc90c3442b",
      widgetId: "2e0ad12a0e134f14aeb6a99b56751cb2",
      widgetType: "Barefoot Bungalow's Carriage House Popup - Booking/Inquiry",
    },
    photos: gallery("barefoot-carriage-house", 18, "Barefoot Carriage House"),
  },
  {
    slug: "barefoot-bungalow-and-carriage-house",
    name: "Barefoot Bungalow & Carriage House",
    location: "Oregon Coast",
    headline: "Book the whole property — the Barefoot Bungalow plus its private Carriage House, sleeping up to 10.",
    blurb: "The full Barefoot property — bungalow + carriage house, two hot tubs, room for 10.",
    card: "homes/barefoot-bungalow.jpg",
    mapQuery: "44.8610153,-124.0409007",
    description: [
      "Reserve the entire Barefoot property — the spacious Barefoot Bungalow together with its private Carriage House next door — for your whole group. With room for up to ten across four bedrooms and three and a half baths, it's made for families and friends who want to be close but still have space of their own.",
      "The main Bungalow brings an open floor plan, a fully equipped kitchen, a gas fireplace, and a main-floor king suite with a claw-foot soaking tub; upstairs are two more bedrooms with flexible sleeping. The attached Carriage House adds a cozy retreat for two with its own entrance, deck, and kitchenette. Two private hot tubs, beach toys, and a grill round it out, and you're a three-minute stroll from the sand on seven miles of Oregon coastline.",
    ],
    stats: { sleeps: 10, bedrooms: 4, bathrooms: 3.5 },
    amenities: ["Sleeps up to 10", "Two private hot tubs", "4 bedrooms · 3.5 baths", "Full kitchen + carriage-house kitchenette", "Gas fireplace", "Claw-foot soaking tub", "Private entrances", "Beach toys", "Gas grill", "Washer & dryer", "3-minute walk to the beach", "Fast Wi-Fi", "Free parking", "Linens & towels"],
    ownerRez: {
      propertyId: "2e1729c20ef543569caf23753f1d69e5",
      widgetId: "aca3cfd938ba418ea10894696ed94ad8",
      widgetType: "Barefoot Bungalow & Carriage House Popup - Booking/Inquiry",
    },
    photos: [
      ...gallery("barefoot-bungalow", 24, "Barefoot Bungalow"),
      ...gallery("barefoot-carriage-house", 18, "Barefoot Carriage House"),
    ],
  },
  {
    slug: "beach-bungalow-by-the-sea",
    name: "Beach Bungalow…by the Sea",
    location: "Oregon Coast",
    headline: "A one-level Nantucket-style cottage with a hot tub, made for easy coastal relaxation.",
    blurb: "One-level Nantucket-style cottage with hot tub — great for couples or small families.",
    card: "homes/beach-bungalow-by-the-sea.jpg",
    mapQuery: "44.8620034,-124.0419958",
    description: [
      "Just a few homes back from the Pacific on Bella Beach's main street, Beach Bungalow…by the Sea is a single-level, Nantucket-style cottage with everything you need for couples or a small family. Elevated wood ceilings, a gas fireplace, and custom furnishings give the open living room real warmth.",
      "The master suite has a queen bed with glass doors to the deck; the second bedroom a king. Both open to a large back deck with a hot tub. The kitchen has granite counters and stainless appliances, and the 450-square-foot rear deck faces south amid native coastal plantings.",
    ],
    stats: { sleeps: 4, bedrooms: 2, bathrooms: 2 },
    amenities: ["Private hot tub", "Gas fireplace", "Single-level living", "Granite & stainless kitchen", "Smart TV with Roku", "Outdoor grill", "Washer & dryer", "Outdoor shower", "Steps to the Pacific", "Fast Wi-Fi", "Free parking", "Linens & towels"],
    ownerRez: {
      propertyId: "a348008a78cc4c77b012f5e639b42b15",
      widgetId: "9d0b4815ce894c16bfdbd0dbfeac3409",
      widgetType: "Beach Bungalow By The Sea Popup - Booking/Inquiry",
    },
    photos: gallery("beach-bungalow-by-the-sea", 24, "Beach Bungalow by the Sea cottage"),
  },
  {
    slug: "ebb-and-flow",
    name: "Ebb and Flow",
    location: "Siletz Bay · Lincoln City, OR",
    headline: "An oceanfront cottage with a hot tub, kayaks, and direct access to Siletz Bay.",
    blurb: "Oceanfront cottage with hot tub, kayaks, and direct Siletz Bay access.",
    card: "homes/ebb-and-flow.jpg",
    mapQuery: "44.9173648,-124.0191834",
    description: [
      "Clean, simple, private, and romantic — Ebb and Flow is everything you want in a coastal cottage. The main level opens up with a kitchen, dining, and family room in hardwood floors and sweeping Siletz Bay views; upstairs is a king master suite with a private bath and a daybed.",
      "Right on the bay in Lincoln City, it comes with beach access, crab traps (with instructions), beach bikes, and a garage with a ping-pong table — minutes from restaurants, golf, Chinook Winds, and the outlet stores. Hunt glass floats, kayak, clam, and build beach fires from your doorstep.",
    ],
    stats: { sleeps: 10, bedrooms: 3, bathrooms: 2 },
    amenities: ["Oceanfront on Siletz Bay", "Private hot tub", "Fireplace", "Full kitchen", "Kayaks & crab traps", "Beach bikes", "Ping-pong table", "Smart TV with Roku", "Washer & dryer", "Outdoor grill", "Pet-friendly", "Garage & free parking"],
    ownerRez: {
      propertyId: "ca2e9772b178412ba479fdb0e9a3e4d8",
      widgetId: "fdcf2a21287a4560b9be2828f44936fe",
      widgetType: "Ebb And Flow Popup - Booking/Inquiry",
    },
    photos: gallery("ebb-and-flow", 24, "Ebb and Flow oceanfront cottage"),
  },
  {
    slug: "sea-glass-cottage",
    name: "Sea Glass Cottage",
    location: "Siletz Bay · Lincoln City, OR",
    headline: "A waterfront studio on Siletz Bay, made for monthly stays — 30 days or more.",
    blurb: "Waterfront Siletz Bay studio for monthly stays — queen bed, fireplace, private garden & fire pit.",
    card: "homes/sea-glass-cottage.jpg",
    mapQuery: "44.9190,-124.0190",
    description: [
      "Sea Glass Cottage offers a simple, peaceful coastal lifestyle in a private bayfront setting. This 500-square-foot studio pairs a warm, inviting layout with a gas-log fireplace, a dining space for two, a full kitchen, and a comfortable queen bed with a memory-foam mattress.",
      "Large windows fill the space with natural light and frame the beauty of Siletz Bay — a relaxing spot to unwind, read, or work remotely. Step outside to the garden setting, gather around the waterfront fire pit, or take a short stroll to the shoreline to walk the beach, watch wildlife, and hunt for glass floats. Whether you're planning a quiet escape, an extended coastal stay, or a work-from-home retreat, Sea Glass Cottage is made to settle in and slow down — available for monthly stays of 30 days or more.",
    ],
    stats: { sleeps: 2, bedrooms: 0, bathrooms: 1 },
    monthlyOnly: true,
    monthlyRates: [
      { period: "Winter", price: "$2,500 / month", note: "about $83 / night" },
      { period: "Spring & Fall", price: "$3,500 / month", note: "about $117 / night" },
      { period: "Summer", price: "$4,500 / month", note: "about $150 / night" },
    ],
    fees: [
      "Cleaning fee: $225",
      "Pet fee: $300 / month (dogs only)",
      "Processing fee: 3.6%",
      "Parking: 2 vehicles (strictly enforced)",
      "Monthly rentals only — 30-day minimum. No lodging tax on stays over 30 days.",
    ],
    highlights: [
      { icon: "wave", title: "Waterfront on Siletz Bay", text: "A private bayfront setting with direct access to the shoreline." },
      { icon: "fire", title: "Fireplace & fire pit", text: "A cozy gas-log fireplace inside and a waterfront fire pit in the garden." },
      { icon: "path", title: "Built for monthly stays", text: "A 500 sq ft studio for extended stays of 30 days or more." },
      { icon: "paw", title: "Dogs welcome", text: "Bring your dog along for the long stay (pet fee applies)." },
    ],
    amenities: [
      "Waterfront on Siletz Bay",
      "Queen bed with memory-foam mattress",
      "Gas-log fireplace",
      "Full kitchen with stainless appliances",
      "Dining area for two",
      "Private yard & garden",
      "Waterfront fire pit",
      "Steps to the sandy shoreline",
      "Two parking spaces",
      "Fast Wi-Fi",
      "Dogs welcome",
      "Ideal for remote work",
    ],
    area: {
      intro:
        "Sea Glass Cottage sits on Siletz Bay in Lincoln City, Oregon — a quiet waterfront setting with the sandy shoreline just steps away and everything the central Oregon coast is known for close at hand.",
      things: [
        { title: "Siletz Bay", text: "Watch herons and harbor seals, kayak the bay, and comb the shore for agates and glass floats." },
        { title: "Lincoln City", text: "Restaurants, the outlet mall, Devil's Lake, and the famous glass-float finds are minutes away." },
        { title: "Dining nearby", text: "Pelican Brewing Company and more are a short drive up the coast." },
      ],
    },
    photos: gallery("sea-glass-cottage", 22, "Sea Glass Cottage, a waterfront studio on Siletz Bay"),
  },
];

export const primary = properties[0];

export function getProperty(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}

// Indicative "from" nightly rates — each home's low-season nightly floor from
// the OwnerRez calendar (pulled 2026-11-29). Shown as "From $X / night"; the
// exact price for a guest's dates always comes from the booking widget. Refresh
// these periodically (OwnerRez /v2/calendar/{property_id}).
export const fromNightly: Record<string, number> = {
  "ocean-peak-ridge": 208,
  "searenity-now": 299,
  "heron-house": 199,
  americana: 249,
  "americanas-paris-suite": 99,
  "americana-and-paris-suite": 279,
  "barefoot-bungalow": 199,
  "barefoot-carriage-house": 89,
  "barefoot-bungalow-and-carriage-house": 299,
  "beach-bungalow-by-the-sea": 179,
  "ebb-and-flow": 249,
};

// Each home's page on Bella Beach Vacation Rentals (the sister site). Shown as a
// "you can also view this home on Bella Beach" cross-link at the bottom of each
// home page. Slugs don't all match (e.g. Bella spells it "ocean-peek-ridge", and
// the carriage house is "barefoot-bungalows-carriage-house"), and the three
// newest homes live at a bare path rather than under /vacation-rentals/.
export const bellaBeachUrls: Record<string, string> = {
  "ocean-peak-ridge": "https://www.bellabeachrentals.com/ocean-peek-ridge/",
  "searenity-now": "https://www.bellabeachrentals.com/searenity-now/",
  "heron-house": "https://www.bellabeachrentals.com/vacation-rentals/heron-house/",
  americana: "https://www.bellabeachrentals.com/vacation-rentals/americana/",
  "americanas-paris-suite": "https://www.bellabeachrentals.com/vacation-rentals/americanas-paris-suite/",
  "americana-and-paris-suite": "https://www.bellabeachrentals.com/vacation-rentals/americana-and-paris-suite/",
  "barefoot-bungalow": "https://www.bellabeachrentals.com/vacation-rentals/barefoot-bungalow/",
  "barefoot-carriage-house": "https://www.bellabeachrentals.com/vacation-rentals/barefoot-bungalows-carriage-house/",
  "barefoot-bungalow-and-carriage-house": "https://www.bellabeachrentals.com/vacation-rentals/barefoot-bungalow-and-carriage-house/",
  "beach-bungalow-by-the-sea": "https://www.bellabeachrentals.com/vacation-rentals/beach-bungalow-by-the-sea/",
  "ebb-and-flow": "https://www.bellabeachrentals.com/vacation-rentals/ebb-and-flow/",
  "sea-glass-cottage": "https://www.bellabeachrentals.com/sea-glass-cottage/",
};

// OwnerRez "combo" listings — book two adjoining units together. Surfaced by the
// portfolio search widget; kept here for optional per-home cross-links later.
export const combos: OwnerRezWidgetConfig[] = [
  { propertyId: "a671bd1ffe5340938b4098d418160074", widgetId: "18df19e07dea4d69a9025c3bb504e515", widgetType: "Americana & Paris Suite Popup - Booking/Inquiry" },
  { propertyId: "2e1729c20ef543569caf23753f1d69e5", widgetId: "aca3cfd938ba418ea10894696ed94ad8", widgetType: "Barefoot Bungalow & Carriage House Popup - Booking/Inquiry" },
];

// -----------------------------------------------------------------------------
// Central Oregon expansion — announce the move inland and invite owners to apply.
// -----------------------------------------------------------------------------
export const centralOregon = {
  eyebrow: "Now expanding",
  heading: "Step Away Lodging is coming to Central Oregon",
  body: "We're bringing our hands-on, local hospitality inland — to the high desert, the Cascades, and the towns in between. The same attentive care and book-direct advantage our coastal owners rely on is heading east.",
  places: ["Bend", "Sunriver", "Redmond", "Sisters", "La Pine"],
  ownerLine: "Have a home in Central Oregon?",
  ctaLabel: "Apply to have us manage it",
};

// -----------------------------------------------------------------------------
// Owner recruitment — the pitch to get more owners to hire Step Away Lodging
// as their property manager, plus the "list your home" lead form.
// -----------------------------------------------------------------------------
export const owners = {
  eyebrow: "For homeowners",
  heading: "Property management that feels personal",
  subhead:
    "With 30 years in the short-term rental industry, Step Away Lodging helps homeowners turn their vacation or investment properties into rewarding, stress-free rentals. Our personalized, full-service boutique management keeps your home cared for, your guests delighted, and your financial goals on track.",
  valueProps: [
    { title: "30 years of experience", text: "We know the short-term rental business inside and out." },
    { title: "Full-service & boutique", text: "Personalized management — listings, guest care, cleaning, and pricing, all handled." },
    { title: "Family owned & operated", text: "A local team that treats your home like our own." },
    { title: "Seamless & profitable", text: "Your property cared for, your guests delighted, and your financial goals achieved." },
  ],
  // Paste a Formspree or Web3Forms endpoint URL to receive submissions by email.
  // If blank, the form opens the visitor's email app addressed to brand.email.
  formEndpoint: "https://formspree.io/f/mrpzpnew",
};

// Family "through the years" photos for the Our Story page (in /public/story).
// Curated from the family archive — building the first home and growing up on
// the Oregon Coast, 2002 onward.
export const storyGallery: Photo[] = [
  { file: "story/01.jpg", alt: "The family at the cleared Oregon Coast lot where it all began, 2002" },
  { file: "story/02.jpg", alt: "Building the first home — framing the vaulted A-frame, 2003" },
  { file: "story/03.jpg", alt: "The kids playing outside the new house during construction" },
  { file: "story/04.jpg", alt: "Ocean-view windows going in during the build, 2004" },
  { file: "story/05.jpg", alt: "The next generation on the job site beside the excavator" },
  { file: "story/06.jpg", alt: "Lisa on the beach at golden hour in the original Bella Beach hoodie" },
  { file: "story/07.jpg", alt: "Lisa and the kids together on the beach at sunset, 2003" },
  { file: "story/08.jpg", alt: "The whole family on the sand as the sun goes down" },
  { file: "story/09.jpg", alt: "A windy spring day on the beach with the kids" },
  { file: "story/10.jpg", alt: "Kids celebrating on the beach near the new home, 2002" },
  { file: "story/11.jpg", alt: "A summer afternoon on a beach blanket by the surf" },
  { file: "story/12.jpg", alt: "Lisa heading into the surf with a boogie board" },
  { file: "story/13.jpg", alt: "Lisa and her son on the beach" },
  { file: "story/14.jpg", alt: "The family gathered on driftwood along the shore, 2004" },
  { file: "story/15.jpg", alt: "A quiet coffee on the beach steps with the homes behind" },
  { file: "story/16.jpg", alt: "The kids racing down the lane toward the house" },
  { file: "story/17.jpg", alt: "Boogie boards in hand on an overcast coast morning, 2004" },
  { file: "story/18.jpg", alt: "Wetsuits on and ready for the water" },
  { file: "story/19.jpg", alt: "Riding a board across the tide pools, 2007" },
  { file: "story/20.jpg", alt: "Fishing off the dock on the bay" },
  { file: "story/21.jpg", alt: "Crabbing on the dock — coastal life the year round" },
  { file: "story/22.jpg", alt: "Sunshine and blue skies on the coast, 2007" },
  { file: "story/23.jpg", alt: "Looking out over the bay from the deck, 2005" },
  { file: "story/24.jpg", alt: "Evening on the beach with the lights of town behind, 2008" },
  { file: "story/25.jpg", alt: "A goofy summer day out at the marina" },
  { file: "story/26.jpg", alt: "Kids on the swings, spring 2003" },
  { file: "story/27.jpg", alt: "The kids together on the beach, 2003" },
  { file: "story/28.jpg", alt: "Walking the lane past the houses on a spring day, 2004" },
  { file: "story/29.jpg", alt: "Two of the kids out on the deck, summer 2002" },
  { file: "story/30.jpg", alt: "A warm August afternoon on the coast, 2002" },
  { file: "story/31.jpg", alt: "Bundled up after a day at the beach" },
  { file: "story/32.jpg", alt: "The next generation, all grown up, on a winter trip" },
  { file: "story/33.jpg", alt: "Toddlers exploring outdoors with a ball, 2003" },
  { file: "story/34.jpg", alt: "Suited up and ready for the water by the deck" },
  { file: "story/35.jpg", alt: "Learning the craft of glassblowing, 2007" },
  { file: "story/36.jpg", alt: "Inside another coastal home taking shape, 2008" },
  { file: "story/37.jpg", alt: "Up in the rafters of a home under construction" },
  { file: "story/38.jpg", alt: "Skimming the tide pools on a boogie board, 2007" },
  { file: "story/39.jpg", alt: "A new project underway on the coast, 2008" },
  { file: "story/40.jpg", alt: "The next home going up, materials on site" },
  { file: "story/41.jpg", alt: "Framing and finishing the interior, 2008" },
  { file: "story/42.jpg", alt: "Hands-on work high on the ladder during the build" },
  { file: "story/43.jpg", alt: "Sunlight through the frame of a home in progress" },
  { file: "story/44.jpg", alt: "Lisa keeping the business running behind the scenes, 2013" },
  { file: "story/45.jpg", alt: "Celebrating a birthday together, 2013" },
];
