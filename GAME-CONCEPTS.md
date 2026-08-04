# Halloween 2026 — Game Concepts (Working Doc)

> Status: **idea capture / scoping only — nothing built.**
> Two separate games. Adult party, innuendo + potty humor expected.
> Image generation via ChatGPT (pre-generated + reviewed, not live).

---

## Shared technical facts (apply to both games)

- **NFC model:** passive tags that hold a **URL**. The phone's OS opens it — no app
  install. Works on **both iPhone and Android**.
- **Do NOT rely on Web NFC or Web Bluetooth** (reading/writing chips or measuring
  BLE proximity in-browser) — both are **Android-Chrome only**, unusable on iPhone.
- **GPS works offline** (satellites, not internet). **Web pages do not** — hence PWA.
- **Indoors:** NFC is precise and reliable; **GPS hot/cold is not viable indoors**,
  and there is no cross-platform in-browser substitute.

---

## GAME 1 — NFC Trick-or-Treat

**Concept:** Guests register, then roam to clearly-marked "houses" (chips) around
the property and scan to trick-or-treat. Each scan is a **random loot drop** —
a mix of treats and tricks, adult humor, funny captions + AI images.

**Flow**
1. Tap registration chip → `/register` → name/handle → **take a selfie** for their
   profile → cookie/profile identifies them.
2. Approach a marked house → tap its chip → **rolls a random drop** (some number
   of treats and/or tricks) → shows each item's caption + AI image → records it to
   the guest's bag. **One scan per house.**
3. Guest tours every house. When everyone has hit every house, a **grand reveal**
   ranks all guests by net value.

### Endgame — grand reveal (DECIDED)
- **Not a game of skill** — pure novelty, humor, and luck. One scan per house means
  your score is just the sum of your random pulls; nobody can strategize.
- Reveal fires once **everyone has hit every house** (admin can force it).
- **Top 3 and bottom 3** by net value both win **real in-person prizes** — being the
  biggest loser is its own way to win, so bad/negative pulls are *fun*, not
  punishing. The only bad place to finish is the middle.
- **Dashboard** shows the reveal + a **results board** with everyone's selfie.

### Offline architecture (DECIDED)
Houses are distributed all over the property, so this game is **offline-first**, same
pattern as the scavenger hunt:
- **PWA + service worker**, primed at a **check-in station** — the whole **catalog
  (items, tags, rarity, values, captions, and pre-generated AI images)** is cached
  on-device at priming. No live server calls during play.
