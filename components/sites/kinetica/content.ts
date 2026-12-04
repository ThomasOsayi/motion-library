export const C = {
  red: "#ff4b4b", yellow: "#ffe22a", citrus: "#f9f640", lime: "#b7ff54", green: "#8dff55", turquoise: "#00ffaa",
  cyan: "#26f2d5", sky: "#33b3f1", king: "#4d9cff", orange: "#ffa828", corail: "#ff7d36", purple: "#c06ddf",
  pink: "#ff718b", magenta: "#e962bf", lavender: "#a369ff", indigo: "#7c85ff", sega: "#2f8cff",
};

/* ring segments clockwise from 12 o'clock; feature n lights segment n */
export const SEGMENTS = [C.yellow, C.king, C.cyan, C.green, C.sky, C.cyan, C.orange, C.turquoise];

export type Feature = { id: string; title: [string, string]; desc: string; links: string[]; color: string; code: string };

/* code cards use a tiny markup: {f:fn} {s:string} {n:number} {k:keyword} */
export const FEATURES: Feature[] = [
  {
    id: "clockwork", title: ["Keeps perfect", "time"], color: C.yellow,
    desc: "Chain sequences and line up callbacks to the millisecond with the Sequence API.",
    links: ["Chain animations", "Relative offsets", "Playback controls"],
    code: `{f:sequence}()
  .{f:add}({s:'.tick'}, {
    y: {s:'-=6'},
    duration: {n:50},
  }, {f:offset}({n:10}))
  .{f:add}({s:'.hand'}, {
    rotate: {n:360},
    duration: {n:1920},
  }, {s:'<'});`,
  },
  {
    id: "staggering", title: ["Effortless", "staggering"], color: C.king,
    desc: "Ripple values across hundreds of elements in one line with the cascade helper.",
    links: ["Delay cascades", "Value cascades", "Grid origins"],
    code: `{k:const} grid = {
  cells: [{n:21}, {n:21}],
  origin: {s:'center'},
};

{f:sequence}()
  .{f:add}({s:'.dot'}, {
    scale: {f:cascade}([{n:1.1}, {n:.7}], grid),
    ease: {s:'inOutQuad'},
  }, {f:cascade}({n:180}, grid));`,
  },
  {
    id: "scroll", title: ["Scroll", "Sync"], color: C.cyan,
    desc: "Scrub or trigger any animation from the scroll position with the Scroll Sync API.",
    links: ["Scrub and trigger modes", "Enter and leave edges", "Full callback set"],
    code: `{f:animate}({f:drawPath}({s:'path'}), {
  draw: [{s:'0 0'}, {s:'0 1'}, {s:'1 1'}],
  delay: {f:cascade}({n:40}),
  ease: {s:'inOut(3)'},
  autoplay: {f:onScroll}({ scrub: {k:true} }),
});`,
  },
  {
    id: "layout", title: ["Fluid", "layout"], color: C.green,
    desc: "Animate display, grid, flex and DOM reorders on their own with the Layout API.",
    links: ["Display transitions", "Enter and exit states", "Cascaded reflows"],
    code: `{k:const} flow = {f:layout}({s:'.cards'}, {
  duration: {n:900},
  ease: {s:'inOut(5)'},
});

flow.{f:change}(({ root }) => {
  root.classList.{f:toggle}({s:'list'});
});`,
  },
  {
    id: "text", title: ["Type", "effects"], color: C.sky,
    desc: "Break text into lines, words and letters, then scramble or cascade it with the Type helpers.",
    links: ["Glyph scrambling", "Text splitting", "Responsive splits"],
    code: `{f:animate}({s:'h2'}, {
  text: {f:scramble}({
    cursor: {s:'░▒▓█'},
  }),
});

{k:const} { words } = {f:splitType}({s:'p'});
{f:animate}(words, {
  y: [{s:'100%'}, {s:'0%'}],
  delay: {f:cascade}({n:50}),
});`,
  },
  {
    id: "svg", title: ["Vector", "kit"], color: C.cyan,
    desc: "Morph paths, travel along curves and draw strokes with the built-in vector helpers.",
    links: ["Path morphing", "Stroke drawing", "Path following"],
    code: `{f:animate}({s:'.probe'}, {
  ...{f:followPath}({s:'.orbit'}),
});
{f:animate}({f:drawPath}({s:'.orbit'}), {
  draw: {s:'0 1'},
});
{f:animate}({s:'.orbit-a'}, {
  d: {f:morph}({s:'.orbit-b'}),
});`,
  },
  {
    id: "adapter", title: ["Three.js", "bridge"], color: C.orange,
    desc: "Move meshes, materials and instanced objects with a compact 3D API.",
    links: ["3D transforms", "Materials and uniforms", "Instanced meshes"],
    code: `{k:import} {s:'kinetica/three'};

{f:sequence}({ loop: {k:true} })
  .{f:add}(parts, {
    x: {f:random}({ min: {n:6}, max: {n:30} }),
    delay: {f:cascade}({n:5}, { from: {s:'random'} }),
    ease: {s:'inOut(3)'},
  });`,
  },
  {
    id: "responsive", title: ["Adaptive", "motion"], color: C.turquoise,
    desc: "Let animations react to media queries and container sizes with the Context API.",
    links: ["Media queries", "Custom root", "Scoped methods"],
    code: `{f:context}({
  queries: {
    tall: {s:'(orientation: portrait)'},
  }
}).{f:add}(({ matches }) => {
  {k:const} tall = matches.tall;
  {f:sequence}().{f:add}({s:'.dot'}, {
    y: tall ? {n:0} : [{n:-50}, {n:50}, {n:-50}],
    x: tall ? [{n:-50}, {n:50}, {n:-50}] : {n:0},
  }, {f:cascade}({n:100}));
});`,
  },
];

