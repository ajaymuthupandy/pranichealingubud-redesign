import type { Service, ServiceCategory } from "./types";

const m = (file: string) => `/media/${file}`;

const groupPricing = [
  { amount: "500.000 IDR", note: "First student" },
  { amount: "+100.000 IDR", note: "Each extra student, up to 5" },
  { amount: "From 1.000.000 IDR", note: "Group of 6–10" },
];

export const services: Service[] = [
  {
    slug: "pranic-healing-acupuncture",
    title: "Pranic Healing",
    subtitle: "A gentle trauma release",
    category: "energy",
    card: m("Radiantly20Alive20202020-5637_edited_.webp"),
    images: [m("Pranic-Healing-Workshop_edited.webp"), m("Radiantly20Alive20202020-5637_edited_.webp")],
    summary:
      "A no-touch energy healing that channels prana — the universal life force — to clear blockages left by trauma, stress or illness.",
    benefits: [
      "Releases stored stress and trauma",
      "Restores energy when you feel drained",
      "Aligns mind, body and spirit",
      "Supports everyday well-being",
    ],
    prices: [{ amount: "400.000 IDR", note: "Per session" }],
    priceLine: "400.000 IDR · session",
    video: { type: "mp4", src: m("healing.mp4"), poster: m("healing-poster.jpg") },
  },
  {
    slug: "copy-of-pranic-healing",
    title: "Acupuncture",
    category: "bodywork",
    card: m("Acupuncture-1_edited.webp"),
    images: [
      m("a16b6d_b65dd92608cf450385b2dc83bf8157b5mv2.webp"),
      m("a16b6d_b3017a32c73746eca7a716d222b09e5fmv2.webp"),
    ],
    summary:
      "Fine needles on points along the body’s meridians stimulate its natural healing response and restore the flow of Qi.",
    benefits: ["Supports the immune system", "Eases chronic tension", "Restores healthy energy flow"],
    prices: [{ amount: "600.000 IDR", note: "Per session · 45–60 min" }],
    priceLine: "600.000 IDR · 45–60 min",
  },
  {
    slug: "abdominal-massage",
    title: "Abdominal Massage",
    category: "bodywork",
    card: m("PH-51.webp"),
    images: [m("PH-51.webp")],
    summary:
      "An ancient technique on a series of points around the abdomen — gentle yet deep — to release emotions that put stress on the organs.",
    benefits: ["Releases held emotions", "Eases stress on the organs", "Improves energy flow"],
    prices: [{ amount: "500.000 IDR", note: "Per session · 60 min" }],
    priceLine: "500.000 IDR · 60 min",
  },
  {
    slug: "manual-lymphatic-massage",
    title: "Manual Lymphatic Drainage",
    tileTitle: "Lymphatic Drainage",
    category: "bodywork",
    card: m("Manual-Lymphatic-Massage_edited_edited_j.webp"),
    images: [m("Manual-Lymphatic-Massage_edited_edited_j.webp")],
    summary:
      "A gentle cleansing massage that encourages lymph drainage, carrying toxins and waste away from the tissue.",
    benefits: ["Encourages lymph flow", "Supports natural detox", "Leaves you light and refreshed"],
    prices: [{ amount: "500.000 IDR", note: "Per session · 60 min" }],
    priceLine: "500.000 IDR · 60 min",
  },
  {
    slug: "copy-of-acupuncture-1",
    title: "Ayurvedic Therapeutic Massage",
    tileTitle: "Ayurvedic Massage",
    category: "bodywork",
    card: m("Ayurvedic-Therapeutic-Massage-1_edited_j.webp"),
    images: [
      m("a16b6d_e35af516ea504f43a8a13ce30f5d9f46mv2.webp"),
      m("a16b6d_f4a42677ec804bf5afa51dab21147843mv2.webp"),
    ],
    summary:
      "Deep tissue massage with warm, medicated Ayurvedic oil that reaches the deep muscle layers.",
    benefits: ["Relieves stiffness and chronic pain", "Improves circulation", "Supports muscle recovery"],
    prices: [{ amount: "600.000 IDR", note: "Per session · 60 min" }],
    priceLine: "600.000 IDR · 60 min",
  },
  {
    slug: "balinese-healing-therapeutic-massage",
    title: "Balinese Therapeutic Massage",
    tileTitle: "Balinese Massage",
    category: "bodywork",
    card: m("Balinese-Massage-1.webp"),
    images: [m("Balinese-Massage-1.webp")],
    summary:
      "A traditional full-body Balinese massage that eases tension and boosts circulation, leaving you revitalised.",
    benefits: ["Eases muscle tension", "Enhances circulation", "Deeply relaxing"],
    prices: [{ amount: "500.000 IDR", note: "Per session · 60 min" }],
    priceLine: "500.000 IDR · 60 min",
  },
  {
    slug: "prenatalmassage",
    title: "Prenatal Massage",
    category: "bodywork",
    card: m("Prenatal-Massage.webp"),
    images: [m("Prenatal-Massage.webp")],
    summary:
      "For mothers-to-be after the first trimester: a warm foot bath, a gentle full-body massage and a relaxing facial massage.",
    benefits: ["Eases tension and muscle discomfort", "Improves circulation", "Calm for you and your baby"],
    prices: [{ amount: "500.000 IDR", note: "Per session · 60 min" }],
    priceLine: "500.000 IDR · 60 min",
  },
  {
    slug: "indianscalpmassage",
    title: "Indian Scalp Massage",
    category: "bodywork",
    card: m("INDIAN-SCALP-MASSAGE.webp"),
    images: [
      m("a16b6d_fb53077ac07f4398a2ffb48d828501c0mv2.webp"),
      m("a16b6d_d621ecfbb2094357924c1e993f2680b1mv2.webp"),
    ],
    summary: "Kneading and acupressure on the head, neck and shoulders to melt away tension and stress.",
    benefits: ["Helps relieve headaches", "Improves circulation", "Boosts mental clarity"],
    prices: [{ amount: "500.000 IDR", note: "Per session · 60 min" }],
    priceLine: "500.000 IDR · 60 min",
  },
  {
    slug: "cuppingtherapy",
    title: "Cupping Therapy",
    category: "bodywork",
    card: m("CUPPING-THERAPY_edited_edited.webp"),
    images: [
      m("a16b6d_74d1765f8663401ebf22289dd717e3e6mv2.webp"),
      m("a16b6d_e7fa33236e0d458bbcb352e6f990abbfmv2.webp"),
    ],
    summary:
      "Gentle suction boosts circulation in targeted areas. We use clean, modern vacuum cups — no fire or glass.",
    benefits: ["Relieves pain and inflammation", "Releases muscle tension", "Supports tissue repair"],
    prices: [{ amount: "500.000 IDR", note: "Per session · 45 min" }],
    priceLine: "500.000 IDR · 45 min",
  },
  {
    slug: "copy-of-acupuncture",
    title: "Chinese Reflexology",
    category: "bodywork",
    card: m("Chinese-Reflexology-2_edited.webp"),
    images: [
      m("a16b6d_f50f22efbbff4b759685be5897814576mv2.webp"),
      m("a16b6d_d0fb8cd9f8584f8dae9b45359fb3076fmv2.webp"),
    ],
    summary:
      "A 4,000-year-old Chinese technique that works meridian points linked to specific organs and functions.",
    benefits: ["Works the body’s meridians", "Strengthens linked organs", "Supports natural healing"],
    prices: [{ amount: "500.000 IDR", note: "Per session · 60 min" }],
    priceLine: "500.000 IDR · 60 min",
  },
  {
    slug: "soundhealing",
    title: "Sound Healing",
    category: "energy",
    card: m("SOUND-HEALING-1_edited.webp"),
    images: [
      m("a16b6d_ec0f81d51eb244a0840cded6b4430b02mv2.webp"),
      m("a16b6d_1097efe4bb53439f878da6aab0f77715mv2.webp"),
    ],
    summary:
      "Resonance and vibration tuned to your body’s own rhythms — breath, heartbeat and pulse — to find and release tension.",
    benefits: ["Finds and releases tension", "Attuned to your bio-rhythms", "For one or two people"],
    prices: [
      { amount: "800.000 IDR", note: "1 person · 60 min" },
      { amount: "1.000.000 IDR", note: "2 people · 60 min" },
    ],
    priceLine: "From 800.000 IDR · 60 min",
  },
  {
    slug: "breathwork",
    title: "Breathwork",
    category: "energy",
    card: m("Breathwork.webp"),
    images: [m("a16b6d_2d313d788843443083adfde52a0556famv2.webp")],
    summary:
      "A guided pranayama sequence — Kapalabhati, Bhastrika, alkaline and lymphatic breathing — that detoxes and shifts the mind into calm.",
    benefits: ["Supports immunity and detox", "Encourages cell regeneration", "Deep relaxation and clarity"],
    prices: groupPricing,
    priceLine: "From 500.000 IDR",
  },
  {
    slug: "hypnotherapy",
    title: "Hypnotherapy",
    category: "energy",
    card: m("HYPNOTHERAPY_edited.webp"),
    images: [m("a16b6d_caecfc941c42439dad45ea1d81b874a2mv2.webp")],
    summary:
      "Guided relaxation and focused attention reach the subconscious mind to encourage positive change.",
    benefits: ["Eases stress and anxiety", "Helps with phobias and sleep", "Supports breaking habits"],
    prices: [{ amount: "1.000.000 IDR", note: "Per session · 60 min" }],
    priceLine: "1.000.000 IDR · 60 min",
  },
  {
    slug: "guidancecardreading",
    title: "Guidance Card Reading",
    category: "readings",
    card: m("Guidance-Card-Reading.webp"),
    images: [m("Guidance-Card-Reading.webp")],
    summary:
      "A 78-card deck of symbols — the language of the soul — reveals hidden truths so you can shape your future.",
    benefits: ["Insight into choices and patterns", "Clarity on what lies ahead", "Empowering guidance"],
    prices: [{ amount: "500.000 IDR", note: "45 min" }],
    priceLine: "500.000 IDR · 45 min",
  },
  {
    slug: "vedicastrology",
    title: "Vedic Astrology (Jyotisha)",
    tileTitle: "Vedic Astrology",
    category: "readings",
    card: m("Vedic-transformed.webp"),
    images: [m("vedic-1.webp")],
    summary:
      "A reading of your Vedic chart for clarity on past, present and future — with Vedic remedies and a full PDF report.",
    benefits: [
      "Family, love and marriage",
      "Education, career and finances",
      "Children and health",
      "Spiritual path and destiny",
    ],
    prices: [{ amount: "1.200.000 IDR", note: "60 min" }],
    priceLine: "1.200.000 IDR · 60 min",
  },
  {
    slug: "palm-reading",
    title: "Palm Reading",
    category: "readings",
    card: m("Palm-Reading_edited.webp"),
    images: [m("Palm-Reading.webp")],
    summary:
      "An intuitive, spiritual reading of your personality and behaviour, with insight into likely future events.",
    benefits: ["Greater self-awareness", "Spiritual clarity", "Guidance for your life path"],
    prices: [{ amount: "500.000 IDR", note: "45 min" }],
    priceLine: "500.000 IDR · 45 min",
  },
  {
    slug: "deep-emotion-release",
    title: "Deep Emotion Release",
    category: "energy",
    card: m("Deep-Emotion-Release2_edited.webp"),
    images: [m("a16b6d_b8dd63cad8204c0a906621325d3b047dmv2.webp")],
    summary:
      "Sound meditation, Pranic/Nidra healing and Deksha energy transmission to balance emotions and awaken dormant energy.",
    benefits: ["Balances emotions", "Clears negativity", "Cultivates inner peace"],
    prices: [{ amount: "700.000 IDR", note: "Per session · 60 min" }],
    priceLine: "700.000 IDR · 60 min",
  },
  {
    slug: "intuitive-touch",
    title: "Intuitive Touch",
    category: "energy",
    card: m("Intuitive-Touch_edited-1.webp"),
    images: [m("Intuitive-Touch_edited-2.webp")],
    summary:
      "A gentle head massage pinpoints imbalances in your energy flow, followed by a foot massage on points linked to the organs.",
    benefits: ["Detects energy imbalances", "Releases blockages", "Restores harmony"],
    prices: [{ amount: "700.000 IDR", note: "Per session · 60 min" }],
    priceLine: "700.000 IDR · 60 min",
  },
  {
    slug: "therapeutic-thai-massage",
    title: "Therapeutic Thai Massage",
    tileTitle: "Thai Massage",
    category: "bodywork",
    card: m("Yoga-Thai-Massage_edited_edited.webp"),
    images: [m("a16b6d_bba5297c613e41aba5c21b14d1e3aa37mv2.webp")],
    summary: "An oil-free massage on a floor mat, combining acupressure with targeted stretching.",
    benefits: ["Releases stiff muscles and joints", "Improves flexibility", "Deep relaxation"],
    prices: [{ amount: "600.000 IDR", note: "Per session · 60 min" }],
    priceLine: "600.000 IDR · 60 min",
  },
  {
    slug: "silver-age-yoga",
    title: "Silver Age Yoga",
    category: "yoga",
    card: m("Silver-Age-Yoga_edited.webp"),
    images: [m("a16b6d_e5e00ab52d89432b811cc9538e4b4998mv2.webp")],
    summary:
      "Yoga for seniors, built on geriatric science and adapted to every level from beginner to advanced.",
    benefits: ["Safe for every ability", "Addresses age-related challenges", "Connects body, mind and spirit"],
    prices: [{ amount: "500.000 IDR", note: "Per session · 45 min" }],
    priceLine: "500.000 IDR · 45 min",
    video: { type: "youtube", id: "6ZaT-UP0-zM" },
  },
  {
    slug: "hatha-yoga-private",
    title: "Hatha Yoga Private & Group Classes",
    tileTitle: "Hatha Yoga",
    category: "yoga",
    card: m("Hatha-Yoga.webp"),
    cardFocus: "center 25%",
    images: [m("a16b6d_9451ae16313843079970af48ebfaf7c6mv2.webp")],
    summary:
      "We talk through your experience and any discomfort, then flow through a tailored sequence to stimulate, release, realign or strengthen.",
    benefits: ["Tailored to your level", "Private or group", "Realign and strengthen"],
    prices: groupPricing,
    priceLine: "From 500.000 IDR",
  },
  {
    slug: "pranic-healing-for-pets",
    title: "Pranic Healing for Pets",
    subtitle: "For the ones who love us unconditionally",
    category: "energy",
    card: m("PRANIC-HEALING-FOR-PETS.webp"),
    cardFocus: "center 70%",
    images: [m("PRANIC-HEALING-FOR-PETS.webp")],
    summary:
      "Gentle, no-touch energy healing that cleanses, balances and energises your pet’s aura and energy centres.",
    benefits: [
      "Stress, anxiety or fear",
      "Recovery after illness or surgery",
      "Behaviour changes and low energy",
      "Age-related discomfort",
    ],
    prices: [{ amount: "400.000 IDR", note: "Per session" }],
    priceLine: "400.000 IDR · session",
  },
  {
    slug: "yoga-online-class",
    title: "Yoga Online Class",
    subtitle: "Traditional Hatha Yoga",
    category: "online",
    card: m("Radiantly20Alive202020-9310_edited_edi.webp"),
    images: [m("Radiantly2520Alive25202020-9310_edited_edited.webp")],
    summary:
      "A live Hatha class rooted in ancient Indian lineages — Vinyasa and held poses with pranayama and a little mantra.",
    benefits: ["Asana, pranayama and mantra", "An intelligent, balanced sequence", "Join from anywhere"],
    prices: [
      { amount: "500.000 IDR", note: "First student, per session" },
      { amount: "+100.000 IDR", note: "Each extra student, up to 5" },
    ],
    priceLine: "From 500.000 IDR · session",
  },
  {
    slug: "online-pranic-healing",
    title: "Pranic Distant Healing",
    subtitle: "A gentle trauma release",
    category: "online",
    card: m("pranic-distant-healing.webp"),
    cardFocus: "70% center",
    images: [m("pranic-distant-healing.webp")],
    summary:
      "Pranic Healing wherever you are, over a WhatsApp video call. We assess your energy and clear the imbalances we find.",
    benefits: ["Trauma clearing", "Headaches and digestive discomfort", "Stress and low immunity"],
    prices: [{ amount: "400.000 IDR", note: "Per session · WhatsApp video call" }],
    priceLine: "400.000 IDR · session",
  },
];

export const categories: { id: ServiceCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "energy", label: "Energy healing" },
  { id: "bodywork", label: "Massage & bodywork" },
  { id: "readings", label: "Readings" },
  { id: "yoga", label: "Yoga" },
];

export const studioServices = services.filter((s) => s.category !== "online");
export const onlineServices = services.filter((s) => s.category === "online");
export const serviceBySlug = new Map(services.map((s) => [s.slug, s]));
