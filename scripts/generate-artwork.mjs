/**
 * Generador de las ilustraciones de producto (SVG) que viven en `public/products`.
 *
 * Se generan localmente para que el catálogo nunca dependa de un CDN externo
 * y las imágenes carguen siempre, incluso sin conexión a internet.
 *
 * Uso:  node scripts/generate-artwork.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "products");

/* ------------------------------------------------------------------ */
/* Paleta compartida                                                   */
/* ------------------------------------------------------------------ */
const P = {
  body: "#262d3a",
  bodyDark: "#171c25",
  edge: "#39414f",
  line: "#4e5867",
  light: "#8f99a8",
  metal1: "#9aa5b4",
  metal2: "#5a6472",
  gold: "#d4a94a",
  goldDark: "#a5822f",
  cyan: "#3ee0ff",
  violet: "#8b7dff",
  emerald: "#4ade9b",
  amber: "#f5b74e",
  rose: "#ff7a9c",
};

const RGB = ["#ff5f6d", "#ffae4b", "#ffe66d", "#5ef2a3", "#4ad9ff", "#7c8bff", "#c86bff"];

const defs = (accent) => `<defs>
<linearGradient id="gBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.body}"/><stop offset="1" stop-color="${P.bodyDark}"/></linearGradient>
<linearGradient id="gMetal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.metal1}"/><stop offset=".45" stop-color="${P.metal2}"/><stop offset="1" stop-color="${P.metal1}"/></linearGradient>
<linearGradient id="gAccent" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${accent}" stop-opacity="0"/><stop offset=".5" stop-color="${accent}"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></linearGradient>
<linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.gold}"/><stop offset="1" stop-color="${P.goldDark}"/></linearGradient>
<linearGradient id="gScreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14263e"/><stop offset="1" stop-color="#080d14"/></linearGradient>
<linearGradient id="gRgb" x1="0" y1="0" x2="1" y2="0">${RGB.map(
    (c, i) => `<stop offset="${(i / (RGB.length - 1)).toFixed(2)}" stop-color="${c}"/>`,
  ).join("")}</linearGradient>
<radialGradient id="gGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${accent}" stop-opacity=".26"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
</defs>`;

const svg = (accent, inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300" fill="none">` +
  defs(accent) +
  `<ellipse cx="200" cy="152" rx="188" ry="132" fill="url(#gGlow)"/>` +
  inner +
  `</svg>`;

/* ------------------------------------------------------------------ */
/* Helpers de dibujo                                                   */
/* ------------------------------------------------------------------ */
const fan = (cx, cy, r, accent) => {
  const blades = Array.from({ length: 7 }, (_, i) => {
    const a = ((360 / 7) * i).toFixed(1);
    return `<ellipse cx="0" cy="${-(r * 0.42).toFixed(1)}" rx="${(r * 0.19).toFixed(1)}" ry="${(
      r * 0.4
    ).toFixed(1)}" transform="rotate(${a})" fill="${P.edge}"/>`;
  }).join("");
  return `<g transform="translate(${cx} ${cy})">
<circle r="${r}" fill="${P.bodyDark}" stroke="${P.line}" stroke-width="2"/>
<circle r="${r - 5}" fill="none" stroke="${P.line}" stroke-width="1" opacity=".55"/>
${blades}
<circle r="${(r * 0.28).toFixed(1)}" fill="${P.body}" stroke="${P.line}" stroke-width="1.5"/>
<circle r="${(r * 0.11).toFixed(1)}" fill="${accent}" opacity=".8"/>
</g>`;
};

/** Rejilla de teclas. `hue` !== null pinta iluminación RGB por columna. */
const keys = (x0, y0, cols, rows, size, gap, rgb) => {
  let out = "";
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = x0 + c * (size + gap);
      const y = y0 + r * (size + gap);
      out += `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="3" fill="${P.edge}"/>`;
      out += `<rect x="${x + 2}" y="${y + 2}" width="${size - 4}" height="${size - 5}" rx="2" fill="${
        rgb ? RGB[(c + r) % RGB.length] : P.line
      }" opacity="${rgb ? 0.5 : 0.55}"/>`;
    }
  }
  return out;
};

const contacts = (x0, y, count, w, h, gap) =>
  Array.from(
    { length: count },
    (_, i) => `<rect x="${x0 + i * (w + gap)}" y="${y}" width="${w}" height="${h}" fill="url(#gGold)"/>`,
  ).join("");

