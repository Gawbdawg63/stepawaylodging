/* eslint-disable @next/next/no-img-element, jsx-a11y/alt-text -- drawn by next/og (Satori), not the browser */
import type { CSSProperties, ReactElement, ReactNode } from "react";

// The social card designs, in the site's colours and type and signed with the
// gull logo. Each post type has several that look nothing alike and they take
// turns. Satori rules: every box with children is flex, sizes in px, no grid.

export const W = 1080;
export const H = 1350;

const CREAM = "#f8f5ef";
const WHITE = "#ffffff";
const INK = "#1c2b2a";
const SEA = "#14494a";
const FOAM = "#dfeceb";
const SAND = "#c08a3e";
const DUNE = "#ecdcc0";
const MUTED = "#5c6a68";

/** Photo `index` of this post, cropped to exactly w x h. */
export type Photo = (index: number, w: number, h: number) => Promise<string>;
/** The gull logo as image data: white, or deep sea for light backgrounds. */
export type Logos = { white: string; sea: string };
type Card = Promise<ReactElement>;

const turn = <T,>(arr: readonly T[], i: number): T => arr[((i % arr.length) + arr.length) % arr.length]!;
/** Type size for a title: the first step whose length limit it fits. */
const fit = (text: string, steps: [number, number][]) => (steps.find(([max]) => text.length <= max) ?? steps[steps.length - 1]!)[1];

const abs = (left: number, top: number, w: number, h: number, more: CSSProperties = {}): CSSProperties => ({
  position: "absolute", left, top, width: w, height: h, display: "flex", ...more,
});
const serif = (size: number, color: string, more: CSSProperties = {}): CSSProperties => ({
  display: "flex", fontFamily: "Fraunces", fontSize: size, lineHeight: 1.06, letterSpacing: -size * 0.015, textWrap: "balance", color, ...more,
});
const sans = (size: number, color: string, more: CSSProperties = {}): CSSProperties => ({ display: "flex", fontSize: size, lineHeight: 1.35, color, ...more });

const LOGO_RATIO = 1908 / 366;
function Logo({ src, w, style }: { src: string; w: number; style?: CSSProperties }) {
  return <img src={src} width={w} height={Math.round(w / LOGO_RATIO)} style={style} />;
}
function Img({ src, w, h, style }: { src: string; w: number; h: number; style?: CSSProperties }) {
  return <img src={src} width={w} height={h} style={{ width: w, height: h, ...style }} />;
}
function Page({ bg, children }: { bg: string; children: ReactNode }) {
  return <div style={{ width: W, height: H, display: "flex", position: "relative", backgroundColor: bg, fontFamily: "Inter" }}>{children}</div>;
}
// Logo on one side, web address on the other.
function Foot({ logo, color, y = 1236 }: { logo: string; color: string; y?: number }) {
  return (
    <div style={abs(64, y, W - 128, 60, { alignItems: "center", justifyContent: "space-between" })}>
      <Logo src={logo} w={290} />
      <div style={sans(30, color, { fontFamily: "InterB" })}>stepawaylodging.com</div>
    </div>
  );
}

// ---- a home ---------------------------------------------------------------

export type HomeData = { name: string; place: string; sleeps: number; beds: number; baths: number };
const count = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;
const facts = (d: HomeData) => [`Sleeps ${d.sleeps}`, count(d.beds, "bedroom"), count(d.baths, "bath")];

/** Photos each home cover uses, in order of HOME_STYLES. */
const HOME_STYLES = [["shore", 1], ["trio", 3], ["postcard", 1], ["porthole", 1], ["frame", 1]] as const;
export const homeCoverPhotos = (style: number) => turn(HOME_STYLES, style)[1];

