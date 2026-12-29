export interface Product {
  id: string;
  no: string;
  dept: string;
  name: string;
  material: string;
  price: number;
  blurb: string;
  image: string;
  alt: string;
}

export const store = {
  name: "Morrow & Co.",
  tagline: "A specialty home-goods store from two makers",
  catalogue: "Catalogue No. 7 — Winter 2026/27",
  address: ["412 Hilltop Lane", "Portland, OR 97205"],
  hours: [
    { days: "Wednesday — Sunday", time: "10 am — 5 pm" },
    { days: "Monday — Tuesday", time: "Closed — the wheel is running" },
  ],
  email: "hello@morrowandco.com",
  demoNote:
    "Morrow & Co. is a demonstration store. Nothing here is charged, sent, or shipped.",
};

export const departments = [
  {
    id: "ceramics",
    no: "Dept. 1",
    name: "Ceramics",
    range: "No. 101–104",
    count: 4,
    line: "Thrown, glazed, and fired in the studio — no two alike, even when they're the same.",
  },
  {
    id: "skincare",
    no: "Dept. 2",
    name: "Skincare & Candle",
    range: "No. 201–204",
    count: 4,
    line: "Small-batch, hand-cut, slow-cured. Nothing you can't pronounce.",
  },
  {
    id: "table-bed",
    no: "Dept. 3",
    name: "Table & Bed",
    range: "No. 301–303",
    count: 3,
    line: "The things that make a room feel lived in.",
  },
];

export const products: Product[] = [
  {
    id: "speckled-mug",
    no: "101",
    dept: "ceramics",
    name: "Speckled Stone Mug",
    material: "Wheel-thrown stoneware · 10 oz",
    price: 32,
    blurb:
      "A generous handle, a glazed interior, and the oat-speckle finish we can't stop making.",
    image: "/images/mug.jpg",
    alt: "A cream stoneware mug against a white wall, its handle in shadow",
  },
  {
    id: "stoneware-cups",
    no: "102",
    dept: "ceramics",
    name: "Stoneware Cups, a Set of Four",
    material: "Cream glaze · 6 oz each",
    price: 64,
    blurb:
      "Fired in the same kiln load so the cream runs the same in every one — with a small bowl for the spoons.",
    image: "/images/cups.jpg",
    alt: "A family of cream stoneware cups and a wooden bowl on a white shelf",
  },
  {
    id: "stack-plates",
    no: "103",
    dept: "ceramics",
    name: "Glazed Stack Plates",
    material: "Stoneware · dinner size, with two bowls",
    price: 38,
    blurb:
      "A matte glaze with a polished rim — made for layering. The blue bowls shared the same glaze bath.",
    image: "/images/plates.jpg",
    alt: "Stacks of cream and dark plates beside blue bowls on a wooden surface",
  },
  {
    id: "vases-trio",
    no: "104",
    dept: "ceramics",
    name: "Blue-Grey Vases, a Trio",
    material: "Each one different · about 7 in tall",
    price: 56,
    blurb:
      "Thrown, not stamped — every trio holds its own line. (The dried gourds in the photo are not included.)",
    image: "/images/vases.jpg",
    alt: "Three pale blue-grey vases holding dried gourd stems against a dark grey background",
  },
  {
    id: "sandalwood-soap",
    no: "201",
    dept: "skincare",
    name: "Sandalwood Bar Soap",
    material: "Hand-cut · two bars · 5 oz each",
    price: 12,
    blurb:
      "Slow-cured with shea butter, sandalwood, and cedar — one bar in oat, one in green with sage.",
    image: "/images/soap.jpg",
    alt: "Two wrapped bars of soap, one pink and one green, tied with twine on concrete",
  },
  {
    id: "facial-oil",
    no: "202",
    dept: "skincare",
    name: "Facial Oil",
    material: "Amber dropper · 30 ml · a month's supply",
    price: 28,
    blurb:
      "Cold-pressed jojoba and rosehip with a few drops of frankincense. A little goes far.",
    image: "/images/face-oil.jpg",
    alt: "An amber dropper bottle on a turned wooden stand, a palm-leaf shadow falling across the wall",
  },
  {
    id: "body-oil",
    no: "203",
    dept: "skincare",
    name: "Body Oil — Oat & Honey",
    material: "Amber glass · 50 ml",
    price: 24,
    blurb:
      "Whipped, not shaken — it warms up as you use it. For the shower, and for after.",
    image: "/images/body-oil.jpg",
    alt: "Small amber bottles and a lit candle on a rustic table, with dried flowers",
  },
  {
    id: "honey-hay-candle",
    no: "204",
    dept: "skincare",
    name: "Candle — Honey & Hay",
    material: "Coconut-soy wax · 40-hour burn",
    price: 30,
    blurb:
      "A slow burn in a reusable amber-glass vessel. Bring the vessel back to the shop; we'll fill it again.",
    image: "/images/candle.jpg",
    alt: "A lit amber-glass candle resting on feathers beside string lights",
  },
  {
    id: "woven-throw",
    no: "301",
    dept: "table-bed",
    name: "Woven Throw — Oat & Gold",
    material: "Woven cotton · rolls tight",
    price: 54,
    blurb:
      "Woven, not dyed — the pattern is in the cloth. Rolls up tight for the shelf, comes back loose on the sofa.",
    image: "/images/linen-throw.jpg",
    alt: "A rolled cream-and-gold woven throw on a dark wooden floor",
  },
  {
    id: "striped-pillowcases",
    no: "302",
    dept: "table-bed",
    name: "Striped Pillowcases, a Pair",
    material: "100% linen · washed soft",
    price: 48,
    blurb:
      "Washed until the stripe stops being crisp. One in rust, one in cream on brown.",
    image: "/images/linen-pillow.jpg",
    alt: "A rust pillow and cream-and-brown striped pillowcases on a bed with a wooden headboard",
  },
  {
    id: "oak-board",
    no: "303",
    dept: "table-bed",
    name: "White Oak Serving Board",
    material: "16 in · sanded and finished in food-safe oil",
    price: 58,
    blurb:
      "Sanded satin-smooth and finished with walnut oil. The cups and plates in the photo are just neighbours.",
    image: "/images/tableware.jpg",
    alt: "Wooden boards, cups, and plates arranged on a shelf in warm light",
  },
];