/* ------------------------------------------------------------------ */
/* Piezas de hardware                                                  */
/* ------------------------------------------------------------------ */
const gpu = (fans) => {
  const cxs = fans === 3 ? [116, 200, 284] : [142, 260];
  const r = fans === 3 ? 40 : 48;
  return svg(
    P.cyan,
    `<rect x="66" y="84" width="292" height="114" rx="8" fill="${P.bodyDark}" stroke="${P.edge}" stroke-width="2"/>
<rect x="298" y="72" width="48" height="14" rx="3" fill="${P.edge}"/>
<rect x="306" y="76" width="8" height="6" rx="1" fill="${P.bodyDark}"/>
<rect x="322" y="76" width="8" height="6" rx="1" fill="${P.bodyDark}"/>
<rect x="28" y="90" width="20" height="132" rx="4" fill="${P.edge}"/>
${[110, 142, 174].map((y) => `<rect x="32" y="${y}" width="12" height="18" rx="2" fill="${P.bodyDark}"/>`).join("")}
<rect x="46" y="100" width="306" height="118" rx="10" fill="url(#gBody)" stroke="${P.line}" stroke-width="2"/>
<rect x="62" y="107" width="274" height="3" rx="1.5" fill="url(#gAccent)"/>
${cxs.map((cx) => fan(cx, 159, r, P.cyan)).join("")}
<rect x="84" y="218" width="152" height="12" rx="2" fill="url(#gGold)"/>
<rect x="118" y="218" width="7" height="12" fill="${P.bodyDark}"/>`,
  );
};

const cpuChip = () =>
  svg(
    P.violet,
    `<rect x="104" y="74" width="192" height="192" rx="8" fill="${P.bodyDark}" stroke="${P.edge}" stroke-width="2"/>
<rect x="104" y="150" width="7" height="16" rx="2" fill="${P.body}"/>
<rect x="289" y="150" width="7" height="16" rx="2" fill="${P.body}"/>
<rect x="120" y="90" width="160" height="160" rx="5" fill="url(#gMetal)" stroke="${P.metal2}" stroke-width="1.5"/>
<rect x="136" y="106" width="128" height="128" rx="3" fill="${P.metal2}" opacity=".3"/>
<rect x="136" y="140" width="128" height="1.5" fill="${P.metal1}" opacity=".45"/>
<rect x="136" y="198" width="128" height="1.5" fill="${P.metal1}" opacity=".45"/>
<rect x="150" y="120" width="42" height="8" rx="4" fill="${P.metal2}" opacity=".55"/>
<path d="M112 258 h16 l-16 -16 z" fill="url(#gGold)"/>
<rect x="120" y="90" width="160" height="4" fill="#ffffff" opacity=".12"/>`,
  );

const cpuBox = () =>
  svg(
    P.violet,
    `<path d="M132 118 L206 92 L326 112 L252 138 Z" fill="${P.body}" stroke="${P.line}" stroke-width="1.5"/>
<path d="M132 118 L252 138 L252 258 L132 238 Z" fill="url(#gBody)" stroke="${P.line}" stroke-width="1.5"/>
<path d="M252 138 L326 112 L326 232 L252 258 Z" fill="${P.bodyDark}" stroke="${P.line}" stroke-width="1.5"/>
<path d="M132 176 L252 196 L252 212 L132 192 Z" fill="url(#gAccent)" opacity=".85"/>
<path d="M252 196 L326 170 L326 186 L252 212 Z" fill="${P.violet}" opacity=".35"/>
<rect x="150" y="150" width="60" height="7" rx="3.5" fill="${P.light}" opacity=".45" transform="rotate(9.5 150 150)"/>
<g transform="translate(84 200) rotate(-12)">
<rect width="68" height="68" rx="6" fill="${P.bodyDark}" stroke="${P.edge}" stroke-width="2"/>
<rect x="9" y="9" width="50" height="50" rx="4" fill="url(#gMetal)"/>
<path d="M12 60 h10 l-10 -10 z" fill="url(#gGold)"/>
</g>`,
  );