export const MODULES: [string, string, number][] = [
  ["Timer", C.corail, 2.61], ["Animation", C.orange, 7.04], ["Sequence", C.yellow, 2.58], ["Animatable", C.citrus, .49],
  ["Draggable", C.lime, 5.52], ["Layout", C.green, 5.81], ["Context", C.turquoise, .69], ["Scroll", C.cyan, 3.91],
  ["Vector", C.cyan, 1.06], ["Type", C.sky, 3.95], ["Utils", C.sega, 1.04], ["Cascade", C.king, 1.68],
  ["Easings", C.indigo, .63], ["Spring", C.indigo, 1.02], ["WAAPI", C.lavender, 2.12], ["Engine", C.purple, 3.44],
  ["Three.js", C.magenta, 3.98],
];

export const NAV = ["Studio", "Learn", "Docs"];

export const SEARCH = [
  ["Getting started", "Engine"], ["Getting started", "Studio"], ["Animation", "Engine"], ["Layout", "Engine"],
  ["Sequence", "Engine"], ["onScroll", "Engine / Events"], ["Three.js bridge", "Engine / Adapters"], ["Interface", "Studio"],
  ["Editing values", "Studio"], ["Timeline editing", "Studio"], ["Saving", "Studio"], ["AI coding agents", "Studio"],
];

export const EDITOR = {
  seqs: ["Fins float ease", "Handles orbit drag", "Hands tick timer", "Plates wave cascade", "Blocks pulse sequence", "Lens reveal"],
  params: [["id", "Lens reveal"], ["duration", "1000"], ["delay", "0"], ["ease", "~"], ["loop", "0"], ["loopDelay", "0"], ["alternate", "false"], ["muted", "false"], ["reversed", "false"], ["autoplay", "onScroll"], ["playbackEase", "none"], ["playbackRate", "1"], ["frameRate", "240"], ["composition", "replace"]],
  children: [["duration", "1000"], ["delay", "0"], ["ease", "~"], ["loop", "0"], ["loopDelay", "0"], ["alternate", "false"], ["muted", "false"], ["reversed", "false"], ["playbackEase", "none"], ["playbackRate", "1"], ["frameRate", "240"], ["composition", "replace"]],
  rows: [["Renderer out", 8, 15], ["Scope in", 10, 24], ["Vents spin", 10, 26], ["Label lines draw", 26, 45], ["Right labels show", 40, 52], ["Left labels show", 44, 58], ["Label lines erase", 60, 78]] as [string, number, number][],
  left: ["TIMER", "EASINGS", "DRAGGABLE", "SCROLL", "CONTEXT"],
  right: ["WAAPI", "SEQUENCE", "CASCADE", "VECTOR", "SPRING", "ANIMATION"],
  leftParts: ["pods", "star", "rear", "grip", "front"],
  rightParts: ["cap", "knobs", "gear", "barrel", "barrel", "grip"],
};

/* modules that fly off in the modular section, with the part that carries them */
export const SPLIT: [string, string, number][] = [["gear", C.cyan, 2.81], ["pods", C.yellow, 1.62], ["knobs", C.lime, 3.88], ["star", C.cyan, .7], ["cap", C.purple, 1.29]];

export const TILES = [
  "EASE PLAYGROUND", "SEQUENCE TIMERS", "EXIT LAYOUT", "LOOP SETTINGS", "CASCADE GRID", "DRAG BOUNDS", "THREE.JS PROPS", "VECTOR ATTRIBUTES",
  "LAYOUT", "VALUE CASCADE", "DRAG PADDING", "COMPOSITION", "STROKE DRAW", "SCRAMBLE", "RELATIVE VALUES", "LABELS",
  "SEQUENCE", "DOM ORDER", "ANIMATION", "SYNC", "SNAP", "3D TRANSFORMS", "MORPH", "COLOR VALUES",
];
