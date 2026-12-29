// Continuação dos projetos + texto do About.
const L = list => list.map(n => "L:" + n);

PROJECTS.push(
  {
    slug: "xpeng", title: "XPeng P7i", client: "XPeng", year: "2026",
    scope: "Creative Direction · AI Visualization", role: "Creative Direction · AI Visualization",
    cover: url("L:ff23dcd4-aa41-4503-b10c-d9649c64db2a/xpeng-cover-driver.png"),
    intro: "Circuit Noir — an independent concept reframing the XPeng P7i as a space for presence, not performance.",
    text: [
      ["Overview", "Circuit Noir reframes the XPeng P7i as a space for presence, not performance. A restrained visual language — deep gloss black, precise silver geometry, a ghost pattern revealed only by light — mirrors the quiet intensity of real moments."],
      ["The Challenge", "The project started in blueprint form, focusing on precision, proportion and restraint. Every element was intentional — nothing ornamental."],
      ["The Solution", "The livery was developed as graphic architecture: a controlled silver geometry, a subtle tension line connecting the rear, a thin rocker pinstripe, and a gloss-over-gloss ghost hood pattern revealed only under light. Material studies followed — deep gloss black was chosen as a reflective canvas, allowing light and environment to become part of the design. From there, the rendering phase pursued hyper-realism with restraint, with physically accurate surfaces, controlled reflections and cinematic lighting ensuring the car felt real, not exaggerated. The final evolution integrated human presence: real emotional contexts — mornings, rain, silence, conversations — where technology remains present, but never intrusive."]
    ],
    media: media(["01-C0MK-4Ca", "02-Cg9RaxCm", "03-WA-7hhpw", "04-CkWRqmKM", "05-D5A1eGz0", "06-C29JXvaZ", "07-BQMtVfc3", "08-DY1euXUh",
      "09-bFHwnnNA", "10-Dz5KNYI-", "11-X7zsVLO2", "12-DswwL-55", "13-CCjgTA3G", "14-CQAJVj-C", "15-DKbkq13S", "16-Dwcmp_ML"].map(n => full(`/assets/xpeng-${n}.webp`)))
  },
  {
    slug: "urbio", title: "URBIO", client: "URBIO", year: "2026",
    scope: "Creative Direction · AI Visualization", role: "Creative Direction · AI Visualization",
    cover: url("L:e8d5a8ef-f4bb-4b43-9469-b40d6fd47e53/urbio-03.webp"),
    intro: "An urban compact electric SUV designed with a strong focus on simplicity, functionality and urban context.",
    text: [
      ["Overview", "URBIO is an urban compact electric SUV that started with a simple question: what would an accessible city EV look like if it borrowed its design language from sneaker culture and urban gear? The project explores two visual identities — a Black Edition focused on restraint and subtle material contrast, and a Safety Orange Edition where industrial orange becomes a functional signal inspired by urban infrastructure."],
      ["The Challenge", "Beyond the vehicle itself, the challenge was to develop the project as a visual storytelling exercise — combining transportation design thinking, CMF exploration, automotive photography direction and AI-assisted visualization workflows into one cohesive narrative."],
      ["The Solution", "All scenes were imagined within the urban fabric of São Paulo, integrating street culture, graffiti and brutalist architecture to shape the narrative around the vehicle. The exploration is part of an ongoing interest in how new visualization tools can accelerate concept development and storytelling in automotive design."]
    ],
    media: media(L(["9429a4d7-d3ed-4b42-8807-054e76626793/urbio-01", "90e4495d-1785-4f40-a419-b18471651ec5/urbio-02", "e8d5a8ef-f4bb-4b43-9469-b40d6fd47e53/urbio-03",
      "325b1b40-ebb6-43ef-85dd-74f2fa7e3b2b/urbio-04", "52d330b4-9d4e-4f81-a1ce-54fc0c41db60/urbio-05", "3afc040e-4617-4363-b21b-a2a4ffe8977f/urbio-06",
      "fbddb958-e7b0-4edd-8fa8-7c6936971cf7/urbio-07", "3ddab714-06ec-405e-b45b-1443a358b03d/urbio-08", "8c978075-57ff-4196-bc15-0c93c9b6c537/urbio-09"]).map(n => full(n + ".webp")))
  },
  {
    slug: "noku", title: "NOKÚ", client: "NOKÚ", year: "2026",
    scope: "Brand Identity · Packaging · Art Direction", role: "Creative Director, Brand Designer, Packaging Designer, AI Visual Director",
    cover: url("L:87fc0a42-aa82-4e57-b802-2d4a4a618c63/noku-cover-pop.png"), pos: "center 30%",
    intro: "A zero-sugar fruit drink made to be taken every day.",
    text: [["Overview", "NOKÚ is a concept brand for a zero-sugar, real-fruit drink in a 350 ml glass bottle. It is made for Gen Z, the people who train in the morning and hang out in the afternoon. It’s an alcohol-free daytime drink for after the gym, yoga or pilates, and for the friends who show up afterwards."]],
    media: media([full("L:667a923f-add6-424d-8087-012c1d687591/noku-01.webp"),
      ...L(["a312574f-c928-4e61-a925-865df9821de2/noku-20.png", "95cacfcf-8917-4c07-a952-863eda43ad62/noku-21.png", "0627076c-4e57-4943-a651-1b31716059e2/noku-22.png",
        "847f092f-9bbd-4d7f-b725-6b319f420e41/noku-23.png", "47810af5-2990-4343-8e0c-ca972779cf40/noku-03.webp", "e10d6ca8-6ea3-4997-92bb-b3c7a60038a9/noku-04.webp",
        "7969a4ad-6960-4a58-ae7b-52bc80cd34f8/noku-05.webp", "34a3d750-a374-4c27-9d6a-6a5858cfc89b/noku-06.webp"]).map(quarter),
      ...L(["0c3ff0e9-811d-4e8b-871a-e07b6a6d6706/noku-10.webp", "cee5ae08-5ddc-49df-b274-2a0573ed1261/noku-11.webp", "d6571690-a510-4576-813a-0657ab80c20e/noku-12.webp",
        "0753f5d5-6c6d-4e32-958d-f4335697a29d/noku-13.webp", "90ed5682-fdbf-4ebb-a540-012a7bbe58c6/noku-14.webp", "d770b6e5-c31a-4cc0-9201-3b87d67d960d/noku-15.webp",
        "db292938-f1a0-486b-8ce0-81bb1a19b2d2/noku-16.png", "28322526-3585-409b-a1ec-5323e4c85160/noku-17.png", "dffff6ce-4e77-4aa2-87ca-50981408f7c9/noku-18.png",
        "718fd012-c668-4d92-bc8f-26d1fe5a9462/noku-19.png"]).map(full)])
  },
  {
    slug: "macbook-neo", title: "MacBook Neo", client: "Independent Concept", year: "2026",
    scope: "Campaign · Art Direction · AI Visual Direction", role: "Creative Director, Art Director, Copywriter, AI Visual Director",
    cover: url("L:d3a59536-769d-4354-b7b5-c7be6e44b7e2/macbook-neo-cover-blush.png"), loop: url("L:6c0b1d01-70a9-48b8-b172-ddf52c3aa0b6/macbook-neo-film.mp4"),
    intro: "A Mac for Every Story.",
    text: [
      ["Overview", "An independent campaign concept exploring four colors, four characters, and the worlds they create."],
      ["", "A Mac for Every Story turns the four MacBook Neo colors into four distinct worlds. Blush becomes an intimate birthday scene. Citrus sets the stage for a departure. Indigo opens onto the ocean. Silver belongs to a writer finishing his latest story."],
      ["Approach", "Each world shares its palette with the product, connecting character, wardrobe, architecture, and objects through color. Everyday gestures carry the narrative, with moments of unexpected wonder: a whale surfaces behind a woman absorbed in her screen; a writer’s final page folds into a bird and takes flight."],
      ["", "Developed through AI-assisted image and video production, the project combines a campaign film with a twelve-image photographic series. Consistent characters, tactile materials, restrained performances, and deliberate framing give the separate stories a shared visual language."]
    ],
    note: "An independent portfolio project, not commissioned by or affiliated with Apple.",
    media: media([full("L:6c0b1d01-70a9-48b8-b172-ddf52c3aa0b6/macbook-neo-film.mp4"),
      ...L(["d8c456b3-7ce2-421e-ae0e-1f12716228e2/macbook-neo-01.png", "b081b238-de3c-47d3-beeb-a8de0cbfa9c6/macbook-neo-02.png", "c57d239a-519f-44c2-aeeb-4e37f01bd7d4/macbook-neo-03.png",
        "c2b7bbb9-e888-4a88-9cb7-fd2149b550a2/macbook-neo-04.webp", "6c2d703e-0acd-49bf-9f9c-fe33bb057c68/macbook-neo-05.webp", "c2e3da24-8337-4c86-8909-24e8fe529d94/macbook-neo-06.webp",
        "232a2b06-8539-40ca-b493-736aaf764248/macbook-neo-07.webp", "7800b0dc-4671-4412-a141-a9fb55e72d08/macbook-neo-08.webp", "dc750c7e-e0ef-46fd-9ce3-81a1f705ef59/macbook-neo-09.webp"]).map(full)])
  },
  {
    slug: "versace-eros", title: "Versace Eros", client: "Local Client", year: "2026",
    scope: "Creative Direction · Art Direction · AI Visual Direction", role: "Creative Direction, Art Direction, AI Visual Direction",
    cover: url("L:b534ce65-be54-4660-a572-a5d9e6755c2c/versace-cover.png"), pos: "center 25%",
    intro: "A fragrance campaign created for a local client, using AI-assisted visual production.",
    text: [
      ["Overview", "This project was created for a local client looking for visual content featuring Versace Eros. Starting with product references, I developed a series of AI-generated images focused on the bottle’s teal glass, gold details, and Medusa relief."],
      ["Approach", "The visual direction uses deep shadows and controlled reflections to bring the product into different settings while maintaining a consistent look across the series. Selected images were also considered for short-form product video."]
    ],
    note: "Created independently for a local client. This is not an official Versace campaign.",
    media: media(L(["0792e20a-8018-483e-98bb-157ad490bad6/versace-01.webp", "a5201b98-5e97-4cfd-a6e5-cb6aad4ef41a/versace-02.png", "7a1d6738-709c-4cbe-bb21-a2fd04db6d62/versace-03.webp",
      "041aaac2-6cc9-4204-b20c-3a99b3f0d3e2/versace-04.webp", "f1a59225-969a-4c6e-b71c-897dc64a7178/versace-05.webp", "7b3f146c-0312-45c6-a427-f87f022193b4/versace-06.webp",
      "28283acb-6786-4494-a4bd-c1475075b253/versace-07.webp", "afab8196-c08f-450e-9493-fe8526a28e94/versace-08.webp", "38877e85-7ed6-4a91-98b6-b52c089602db/versace-09.png",
      "4f8d9c6f-8961-463a-99c1-4e91898af1f2/versace-10.png", "3d397169-ded7-467a-8a29-7470c4c8c862/versace-11.png", "59400447-fd49-4eb3-8f74-3da194fcfa11/versace-12.png",
      "b8cce750-b435-405c-b33f-566e6b553923/versace-13.png"]).map(full))
  },
  {
    slug: "citroen-ec4", title: "Citroën ë-C4", client: "Spec commercial", year: "2026",
    scope: "Spec commercial · 45 s · AI-generated film", role: "Creative and art direction, AI production, edit",
    cover: "media/citroen/citroen-13.webp", loop: "media/citroen/citroen-film.mp4",
    intro: "The City at Another Pace. Spec commercial · 45 s · AI-generated film.",
    text: [
      ["", "The City at Another Pace. A couple drives through a Brazilian city from sunset to night. Nothing was shot. Every frame was generated with AI, but the film was planned like a live-action production."],
      ["", "The light tells the story. Golden hour on a bridge, blue hour in the rain and a tunnel, then night on a rooftop. Each frame was written for real cameras and film stock: ARRI Alexa 35, IMAX 65mm, Kodak Vision3."],
      ["", "The process went from reference sheets for the car, the cast and the locations, to empty plates, compositing, one camera move per clip, and an edit cut to the beat."],
      ["", "Tools: Magnific, Claude, Suno, CapCut."]
    ],
    note: "Spec work, not affiliated with Citroën.",
    media: media([full("media/citroen/citroen-film.mp4"),
      full("media/citroen/citroen-01.webp"), "media/citroen/citroen-02.webp", "media/citroen/citroen-03.webp",
      "media/citroen/citroen-04.webp", "media/citroen/citroen-05.webp", "media/citroen/citroen-06.webp", "media/citroen/citroen-07.webp",
      "media/citroen/citroen-08.webp", "media/citroen/citroen-09.webp", full("media/citroen/citroen-10.webp"),
      "media/citroen/citroen-11.webp", "media/citroen/citroen-12.webp", full("media/citroen/citroen-13.webp"),
      "media/citroen/citroen-14.webp", "media/citroen/citroen-15.webp", full("media/citroen/citroen-16.webp"),
      "media/citroen/citroen-17.webp", "media/citroen/citroen-18.webp", full("media/citroen/citroen-19.webp"), full("media/citroen/citroen-20.webp")])
  }
);

