const PHONE_CODE = "134679";
const CARD_PIN = "1404";

const LETTER = {
  to: "Bitanem,",
  paragraphs: [
    "Bugün tam bir sene oldu ve bir sürü olay yaşadık. Burada hatırlattıklarım sadece küçük bir kısmı. Bu olayların dışında da belki yüzlerce olay yaşadık. Ama seni bu kadar sevmem, bu olaylar sayesinde olmadı. Seni bu kadar çok sevdim ve her geçen gün daha çok seviyorum. Çünkü benimle birlikte güldün, benimle birlikte üzüldün. Yeri geldi, bir anne gibi beni teselli etmeye çalıştın. Benim için hayatında yapmayacağın şeyleri yaptın, nazıma katlandın, sinirimi çektin. Kendi içimde yaşadığım buhranlarda bana yardımcı olmaya çalıştın. Benimle birlikte hayaller kurdun, benimle birlikte geleceğimizi düşündün. Ve ben o geleceği çok sevdim. Seninle birlikte o geleceği yaşamak için sabırsızlanıyorum.",
    "Bugün, o geleceğe ilk hayalleri kurduğumuz zamana göre daha yakınız. Her geçen gün yan yana olmaya biraz daha yaklaşmaya devam edeceğiz.",
    "Bu süreçte iyi ki yanımdasın, iyi ki benimlesin güzel prensesim. Nice mutlu, güzel senelere! Seni ne kadar sevdiğimi söylesem de az kalır.",
  ],
  from: "Muhammet Furkan Türkkan",
  photo: "photos/son.jpg",
};

const PHONE_WALLPAPER = "photos/telefon.jpg";

const WRONG_NOTES = [
  "Olmadı, bir daha düşün.",
  "Yaklaştın gibi, tekrar dene.",
  "Hatırlıyorsun aslında.",
];

/* Art */

const C = {
  wall: "#1b3a3e",
  wallDark: "#16302f",
  floor: "#12282b",
  night: "#0b1c1f",
  frame: "#2c5559",
  wood: "#8a5a3b",
  woodDark: "#6b4329",
  woodLight: "#a06a45",
  amber: "#f2b45a",
  cream: "#f6ecdb",
  skin: "#e9b897",
  hair: "#3b2418",
};

const HERO = {
  skin: "#f0c4a5",
  skinShade: "#dfa98a",
  hairTop: "#3a2419",
  coat: "#1f1d22",
  coatLine: "#111014",
  tights: "#26222a",
  shoe: "#120f12",
  bag: "#141216",
  lips: "#c2323c",
  nails: "#b3202c",
  gold: "#e7b85c",
};

const WORLD_W = 1000;
const WORLD_H = 300;
const FLOOR_Y = 262;

const lamp = (x, len = 64) => `
  <ellipse cx="${x}" cy="${len + 70}" rx="130" ry="110" fill="url(#glow)"/>
  <line x1="${x}" y1="0" x2="${x}" y2="${len}" stroke="${C.night}" stroke-width="2"/>
  <path d="M${x - 20} ${len + 22}h40l-10-22h-20z" fill="${C.night}"/>
  <ellipse cx="${x}" cy="${len + 23}" rx="9" ry="3" fill="${C.amber}"/>`;

