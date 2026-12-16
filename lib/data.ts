// Portfolio content: sections, projects and services.
export type Section = { id: string; name: string; blurb: string; cover: string };
export type Project = { id: string; section: string; title: string; summary: string; facts: [string, string][]; images: [string, string][]; portrait?: boolean };

export const site = {
  "name": "Julian Masciarelli",
  "role": "3D artist",
  "location": "Guadalajara, Mexico",
  "email": "julianmv2003@gmail.com",
  "artstation": "https://www.artstation.com/julianmasciarelli8"
};

export const sections: Section[] = [
  {
    "id": "environments",
    "name": "Environments",
    "blurb": "Stylized interiors, buildings and street props, built prop by prop.",
    "cover": "bar_wide.jpg"
  },
  {
    "id": "hard-surface",
    "name": "Hard-surface",
    "blurb": "Cars, aircraft, weapons and machines, modeled with clean topology.",
    "cover": "f1_side.jpg"
  },
  {
    "id": "characters",
    "name": "Characters",
    "blurb": "Stylized characters sculpted in ZBrush, then retopologized and textured.",
    "cover": "char_face.jpg"
  },
  {
    "id": "product",
    "name": "Product",
    "blurb": "Printable products and interior renders.",
    "cover": "planter-cover.jpg"
  }
];