const ABOUT = {
  lead: "Creative director & brand designer. Ten years turning complex ideas into brands people feel.",
  paragraphs: [
    "I'm a creative brand designer with 10+ years of hands-on craft across brand identity, campaigns, editorial, and presentation design, spanning both digital and print.",
    "For the past few years at Eve Air Mobility — an NYSE-listed Embraer spin-off — I've designed brand work end-to-end in a fast-scaling company, turning complex, data-heavy technical material into infographics, data visualizations, and visual narratives that land for both technical audiences (engineers, regulators) and non-technical ones (investors, press, public).",
    "Earlier, at Embraer, I led global creative for aircraft programs across 20+ markets.",
    "I work fluently in Figma and the full Adobe Creative Suite, build reusable brand systems that scale without losing craft, and bring generative AI into my process daily to widen exploration and speed production while keeping taste and final decisions human-led.",
    "Native Portuguese speaker, fully fluent in English — writing and presenting brand work in both languages."
  ],
  experience: [
    ["Eve Air Mobility", "Creative Leader | Brand and Product", "2021—Present"],
    ["Embraer", "Creative Director | Commercial Aviation", "2018—2021"]
  ],
  email: "thigil.riboura@gmail.com",
  linkedin: "https://www.linkedin.com/in/thiagoriboura/"
};