const monitor = (curved) => {
  const shell = curved
    ? `<path d="M40 72 Q200 44 360 72 L360 212 Q200 240 40 212 Z" fill="${P.bodyDark}" stroke="${P.edge}" stroke-width="2"/>
<path d="M52 84 Q200 58 348 84 L348 200 Q200 226 52 200 Z" fill="url(#gScreen)"/>`
    : `<rect x="40" y="58" width="320" height="156" rx="8" fill="${P.bodyDark}" stroke="${P.edge}" stroke-width="2"/>
<rect x="52" y="70" width="296" height="132" rx="3" fill="url(#gScreen)"/>`;
  const top = curved ? 96 : 84;
  return svg(
    P.cyan,
    `${shell}
<g opacity=".9">
<rect x="70" y="${top}" width="104" height="8" rx="4" fill="${P.cyan}" opacity=".7"/>
<rect x="70" y="${top + 18}" width="150" height="6" rx="3" fill="${P.light}" opacity=".4"/>
<rect x="70" y="${top + 32}" width="118" height="6" rx="3" fill="${P.light}" opacity=".28"/>
${[0, 1, 2, 3, 4, 5].map((i) => {
      const h = [26, 44, 34, 58, 40, 68][i];
      return `<rect x="${236 + i * 18}" y="${top + 76 - h}" width="11" height="${h}" rx="3" fill="${
        i % 2 ? P.violet : P.cyan
      }" opacity=".${i % 2 ? 5 : 8}"/>`;
    }).join("")}
<rect x="70" y="${top + 58}" width="140" height="6" rx="3" fill="${P.cyan}" opacity=".35"/>
<rect x="70" y="${top + 72}" width="96" height="6" rx="3" fill="${P.light}" opacity=".22"/>
</g>
<path d="M52 ${curved ? 84 : 70} L140 ${curved ? 84 : 70} L70 ${curved ? 200 : 202} L52 ${
      curved ? 200 : 202
    } Z" fill="#ffffff" opacity=".04"/>
<rect x="186" y="${curved ? 226 : 214}" width="28" height="38" fill="${P.edge}"/>
<path d="M140 268 h120 l14 12 h-148 z" fill="${P.edge}"/>
<rect x="126" y="278" width="148" height="6" rx="3" fill="${P.bodyDark}"/>`,
  );
};

const keyboardTkl = () =>
  svg(
    P.cyan,
    `<rect x="34" y="112" width="332" height="128" rx="12" fill="url(#gBody)" stroke="${P.line}" stroke-width="2"/>
<rect x="44" y="120" width="312" height="112" rx="8" fill="${P.bodyDark}"/>
${keys(52, 128, 15, 5, 16, 4, false)}
<rect x="44" y="240" width="312" height="10" rx="5" fill="url(#gAccent)" opacity=".5"/>
<rect x="74" y="248" width="252" height="8" rx="4" fill="${P.cyan}" opacity=".18"/>`,
  );

const keyboardCompact = () =>
  svg(
    P.violet,
    `<rect x="58" y="106" width="284" height="136" rx="14" fill="url(#gBody)" stroke="${P.line}" stroke-width="2"/>
<rect x="68" y="116" width="264" height="116" rx="9" fill="${P.bodyDark}"/>
${keys(76, 124, 12, 5, 18, 4, true)}
<circle cx="322" cy="126" r="6" fill="${P.violet}" opacity=".85"/>
<rect x="68" y="242" width="264" height="10" rx="5" fill="url(#gRgb)" opacity=".55"/>
<rect x="96" y="250" width="208" height="8" rx="4" fill="${P.violet}" opacity=".2"/>`,
  );

const mouse = () =>
  svg(
    P.cyan,
    `<path d="M200 52 C252 52 278 104 278 160 C278 218 246 254 200 254 C154 254 122 218 122 160 C122 104 148 52 200 52 Z" fill="url(#gBody)" stroke="${P.line}" stroke-width="2"/>
<path d="M200 54 C154 54 124 104 124 158 L196 158 L196 54 Z" fill="${P.edge}" opacity=".55"/>
<path d="M200 54 C246 54 276 104 276 158 L204 158 L204 54 Z" fill="${P.edge}" opacity=".35"/>
<path d="M200 54 L200 158" stroke="${P.bodyDark}" stroke-width="3"/>
<path d="M124 158 L276 158" stroke="${P.bodyDark}" stroke-width="2" opacity=".7"/>
<rect x="192" y="82" width="16" height="32" rx="8" fill="${P.cyan}" opacity=".85"/>
<rect x="192" y="82" width="16" height="32" rx="8" fill="none" stroke="${P.bodyDark}" stroke-width="2"/>
<rect x="122" y="176" width="26" height="34" rx="6" fill="${P.edge}"/>
<path d="M150 214 C170 232 230 232 250 214" stroke="url(#gAccent)" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="200" cy="264" rx="72" ry="9" fill="${P.bodyDark}" opacity=".8"/>`,
  );

const headset = () =>
  svg(
    P.violet,
    `<path d="M96 176 C96 88 304 88 304 176" stroke="${P.edge}" stroke-width="20" stroke-linecap="round"/>