export const projects: Project[] = [
  {
    "id": "f1",
    "section": "hard-surface",
    "title": "Formula 1 Concept Car",
    "summary": "A full open-wheel race car modeled from scratch: monocoque, front and rear wings, suspension, sidepods and wheels. Shown textured, in clay and in wireframe.",
    "facts": [
      [
        "Type",
        "Vehicle"
      ],
      [
        "Views",
        "Textured, clay, wireframe"
      ]
    ],
    "images": [
      [
        "f1_hero.jpg",
        "Textured, three-quarter view"
      ],
      [
        "f1_side.jpg",
        "Side profile"
      ],
      [
        "f1_top.jpg",
        "Top view"
      ],
      [
        "f1_rear.jpg",
        "Rear view"
      ],
      [
        "f1_clay.jpg",
        "Clay, side"
      ],
      [
        "f1_clay_top.jpg",
        "Clay, top"
      ],
      [
        "f1_clay_front.jpg",
        "Clay, front"
      ],
      [
        "f1_clay_rear.jpg",
        "Clay, rear"
      ],
      [
        "f1_wire.jpg",
        "Wireframe"
      ],
      [
        "f1_wire_rear.jpg",
        "Wireframe, rear"
      ]
    ]
  },
  {
    "id": "razorwing",
    "section": "hard-surface",
    "title": "XS Razorwing",
    "summary": "A VTOL fighter jet with rotating engine pods, modeled and presented in an animated toon-shaded showcase.",
    "facts": [
      [
        "Type",
        "Aircraft"
      ],
      [
        "Output",
        "Animated showcase"
      ]
    ],
    "images": [
      [
        "jet2.jpg",
        "Toon-shaded showcase"
      ],
      [
        "razorwing.jpg",
        "Showcase frame"
      ],
      [
        "jet_clay.jpg",
        "Clay model"
      ],
      [
        "jet_clay2.jpg",
        "Clay, top"
      ]
    ]
  },
  {
    "id": "speed-racer",
    "section": "hard-surface",
    "title": "Speed Racer",
    "summary": "A sci-fi racing fighter with twin turbine nacelles, swept wings and panel-lined hull, modeled in Maya. Shown in clay, then parked in a hangar environment I built and lit in Houdini for the ship renders.",
    "facts": [
      [
        "Type",
        "Sci-fi ship + environment"
      ],
      [
        "Software",
        "Maya, Plasticity, Houdini"
      ],
      [
        "Render",
        "Karma"
      ]
    ],
    "images": [
      [
        "speedracer_hangar.jpg",
        "Hangar render, night lighting"
      ],
      [
        "speedracer_hangar2.jpg",
        "Hangar render, day lighting"
      ],
      [
        "speedracer_clay1.jpg",
        "Clay, front three-quarter"
      ],
      [
        "speedracer_clay2.jpg",
        "Clay, rear"
      ],
      [
        "speedracer_clay3.jpg",
        "Clay, top"
      ]
    ]
  },
  {
    "id": "sci-fi-pistol",
    "section": "hard-surface",
    "title": "Sci-fi Pistol",
    "summary": "A sci-fi pistol with a long barrel shroud, rail sight and textured grip panels. Modeled as solids in Plasticity and textured in Substance Painter.",
    "facts": [
      [
        "Type",
        "Hard-surface weapon"
      ],
      [
        "Software",
        "Plasticity, Substance Painter"
      ]
    ],
    "images": [
      [
        "pistol_1.jpg",
        "Final render, left side"
      ],
      [
        "pistol_2.jpg",
        "Three-quarter view"
      ],
      [
        "pistol_3.jpg",
        "Right side"
      ]
    ]
  },
  {
    "id": "soda-pistol",
    "section": "hard-surface",
    "title": "Soda Pistol",
    "summary": "A stylized pistol built around a soda can magazine, with a suppressor barrel and grip panels. Modeled and textured, then rendered with toon shading and outlines in several color moods and colorways.",
    "facts": [
      [
        "Type",
        "Stylized prop"
      ],
      [
        "Software",
        "Maya, Cinema 4D"
      ],
      [
        "Shading",
        "Toon, with outlines"
      ]
    ],
    "images": [
      [
        "soda_textured_toon1.jpg",
        "Final render"
      ],
      [
        "soda_textured_toon3.jpg",
        "Three-quarter view"
      ],
      [
        "soda_textured_toon2.jpg",
        "Side view"
      ],
      [
        "soda_textured_toon5.jpg",
        "Magenta mood"
      ],
      [
        "soda_textured_toon6.jpg",
        "Blue mood"
      ],
      [
        "soda_textured_toon8.jpg",
        "Teal mood"
      ],
      [
        "soda_textured_toon10.jpg",
        "Night mood"
      ],
      [
        "soda_toon1.jpg",
        "Colorway, steel and blue"
      ],
      [
        "soda_toon2.jpg",
        "Colorway, rust"
      ],
      [
        "soda_toon3.jpg",
        "Colorway, lime and navy"
      ]
    ]
  },
  {
    "id": "rifle",
    "section": "hard-surface",
    "title": "Hard-surface Rifle",
    "summary": "A stylized assault rifle with clean topology and UVs, built for a group game project.",
    "facts": [
      [
        "Type",
        "Weapon"
      ],
      [
        "Made for",
        "Group game project, Voxel School"
      ]
    ],
    "images": [
      [
        "rifle_shaded.jpg",
        "Shaded"
      ],
      [
        "rifle_wire.jpg",
        "Wireframe"
      ]
    ]
  },
  {
    "id": "revolver",
    "section": "hard-surface",
    "title": "Long-barrel Revolver",
    "summary": "A long-barrel revolver with a wooden grip, modeled and textured as a standalone prop.",
    "facts": [
      [
        "Type",
        "Weapon prop"
      ]
    ],
    "images": [
      [
        "revolver.jpg",
        "Final render"
      ]
    ]
  },
  {
    "id": "ship",
    "section": "hard-surface",
    "title": "Sci-fi Dropship",
    "summary": "A hard-surface spacecraft with panel detailing, landing struts and a yellow-and-white livery.",
    "facts": [
      [
        "Type",
        "Spacecraft"
      ],
      [
        "Made for",
        "Voxel School"
      ]
    ],
    "images": [
      [
        "ship.jpg",
        "Textured"
      ],
      [
        "ship_clay.jpg",
        "Clay"
      ]
    ]
  },
  {
    "id": "katana",
    "section": "hard-surface",
    "title": "Katana",
    "summary": "A worn katana with a chipped blade and wrapped grip.",
    "facts": [
      [
        "Type",
        "Weapon"
      ]
    ],
    "images": [
      [
        "katana.jpg",
        "Clay render"
      ]
    ]
  },
  {
    "id": "cuban-bar",
    "section": "environments",
    "title": "Cuban Bar",
    "summary": "A full stylized bar interior with dozens of hand-made props, from the cash register to every bottle on the shelves.",
    "facts": [
      [
        "Type",
        "Environment"
      ],
      [
        "Software",
        "3ds Max"
      ],
      [
        "Made for",
        "Voxel School, 2026"
      ]
    ],
    "images": [
      [
        "bar_wide.jpg",
        "Final render"
      ],
      [
        "bar_wide2.jpg",
        "Final render, second angle"
      ],
      [
        "bar_a.jpg",
        "Overview"
      ],
      [
        "bar_detail.jpg",
        "Counter detail"
      ],
      [
        "bar_light.jpg",
        "Lighting pass"
      ],
      [
        "bar_c.jpg",
        "Clay, overview"
      ],
      [
        "bar_b.jpg",
        "Clay, wide"
      ],
      [
        "register.jpg",
        "Cash register prop"
      ],
      [
        "register_clay.jpg",
        "Cash register, wireframe"
      ],
      [
        "bar_prop.jpg",
        "Coffee grinder prop"
      ],
      [
        "bar_moka.jpg",
        "Moka pot prop"
      ],
      [
        "bar_fridge.jpg",
        "Retro fridge prop"
      ],
      [
        "bar_stools.jpg",
        "Bar stools"
      ],
      [
        "bar_corner.jpg",
        "Bar corner, clay"
      ]
    ]
  },
  {
    "id": "house",
    "section": "environments",
    "title": "Cartoon House",
    "summary": "A crooked, stacked cartoon house with wooden balconies and a stone tower.",
    "facts": [
      [
        "Type",
        "Stylized building"
      ],
      [
        "Software",
        "3ds Max"
      ]
    ],
    "images": [
      [
        "house.jpg",
        "Clay render"
      ],
      [
        "house2.jpg",
        "Wireframe"
      ],
      [
        "house_full.jpg",
        "Full view with tower, clay"
      ],
      [
        "house_full_wire.jpg",
        "Full view, wireframe"
      ],
      [
        "house_boat.jpg",
        "Rowboat prop"
      ]
    ]
  },
  {
    "id": "street-props",
    "section": "environments",
    "title": "Street Props",
    "summary": "A phone booth and a set of traffic lights, modeled as real-world reference studies.",
    "facts": [
      [
        "Type",
        "Props"
      ],
      [
        "Software",
        "3ds Max"
      ]
    ],
    "images": [
      [
        "phone.jpg",
        "Phone booth"
      ],
      [
        "trafficlight.jpg",
        "Traffic lights"
      ]
    ]
  },
  {
    "id": "winged-warrior",
    "section": "characters",
    "title": "Winged Warrior",
    "summary": "A stylized character sculpted in ZBrush, then retopologized and fully textured. My master's final project.",
    "facts": [
      [
        "Type",
        "Character"
      ],
      [
        "Software",
        "ZBrush"
      ],
      [
        "Made for",
        "Voxel School, 2026"
      ]
    ],
    "images": [
      [
        "char_full.jpg",
        "Final, full body"
      ],
      [
        "char_face.jpg",
        "Helmet close-up"
      ],
      [
        "char_a.jpg",
        "Front"
      ],
      [
        "char_b.jpg",
        "Detail"
      ],
      [
        "char_sculpt.jpg",
        "ZBrush sculpt"
      ],
      [
        "char_wire.jpg",
        "Retopology wireframe"
      ]
    ]
  },
  {
    "id": "planters",
    "section": "product",
    "title": "Planter Line",
    "summary": "Eight printable planter families designed for my brand Fronda, prepared for 3D printing. The planters are my renders; the plants and scenes around them were made with AI.",
    "facts": [
      [
        "Type",
        "Product design"
      ],
      [
        "Output",
        "Print-ready files"
      ],
      [
        "Scenes",
        "AI-styled around my renders"
      ]
    ],
    "portrait": true,
    "images": [
      [
        "planter-basalt.jpg",
        "Basalt with bonsai and moss"
      ],
      [
        "planter-cascade.jpg",
        "Cascade herb tower"
      ],
      [
        "planter-drift.jpg",
        "Drift with philodendron"
      ],
      [
        "planter-saddle.jpg",
        "Saddle with pothos"
      ],
      [
        "planter-scallop.jpg",
        "Scallop air plant wall"
      ],
      [
        "planter-strata.jpg",
        "Strata with anthurium"
      ],
      [
        "planter-tendril.jpg",
        "Tendril with string of pearls"
      ],
      [
        "planter-totem.jpg",
        "Totem moss pole with monstera"
      ]
    ]
  },
  {
    "id": "wall-art",
    "section": "product",
    "title": "Relief Wall Art",
    "summary": "Sculptural relief wall panels, shown in an interior render.",
    "facts": [
      [
        "Type",
        "Interior product"
      ]
    ],
    "images": [
      [
        "wallart.jpg",
        "Interior render"
      ]
    ]
  }
];

export const services: [string, string][] = [
  [
    "Game environments",
    "Interiors, buildings and props, textured, lit and set up in Unreal Engine."
  ],
  [
    "Hard-surface models",
    "Vehicles, weapons, props and mechanical parts with clean topology."
  ],
  [
    "Digital sculpts",
    "Characters, collectibles and ornamental pieces in ZBrush."
  ],
  [
    "Game-ready assets",
    "Low-poly on budget, UVs, bakes and PBR textures."
  ]
];

export const tools = ["3ds Max", "Maya", "Substance Painter", "Unreal Engine", "ZBrush", "Houdini"];

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const asset = (file: string) => `${base}/assets/${file}`;
// 1000 px preview copy (public/assets/t), for grids and cards; the full file is kept for the enlarged view.
export const thumb = (file: string) => `${base}/assets/t/${file}`;
export const section = (id: string) => sections.find(s => s.id === id);
export const project = (id: string) => projects.find(p => p.id === id);
export const inSection = (id: string) => projects.filter(p => p.section === id);
export const two = (n: number) => String(n).padStart(2, "0");
export const count = (n: number, word = "project") => `${two(n)} ${word}${n === 1 ? "" : "s"}`;