const cityWindow = (x, y, w, h) => {
  const lights = [];
  for (let i = 0; i < 18; i++) {
    const lx = x + 10 + ((i * 37) % (w - 20));
    const ly = y + 14 + ((i * 23) % (h - 28));
    lights.push(`<rect x="${lx}" y="${ly}" width="5" height="7" fill="${C.amber}" opacity="${0.25 + (i % 4) * 0.15}"/>`);
  }
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${C.night}"/>
    ${lights.join("")}
    <path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="${C.frame}" stroke-width="4"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="none" stroke="${C.frame}" stroke-width="5"/>`;
};

const plant = (x, dy = 0) => `
  <g transform="translate(0 ${dy})">
    <ellipse cx="${x - 10}" cy="196" rx="9" ry="20" fill="#3f6b4c" transform="rotate(-24 ${x - 10} 196)"/>
    <ellipse cx="${x + 10}" cy="194" rx="9" ry="22" fill="#4d7d59" transform="rotate(22 ${x + 10} 194)"/>
    <ellipse cx="${x}" cy="186" rx="8" ry="24" fill="#5a8c65"/>
    <path d="M${x - 15} 212h30l-5 40h-20z" fill="${C.woodLight}"/>
  </g>`;

const table = (x) => `
  <rect x="${x}" y="188" width="110" height="9" rx="2" fill="${C.wood}"/>
  <rect x="${x + 51}" y="197" width="8" height="56" fill="${C.woodDark}"/>
  <rect x="${x + 30}" y="251" width="50" height="5" rx="2" fill="${C.woodDark}"/>`;

const chair = (x) => `
  <path d="M${x} 150v105M${x} 205h40v50" stroke="${C.woodDark}" stroke-width="7" stroke-linecap="round" fill="none"/>`;

const icedCoffee = (x, y, s = 1) => `
  <g transform="translate(${x} ${y}) scale(${s})">
    <path d="M16 36L27 -20" stroke="${C.amber}" stroke-width="4" stroke-linecap="round"/>
    <path d="M0 0h30l-4 44h-22z" fill="${C.cream}" opacity=".25"/>
    <path d="M2 18h26l-2.5 26h-21z" fill="${C.woodDark}"/>
    <path d="M1.4 10h27.2l-.6 8h-26z" fill="#e9c9a0"/>
    <rect x="6" y="20" width="8" height="8" rx="1.5" fill="#fff" opacity=".35"/>
    <rect x="15" y="26" width="7" height="7" rx="1.5" fill="#fff" opacity=".3"/>
    <path d="M0 0h30l-4 44h-22z" fill="none" stroke="${C.cream}" stroke-opacity=".6" stroke-width="1.5"/>
  </g>`;

const defs = `
  <defs>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="${C.amber}" stop-opacity=".5"/>
      <stop offset="1" stop-color="${C.amber}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="hairGrad" gradientUnits="userSpaceOnUse" x1="0" y1="-151" x2="0" y2="-68">
      <stop offset="0" stop-color="#3a2419"/>
      <stop offset=".45" stop-color="#5a3a28"/>
      <stop offset=".75" stop-color="#a27650"/>
      <stop offset="1" stop-color="#cfa673"/>
    </linearGradient>
    <linearGradient id="caseGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#f3c6dc"/>
      <stop offset=".5" stop-color="#c993c4"/>
      <stop offset="1" stop-color="#f1b9d0"/>
    </linearGradient>
    <pattern id="plaid" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
      <rect width="10" height="10" fill="#ef7a63"/>
      <rect width="10" height="3" fill="#f5b6aa"/>
      <rect x="7" width="2.5" height="10" fill="#efe3d1" opacity=".75"/>
      <rect y="7" width="10" height="1.2" fill="#5c9c90"/>
      <rect x="3" width="1" height="10" fill="#6d4b3e" opacity=".7"/>
    </pattern>
  </defs>`;

const heroArt = () => `
  <g class="actor hero" id="hero" data-spot="me">
    <g class="flip">
      <ellipse cx="0" cy="0" rx="22" ry="4" fill="#000" opacity=".28"/>
      <g class="leg leg-a">
        <rect x="-10" y="-34" width="7" height="32" rx="3" fill="${HERO.tights}"/>
        <path d="M-12 -4h10v4h-12z" fill="${HERO.shoe}"/>
      </g>
      <g class="leg leg-b">
        <rect x="3" y="-34" width="7" height="32" rx="3" fill="${HERO.tights}"/>
        <path d="M2 -4h10l2 4h-12z" fill="${HERO.shoe}"/>
      </g>
      <g class="body">
        <path d="M0 -151C-17 -151 -23 -139 -23 -124C-23 -104 -27 -86 -23 -68L23 -68C27 -86 23 -104 23 -124C23 -139 17 -151 0 -151Z" fill="url(#hairGrad)"/>
        <path d="M-15 -107C-22 -105 -26 -99 -27 -90L-31 -32C-20 -29 20 -29 31 -32L27 -90C26 -99 22 -105 15 -107Z" fill="${HERO.coat}"/>
        <path d="M0 -94V-31M-20 -60c3 2 6 2 9 0M12 -48c3 2 6 2 9 0" stroke="${HERO.coatLine}" stroke-width="1.2" fill="none"/>

        <g class="arm-rest">
          <path d="M-23 -100C-31 -92 -33 -74 -31 -58" stroke="${HERO.coat}" stroke-width="10" stroke-linecap="round" fill="none"/>
          <path d="M-35 -57.5h8" stroke="${HERO.gold}" stroke-width="1.3"/>
          <circle cx="-31" cy="-53" r="4.2" fill="${HERO.skin}"/>
          <circle cx="-33.2" cy="-50" r="1.1" fill="${HERO.nails}"/>
          <circle cx="-30.2" cy="-49.3" r="1.1" fill="${HERO.nails}"/>
        </g>
        <g class="arm-selfie">
          <path d="M-23 -100C-36 -108 -38 -126 -31 -140" stroke="${HERO.coat}" stroke-width="9" stroke-linecap="round" fill="none"/>
          <path d="M-35.5 -136.5l8 1.4" stroke="${HERO.gold}" stroke-width="1.3"/>
          <rect x="-37" y="-164" width="12" height="20" rx="2.5" fill="url(#caseGrad)" stroke="#b5799a" stroke-width=".6"/>
          <rect x="-35" y="-162" width="5" height="5" rx="1.2" fill="#e9dfe6"/>
          <circle cx="-30.5" cy="-144" r="4.2" fill="${HERO.skin}"/>
          <circle cx="-27.6" cy="-147.5" r="1.1" fill="${HERO.nails}"/>
          <circle cx="-27.2" cy="-144.4" r="1.1" fill="${HERO.nails}"/>
        </g>

        <rect x="-5" y="-114" width="10" height="10" fill="${HERO.skinShade}"/>
        <path d="M-16 -110C-12 -100 12 -100 16 -110L18 -98C9 -90 -9 -90 -18 -98Z" fill="url(#plaid)"/>
        <path d="M-15 -99L-3 -97L-5 -54L-16 -57Z" fill="url(#plaid)"/>
        <path d="M3 -97L14 -100L13 -63L4 -61Z" fill="url(#plaid)"/>
        <path d="M-15 -56v4M-12 -55.5v4M-9 -55v4M-6 -54.5v4M5 -61v4M8 -61.5v4M11 -62v4" stroke="#ef7a63" stroke-width="1.2"/>

        <path d="M16 -103C13 -90 14 -76 17 -66M20 -104C26 -92 31 -76 33 -66" stroke="${HERO.bag}" stroke-width="2.2" fill="none"/>
        <path d="M12 -66H38L41 -34H9Z" fill="${HERO.bag}"/>
        <path d="M13 -60H37" stroke="#2c2a30" stroke-width="1.2"/>
        <path d="M23 -100C30 -92 30 -80 22 -72" stroke="${HERO.coat}" stroke-width="10" stroke-linecap="round" fill="none"/>
        <g class="hand-coffee">${icedCoffee(13, -95, 0.5)}</g>
        <circle cx="20" cy="-70" r="4.2" fill="${HERO.skin}"/>
        <circle cx="17.6" cy="-67.3" r="1.1" fill="${HERO.nails}"/>

        <ellipse cx="0" cy="-127" rx="14.5" ry="17" fill="${HERO.skin}"/>
        <path d="M-15.5 -128C-16 -145 -8 -151 0 -151C8 -151 16 -145 15.5 -128C13 -137 8 -142 2 -143.5L0 -139L-2 -143.5C-8 -142 -13 -137 -15.5 -128Z" fill="${HERO.hairTop}"/>
        <path d="M-15 -132C-21 -114 -21 -94 -17 -76C-15 -75 -12 -76 -11 -78C-14 -95 -13 -114 -10 -130Z" fill="url(#hairGrad)"/>
        <path d="M15 -132C21 -114 21 -94 17 -76C15 -75 12 -76 11 -78C14 -95 13 -114 10 -130Z" fill="url(#hairGrad)"/>
        <path d="M-9 -133.5Q-6 -135.5 -3 -134M9 -133.5Q6 -135.5 3 -134" stroke="${HERO.hairTop}" stroke-width="1.3" stroke-linecap="round" fill="none"/>
        <ellipse cx="-6" cy="-128.5" rx="1.9" ry="2.3" fill="#3b2216"/>
        <ellipse cx="6" cy="-128.5" rx="1.9" ry="2.3" fill="#3b2216"/>
        <circle cx="-5.4" cy="-129.3" r=".6" fill="#fff"/>
        <circle cx="6.6" cy="-129.3" r=".6" fill="#fff"/>
        <path d="M-8 -130.2l-1.4-1M8 -130.2l1.4-1" stroke="#3b2216" stroke-width=".9" stroke-linecap="round"/>
        <path d="M0 -126Q1.2 -122 -.6 -121.5" stroke="#d39a7c" stroke-width="1" fill="none" stroke-linecap="round"/>
        <circle cx="-9" cy="-121" r="2.6" fill="#f08a80" opacity=".35"/>
        <circle cx="9" cy="-121" r="2.6" fill="#f08a80" opacity=".35"/>
        <path class="lips-smile" d="M-3.6 -116.6Q-1.8 -118.2 0 -117.2Q1.8 -118.2 3.6 -116.6Q0 -113.6 -3.6 -116.6Z" fill="${HERO.lips}"/>
        <ellipse class="lips-kiss" cx="0" cy="-116.2" rx="2.3" ry="2" fill="${HERO.lips}"/>
      </g>
      <rect x="-28" y="-154" width="56" height="154" fill="none" pointer-events="all"/>
    </g>
  </g>`;

const kidArt = () => `
  <g class="actor kid" id="kid" data-spot="girl">
    <g class="flip">
      <ellipse cx="0" cy="0" rx="14" ry="3" fill="#000" opacity=".25"/>
      <g transform="scale(.6)">
        <g transform="translate(-250 -273)">
          <g class="leg leg-a">
            <rect x="236" y="236" width="9" height="34" rx="3" fill="${C.skin}"/>
            <rect x="232" y="266" width="16" height="7" rx="3" fill="${C.hair}"/>
          </g>
          <g class="leg leg-b">
            <rect x="255" y="236" width="9" height="34" rx="3" fill="${C.skin}"/>
            <rect x="252" y="266" width="16" height="7" rx="3" fill="${C.hair}"/>
          </g>
          <g class="body">
            <path d="M250 172l-34 70h68z" fill="#e8907a"/>
            <path d="M232 192l-22-26" stroke="${C.skin}" stroke-width="7" stroke-linecap="round"/>
            <path d="M268 192l14 26" stroke="${C.skin}" stroke-width="7" stroke-linecap="round"/>
            <circle cx="222" cy="150" r="11" fill="${C.hair}"/>
            <circle cx="278" cy="150" r="11" fill="${C.hair}"/>
            <circle cx="250" cy="152" r="24" fill="${C.skin}"/>
            <path d="M226 148c0-18 10-28 24-28s24 10 24 28c-6-9-15-13-24-13s-18 4-24 13z" fill="${C.hair}"/>
            <circle cx="242" cy="156" r="2.2" fill="${C.hair}"/>
            <circle cx="258" cy="156" r="2.2" fill="${C.hair}"/>
            <circle cx="236" cy="163" r="3.5" fill="#e8907a" opacity=".55"/>
            <circle cx="264" cy="163" r="3.5" fill="#e8907a" opacity=".55"/>
            <path d="M244 165c4 4 8 4 12 0" stroke="${C.hair}" stroke-width="2" fill="none" stroke-linecap="round"/>
          </g>
        </g>
      </g>
      <rect x="-22" y="-96" width="44" height="96" fill="none" pointer-events="all"/>
    </g>
  </g>`;

const world = () => `
  <svg id="world" viewBox="0 0 360 ${WORLD_H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Kafenin içi">
    ${defs}
    <rect width="${WORLD_W}" height="${WORLD_H}" fill="${C.wall}"/>
    <rect y="196" width="${WORLD_W}" height="18" fill="${C.wallDark}"/>
    <rect y="214" width="${WORLD_W}" height="86" fill="${C.floor}"/>
    <path d="M0 214H${WORLD_W}" stroke="${C.frame}" stroke-width="2"/>
    <path d="M0 276H${WORLD_W}" stroke="${C.night}" stroke-opacity=".5"/>

    ${cityWindow(60, 38, 200, 116)}
    ${lamp(190, 46)}
    ${plant(30)}
    ${chair(96)}
    ${table(136)}
    <g id="tableCoffee">${icedCoffee(158, 152.8, 0.8)}</g>
    <g id="phone">
      <ellipse class="phone-halo" cx="212" cy="184" rx="18" ry="7" fill="${C.amber}" opacity="0"/>
      <rect x="200" y="183" width="24" height="5" rx="1.5" fill="${C.night}"/>
      <rect class="phone-screen" x="202" y="183.6" width="20" height="2.2" rx="1" fill="${C.frame}"/>
    </g>

    <rect x="330" y="60" width="64" height="80" rx="2" fill="${C.night}" stroke="${C.wood}" stroke-width="4"/>
    <path transform="translate(0 10)" d="M362 104c-6-5-12-9-12-15a6 6 0 0 1 12-2a6 6 0 0 1 12 2c0 6-6 10-12 15z" fill="${C.amber}" opacity=".8"/>
    ${plant(432)}

    ${lamp(660, 24)}
    <rect x="480" y="34" width="150" height="92" rx="4" fill="${C.night}" stroke="${C.wood}" stroke-width="5"/>
    <text x="555" y="58" text-anchor="middle" font-family="Manrope, sans-serif" font-size="11" letter-spacing="4" fill="${C.amber}">MENÜ</text>
    <line x1="496" y1="68" x2="614" y2="68" stroke="${C.amber}" stroke-opacity=".4"/>
    <text x="555" y="94" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="18" fill="${C.cream}">Soğuk Kahve</text>
    <text x="555" y="113" text-anchor="middle" font-family="Manrope, sans-serif" font-size="10" fill="${C.amber}" opacity=".8">₺85 · bugün tek çeşit</text>
    <rect x="730" y="66" width="56" height="5" fill="${C.woodLight}"/>
    <rect x="736" y="48" width="12" height="18" rx="2" fill="${C.cream}" opacity=".3"/>
    <rect x="754" y="44" width="12" height="22" rx="2" fill="${C.cream}" opacity=".3"/>
    <rect x="772" y="50" width="10" height="16" rx="2" fill="${C.cream}" opacity=".3"/>
    <g transform="translate(424 -34)">
      <path d="M232 214c0-40 18-62 44-62s44 22 44 62z" fill="${C.frame}"/>
      <path d="M256 172h40v42h-40z" fill="${C.cream}" opacity=".9"/>
      <circle cx="276" cy="130" r="22" fill="${C.skin}"/>
      <path d="M254 126c0-18 10-26 22-26s22 8 22 26c-6-8-14-11-22-11s-16 3-22 11z" fill="${C.hair}"/>
      <circle cx="268" cy="132" r="2" fill="${C.hair}"/>
      <circle cx="284" cy="132" r="2" fill="${C.hair}"/>
      <path d="M269 141c4 3 10 3 14 0" stroke="${C.hair}" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>
    <rect x="496" y="136" width="58" height="40" rx="4" fill="#c9c2b6"/>
    <rect x="504" y="144" width="42" height="10" rx="2" fill="#8f877b"/>
    <rect x="518" y="158" width="14" height="10" rx="2" fill="#5d564d"/>
    <rect x="758" y="158" width="24" height="18" rx="3" fill="#2a2f31"/>
    <rect x="762" y="161" width="16" height="6" rx="1" fill="#a9c8b6"/>
    <rect x="470" y="176" width="330" height="12" fill="${C.woodLight}"/>
    <rect x="474" y="188" width="322" height="74" fill="${C.wood}"/>
    <path d="M474 212H796M474 238H796" stroke="${C.woodDark}" stroke-opacity=".5"/>
    <g id="counterCoffee">${icedCoffee(668, 140.8, 0.8)}</g>

    <ellipse cx="880" cy="70" rx="150" ry="80" fill="url(#glow)"/>
    <rect x="800" y="30" width="160" height="44" rx="4" fill="${C.night}" stroke="${C.amber}" stroke-opacity=".6" stroke-width="2"/>
    <text class="sign-text" id="signText" x="880" y="60" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-size="20" letter-spacing="4" fill="${C.cream}" opacity=".35">? ? ? ? ?</text>
    <rect x="830" y="96" width="100" height="166" rx="3" fill="${C.woodDark}"/>
    <rect x="842" y="110" width="76" height="80" rx="2" fill="${C.night}"/>
    <rect x="842" y="110" width="76" height="80" rx="2" fill="${C.amber}" opacity=".18"/>
    <path d="M880 110v80" stroke="${C.woodDark}" stroke-width="4"/>
    <circle cx="914" cy="220" r="5" fill="${C.amber}"/>
    ${plant(966)}

    <g fill="none" pointer-events="all">
      <rect data-spot="window" x="60" y="38" width="200" height="110"/>
      <rect data-spot="plant" x="12" y="160" width="40" height="96"/>
      <rect data-spot="plant" x="414" y="160" width="40" height="96"/>
      <rect data-spot="plant" x="948" y="160" width="40" height="96"/>
      <rect data-spot="frame" x="326" y="56" width="72" height="88"/>
      <rect data-spot="table" x="90" y="150" width="166" height="112"/>
      <rect data-spot="phone" x="192" y="166" width="40" height="28"/>
      <rect data-spot="counter" x="470" y="130" width="330" height="132"/>
      <rect data-spot="counter" x="656" y="60" width="90" height="72"/>
      <rect data-spot="menu" x="478" y="32" width="154" height="96"/>
      <rect data-spot="door" x="800" y="28" width="160" height="234"/>
    </g>

    ${kidArt()}
    ${heroArt()}

    <g id="marker" pointer-events="none">
      <g class="marker-bob">
        <path d="M-7 -12H7L0 0Z" fill="${C.amber}"/>
      </g>
    </g>
  </svg>`;

/* Story */

const SPOTS = {
  counter: { stand: 630, look: 700, marker: [700, 58] },
  table: { stand: 290, look: 190, marker: [190, 148] },
  phone: { stand: 280, look: 212, marker: [212, 164] },
  door: { stand: 880, look: 880, marker: [880, 22] },
  girl: { stand: () => kid.x - 48, look: () => kid.x, marker: () => [kid.x, 160] },
};

const STAGES = [
  {
    objective: "Tezgaha gidip sipariş ver",
    target: "counter",
    action: "Tezgaha yürü",
    intro: ["", "Gece sakin, masan pencerenin yanında. İlk kahveni sipariş etme vakti."],
  },
  { screen: "pay" },
  {
    objective: "Kahveni tezgahtan al",
    target: "counter",
    action: "Kahveni al",
    intro: ["Barista", "Ödeme tamam! Soğuk kahven tezgahta, buyur."],
  },
  {
    objective: "Kahvenle masana geç",
    target: "table",
    action: "Masaya geç",
    intro: ["", "Mis gibi kokuyor. Şimdi masana geç."],
  },
  {
    objective: "Masadaki telefona bak",
    target: "phone",
    action: "Telefona bak",
    intro: ["", "Masada benim telefonum duruyor. Ekranı yanıp sönüyor."],
  },
  { screen: "lock" },
  {
    objective: "Küçük kızla konuş",
    target: "girl",
    action: "Kızla konuş",
    intro: ["Küçük kız", "Merhaba! Adımı bilirsen sana bir sır söyleyeceğim."],
  },
  {
    objective: "Kafeden çık",
    target: "door",
    action: "Kapıya yürü",
    intro: ["Masal", "Sır şu: kapıya bak."],
  },
  { screen: "letter" },
];

const QUESTIONS = {
  order: {
    who: "Barista",
    say: "Hoş geldin! Bugün tek çeşidimiz var: soğuk kahve. Ama önce bir soru.",
    title: "Pikniğimizde yaptığımız soğuk kahvenin gizli malzemesi neydi?",
    placeholder: "gizli malzeme",
    answers: ["dondurma"],
    success: "Bildin! Kahven hazırlanıyor, kartla ödeyelim.",
    onRight: () => setTimeout(() => setStage(1), 1700),
  },
  girl: {
    who: "Küçük kız",
    say: "Hadi, adımı tahmin et.",
    title: "Küçük kızın adı ne?",
    hint: "İpucu: bizim kızla aynı isimde.",
    placeholder: "onun adı",
    answers: ["masal"],
    successWho: "Masal",
    success: "Evet, benim adım Masal! Sır şu: kapıya bak.",
    onRight: () => setStage(7, { intro: false }),
  },
  door: {
    who: "",
    say: "Kapının üstündeki tabelanın harfleri silinmiş.",
    title: "Kafeden çıkarken tabelaya bakıyorsun. Kafenin adı neydi?",
    hint: "İpucu: seni ilk öptüğüm yer.",
    placeholder: "kafenin adı",
    answers: ["mackbear", "macbear", "mackbeer"],
    success: "Tabela yandı: MACKBEAR.",
    onRight: () => {
      setSign(true);
      setTimeout(() => {
        hero.el.classList.add("is-gone");
        setTimeout(() => setStage(8), 900);
      }, 1700);
    },
  },
};

const FLAVOR = {
  window: ["", "Şehrin ışıkları yanıyor. Güzel bir gece."],
  plant: ["", "Bitki çok bakımlı. Belli ki biri onu çok seviyor."],
  frame: ["", "Duvarda küçük bir kalp asılı. Bu kafe bizi tanıyor gibi."],
  menu: ["", "Menüde tek bir şey yazıyor: Soğuk Kahve."],
};

const STAND_BY_STAGE = { 0: 290, 2: 630, 3: 630 };
const SPEED = 125;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const $ = (id) => document.getElementById(id);
const screens = document.querySelectorAll(".screen");
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const resolve = (value) => (typeof value === "function" ? value() : value);

let stage = 0;
let mode = "free";
let question = null;

function show(name) {
  screens.forEach((screen) => {
    screen.classList.toggle("is-active", screen.dataset.screen === name);
  });
  window.scrollTo(0, 0);
}

function normalize(value) {
  return value
    .toLocaleLowerCase("tr")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

/* World */

const stageEl = $("stage");
stageEl.insertAdjacentHTML("afterbegin", world());
const svg = $("world");
const markerEl = $("marker");
const counterCoffee = $("counterCoffee");
const tableCoffee = $("tableCoffee");
const phoneEl = $("phone");
const tipEl = $("stageTip");

function makeActor(el, x, speed) {
  return { el, flip: el.querySelector(".flip"), x, dir: 1, target: null, onArrive: null, speed };
}

const hero = makeActor($("hero"), 290, SPEED);
const kid = makeActor($("kid"), 380, SPEED * 1.2);
const actors = [hero, kid];

function place(actor) {
  actor.el.setAttribute("transform", `translate(${actor.x.toFixed(1)} ${FLOOR_Y})`);
  actor.flip.setAttribute("transform", `scale(${actor.dir} 1)`);
}

let camX = 0;
let viewW = 360;
let rafId = 0;
let last = 0;

function measure() {
  const rect = stageEl.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  viewW = clamp((WORLD_H * rect.width) / rect.height, 200, WORLD_W);
}

function cameraTarget() {
  return clamp(hero.x - viewW / 2, 0, WORLD_W - viewW);
}

function applyCamera() {
  svg.setAttribute("viewBox", `${camX.toFixed(1)} 0 ${viewW.toFixed(1)} ${WORLD_H}`);
}

function snapCamera() {
  measure();
  camX = cameraTarget();
  applyCamera();
}

function stepCamera(dt) {
  const target = cameraTarget();
  camX += (target - camX) * (reduceMotion ? 1 : Math.min(1, dt * 4));
  if (Math.abs(target - camX) < 0.3) camX = target;
  applyCamera();
  return camX === target;
}

function updatePlace() {
  $("scenePlace").textContent = hero.x < 420 ? "Masa" : hero.x < 810 ? "Tezgah" : "Kapı";
}

function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  let moving = false;

  for (const actor of actors) {
    if (actor.target === null) continue;
    const dx = actor.target - actor.x;
    const step = reduceMotion ? Infinity : actor.speed * dt;
    if (Math.abs(dx) <= step) {
      actor.x = actor.target;
      actor.target = null;
      actor.el.classList.remove("is-walking");
      place(actor);
      const done = actor.onArrive;
      actor.onArrive = null;
      if (done) done();
    } else {
      actor.x += Math.sign(dx) * step;
      actor.dir = Math.sign(dx);
      actor.el.classList.add("is-walking");
      place(actor);
    }
    if (actor.target !== null) moving = true;
  }

  const settled = stepCamera(dt);
  updatePlace();
  updateMarker();
  rafId = moving || !settled ? requestAnimationFrame(tick) : 0;
}

function loop() {
  if (rafId) return;
  last = performance.now();
  rafId = requestAnimationFrame(tick);
}

function moveActor(actor, x, onArrive) {
  actor.target = clamp(x, 24, WORLD_W - 24);
  actor.onArrive = onArrive || null;
  loop();
}

function face(actor, x) {
  if (x !== actor.x) actor.dir = Math.sign(x - actor.x);
  place(actor);
}

function updateMarker() {
  const target = STAGES[stage]?.target;
  const visible = mode === "free" && target;
  markerEl.style.display = visible ? "" : "none";
  if (!visible) return;
  const [mx, my] = resolve(SPOTS[target].marker);
  const left = camX + 8;
  const right = camX + viewW - 8;
  if (mx < left) markerEl.setAttribute("transform", `translate(${left} 150) rotate(90)`);
  else if (mx > right) markerEl.setAttribute("transform", `translate(${right} 150) rotate(-90)`);
  else markerEl.setAttribute("transform", `translate(${mx} ${my})`);
}

function setSign(lit) {
  const sign = $("signText");
  sign.textContent = lit ? "MACKBEAR" : "? ? ? ? ?";
  sign.setAttribute("opacity", lit ? "1" : ".35");
  sign.classList.toggle("is-lit", lit);
}

function applyWorld(n) {
  counterCoffee.style.display = n === 2 ? "" : "none";
  tableCoffee.style.display = n >= 4 ? "" : "none";
  phoneEl.classList.toggle("is-glowing", n === 4);
  hero.el.classList.toggle("has-coffee", n === 3);
  hero.el.classList.remove("is-gone", "is-selfie", "is-walking");
  hero.x = STAND_BY_STAGE[n] ?? 280;
  hero.dir = 1;
  hero.target = null;
  kid.el.style.display = n >= 6 ? "" : "none";
  kid.x = 380;
  kid.dir = -1;
  kid.target = null;
  actors.forEach(place);
  setSign(n >= 8);
  updatePlace();
}

/* Panel */

const bubble = $("bubble");
const form = $("answerForm");
const input = $("answerInput");
const note = $("answerNote");
const actionBtn = $("actionBtn");
const hintEl = $("sceneHint");
const titleEl = $("sceneTitle");
const objectiveEl = $("objective");
const progress = $("progress");

progress.innerHTML = Array.from({ length: STAGES.length - 1 }, () => "<span></span>").join("");
const progressEls = progress.querySelectorAll("span");

function renderProgress() {
  progressEls.forEach((el, i) => el.classList.toggle("is-done", i < stage));
}

function say(who, text) {
  if (!text) {
    bubble.hidden = true;
    return;
  }
  $("bubbleWho").textContent = who || "";
  $("bubbleText").textContent = text;
  bubble.hidden = false;
  bubble.style.animation = "none";
  void bubble.offsetWidth;
  bubble.style.animation = "";
}

function clearQuestion() {
  question = null;
  titleEl.textContent = "";
  hintEl.hidden = true;
  form.hidden = true;
  note.textContent = "";
  note.className = "answer-note";
}

function ask(q) {
  mode = "ask";
  question = q;
  say(q.who, q.say);
  titleEl.textContent = q.title;
  hintEl.textContent = q.hint || "";
  hintEl.hidden = !q.hint;
  input.value = "";
  input.placeholder = q.placeholder || "";
  form.hidden = false;
  note.textContent = "";
  actionBtn.hidden = true;
  objectiveEl.hidden = true;
  updateMarker();
}

function setStage(n, { intro = true } = {}) {
  stage = n;
  renderProgress();
  const s = STAGES[n];
  if (s.screen === "pay") return openPay();
  if (s.screen === "lock") return openLock();
  if (s.screen === "letter") return openLetter();

  mode = "free";
  clearQuestion();
  if (intro && s.intro) say(...s.intro);
  $("objectiveText").textContent = s.objective;
  objectiveEl.hidden = false;
  actionBtn.textContent = s.action;
  actionBtn.hidden = false;
  updateMarker();
}

function openCafe(n) {
  applyWorld(n);
  show("scene");
  snapCamera();
}

/* Interaction */

function handleSpot(name) {
  if (name === "counter") {
    if (stage === 0) return ask(QUESTIONS.order);
    if (stage === 2) {
      counterCoffee.style.display = "none";
      hero.el.classList.add("has-coffee");
      return setStage(3);
    }
    return say("Barista", "Afiyet olsun!");
  }
  if (name === "table") {
    if (stage === 3) {
      hero.el.classList.remove("has-coffee");
      tableCoffee.style.display = "";
      phoneEl.classList.add("is-glowing");
      return setStage(4);
    }
    if (stage < 3) return say("", stage === 2 ? "Önce kahveni tezgahtan al." : "Masan seni bekliyor. Önce bir kahve lazım.");
    return say("", "Kahven masada, buz gibi.");
  }
  if (name === "phone") {
    if (stage === 4) {
      mode = "busy";
      updateMarker();
      return setTimeout(() => setStage(5), 350);
    }
    if (stage < 4) return say("", "Masada bir telefon duruyor. Kimin acaba?");
    return say("", "Telefonun kilidi açık. Her şey yolunda.");
  }
  if (name === "girl") {
    if (stage === 6) return ask(QUESTIONS.girl);
    return say("Masal", "Kapıya bak!");
  }
  if (name === "door") {
    if (stage === 7) return ask(QUESTIONS.door);
    return say("", "Daha gitmek yok, bu gece yeni başlıyor.");
  }
  if (FLAVOR[name]) say(...FLAVOR[name]);
}

function selfie() {
  hero.el.classList.add("is-selfie");
  say("", "Asansör pozu. Her zamanki gibi kusursuz.");
  clearTimeout(selfie.timer);
  selfie.timer = setTimeout(() => hero.el.classList.remove("is-selfie"), 1800);
}

function goToSpot(name, el) {
  if (name === "me") return selfie();
  hero.el.classList.remove("is-selfie");
  const spot = SPOTS[name];
  let stand;
  let look;
  if (spot) {
    stand = resolve(spot.stand);
    look = resolve(spot.look);
  } else {
    const box = el.getBBox();
    look = box.x + box.width / 2;
    stand = look + (look > hero.x ? -40 : 40);
  }
  moveActor(hero, stand, () => {
    face(hero, look);
    handleSpot(name);
  });
}

function toWorldX(event) {
  const point = svg.createSVGPoint();
  point.x = event.clientX;
  point.y = event.clientY;
  return point.matrixTransform(svg.getScreenCTM().inverse()).x;
}

function hideTip() {
  tipEl.classList.add("is-hidden");
}

svg.addEventListener("click", (event) => {
  if (mode !== "free") return;
  hideTip();
  const spotEl = event.target.closest("[data-spot]");
  if (spotEl) return goToSpot(spotEl.dataset.spot, spotEl);
  hero.el.classList.remove("is-selfie");
  moveActor(hero, toWorldX(event));
});

actionBtn.addEventListener("click", () => {
  if (mode !== "free") return;
  hideTip();
  goToSpot(STAGES[stage].target);
});

document.addEventListener("keydown", (event) => {
  if (mode !== "free" || event.target === input) return;
  if (!document.querySelector('[data-screen="scene"]').classList.contains("is-active")) return;
  if (event.key === "ArrowLeft") moveActor(hero, hero.x - 90);
  if (event.key === "ArrowRight") moveActor(hero, hero.x + 90);
});

window.addEventListener("resize", () => {
  measure();
  camX = cameraTarget();
  applyCamera();
});

function isCorrect(value, answers) {
  const guess = normalize(value);
  if (!guess) return false;
  return answers.some((answer) => guess === answer || guess.startsWith(answer));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (mode !== "ask" || !question) return;
  const q = question;

  if (!isCorrect(input.value, q.answers)) {
    form.classList.remove("is-wrong");
    void form.offsetWidth;
    form.classList.add("is-wrong");
    note.textContent = WRONG_NOTES[Math.floor(Math.random() * WRONG_NOTES.length)];
    note.className = "answer-note is-wrong";
    if (navigator.vibrate) navigator.vibrate(90);
    return;
  }

  mode = "busy";
  input.blur();
  clearQuestion();
  progressEls[stage]?.classList.add("is-done");
  say(q.successWho ?? q.who, q.success);
  q.onRight();
});

form.addEventListener("animationend", () => form.classList.remove("is-wrong"));

/* Keypads */

function makePad({ screen, keys, dots, code, onWrong, onReset, onRight }) {
  const dotEls = dots.querySelectorAll("span");
  let entered = "";
  let busy = false;

  const render = () => dotEls.forEach((dot, i) => dot.classList.toggle("is-filled", i < entered.length));

  const press = (key) => {
    if (busy) return;
    if (key === "erase") {
      entered = entered.slice(0, -1);
      render();
      return;
    }
    if (entered.length >= code.length) return;
    entered += key;
    render();
    if (entered.length < code.length) return;

    busy = true;
    setTimeout(() => {
      if (entered === code) {
        onRight();
        return;
      }
      onWrong();
      if (navigator.vibrate) navigator.vibrate(120);
      setTimeout(() => {
        entered = "";
        render();
        onReset();
        busy = false;
      }, 700);
    }, 180);
  };

  keys.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-key]");
    if (button) press(button.dataset.key);
  });

  document.addEventListener("keydown", (event) => {
    if (!screen.classList.contains("is-active")) return;
    if (/^[0-9]$/.test(event.key)) press(event.key);
    if (event.key === "Backspace") press("erase");
  });

  return {
    reset() {
      entered = "";
      busy = false;
      render();
    },
  };
}

/* Card payment */

const payScreen = document.querySelector('[data-screen="pay"]');
const pos = $("pos");
const posPrompt = $("posPrompt");

const payPad = makePad({
  screen: payScreen,
  keys: $("posKeys"),
  dots: $("posDots"),
  code: CARD_PIN,
  onWrong() {
    pos.classList.remove("is-wrong");
    void pos.offsetWidth;
    pos.classList.add("is-wrong");
    posPrompt.textContent = "HATALI PIN";
    posPrompt.className = "pos-prompt is-wrong";
  },
  onReset() {
    posPrompt.textContent = "PIN GİRİN";
    posPrompt.className = "pos-prompt";
  },
  onRight() {
    posPrompt.textContent = "ONAYLANDI";
    posPrompt.className = "pos-prompt is-right";
    setTimeout(() => {
      openCafe(2);
      setStage(2);
    }, 1300);
  },
});

pos.addEventListener("animationend", () => pos.classList.remove("is-wrong"));

function openPay() {
  payPad.reset();
  posPrompt.textContent = "PIN GİRİN";
  posPrompt.className = "pos-prompt";
  show("pay");
}

/* Phone lock */

const lockScreen = document.querySelector('[data-screen="lock"]');
const lockDots = $("lockDots");
const lockHint = $("lockHint");
const LOCK_HINT = "Şifre: bizim şifremiz";

function girlArrives() {
  openCafe(6);
  kid.x = 900;
  place(kid);
  mode = "busy";
  clearQuestion();
  objectiveEl.hidden = true;
  actionBtn.hidden = true;
  updateMarker();
  say("", "Kapı açıldı. İçeri küçük bir kız girdi.");
  moveActor(kid, 380, () => {
    face(hero, kid.x);
    setStage(6);
  });
}

const lockPad = makePad({
  screen: lockScreen,
  keys: $("lockKeys"),
  dots: lockDots,
  code: PHONE_CODE,
  onWrong() {
    lockDots.classList.add("is-wrong");
    lockHint.textContent = "Yanlış şifre";
    lockHint.classList.add("is-wrong");
  },
  onReset() {
    lockDots.classList.remove("is-wrong");
    lockHint.textContent = LOCK_HINT;
    lockHint.classList.remove("is-wrong");
  },
  onRight() {
    lockScreen.classList.add("is-leaving");
    setTimeout(() => {
      lockScreen.classList.remove("is-leaving");
      girlArrives();
    }, 560);
  },
});

function tickClock() {
  const now = new Date();
  $("lockTime").textContent = now.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });
  $("lockDate").textContent = now.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" });
}

function openLock() {
  lockPad.reset();
  lockHint.textContent = LOCK_HINT;
  lockHint.classList.remove("is-wrong");
  lockDots.classList.remove("is-wrong");
  tickClock();
  show("lock");
}

tickClock();
setInterval(tickClock, 15000);

const wallpaper = new Image();
wallpaper.onload = () => {
  const el = $("lockWallpaper");
  el.style.backgroundImage = `url("${PHONE_WALLPAPER}")`;
  el.classList.add("has-image");
};
wallpaper.src = PHONE_WALLPAPER;

/* Letter */

function openLetter() {
  $("letterTo").textContent = LETTER.to;
  $("letterText").innerHTML = "";
  LETTER.paragraphs.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    $("letterText").appendChild(p);
  });
  $("letterFrom").textContent = LETTER.from;

  const figure = $("finalPhoto");
  const img = $("finalPhotoImg");
  figure.classList.remove("has-image");
  img.onload = () => figure.classList.add("has-image");
  img.onerror = () => figure.classList.remove("has-image");
  img.src = LETTER.photo;

  show("letter");
}

/* Music */

// The official video (pl-V1ZjhbUk) blocks embedding, so these are uploads of the same Ellerine Sağlık recording, tried in order.
const SONG_IDS = ["_vJrONg1zyU", "UEEW8LiDRTw", "T_-DFsoPggQ"];
const musicBtn = $("musicBtn");
let player = null;
let playerReady = false;
let songIndex = 0;
let musicOn = true;
let heard = false;
let started = false;

window.onYouTubeIframeAPIReady = () => {
  player = new YT.Player("ytPlayer", {
    width: 200,
    height: 200,
    videoId: SONG_IDS[0],
    playerVars: { autoplay: 1, mute: 1, controls: 0, playsinline: 1 },
    events: {
      onReady() {
        playerReady = true;
        musicBtn.hidden = false;
        if (heard && musicOn) startMusic();
      },
      onStateChange(event) {
        if (event.data === YT.PlayerState.ENDED) {
          player.seekTo(0, true);
          player.playVideo();
        }
      },
      onError() {
        songIndex += 1;
        if (songIndex < SONG_IDS.length) player.loadVideoById(SONG_IDS[songIndex]);
      },
    },
  });
};

const ytScript = document.createElement("script");
ytScript.src = "https://www.youtube.com/iframe_api";
document.head.appendChild(ytScript);

function startMusic() {
  if (!playerReady) return;
  if (!started) {
    started = true;
    player.seekTo(0, true);
  }
  player.unMute();
  player.setVolume(55);
  player.playVideo();
}

function renderMusic() {
  musicBtn.classList.toggle("is-off", !musicOn);
  musicBtn.setAttribute("aria-label", musicOn ? "Müziği kapat" : "Müziği aç");
}

function firstGesture(event) {
  if (heard || event.target.closest?.("#musicBtn")) return;
  heard = true;
  if (musicOn) startMusic();
}

document.addEventListener("click", firstGesture, true);
document.addEventListener("keydown", firstGesture, true);

musicBtn.addEventListener("click", () => {
  if (!heard) {
    heard = true;
    musicOn = true;
  } else {
    musicOn = !musicOn;
  }
  if (musicOn) startMusic();
  else if (playerReady) player.pauseVideo();
  renderMusic();
});

openCafe(0);
setStage(0);