export const journal = [
  {
    id: "soap-cure",
    date: "October 2026",
    title: "Why we cure soap for six weeks",
    image: "/images/soap.jpg",
    alt: "Two wrapped bars of soap tied with twine on concrete",
    standfirst:
      "The bars on the shelf are three months old. That's on purpose — and it's the part customers don't see.",
    body: "Cut a bar fresh from the soap and it's still working: the lye is finishing its slow conversation with the fat. Rush that and the bar is soft, striaed, and gone in a week. Six weeks on a cedar rack and the water leaves, the hardness settles, and the bar starts to last two or three months instead of one. The twine wrap is part of it — the bar breathes through the paper, dries even on every face, and shows up in your hand like something that was worth waiting for. We could sell the bar on day three. We don't.",
    note: "Demonstration entry — the journal on this demo site shows teasers only.",
  },
  {
    id: "morning-shelf",
    date: "September 2026",
    title: "The morning shelf",
    image: "/images/face-oil.jpg",
    alt: "An amber dropper bottle on a wooden stand, a palm-leaf shadow falling across the wall",
    standfirst:
      "Our face oil lives on the south shelf, where the morning sun draws a palm across the wall. The light does half the marketing.",
    body: "We don't light the shelf; the house does. The palm-fern in the window throws its shadow across the wall at seven, and the bottle — the only one we make, so there's nothing to compete with — sits in the edge of it. Customers photograph the shadow before they photograph the product, and we've stopped trying to stop that. It's the honest version of what the oil is: something small, something slow, something that waits to be used. Thirty seconds of light a day is the whole pitch.",
    note: "Demonstration entry — the journal on this demo site shows teasers only.",
  },
  {
    id: "honey-hay",
    date: "July 2026",
    title: "Forty hours of honey & hay",
    image: "/images/candle.jpg",
    alt: "A lit amber-glass candle resting on feathers beside string lights",
    standfirst:
      "What a candle smell is actually made of — and why we burn coconut-soy, even though it costs more.",
    body: "Scent in a candle is mostly wax. That's the thing people don't expect: the honey and hay notes are carried by the burn itself, which is why the wax choice matters more than the fragrance bottle. Coconut-soy burns slower and cooler than paraffin, so the scent comes off evenly for forty hours instead of all at once in the first ten. It also means the vessel never gets a soot ring, which is why the amber glass comes back to the shop and gets filled again instead of being recycled. A candle, on this shelf, is closer to a subscription than a purchase.",
    note: "Demonstration entry — the journal on this demo site shows teasers only.",
  },
];

export const orderMailtoBase = `mailto:${store.email}`;
