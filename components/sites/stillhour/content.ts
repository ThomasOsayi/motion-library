export const U = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=74`;

export const IMG = {
  about: "1506126613408-eca07ce68773",
  footer: "1544367567-0f2fcb009e0b",
  bio: "1552196563-55cd4e45efb3",
  bowl: "1593811167562-9cef47bfc4d7",
};

export const TEACHER = "Maya Lind";

export const ABOUT_COPY = [
  "Maya teaches yoga as a way of slowing the clock down. After a decade as a contemporary dancer and a few years in physiotherapy clinics, she built the Still Hour method: unhurried, carefully sequenced practice that pays attention to joints, breath and the nervous system before it asks anything of your flexibility.",
  "Alongside her flowing classes she leads quiet Yin and Restorative sessions and small sound rests with bowls and voice. Every format is listed below, so you can find the pace that suits your week.",
];

export const CLASS_GROUPS = [
  {
    id: "method",
    tab: "Still Hour Method",
    title: "Still Hour Method",
    body: [
      "The method joins a steady vinyasa rhythm to clinical alignment cues. Each class is built around one idea, a hip, a breath pattern, a spinal movement, and returns to it until it feels obvious in the body.",
      "Expect clear instruction, slow transitions and enough time in each shape to actually notice it. You leave warm, loose and a little quieter than you arrived.",
    ],
    classes: [
      { n: "Still Flow", d: "The signature class. A measured vinyasa that builds gently from the floor to standing balances and back, timed to long exhales and a playlist that never hurries you. Suitable for most levels with a little experience." },
      { n: "Slow Hour", d: "Half the poses, twice the time. Every transition is broken down so you can feel which muscles work and which can finally let go. A good first class if you are new to the method." },
      { n: "Foundations", d: "Four short weeks on the basics: feet, pelvis, shoulders and breath. Small group, plenty of hands-on help and a printed sequence to practise at home." },
      { n: "Evening Yin", d: "Long, supported floor shapes held for three to five minutes, low light and very little talking. It works on connective tissue and on the part of you that keeps checking the time." },
    ],
  },
  {
    id: "workshops",
    tab: "Focus Workshops",
    title: "Focus Workshops",
    body: [
      "Two hour workshops that take one difficult area and make it approachable. We use drills, props and partner work to break a posture into pieces you can learn, then put it back together.",
      "Curious about headstands, deep hips or a healthier back? These are the sessions where you get to ask all the questions.",
    ],
    classes: [
      { n: "Upside Down", d: "A calm, step by step approach to inversions. Wall drills, core work and shoulder preparation first, then supported headstand and forearm balance for those who want them." },
      { n: "Open Hips", d: "Mobility and strength for the hips, from the deep rotators to the hip flexors that sitting shortens. Mostly floor based, with a long cool down." },
      { n: "Kind Spine", d: "Backbends and back care in one workshop. We look at how the spine moves in each direction and build gentle, sustainable extension." },
      { n: "Steady Ground", d: "Balance work for every age. Feet, ankles and attention are trained with standing drills, then we play with arm balances at the end." },
    ],
  },
  {
    id: "gatherings",
    tab: "Gatherings",
    title: "Still Hour Gatherings",
    body: [
      "Gatherings are the social side of the studio: practice in unusual places followed by tea, food or a long walk. They are small, friendly and open to complete beginners.",
      "Maya plans them with local hosts through the year, from early morning sessions by the river to candle lit evenings with live cello.",
    ],
    classes: [
      { n: "Private Lessons", d: "One to one sessions at the studio or at home, planned around an injury, a goal or simply the wish to practise without a group. Sample format: 60 or 90 minutes." },
      { n: "River Mornings", d: "A slow outdoor flow at sunrise by the water, followed by coffee from the bakery across the road. Summer months only, weather permitting." },
      { n: "Sound Rest", d: "Forty minutes lying down while bowls, a monochord and voice fill the room. No experience needed, bring warm socks." },
      { n: "Candle Hour", d: "An evening class lit only by candles with a live musician in the corner. Gentle movement, long rests and a short reading at the end." },
    ],
  },
];

export const ALL_CLASSES = CLASS_GROUPS.flatMap((g) => g.classes.map((c) => ({ ...c, g: g.id })));

export const WORDS = ["Soften", "Breathe", "Ground", "Balance", "Restore", "Rest"];
export const MARQUEE = ["Soften", "Breathe", "Ground", "Balance", "Restore", "Rest"];

/* Honest replacement for testimonials: the teacher's own notes, labelled as hers. */
export const NOTES = [
  {
    q: "Arrive as you are, the practice will meet you there",
    body: [
      "Most people come to their first class apologising for something: stiff hamstrings, a long week, a body that does not look like the ones online. None of that needs an apology.",
      "I plan every class so that the first ten minutes are for arriving. Lie down, breathe, notice what is loud today. The rest of the hour adapts around that.",
    ],
    who: "Maya Lind",
    meta: ["Teaching note 01", "On first classes"],
  },
  {
    q: "Slow is not easy, slow is where you can finally feel it",
    body: [
      "Moving quickly lets momentum do the work. When we slow a transition down, the small stabilising muscles have to switch on and the mind has time to follow.",
      "That is why Still Hour classes use fewer poses than you might expect. Depth comes from attention, not from the number of shapes we fit into an hour.",
    ],
    who: "Maya Lind",
    meta: ["Teaching note 02", "On pace"],
  },
  {
    q: "The exhale is the part of the breath that tells the body it is safe",
    body: [
      "A longer out breath is the simplest tool I know. It lowers the heart rate, softens the jaw and makes difficult positions feel manageable.",
      "We practise counting the breath in every class, so that the habit is there when you need it outside the studio as well.",
    ],
    who: "Maya Lind",
    meta: ["Teaching note 03", "On breathing"],
  },
];

export const BIO = {
  intro: [
    "Maya grew up between a ballet studio and her grandmother's garden, and both still shape the way she teaches: precise about form, patient about growth. She started practising yoga in 2009 to recover from a dance injury and stayed for the quiet it gave her.",
    "She trained in anatomy and movement therapy before completing her 500 hour teacher training, then spent several years assisting physiotherapists with rehabilitation classes. That clinical background is why her cues are specific and her sequences kind to joints.",
  ],
  quote1: "'One slow breath, one honest posture, one quiet hour at a time.'",
  career: [
    "In 2017 Maya began teaching weekly community classes in a converted print shop, which slowly grew into Still Hour. The studio keeps its groups small on purpose so that every student is seen and helped.",
    "She also leads sound rests with singing bowls and voice, and runs teacher workshops on gentle, trauma aware cueing for other instructors in the region.",
  ],
  quote2: "“A studio built for people who think yoga is not for them.”",
  end: [
    "Maya's classes range from steady, warming flows to long, almost motionless Yin sessions. Whatever the format, the intention is the same: to leave students with a little more space in the body and a little more patience in the mind.",
    "Outside the studio she gardens, swims in cold water far too early in the morning and keeps a notebook of the questions students ask after class.",
  ],
  ring: "Breathe • Ground • Soften • Balance • Rest • Breathe • Ground • Soften • Balance • Rest • ",
};

export const CONTACT = {
  email: "hello@stillhour.example",
  links: ["Instagram", "Newsletter"],
  city: "Currently in Portland, OR",
};

export const BOOK = {
  studio: { t: "In-Studio", items: ["Group Classes", "The Print Shop Studio"], city: "Portland, OR" },
  private: { t: "Still Hour", items: ["Private Lessons", "Private Events", "Still Hour Gatherings", "Private Sound Rests"], city: "Portland, OR" },
};