export async function homeCard(style: number, d: HomeData, photo: Photo, logo: Logos): Card {
  const [key] = turn(HOME_STYLES, style);

  // One tall photo beside two small ones, name on cream.
  if (key === "trio") {
    const [a, b, c] = await Promise.all([photo(0, 660, 900), photo(1, 408, 444), photo(2, 408, 444)]);
    return (
      <Page bg={CREAM}>
        <div style={abs(0, 0, 660, 900)}><Img src={a} w={660} h={900} /></div>
        <div style={abs(672, 0, 408, 444)}><Img src={b} w={408} h={444} /></div>
        <div style={abs(672, 456, 408, 444)}><Img src={c} w={408} h={444} /></div>
        <div style={abs(64, 930, W - 128, 270, { flexDirection: "column", justifyContent: "center" })}>
          <div style={serif(fit(d.name, [[18, 92], [26, 74], [99, 62]]), SEA)}>{d.name}</div>
          <div style={sans(33, MUTED, { marginTop: 16 })}>{d.place}</div>
          <div style={sans(33, INK, { marginTop: 4 })}>{facts(d).join(", ")}</div>
        </div>
        <Foot logo={logo.sea} color={SAND} />
      </Page>
    );
  }

  // A tilted photo print with a round "sleeps" stamp.
  if (key === "postcard") {
    const a = await photo(0, 820, 760);
    return (
      <Page bg={SAND}>
        <div style={abs(102, 84, 876, 816, { backgroundColor: WHITE, padding: 28, transform: "rotate(-2.5deg)", boxShadow: "0 24px 60px rgba(28,43,42,0.35)" })}>
          <Img src={a} w={820} h={760} />
        </div>
        <div style={abs(800, 770, 210, 210, { flexDirection: "column", alignItems: "center", justifyContent: "center", borderRadius: 105, backgroundColor: SEA, transform: "rotate(8deg)" })}>
          <div style={sans(30, FOAM, { lineHeight: 1 })}>Sleeps</div>
          <div style={serif(100, WHITE, { lineHeight: 1, textWrap: "wrap" })}>{String(d.sleeps)}</div>
        </div>
        <div style={abs(64, 970, W - 128, 250, { flexDirection: "column", justifyContent: "center" })}>
          <div style={serif(fit(d.name, [[18, 92], [26, 72], [99, 60]]), WHITE)}>{d.name}</div>
          <div style={sans(34, WHITE, { marginTop: 14 })}>{d.place}</div>
        </div>
        <Foot logo={logo.white} color={WHITE} />
      </Page>
    );
  }

  // Round ship's window on foam.
  if (key === "porthole") {
    const a = await photo(0, 820, 820);
    return (
      <Page bg={FOAM}>
        <div style={abs(106, 56, 868, 868, { borderRadius: 434, border: `12px solid ${SEA}`, padding: 12 })}>
          <Img src={a} w={820} h={820} style={{ borderRadius: 410 }} />
        </div>
        <div style={abs(64, 944, W - 128, 270, { flexDirection: "column", alignItems: "center", justifyContent: "center" })}>
          <div style={serif(fit(d.name, [[18, 90], [26, 72], [99, 60]]), SEA, { textAlign: "center" })}>{d.name}</div>
          <div style={sans(33, INK, { marginTop: 16 })}>{d.place}</div>
          <div style={sans(33, MUTED)}>{facts(d).join(", ")}</div>
        </div>
        <Foot logo={logo.sea} color={SEA} />
      </Page>
    );
  }

  // Photo mounted in a deep sea mat, logo on top.
  if (key === "frame") {
    const a = await photo(0, 968, 860);
    return (
      <Page bg={SEA}>
        <div style={abs(0, 52, W, 80, { justifyContent: "center" })}><Logo src={logo.white} w={400} /></div>
        <div style={abs(56, 168, 968, 860)}><Img src={a} w={968} h={860} /></div>
        <div style={abs(56, 1028, 968, 322, { flexDirection: "column", justifyContent: "center" })}>
          <div style={serif(fit(d.name, [[18, 88], [26, 72], [99, 60]]), WHITE)}>{d.name}</div>
          <div style={sans(33, FOAM, { marginTop: 14 })}>{`${d.place}. Sleeps ${d.sleeps}.`}</div>
          <div style={sans(33, DUNE, { fontFamily: "InterB", marginTop: 8 })}>stepawaylodging.com</div>
        </div>
      </Page>
    );
  }

  // "shore": photo washing up over a sea panel, big numbers.
  const a = await photo(0, W, 860);
  return (
    <Page bg={SEA}>
      <div style={abs(0, 0, W, 860)}><Img src={a} w={W} h={860} style={{ borderBottomRightRadius: 260 }} /></div>
      <div style={abs(64, 880, W - 128, 330, { flexDirection: "column", justifyContent: "center" })}>
        <div style={serif(fit(d.name, [[18, 92], [26, 74], [99, 62]]), WHITE)}>{d.name}</div>
        <div style={sans(33, DUNE, { marginTop: 12 })}>{d.place}</div>
        <div style={{ display: "flex", marginTop: 20 }}>
          {([[d.sleeps, "guests"], [d.beds, d.beds === 1 ? "bedroom" : "bedrooms"], [d.baths, d.baths === 1 ? "bath" : "baths"]] as const).map(([n, label]) => (
            <div key={label} style={{ display: "flex", alignItems: "baseline", marginRight: 44 }}>
              <div style={serif(68, WHITE, { textWrap: "wrap" })}>{String(n)}</div>
              <div style={sans(30, FOAM, { marginLeft: 10 })}>{label}</div>
            </div>
          ))}
        </div>
      </div>
      <Foot logo={logo.white} color={WHITE} />
    </Page>
  );
}

