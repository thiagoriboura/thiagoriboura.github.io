// Conteúdo do portfólio. Edite aqui textos, ordem e mídias (continua em data2.js).
// As mídias antigas ficam em media/lovable/. Projetos novos: use caminhos "media/<projeto>/arquivo".
// caminhos começando com "media/" ou "http" são usados como estão (arquivos seus ou links externos)
const url = p => /^(media\/|https?:)/.test(p) ? p : "media/lovable/" + p.split("/").pop();
const media = list => list.map(m => {
  const o = typeof m === "string" ? { src: m } : m;
  return { ...o, src: url(o.src), video: o.src.endsWith(".mp4") };
});
const full = src => ({ src, full: true });
const quarter = src => ({ src, quarter: true });

const PROJECTS = [
  {
    slug: "eve", title: "Eve Air Mobility", client: "Eve Air Mobility", year: "2023—2026",
    scope: "Brand Identity · Design System · Data Visualization", role: "Brand Manager & Creative Director",
    cover: url("/assets/brand-screen-CZPZ5U8h.png"), loop: url("/assets/colors-Dy-UsyGC.mp4"),
    intro: "Building the global brand of an Embraer-backed eVTOL company shaping the future of urban air mobility.",
    text: [
      ["Overview", "Eve Air Mobility, founded by Embraer, is dedicated to accelerating the Urban Air Mobility ecosystem. As Brand Manager and Creative Director, I led the brand strategy, visual identity system, and creative direction from pre-launch through public listing and commercial partnerships — across digital, print, product and global events."],
      ["The Challenge", "Positioning a category that did not yet exist. Eve had to feel credible to aerospace engineers, investors and regulators, while remaining warm, human and aspirational to the cities and passengers it will serve. The identity needed one coherent language across brazilian, american and european teams, agencies and production partners."],
      ["The Solution", "We built a complete brand system: positioning platform, color and typography architecture, iconography, illustration style, photographic direction and a modular layout grid. The system scaled into investor communications, product launches, merchandising and stand design at Uber Elevate Summit, Paris Air Show and NBAA — supported by AI-enhanced creative workflows that accelerated production without diluting craft."]
    ],
    media: media([full("/assets/brand-screen-CZPZ5U8h.png"), "/assets/positioning-2-V_u9dkUP.png", "/assets/positioning-1-Dm86IUSY.png",
      full("/assets/colors-Dy-UsyGC.mp4"), full("/assets/typography-BtjKEwXd.mp4"), full("/assets/layout-p3bG8k6q.mp4"),
      "/assets/merch-cup-ecobag-BE4VuJKT.jpg", "/assets/merch-bottle-jacket-DPQPbP5C.jpg", full("/assets/social-feed-BnLcRgzA.jpg"),
      full("/assets/overview-Co_55OgX.jpg"), "/assets/ui-B1bi9Eqo.png", "/assets/icons-G08es32y.png", full("/assets/illustrations-AiJXRaFF.jpg")])
  },
  {
    slug: "apodo", title: "Apodo", client: "Apodo Blends", year: "2024",
    scope: "Brand Identity · Campaign · Art Direction", role: "Creative Director, Brand Designer, Packaging Designer, AI Visual Director",
    cover: url("/assets/cooler-beach-DMMWC2ME.webp"), loop: url("/assets/cooler-lift-DpHb76o3.mp4"),
    intro: "Açaí, Amazonian roots, and sport-wellness energy reimagined for a new generation.",
    text: [
      ["Overview", "APODO is a rebranding project for an açaí and fruit-blend beverage, designed to connect with Gen Z and the wellness audience while preserving the brand's original essence."],
      ["The Challenge", "The challenge was to modernize APODO without losing its core: açaí, tropical flavor, natural energy, vibrant color, and Amazonian and South American cultural references."],
      ["The Solution", "The solution builds an açaí-first visual system with bold purple packaging, expressive fruit illustrations, preserved flavor names, realistic product mockups, shelf tests, and lifestyle image direction. The result is a richer, more ownable brand world designed for packaging, product photography, social content, retail presence, and Behance storytelling."]
    ],
    media: media([full("/assets/lineup-studio-DrrQwhZg.webp"), full("/assets/lineup-park-Ccuuf8_7.png"), "/assets/bananafuse-court-CtnmYE24.png",
      "/assets/pineapplefit-beach-pubzYWqi.png", "/assets/mellonpower-bike-t-tTXWXs.webp", "/assets/mangobeauty-track-CSz1epm9.webp",
      "/assets/mangobeauty-stairs-BR_GV2AP.webp", "/assets/cooler-friends-BuVrnRGp.webp", full("/assets/cooler-lift-DpHb76o3.mp4"), full("/assets/cooler-beach-DMMWC2ME.webp")])
  },
  {
    slug: "swile", title: "Swile", client: "Swile", year: "2024",
    scope: "Brand Design · Visual Systems", role: "Creative Director · Art Director",
    cover: url("L:ef05cbc3-90af-422b-a853-c86790f89e86/swile-cover-cafe.png"),
    intro: "Art direction and photoshoot for the launch campaign of Swile's flexible benefits card.",
    text: [
      ["Overview", "I led the art direction and photoshoot for the launch campaign of Swile's flexible benefits card. The goal was to humanize a corporate category — meal, gift, and mobility benefits — and show it living inside real, warm, everyday Brazilian moments rather than flat product shots."],
      ["The Challenge", "The benefits category is saturated with cold, transactional imagery: cards on counters, receipts, generic office settings. The challenge was to build a premium lifestyle visual system that still communicated the product clearly, while feeling cinematic, contemporary, and genuinely Brazilian — without slipping into stock-photo clichés."],
      ["The Solution", "I developed a cinematic, golden-hour visual language built on warm earth tones, candid interaction, and natural light. The photoshoot series follows real moments — café tables, urban crossings, bus windows, quiet evenings — where the card is present but the human exchange comes first. The AI-assisted production allowed rapid exploration of moodboards, casting, and framing before the final shoot, blending direction craft with generative workflows."]
    ],
    media: media([full("L:0f3bf481-9d16-47c7-b8f6-6675a047764b/swile-01.webp"), "L:1f625703-141a-47f6-8351-20f8031b094b/swile-02.webp",
      "L:5318d96e-fc4d-4750-8649-4290bfcea1b0/swile-03.webp", full("L:c73078a2-eb81-4e13-bf53-a68474a8465a/swile-04.webp"),
      "L:8f822085-b5a6-4f56-9ea7-7d902632f72c/swile-05.webp", "L:3851c655-582f-4f45-a488-b3ed656262b2/swile-06.webp",
      full("L:e7d0ec11-8b8c-4cb9-a07e-4672985bcc5c/swile-07.png"), "L:2f2284a7-4ea2-4d84-a0aa-6b2b1fba5c85/swile-08.png", full("L:6abb1064-5263-4568-b2d5-1f437b02bc61/swile-09.png")])
  },
  {
    slug: "crocs", title: "Crocs", client: "Crocs", year: "2025",
    scope: "Concept Design · Product Direction", role: "Creative Director",
    cover: url("L:0a37fef5-c089-4b5d-a209-b41de318fac7/crocs-cover-red-sofa.png"), loop: url("L:ef066dee-136d-40b6-9c4c-a28a39648da9/crocs-video.mp4"),
    intro: "Campaign and brand content for a global footwear icon built on self-expression, comfort and bold color.",
    text: [
      ["Overview", "Creative direction for Crocs across campaign, social and retail touchpoints, translating the brand's playful attitude into a consistent visual language for the local market."],
      ["The Challenge", "Keep Crocs' global irreverence intact while making the campaign feel native to the audience across different formats and media."],
      ["The Solution", "A modular art direction system built around bold color blocking, product-first compositions and a flexible typographic layer, scaling from social assets to in-store activations without losing the brand's energy."]
    ],
    media: media([full("L:ef066dee-136d-40b6-9c4c-a28a39648da9/crocs-video.mp4"), full("/assets/crocs-01-DNDy3RJb.png"), full("/assets/crocs-02-CWRCIID8.png"),
      full("/assets/crocs-03-DbmGhvTY.png"), full("/assets/crocs-04-CIG_LNwD.webp"), full("/assets/crocs-05-OFkOKxn6.webp"), full("/assets/crocs-06-DM2cXQh5.webp")])
  }
];
