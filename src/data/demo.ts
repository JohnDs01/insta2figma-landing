export type StepId = 1 | 2 | 3 | 4;

export type DemoScene =
  | "empty"
  | "plugin"
  | "fly"
  | "landed"
  | "selected"
  | "carousel"
  | "favorites";

export type CursorTarget =
  | "none"
  | "input"
  | "minus"
  | "count"
  | "carousel"
  | "import"
  | "add"
  | "row";

export type ChipId = "profile" | "posts" | "reels" | "carousels" | "saved";

export type DemoFrame = {
  id: number;
  step: StepId;
  duration: number;
  scene: DemoScene;
  typed: string;
  inputFocused: boolean;
  counter: number;
  filled: number;
  ignoreReels: boolean;
  carousels: boolean;
  showAvatar: boolean;
  chips: ChipId[];
  cursor: CursorTarget;
  importLabel: string;
  favoriteTyped: string;
  favoriteAdded: boolean;
  rowHot: boolean;
};

const base = {
  typed: "",
  inputFocused: false,
  counter: 9,
  filled: 0,
  ignoreReels: true,
  carousels: false,
  showAvatar: false,
  chips: [] as ChipId[],
  cursor: "none" as CursorTarget,
  importLabel: "Import Feed",
  favoriteTyped: "",
  favoriteAdded: false,
  rowHot: false,
};

export const demoFrames: DemoFrame[] = [
  { ...base, id: 1, step: 1, duration: 900, scene: "empty" },
  {
    ...base,
    id: 2,
    step: 1,
    duration: 1100,
    scene: "plugin",
    cursor: "input",
  },
  {
    ...base,
    id: 3,
    step: 1,
    duration: 680,
    scene: "plugin",
    typed: "@ma",
    inputFocused: true,
    cursor: "input",
  },
  {
    ...base,
    id: 4,
    step: 1,
    duration: 680,
    scene: "plugin",
    typed: "@mainnet",
    inputFocused: true,
    cursor: "input",
  },
  {
    ...base,
    id: 5,
    step: 1,
    duration: 1400,
    scene: "plugin",
    typed: "@mainnet.design",
    inputFocused: true,
    showAvatar: true,
    chips: ["profile"],
    cursor: "input",
  },
  {
    ...base,
    id: 6,
    step: 2,
    duration: 900,
    scene: "plugin",
    typed: "@mainnet.design",
    showAvatar: true,
    chips: ["profile"],
    cursor: "minus",
  },
  {
    ...base,
    id: 7,
    step: 2,
    duration: 900,
    scene: "plugin",
    typed: "@mainnet.design",
    showAvatar: true,
    counter: 8,
    filled: 3,
    chips: ["profile", "posts"],
    cursor: "minus",
  },
  {
    ...base,
    id: 8,
    step: 2,
    duration: 900,
    scene: "plugin",
    typed: "@mainnet.design",
    showAvatar: true,
    counter: 8,
    filled: 6,
    chips: ["profile", "posts"],
    cursor: "count",
  },
  {
    ...base,
    id: 9,
    step: 2,
    duration: 1000,
    scene: "plugin",
    typed: "@mainnet.design",
    showAvatar: true,
    counter: 8,
    filled: 8,
    chips: ["profile", "posts", "reels"],
    cursor: "count",
  },
  {
    ...base,
    id: 10,
    step: 2,
    duration: 1000,
    scene: "plugin",
    typed: "@mainnet.design",
    showAvatar: true,
    counter: 8,
    filled: 8,
    chips: ["profile", "posts", "reels"],
    cursor: "carousel",
  },
  {
    ...base,
    id: 11,
    step: 2,
    duration: 1100,
    scene: "plugin",
    typed: "@mainnet.design",
    showAvatar: true,
    counter: 8,
    filled: 8,
    ignoreReels: false,
    carousels: true,
    chips: ["profile", "posts", "carousels"],
    cursor: "carousel",
  },
  {
    ...base,
    id: 12,
    step: 3,
    duration: 900,
    scene: "plugin",
    typed: "@mainnet.design",
    showAvatar: true,
    counter: 8,
    filled: 8,
    ignoreReels: false,
    carousels: true,
    chips: ["profile", "posts", "carousels"],
    cursor: "import",
    importLabel: "Importing…",
  },
  {
    ...base,
    id: 13,
    step: 3,
    duration: 800,
    scene: "plugin",
    typed: "@mainnet.design",
    showAvatar: true,
    counter: 8,
    filled: 8,
    ignoreReels: false,
    carousels: true,
    cursor: "import",
    importLabel: "Importing…",
  },
  {
    ...base,
    id: 14,
    step: 3,
    duration: 1900,
    scene: "fly",
    typed: "@mainnet.design",
    showAvatar: true,
    counter: 8,
    filled: 8,
    carousels: true,
    ignoreReels: false,
  },
  {
    ...base,
    id: 15,
    step: 3,
    duration: 1500,
    scene: "landed",
    counter: 8,
    filled: 8,
    carousels: true,
    ignoreReels: false,
  },
  {
    ...base,
    id: 16,
    step: 3,
    duration: 1700,
    scene: "selected",
    counter: 8,
    filled: 8,
    carousels: true,
    ignoreReels: false,
  },
  {
    ...base,
    id: 17,
    step: 3,
    duration: 1900,
    scene: "carousel",
    counter: 8,
    filled: 8,
    carousels: true,
    ignoreReels: false,
  },
  {
    ...base,
    id: 18,
    step: 4,
    duration: 1300,
    scene: "favorites",
    showAvatar: true,
    favoriteTyped: "@mainnet.design",
    cursor: "add",
    filled: 8,
    counter: 8,
  },
  {
    ...base,
    id: 19,
    step: 4,
    duration: 1200,
    scene: "favorites",
    showAvatar: true,
    favoriteAdded: true,
    chips: ["saved"],
    cursor: "add",
    filled: 8,
    counter: 8,
  },
  {
    ...base,
    id: 20,
    step: 4,
    duration: 1700,
    scene: "favorites",
    showAvatar: true,
    favoriteAdded: true,
    rowHot: true,
    chips: ["saved"],
    cursor: "row",
    filled: 8,
    counter: 8,
  },
];

export const stepGradients: Record<StepId, string> = {
  1: "bg-[linear-gradient(115deg,#fde7dc_0%,#f6d4e6_46%,#e4d8fb_100%)]",
  2: "bg-[linear-gradient(120deg,#f4e2f8_0%,#e7d8fb_50%,#f8e3da_100%)]",
  3: "bg-[linear-gradient(125deg,#efe4fb_0%,#e5def8_48%,#f6e6ea_100%)]",
  4: "bg-[linear-gradient(115deg,#f8efd2_0%,#f6e3ea_44%,#e4f0dc_100%)]",
};