// Last swipe slide: what the home has, and how to book it.
export async function detailsCard(style: number, d: HomeData, perks: string[], logo: Logos): Card {
  const [bg, fg, line, dark] = turn([[CREAM, SEA, SAND, false], [SEA, WHITE, DUNE, true], [FOAM, SEA, SEA, false]] as const, style);
  return (
    <Page bg={bg}>
      <div style={abs(80, 80, W - 160, 1110, { flexDirection: "column", justifyContent: "space-between" })}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={sans(36, fg)}>{d.name}</div>
          <div style={serif(100, fg, { marginTop: 8 })}>What you get</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {[facts(d).join(", "), ...perks].map((p) => (
            <div key={p} style={sans(42, fg, { borderTop: `2px solid ${line}`, padding: "20px 0" })}>{p}</div>
          ))}
        </div>
        <div style={sans(38, fg, { fontFamily: "InterB" })}>Book it with us, direct.</div>
      </div>
      <Foot logo={dark ? logo.white : logo.sea} color={fg} />
    </Page>
  );
}

// ---- something to do here -------------------------------------------------

export type LocalData = { label: string; title: string; note: string };

export async function localCard(style: number, d: LocalData, photo: Photo, logo: Logos): Card {
  const key = turn(["tide", "field", "tag"] as const, style);

  // Title up top on sand, photo below.
  if (key === "tide") {
    const a = await photo(0, W, 720);
    return (
      <Page bg={DUNE}>
        <div style={abs(64, 64, W - 128, 420, { flexDirection: "column", justifyContent: "center" })}>
          <div style={sans(34, SEA, { fontFamily: "InterB", marginBottom: 14 })}>{d.label}</div>
          <div style={serif(fit(d.title, [[22, 124], [30, 110], [99, 92]]), SEA)}>{d.title}</div>
        </div>
        <div style={abs(0, 500, W, 720)}><Img src={a} w={W} h={720} style={{ borderTopLeftRadius: 260 }} /></div>
        <div style={{ position: "absolute", left: 64, top: 1130, display: "flex", backgroundColor: SEA, padding: "18px 30px 20px" }}><div style={sans(31, WHITE)}>{d.note}</div></div>
        <Foot logo={logo.sea} color={SEA} y={1254} />
      </Page>
    );
  }

  // Field-guide page: square plate, caption beneath.
  if (key === "field") {
    const a = await photo(0, 840, 740);
    return (
      <Page bg={CREAM}>
        <div style={abs(60, 60, 960, 800, { border: `3px solid ${SEA}`, alignItems: "center", justifyContent: "center" })}><Img src={a} w={900} h={740} style={{ width: 900 }} /></div>
        <div style={abs(64, 880, W - 128, 330, { flexDirection: "column", justifyContent: "center" })}>
          <div style={sans(32, SAND, { fontFamily: "InterB", marginBottom: 10 })}>{d.label}</div>
          <div style={serif(fit(d.title, [[22, 98], [30, 84], [99, 74]]), SEA)}>{d.title}</div>
          <div style={sans(33, MUTED, { marginTop: 16 })}>{d.note}</div>
        </div>
        <Foot logo={logo.sea} color={SEA} />
      </Page>
    );
  }

  // Full photo with a sea tag hanging from the top.
  const a = await photo(0, W, H);
  return (
    <Page bg={SEA}>
      <div style={abs(0, 0, W, H)}><Img src={a} w={W} h={H} /></div>
      <div style={{ position: "absolute", left: 64, top: 0, width: 700, display: "flex", flexDirection: "column", backgroundColor: SEA, padding: "72px 56px 60px", borderBottomRightRadius: 120 }}>
        <div style={sans(32, DUNE, { fontFamily: "InterB", marginBottom: 14 })}>{d.label}</div>
        <div style={serif(fit(d.title, [[22, 98], [30, 84], [99, 76]]), WHITE)}>{d.title}</div>
        <div style={sans(32, FOAM, { marginTop: 24 })}>{d.note}</div>
      </div>
      <div style={abs(0, 1220, W, 130, { backgroundColor: SEA })} />
      <Foot logo={logo.white} color={WHITE} y={1255} />
    </Page>
  );
}

