import fs from "node:fs";
const flower = `<path d="M0 0C-13-5-13-15-6-18L0-14 6-18C13-15 13-5 0 0Z"/>`;
const petals = Array.from(
  { length: 5 },
  (_, i) => `<g transform="rotate(${i * 72})">${flower}</g>`,
).join("");
fs.writeFileSync(
  "public/favicon.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="#21182E"/><g transform="translate(32 33)" fill="#FFB5DF">${petals}<circle r="3" fill="#A584FF"/></g></svg>`,
);
let seed = 1823;
const rnd = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};
const blossoms = Array.from({ length: 165 }, () => {
  const x = 60 + rnd() * 1490,
    y = 12 + rnd() * 245;
  const edge = x < 390 || x > 1120 || y < 70;
  if (!edge) return "";
  return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(0.25 + rnd() * 0.8).toFixed(2)}) rotate(${rnd() * 360})" fill="${rnd() > 0.45 ? "#ffb5df" : "#d884ba"}" opacity="${(0.3 + rnd() * 0.6).toFixed(2)}">${petals}</g>`;
}).join("");
const stars = Array.from(
  { length: 65 },
  () =>
    `<circle cx="${rnd() * 1600}" cy="${rnd() * 580}" r="${0.5 + rnd() * 1.2}" fill="#f8e8ff" opacity="${0.15 + rnd() * 0.5}"/>`,
).join("");
const reeds = Array.from({ length: 45 }, () => {
  const x = rnd() * 1600;
  return `<path d="M${x} 900q${-20 + rnd() * 40} -${30 + rnd() * 70} ${-25 + rnd() * 50} -${40 + rnd() * 65}"/>`;
}).join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#15112c"/><stop offset=".6" stop-color="#493255"/><stop offset="1" stop-color="#a5648c"/></linearGradient><linearGradient id="water" x2="0" y2="1"><stop stop-color="#513552"/><stop offset="1" stop-color="#151225"/></linearGradient><radialGradient id="glow"><stop stop-color="#e8b8e0" stop-opacity=".3"/><stop offset="1" stop-color="#b188e0" stop-opacity="0"/></radialGradient><linearGradient id="shade" x2="1" y2="1"><stop stop-color="#100c18" stop-opacity=".1"/><stop offset="1" stop-color="#100c18" stop-opacity=".45"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h1600v900H0Z"/>${stars}<ellipse cx="1060" cy="295" rx="340" ry="270" fill="url(#glow)"/><circle cx="1060" cy="268" r="62" fill="#ebc5eb" opacity=".85"/><circle cx="1035" cy="248" r="64" fill="#382747"/><path d="M0 550 140 460 290 520 470 390 640 500 840 405 1025 500 1200 385 1410 485 1600 420V730H0Z" fill="#352440" opacity=".8"/><path d="m0 610 150-100 170 90 140-75 240 83 170-106 180 68 125-75 225 115 150-70 150 48v142H0Z" fill="#291e38"/><path d="M0 652q310-54 600 10t1000-10v248H0Z" fill="url(#water)"/><path d="M0 667q240-22 550 0t1050-5" fill="none" stroke="#ad789e" stroke-width="2" opacity=".35"/><g fill="none" stroke="#bb84af" opacity=".2"><path d="M830 716h350m-290 18h220m-300 32h400m-460 32h520m-380 20h200m-700 30h900"/></g><path d="M0 780q250-70 470-30l170 45q-350-5-640 105Z" fill="#100f20"/><path d="M1100 750q240-40 500 25v125h-420l-140-67Z" fill="#161225"/><g fill="#130e22"><path d="M1141 480h16l-4 231h-20Zm148 0h16l12 231h-20Z"/><path d="M1097 465q112 20 255-5l-5 17q-125 24-247 0ZM1115 499h224v11h-224Zm40 32h142v10h-142Z"/><path d="M1218 476h14v42h-14Z"/></g><path d="M1110 711q116-16 226 0l20 12h-269Z" fill="#1b1428"/><g fill="#4d2d40" stroke="#a16b8d" stroke-width="2"><path d="M355 654h25v42h-25Zm-10-7h45l-9-10h-27Z"/><path d="M1405 727h24v41h-24Zm-9-7h43l-7-10h-28Z"/></g><g fill="#ffc3d9"><path d="M362 659h11v22h-11Zm1050 75h10v20h-10Z"/></g><g fill="none" stroke="#1d1228" stroke-linecap="round"><path d="M-30 560Q140 290 135-40M49 313Q204 185 394 160M140 170Q240 78 467 21M98 285Q25 153 10 35" stroke-width="22"/><path d="M157-15q160 138 440 111m-325 70 120-58m100-20 50-53" stroke-width="11"/><path d="M1630 412Q1445 255 1495-30m5 202q-110-103-290-91m247 175q-170-85-265-30" stroke-width="18"/><path d="M1260 89q-110-50-225-41m300 155-85-63" stroke-width="8"/></g>${blossoms}<g fill="#e8a1cf" opacity=".55"><ellipse cx="520" cy="240" rx="3" ry="7" transform="rotate(40 520 240)"/><ellipse cx="1270" cy="370" rx="4" ry="8" transform="rotate(64 1270 370)"/><ellipse cx="830" cy="600" rx="3" ry="7" transform="rotate(-40 830 600)"/><ellipse cx="195" cy="700" rx="4" ry="8" transform="rotate(20 195 700)"/></g><g fill="none" stroke="#100d1c" stroke-width="3">${reeds}</g><path fill="url(#shade)" d="M0 0h1600v900H0Z"/></svg>`;
fs.writeFileSync("public/art/sakura-night.svg", svg);
console.log("Original SVG artwork and favicon created.");