- **AI images must be pre-generated + reviewed** and bundled — no live generation
  (there's no signal at the houses anyway).
- **On-device roll with a deterministic seed** — the drop is computed from
  `hash(playerId + houseId)` so a guest can't clear storage and re-roll a house, and
  the server can recompute/verify every pull on sync. Randomness varies *between*
  houses/players, not on repeat taps of one house.
- **Bag stored in IndexedDB**, **opportunistic sync** to the server when a phone hits
  priming-station wifi / cell / any signal.
- **Reveal is a connected end-of-night event** — everyone gathers near the hub, bags
  sync, admin triggers the reveal + results board.

### Core mechanic — the loot-table model (DECIDED)
Every possible outcome is an **item** with four properties:
- **type** — treat or trick
- **category** — grouping/theming (TBD what categories are)
- **rarity** — tiered; rarer = less frequent AND bigger magnitude
- **value** — a **signed number**; treats and tricks can each be **positive OR
  negative** value

**Drop mechanics (DECIDED):** each scan yields a **min–max number** of items. The
good/bad split is **pure random — no set formula**: a player can pull all good, all
bad, or any mix. Rarer items are worth more (positively or negatively). Content is a
spreadsheet of items; balancing = tuning rarity drop-rates + values. New item = new
row, no code change.

### Catalog & tags (DECIDED)
Every item carries **tags** (plural — an item can be both "naughty" *and* "gross"):

- **type** — treat or trick
- **tags** — e.g. naughty, dirty/gross, wholesome, cursed, spooky … (the badge
  dimensions; final list TBD)
- **rarity** — tiered; rarer = less frequent AND higher magnitude
- **value** — signed (positive or negative)
- **caption + AI image**

So we need a **catalog of treat/trick types and their variants**, organized by tag
and rarity.

### Badges / achievements (DECIDED)
A **parallel award system** alongside the top/bottom-3 prizes. Each badge is a
**superlative** over a tag, **scored by quantity × rarity** — e.g. "Most Naughty,"
"Filthiest" (most gross), etc. Whoever tops a tag's rarity-weighted count wins that
badge at the reveal. Mechanically identical to the value leaderboard, just grouped
by tag instead of total value.

**Admin:** manage guests + houses, bind chips to house IDs, author the item
tables (type/category/rarity/value/caption/image), moderate, live activity feed.

**Resolved:** one scan per house · net-value ranking · top/bottom 3 both win real
prizes · grand reveal when all houses hit · dashboard · selfie for profile + results
board · negative value is fun (bottom 3 win too) · each house can have its own
themed loot table · drop = min–max items, pure-random good/bad split (no formula) ·
items carry multiple tags · badges = rarity-weighted superlatives per tag ·
**offline-first PWA** (houses spread across property) · deterministic on-device roll
· pre-generated images baked in · reveal is a connected end-of-night event.

**Open questions**
- **Tag list:** what are the actual badge dimensions? (naughty, dirty/gross,
  wholesome, cursed, spooky …) — needs a final list; each becomes a badge.
- **Badge scoring:** confirm formula = Σ(rarity-weight) per tag. What are the
  rarity weights? Ties — co-winners or a tiebreak?
- **Badge scope:** superlatives only (one winner each), or also **milestone**
  badges anyone can earn (e.g. "pulled a Legendary")? Do badges affect the
  top/bottom-3 prize ranking, or are they purely a separate honor?
- **Suspense (key lever):** are running scores/badges **hidden until the reveal**
  (max drama), or visible as guests go? Do they see each item's value on pickup, or
  just the funny item with value hidden?
- **Rarity tiers:** how many, names, drop-rate + value curve (Common→Legendary).
  Does rarity bias the roll, or is the good/bad split flat?
- **Drop size:** the actual min–max per scan (e.g. 1–4)?
- **Trick semantics:** now that `value` captures the consequence, are tricks
  **content only**, or can one still impose a real-world dare?
- **Completion gate:** if someone doesn't finish every house before the reveal —
  exclude them, or admin override to reveal anyway?
- **Inventory:** do guests see their "candy bag" during the night, or only at the
  reveal?
- **Selfies:** where stored, retention after the party, consent to appear on the
  board?
- Content volume; who writes copy (me drafting a batch vs. you); how raunchy; hard
  lines?
- Anti-cheat: real prizes raise the stakes slightly — do we care about someone
  clearing cookies to re-scan a house?
- Physical payoff (actual candy per treat) or all digital?

---

## GAME 2 — Themed Scavenger Hunt (architecture locked)

**Concept:** Follow themed clues to hidden NFC chips. Outdoor chips add
**hot/cold** guidance (visual meter + accelerating sound + haptic buzz);
tap the chip to confirm the find and unlock the next clue.

**Architecture — DECIDED**
- **PWA + service worker**, cached at a **check-in / priming station** at the
  entrance (mandatory first online load per phone).
- **Offline-first:** fully playable with no signal; progress in IndexedDB.
- **Opportunistic sync:** phone syncs progress to the server whenever it hits the
  priming-station WiFi, cell, or any signal → feeds a **live admin dashboard**.
- **Guidance, per-chip flag `hotCold: true/false`:**
  - **Outdoor chips** → GPS hot/cold meter + Geiger-counter sound + haptics, then
    NFC tap to confirm.
  - **Indoor chips** → clue-driven (no proximity meter), sound on arrival, NFC tap
    to confirm.
  - **Indoor + outdoor chips mix freely** in one hunt.
- **Chips:** passive URL tags, one URL per chip, generated by the admin.

**Open questions**
- **Theme** — not yet chosen (drives clues + AI art).
- Linear (chip 1 → unlocks chip 2) or open (any order → collect the set)?
- How many chips; indoor/outdoor split?
- Win condition: first to finish / everyone who completes / best time / most found?
- Content volume + who writes the clues.

---

## ENVIRONMENTAL AUDIO LAYER (new — scoping)

**Concept:** Not a third game. An **ambient sound layer** that runs underneath
both Game 1 and Game 2. As a guest (or the hayride) crosses into a defined patch
of the property, a themed sound plays automatically — no tap, no chip, just
location. This is separate from the hunt's hot/cold Geiger sound, which is a
*guidance* cue for one specific chip. This layer is *atmosphere* tied to zones,
always on in the background.

**Two device types (DECIDED — build both, refine scope as we go)**

1. **Guest phone** — same GPS-in-browser approach already used for hot/cold.
   While the PWA is open, the phone checks its position against a list of
   **sound zones** and plays a zone's sound the first time (or every time) the
   guest enters it.
2. **Hayride device** — a phone or tablet physically mounted on the hayride
   wagon, running the same zone-detection logic, but through the wagon's own
   speaker instead of a personal phone speaker. Same code path as #1, different
   hardware and audio output. **This is the priority build.**

**Stretch goal (not required for first build):** fixed **sound nodes** placed
around the property (e.g. small WiFi speakers) that a central system can trigger
based on *where guests are*, rather than reacting to their own GPS. This needs
network connectivity at each node (GPS-offline doesn't apply — a node doesn't
have its own location to check, it has to be told), so it's a different
architecture from #1 and #2: an admin-side service tracking guest positions
(from synced GPS data) and pushing "play" commands to nodes over WiFi. Flagged
as a **later phase**, not part of the initial build.

**Sync model (DECIDED for now):** each device (guest phone, hayride device)
reacts to its **own** GPS position independently — no central coordination
required for the first build. The stretch-goal node system is where central,
admin-driven control would come in later.

**Reused architecture:** this layer reuses the same idea as the hunt's hot/cold
meter — comparing a live GPS reading to a list of coordinates — just applied to
*sound zones* (center point + radius + audio file) instead of *hunt chips*. The
zone list can be cached offline the same way the hunt catalog is.

**Open questions**
- **Zone list:** how many sound zones, where, and what plays in each (needs a
  property walk-through + coordinate capture).
- **Zone size / overlap:** radius per zone; what happens if two zones overlap or
  a guest lingers on the edge (repeat playback vs. one-time)?
- **Playback rule:** play once per visit, once ever, or every time re-entered?
- **Volume / autoplay:** phone browsers block audio until the user interacts with
  the page once — need a one-time "enable sound" tap at check-in.
- **Hayride hardware:** what device/speaker is mounted on the wagon, how is it
  powered, how loud does it need to be outdoors?
- **Hayride route:** is the wagon's path fixed enough to pre-map zones against
  it, or does it vary night-to-night?
- **Content:** who authors/sources the ambient sound clips, how many, how long.

---

## Cross-cutting decisions still open
- Suggested stack: **Next.js on Vercel + Postgres (Neon/Supabase)** for the
  sync/admin side; PWA front end. (Not locked.)
- Timeline: party date + test-run date — TBD.
- Guest count + total chip count to purchase — TBD.
- Who programs the physical chips (admin should output the exact URL per chip).
- Sound zone list + hayride hardware — see Environmental Audio Layer section
  above.