// Second swipe slide of a topic post: three quick tips.
export async function tipsCard(style: number, title: string, tips: [string, string][], logo: Logos): Card {
  const [bg, fg, soft, dot, dark] = turn([[SEA, WHITE, FOAM, SAND, true], [DUNE, SEA, INK, SEA, false], [CREAM, SEA, MUTED, SAND, false]] as const, style);
  return (
    <Page bg={bg}>
      <div style={abs(72, 80, W - 144, 1090, { flexDirection: "column", justifyContent: "space-between" })}>
        <div style={serif(fit(title, [[18, 132], [99, 112]]), fg)}>{title}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {tips.map(([t, s]) => (
            <div key={t} style={{ display: "flex", marginTop: 56 }}>
              <div style={{ display: "flex", width: 14, backgroundColor: dot, borderRadius: 7 }} />
              <div style={{ display: "flex", flexDirection: "column", marginLeft: 40, width: 880 }}>
                <div style={sans(52, fg, { fontFamily: "InterB", lineHeight: 1.2 })}>{t}</div>
                <div style={sans(38, soft, { marginTop: 10, textWrap: "balance" })}>{s}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Foot logo={dark ? logo.white : logo.sea} color={fg} />
    </Page>
  );
}

// ---- guest review ---------------------------------------------------------

export type ReviewData = { quote: string; who: string; home: string };

export async function reviewCard(style: number, d: ReviewData, photo: Photo, logo: Logos): Card {
  const key = turn(["words", "guestbook", "over"] as const, style);
  const size = (a: number, b: number, c: number, e: number) => fit(d.quote, [[70, a], [120, b], [180, c], [400, e]]);

  // All about the words; a small round photo signs it.
  if (key === "words") {
    const a = await photo(0, 180, 180);
    return (
      <Page bg={SEA}>
        <div style={abs(72, 70, W - 144, 840, { alignItems: "center" })}>
          <div style={serif(size(112, 90, 74, 60), WHITE, { lineHeight: 1.16 })}>{`“${d.quote}”`}</div>
        </div>
        <div style={abs(72, 950, W - 144, 200, { alignItems: "center" })}>
          <Img src={a} w={180} h={180} style={{ borderRadius: 90 }} />
          <div style={{ display: "flex", flexDirection: "column", marginLeft: 34 }}>
            <div style={sans(40, WHITE, { fontFamily: "InterB" })}>{d.who}</div>
            <div style={sans(33, DUNE)}>{`stayed at ${d.home}`}</div>
          </div>
        </div>
        <Foot logo={logo.white} color={WHITE} />
      </Page>
    );
  }

  // A ruled guest book page under a wide photo.
  if (key === "guestbook") {
    const a = await photo(0, W, 560);
    return (
      <Page bg={CREAM}>
        <div style={abs(0, 0, W, 560)}><Img src={a} w={W} h={560} /></div>
        <div style={abs(72, 590, W - 144, 600, { flexDirection: "column", justifyContent: "center" })}>
          <div style={sans(32, SAND, { fontFamily: "InterB", marginBottom: 22 })}>From the guest book</div>
          <div style={serif(size(84, 68, 56, 48), INK, { lineHeight: 1.2 })}>{d.quote}</div>
          <div style={{ display: "flex", flexDirection: "column", borderTop: `3px solid ${SAND}`, marginTop: 32, paddingTop: 22 }}>
            <div style={sans(36, SEA, { fontFamily: "InterB" })}>{d.who}</div>
            <div style={sans(31, MUTED)}>{`stayed at ${d.home}`}</div>
          </div>
        </div>
        <Foot logo={logo.sea} color={SEA} />
      </Page>
    );
  }

  // Full photo with the note laid over its foot.
  const a = await photo(0, W, 900);
  return (
    <Page bg={SAND}>
      <div style={abs(0, 0, W, 900)}><Img src={a} w={W} h={900} /></div>
      <div style={{ position: "absolute", left: 64, bottom: 150, width: W - 128, display: "flex", flexDirection: "column", backgroundColor: WHITE, padding: "54px 56px 48px", borderTopLeftRadius: 90 }}>
        <div style={serif(size(80, 66, 54, 46), SEA, { lineHeight: 1.2 })}>{d.quote}</div>
        <div style={sans(34, INK, { fontFamily: "InterB", marginTop: 28 })}>{d.who}</div>
        <div style={sans(30, MUTED)}>{`stayed at ${d.home}`}</div>
      </div>
      <Foot logo={logo.white} color={WHITE} y={1245} />
    </Page>
  );
}

// ---- book with us / who we are --------------------------------------------

export type MessageLayout = "steps" | "questions" | "call" | "family" | "owners" | "keys";

export async function messageCard(layout: MessageLayout, photo: Photo, logo: Logos, phone: string): Card {
  if (layout === "steps") {
    const steps = [["Pick a home", "Cottages for two, houses for ten."], ["Check your dates", "See the full price before you book."], ["Book it with us", "Then start packing sweaters."]];
    return (
      <Page bg={CREAM}>
        <div style={abs(72, 72, W - 144, 1110, { flexDirection: "column", justifyContent: "space-between" })}>
          <div style={serif(128, SEA)}>Three steps to the beach</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {steps.map(([t, s], k) => (
              <div key={t} style={{ display: "flex", alignItems: "center", marginTop: 34 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 170, height: 170, borderRadius: 85, backgroundColor: turn([SEA, SAND, FOAM], k) }}>
                  <div style={serif(96, k === 2 ? SEA : WHITE, { lineHeight: 1, textWrap: "wrap" })}>{String(k + 1)}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", marginLeft: 40 }}>
                  <div style={sans(50, INK, { fontFamily: "InterB" })}>{t}</div>
                  <div style={sans(36, MUTED)}>{s}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Foot logo={logo.sea} color={SEA} />
      </Page>
    );
  }

  if (layout === "questions") {
    const a = await photo(0, W, 470);
    const ask = ["Is the hot tub private?", "Which homes take dogs?", "How far is the sand?"];
    return (
      <Page bg={FOAM}>
        <div style={abs(0, 0, W, 470)}><Img src={a} w={W} h={470} style={{ borderBottomLeftRadius: 200 }} /></div>
        <div style={abs(72, 495, W - 144, 230, { alignItems: "center" })}><div style={serif(96, SEA)}>Ask us. We know the house.</div></div>
        <div style={abs(72, 745, W - 144, 440, { flexDirection: "column", justifyContent: "space-between" })}>
          {ask.map((q, k) => (
            <div key={q} style={{ display: "flex", justifyContent: k === 1 ? "flex-start" : "flex-end" }}>
              <div style={sans(42, k === 1 ? SEA : WHITE, { backgroundColor: k === 1 ? WHITE : SEA, padding: "26px 44px 28px", borderRadius: 46 })}>{q}</div>
            </div>
          ))}
        </div>
        <Foot logo={logo.sea} color={SEA} />
      </Page>
    );
  }

  if (layout === "call") {
    return (
      <Page bg={SAND}>
        <div style={abs(72, 80, W - 144, 1090, { flexDirection: "column", justifyContent: "space-between" })}>
          <div style={serif(172, WHITE, { lineHeight: 1 })}>Call a family, not a platform.</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={sans(40, WHITE)}>Book direct and talk to the people who look after the homes.</div>
            <div style={serif(108, WHITE, { marginTop: 26 })}>{phone}</div>
          </div>
        </div>
        <Foot logo={logo.white} color={WHITE} />
      </Page>
    );
  }

  if (layout === "family") {
    const a = await photo(0, 620, 780);
    return (
      <Page bg={DUNE}>
        <div style={abs(460, 0, 620, 780)}><Img src={a} w={620} h={780} style={{ borderBottomLeftRadius: 300 }} /></div>
        <div style={abs(64, 90, 400, 560, { flexDirection: "column" })}>
          <div style={serif(330, SEA, { lineHeight: 0.9 })}>30</div>
          <div style={sans(40, SEA, { marginTop: 24, width: 330 })}>years and counting, caring for homes here</div>
        </div>
        <div style={abs(64, 800, W - 128, 400, { flexDirection: "column", justifyContent: "center" })}>
          <div style={serif(104, SEA)}>We’re a family, and this is our coast.</div>
          <div style={sans(36, INK, { marginTop: 22 })}>Hi from Lisa and all of us at Step Away.</div>
        </div>
        <Foot logo={logo.sea} color={SEA} />
      </Page>
    );
  }

  if (layout === "owners") {
    return (
      <Page bg={SEA}>
        <div style={abs(72, 76, W - 144, 1110, { flexDirection: "column", justifyContent: "space-between" })}>
          <div style={serif(116, WHITE)}>Own a home on the coast?</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={sans(38, DUNE, { marginBottom: 22 })}>Hand us the list:</div>
            {["Photos and listings", "Nightly pricing", "Guest calls and messages", "Cleaning between stays", "Repairs", "Lodging taxes"].map((t) => (
              <div key={t} style={{ display: "flex", alignItems: "center", padding: "13px 0" }}>
                <svg width="44" height="44" viewBox="0 0 24 24"><path d="M4 13l5 5L20 6" fill="none" stroke={SAND} strokeWidth="3" /></svg>
                <div style={sans(44, WHITE, { marginLeft: 26 })}>{t}</div>
              </div>
            ))}
          </div>
          <div style={sans(38, DUNE, { fontFamily: "InterB" })}>{`Let's talk: ${phone}`}</div>
        </div>
        <Foot logo={logo.white} color={WHITE} />
      </Page>
    );
  }

  // "keys": for owners, photo first.
  const a = await photo(0, W, 780);
  return (
    <Page bg={WHITE}>
      <div style={abs(0, 0, W, 780)}><Img src={a} w={W} h={780} style={{ borderBottomRightRadius: 260 }} /></div>
      <div style={abs(64, 800, W - 128, 410, { flexDirection: "column", justifyContent: "center" })}>
        <div style={serif(100, SEA)}>Enjoy your beach house. We’ll run it.</div>
        <div style={sans(36, MUTED, { marginTop: 22 })}>{`Vacation home management, ${phone}`}</div>
      </div>
      <Foot logo={logo.sea} color={SAND} />
    </Page>
  );
}

// ---- a line and a view ----------------------------------------------------

export async function inspoCard(style: number, line: string, photo: Photo, logo: Logos): Card {
  const key = turn(["big", "window", "horizon"] as const, style);

  if (key === "window") {
    const a = await photo(0, 800, 800);
    return (
      <Page bg={SEA}>
        <div style={abs(140, 70, 800, 800)}><Img src={a} w={800} h={800} style={{ borderTopLeftRadius: 400, borderTopRightRadius: 400 }} /></div>
        <div style={abs(64, 890, W - 128, 320, { alignItems: "center", justifyContent: "center" })}>
          <div style={serif(fit(line, [[22, 118], [30, 100], [99, 88]]), WHITE, { textAlign: "center", justifyContent: "center" })}>{line}</div>
        </div>
        <Foot logo={logo.white} color={DUNE} />
      </Page>
    );
  }

  if (key === "horizon") {
    const a = await photo(0, W, 760);
    return (
      <Page bg={CREAM}>
        <div style={abs(64, 60, W - 128, 360, { alignItems: "center" })}><div style={serif(fit(line, [[18, 150], [24, 136], [99, 116]]), SEA, { lineHeight: 1 })}>{line}</div></div>
        <div style={abs(0, 440, W, 760)}><Img src={a} w={W} h={760} /></div>
        <Foot logo={logo.sea} color={SEA} y={1246} />
      </Page>
    );
  }

  const a = await photo(0, W, H);
  return (
    <Page bg={SEA}>
      <div style={abs(0, 0, W, H)}><Img src={a} w={W} h={H} /></div>
      <div style={abs(0, 0, W, H, { backgroundImage: "linear-gradient(180deg, rgba(15,56,57,0.62) 0%, rgba(15,56,57,0.12) 55%, rgba(15,56,57,0.6) 100%)" })} />
      <div style={abs(64, 72, W - 128, 800)}><div style={serif(fit(line, [[18, 200], [99, 150]]), WHITE, { lineHeight: 0.98 })}>{line}</div></div>
      <Foot logo={logo.white} color={WHITE} />
    </Page>
  );
}

// ---- holidays -------------------------------------------------------------

const svgUri = (w: number, h: number, body: string) =>
  `data:image/svg+xml;base64,${Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`).toString("base64")}`;
const BERRY = "#b8433a";

// Bulbs hanging from two swags of wire.
function stringLights(): string {
  const swag = (x: number, w: number, y: number, sag: number) => ({ d: `M${x} ${y} Q${x + w / 2} ${y + sag * 2} ${x + w} ${y}`, at: (t: number) => [x + w * t, y + sag * 4 * t * (1 - t)] as const });
  const swags = [swag(-40, 600, 30, 80), swag(560, 560, 30, 80)];
  const bulbs = swags.flatMap((s, k) => [0.1, 0.26, 0.42, 0.58, 0.74, 0.9].map((t, j) => {
    const [x, y] = s.at(t);
    const c = turn([DUNE, BERRY, FOAM, SAND], j + k * 2);
    return `<circle cx="${x}" cy="${y + 42}" r="72" fill="url(#l${c.slice(1)})"/><rect x="${x - 8}" y="${y - 3}" width="16" height="18" rx="3" fill="${INK}"/><path d="M${x} ${y + 66} C${x - 26} ${y + 46} ${x - 17} ${y + 14} ${x} ${y + 14} C${x + 17} ${y + 14} ${x + 26} ${y + 46} ${x} ${y + 66}Z" fill="${c}"/>`;
  }));
  const glows = [DUNE, BERRY, FOAM, SAND].map((c) => `<radialGradient id="l${c.slice(1)}"><stop offset="0" stop-color="${c}" stop-opacity="0.55"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join("");
  return svgUri(W, 230, `<defs>${glows}</defs>` + swags.map((s) => `<path d="${s.d}" fill="none" stroke="${INK}" stroke-width="5"/>`).join("") + bulbs.join(""));
}

export async function holidayCard(layout: "lights" | "tree", photo: Photo, logo: Logos): Card {
  if (layout === "lights") {
    const a = await photo(0, W, 700);
    return (
      <Page bg={SEA}>
        <div style={abs(0, 0, W, 230)}><Img src={stringLights()} w={W} h={230} /></div>
        <div style={abs(64, 225, W - 128, 270, { alignItems: "center", justifyContent: "center" })}>
          <div style={serif(124, WHITE, { textAlign: "center", justifyContent: "center", lineHeight: 1.02 })}>Silent night, loud ocean.</div>
        </div>
        <div style={abs(0, 520, W, 700)}><Img src={a} w={W} h={700} /></div>
        <Foot logo={logo.white} color={DUNE} y={1255} />
      </Page>
    );
  }
  const a = await photo(0, 616, 916);
  return (
    <Page bg={SEA}>
      <div style={abs(208, 48, 664, 964, { backgroundColor: WHITE, padding: 24 })}><Img src={a} w={616} h={916} /></div>
      <div style={abs(64, 1018, W - 128, 220, { flexDirection: "column", alignItems: "center", justifyContent: "center" })}>
        <div style={serif(114, WHITE, { textWrap: "wrap" })}>Merry Christmas</div>
        <div style={sans(40, DUNE, { marginTop: 10 })}>from our family to yours</div>
      </div>
      <Foot logo={logo.white} color={WHITE} y={1250} />
    </Page>
  );
}