<path d="M110 168 C110 106 290 106 290 168" stroke="${P.body}" stroke-width="12" stroke-linecap="round"/>
<path d="M132 130 C168 108 232 108 268 130" stroke="${P.light}" stroke-width="6" stroke-linecap="round" opacity=".35"/>
<rect x="66" y="150" width="66" height="102" rx="30" fill="url(#gBody)" stroke="${P.line}" stroke-width="2"/>
<rect x="268" y="150" width="66" height="102" rx="30" fill="url(#gBody)" stroke="${P.line}" stroke-width="2"/>
<ellipse cx="99" cy="201" rx="20" ry="32" fill="${P.bodyDark}"/>
<ellipse cx="301" cy="201" rx="20" ry="32" fill="${P.bodyDark}"/>
<ellipse cx="99" cy="201" rx="20" ry="32" fill="none" stroke="${P.violet}" stroke-width="3" opacity=".8"/>
<ellipse cx="301" cy="201" rx="20" ry="32" fill="none" stroke="${P.violet}" stroke-width="3" opacity=".8"/>
<path d="M132 214 C160 244 176 252 196 252" stroke="${P.edge}" stroke-width="9" stroke-linecap="round"/>
<circle cx="200" cy="252" r="12" fill="${P.body}" stroke="${P.line}" stroke-width="2"/>
<circle cx="200" cy="252" r="4" fill="${P.violet}"/>`,
  );

const ssdM2 = () =>
  svg(
    P.emerald,
    `<rect x="40" y="122" width="320" height="58" rx="5" fill="#111820" stroke="${P.edge}" stroke-width="2"/>
${contacts(46, 132, 14, 6, 38, 3)}
<rect x="98" y="122" width="6" height="58" fill="#111820"/>
<rect x="120" y="134" width="52" height="34" rx="3" fill="${P.edge}"/>
<rect x="182" y="134" width="52" height="34" rx="3" fill="${P.edge}"/>
<rect x="244" y="134" width="44" height="34" rx="3" fill="${P.body}"/>
<rect x="298" y="140" width="24" height="22" rx="3" fill="${P.edge}"/>
<rect x="120" y="134" width="168" height="4" fill="#ffffff" opacity=".08"/>
<rect x="120" y="188" width="220" height="26" rx="4" fill="url(#gBody)" stroke="${P.line}" stroke-width="1.5"/>
<rect x="132" y="198" width="86" height="6" rx="3" fill="url(#gAccent)"/>
<rect x="230" y="198" width="52" height="6" rx="3" fill="${P.light}" opacity=".35"/>
<circle cx="332" cy="151" r="7" fill="${P.emerald}" opacity=".7"/>`,
  );

const ssdSata = () =>
  svg(
    P.emerald,
    `<rect x="84" y="78" width="232" height="164" rx="10" fill="url(#gBody)" stroke="${P.line}" stroke-width="2"/>
<rect x="84" y="78" width="232" height="6" rx="3" fill="#ffffff" opacity=".1"/>
<rect x="102" y="96" width="196" height="90" rx="6" fill="${P.bodyDark}"/>
<rect x="118" y="112" width="92" height="10" rx="5" fill="url(#gAccent)"/>
<rect x="118" y="132" width="140" height="7" rx="3.5" fill="${P.light}" opacity=".38"/>
<rect x="118" y="150" width="104" height="7" rx="3.5" fill="${P.light}" opacity=".22"/>
<rect x="118" y="166" width="62" height="7" rx="3.5" fill="${P.emerald}" opacity=".5"/>
${[
      [98, 92],
      [302, 92],
      [98, 228],
      [302, 228],
    ]
      .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="4" fill="${P.bodyDark}" stroke="${P.line}"/>`)
      .join("")}
<rect x="84" y="200" width="232" height="42" rx="10" fill="${P.bodyDark}" opacity=".55"/>
<rect x="120" y="212" width="64" height="14" rx="2" fill="${P.edge}"/>
<rect x="196" y="212" width="44" height="14" rx="2" fill="${P.edge}"/>`,
  );

const hdd = () =>
  svg(
    P.amber,
    `<rect x="76" y="66" width="248" height="188" rx="8" fill="url(#gMetal)" stroke="${P.metal2}" stroke-width="2"/>
<rect x="88" y="78" width="224" height="164" rx="5" fill="${P.metal2}" opacity=".35"/>
<circle cx="196" cy="158" r="66" fill="none" stroke="${P.metal1}" stroke-width="2" opacity=".5"/>
<circle cx="196" cy="158" r="22" fill="none" stroke="${P.metal1}" stroke-width="2" opacity=".5"/>
${[
      [90, 80],
      [310, 80],
      [90, 240],
      [310, 240],
    ]
      .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="5" fill="${P.metal2}"/>`)
      .join("")}