// Citroën em primeiro na home
PROJECTS.unshift(...PROJECTS.splice(PROJECTS.findIndex(p => p.slug === "citroen-ec4"), 1));

PROJECTS.unshift({
  slug: "bad-generations", title: "BAD GENERATIONS", client: "Human Academy", year: "2026",
  scope: "Mockumentary · AI filmmaking", role: "Creative Direction · AI Production · Editing",
  cover: "media/bad-generations/milo-cover.webp", loop: "media/bad-generations/hover-characters.mp4",
  intro: "A four-part mockumentary series about rejected AI characters.",
  text: [
    ["", "BAD GENERATIONS is a four-episode mockumentary series about AI-generated characters who get one last interview before they are deleted. The four episodes introduce Michael, Milo, Sarah and Oliver. Michael was made for a bank campaign until someone noticed his extra finger. Milo was cast in a children's film, but his appearance keeps changing between scenes. Sarah is overlooked for a campaign because of a small visual difference. Oliver, a dog created to be the perfect good boy, finds an unexpected chance to go home."],
    ["", "The series borrows the language of an intimate documentary. An interviewer stays off camera, a sound technician adjusts a microphone, and small pauses give the characters room to think. The awkwardness is funny at first. Then it starts to feel like a goodbye."],
    ["", "The production had to keep each character recognizable while making specific errors visible on cue. Michael's six-fingered hand needed to hold up in close-up. Milo's nose, teeth, and fur change across versions while the rest of his design stays familiar."],
    ["", "The process began with the story, dialogue, and scripts, then moved into character sheets, location design, and storyboarding. Keyframes developed with Google Gemini guided the performances in Google Flow. In post-production, I shaped the interviews through editing, music, and the final visual and sound treatment."]
  ],
  media: media([
    { ...full("https://player.vimeo.com/video/1253267184"), embedTitle: "Episode 1 – Meet Michael" },
    "media/bad-generations/michael-interview.webp", "media/bad-generations/michael-hand.webp",
    { ...full("https://player.vimeo.com/video/1255455345"), embedTitle: "Episode 2 – Meet Milo" },
    "media/bad-generations/milo-cover.webp", "media/bad-generations/milo-variant.webp",
    { ...full("https://player.vimeo.com/video/1257046989"), embedTitle: "Episode 3 – Meet Sarah" },
    "media/bad-generations/sarah-interview.webp", "media/bad-generations/sarah-eye.webp",
    { ...full("https://player.vimeo.com/video/1257570151"), embedTitle: "Episode 4 – Meet Oliver" },
    "media/bad-generations/oliver-interview.webp", "media/bad-generations/oliver-tails.webp"
  ])
});