<rect x="106" y="96" width="188" height="66" rx="5" fill="${P.bodyDark}"/>
<rect x="120" y="110" width="86" height="10" rx="5" fill="url(#gAccent)"/>
<rect x="120" y="130" width="136" height="7" rx="3.5" fill="${P.light}" opacity=".4"/>
<rect x="120" y="145" width="98" height="7" rx="3.5" fill="${P.light}" opacity=".22"/>
<rect x="106" y="212" width="120" height="18" rx="3" fill="${P.bodyDark}"/>
${contacts(240, 212, 6, 6, 18, 4)}`,
  );

const ramStick = () =>
  svg(
    P.rose,
    `<rect x="40" y="118" width="320" height="76" rx="5" fill="#111820" stroke="${P.edge}" stroke-width="2"/>
<rect x="40" y="108" width="320" height="70" rx="6" fill="url(#gBody)" stroke="${P.line}" stroke-width="2"/>
${Array.from(
      { length: 16 },
      (_, i) => `<rect x="${56 + i * 18}" y="118" width="8" height="50" rx="2" fill="${P.bodyDark}" opacity=".5"/>`,
    ).join("")}
<path d="M40 108 L360 108 L340 96 L60 96 Z" fill="${P.edge}"/>
<rect x="120" y="130" width="160" height="26" rx="4" fill="${P.bodyDark}" stroke="${P.line}"/>
<rect x="134" y="140" width="76" height="7" rx="3.5" fill="url(#gAccent)"/>
<rect x="222" y="140" width="44" height="7" rx="3.5" fill="${P.light}" opacity=".35"/>
${contacts(56, 194, 30, 5, 14, 5)}
<rect x="196" y="194" width="8" height="14" fill="#111820"/>`,
  );

const ramKit = () =>
  [
    [122, -3],
    [216, 3],
  ]
    .map(([x, rot], i) => ({ x, rot, i }))
    .reduce(
      (acc, { x, rot }) =>
        acc +
        `<g transform="rotate(${rot} ${x + 31} 160)">
<rect x="${x}" y="76" width="62" height="176" rx="5" fill="#111820" stroke="${P.edge}" stroke-width="2"/>
<rect x="${x - 4}" y="66" width="70" height="168" rx="6" fill="url(#gBody)" stroke="${P.line}" stroke-width="2"/>
<rect x="${x - 4}" y="60" width="70" height="16" rx="7" fill="url(#gRgb)" opacity=".85"/>
<rect x="${x + 2}" y="66" width="56" height="8" rx="4" fill="#ffffff" opacity=".18"/>
${Array.from(
          { length: 7 },
          (_, k) =>
            `<rect x="${x + 2}" y="${92 + k * 20}" width="56" height="10" rx="3" fill="${P.bodyDark}" opacity=".55"/>`,
        ).join("")}
<rect x="${x + 8}" y="150" width="44" height="30" rx="4" fill="${P.bodyDark}" stroke="${P.line}"/>
<rect x="${x + 16}" y="160" width="28" height="6" rx="3" fill="${P.violet}" opacity=".85"/>
${contacts(x - 2, 234, 11, 3, 14, 3)}
</g>`,
      "",
    );

const ramKitSvg = () => svg(P.violet, ramKit());

/* ------------------------------------------------------------------ */
/* Escritura                                                           */
/* ------------------------------------------------------------------ */
const artwork = {
  "gpu-triple.svg": gpu(3),
  "gpu-dual.svg": gpu(2),
  "cpu-chip.svg": cpuChip(),
  "cpu-box.svg": cpuBox(),
  "monitor-flat.svg": monitor(false),
  "monitor-curved.svg": monitor(true),
  "keyboard-tkl.svg": keyboardTkl(),
  "keyboard-compact.svg": keyboardCompact(),
  "mouse.svg": mouse(),
  "headset.svg": headset(),
  "ssd-m2.svg": ssdM2(),
  "ssd-sata.svg": ssdSata(),
  "hdd.svg": hdd(),
  "ram-stick.svg": ramStick(),
  "ram-kit.svg": ramKitSvg(),
};

mkdirSync(OUT_DIR, { recursive: true });
for (const [name, content] of Object.entries(artwork)) {
  writeFileSync(join(OUT_DIR, name), content, "utf8");
  console.log("✓", name);
}
console.log(`\n${Object.keys(artwork).length} ilustraciones generadas en public/products`);