PROJECTS.splice(1, 0, {
  slug: "casio-daft-punk", title: "CASIO × DAFT PUNK", client: "Spec collaboration", year: "2026",
  scope: "Product Concept · Art Direction · Short Film", role: "Creative Direction · Product Design · AI Filmmaking · Editing",
  cover: "media/casio-daft-punk/cover.webp", loop: "media/casio-daft-punk/hover.mp4",
  intro: "TIME HAS A BEAT. A fictional digital watch reimagined as an instrument for making music.",
  text: [
    ["", "TIME HAS A BEAT imagines a collaboration between Casio and Daft Punk. The BEAT-01 is a fictional digital watch built around a simple idea: what if you could play time? The familiar LCD becomes a tempo display, and four physical buttons turn the watch into a pocket sequencer."],
    ["", "The film stages an electronic performance inside the world of the watch. Circuit boards become industrial sets, and close-ups of gloved hands connect the instruments to the hardware. The final wide shot brings the gold and silver editions together."],
    ["", "Gold takes the synths and the low end. Silver handles percussion and digital sequences. Amber and ice-blue lighting carry those roles from the performance to the two finishes of the watch."],
    ["", "The project began with the BEAT-01 design and a visual storyboard. Product and character references guided the AI-generated shots, from the instrument details to the watch close-ups. The final edit cuts between the performance and the hardware in time with the music."]
  ],
  note: "Independent concept for a fictional collaboration.",
  media: media([
    { ...full("https://player.vimeo.com/video/1253070218"), embedTitle: "TIME HAS A BEAT – Full Film" },
    full("media/casio-daft-punk/lcd-stage.webp"),
    "media/casio-daft-punk/glass-stage.webp",
    "media/casio-daft-punk/equalizer-stage.webp",
    full("media/casio-daft-punk/core-stage.webp"),
    full("media/casio-daft-punk/sequencer-detail.webp"),
    full("media/casio-daft-punk/packshot.webp"),
    full("media/casio-daft-punk/encore.webp")
  ])
});

// Projetos escondidos do site (os dados continuam aqui). Para mostrar de novo, tire o slug da lista.
const HIDDEN = ["eve", "urbio"];
for (let i = PROJECTS.length - 1; i >= 0; i--) if (HIDDEN.includes(PROJECTS[i].slug)) PROJECTS.splice(i, 1);
