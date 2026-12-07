/**
 * Illustrations au trait du RESPAC, dessinées pour le site (viewBox 480 × 360).
 * Trait à la couleur du texte (currentColor), touches de rouge RESPAC et des couleurs du drapeau.
 * Classes, définies dans global.css : bg (fond), p (papier), r (trait rouge), rf (aplat rouge),
 * gf / yf (aplats vert et jaune du drapeau), beam (faisceau), strip / holes (pellicule).
 */

const person = (cx: number, cy: number) =>
  `<circle class="p" cx="${cx}" cy="${cy}" r="30"/><circle cx="${cx}" cy="${cy - 7}" r="8"/><path d="M${cx - 14} ${cy + 18}a14 12 0 0 1 28 0"/>`;

const reel = (cx: number, cy: number, r: number) =>
  `<circle class="p" cx="${cx}" cy="${cy}" r="${r}"/><circle cx="${cx}" cy="${cy}" r="5"/>` +
  [0, 120, 240]
    .map((a) => {
      const rad = ((a - 90) * Math.PI) / 180;
      const d = r * 0.52;
      return `<circle cx="${(cx + d * Math.cos(rad)).toFixed(1)}" cy="${(cy + d * Math.sin(rad)).toFixed(1)}" r="${(r * 0.2).toFixed(1)}"/>`;
    })
    .join("");

const sparkle = (x: number, y: number, s = 7) => `<path class="r" d="M${x} ${y - s}v${2 * s}M${x - s} ${y}h${2 * s}"/>`;

export const illustrations = {
  /** Le réseau : les professionnels reliés autour du RESPAC (étoile du drapeau au centre). */
  reseau: `
    <path class="bg" d="M62 196c-12-78 52-140 150-150 104-10 208 22 230 104 22 82-40 158-142 170C192 332 74 280 62 196z"/>
    <g class="r" stroke-dasharray="1 10">
      <path d="M240 184 116 112M240 184 372 98M240 184 402 246M240 184 268 310M240 184 100 262"/>
    </g>
    ${person(116, 112)}${person(372, 98)}${person(402, 246)}${person(268, 300)}${person(100, 262)}
    <circle class="p" cx="240" cy="184" r="50"/>
    <circle class="r" cx="240" cy="184" r="40"/>
    <path class="gf" d="M240.0 160.0 L245.9 175.9 L262.8 176.6 L249.5 187.1 L254.1 203.4 L240.0 194.0 L225.9 203.4 L230.5 187.1 L217.2 176.6 L234.1 175.9Z"/>
    ${sparkle(318, 168)}${sparkle(168, 52, 5)}
  `,

  /** La production : caméra sur trépied et sa pellicule. */
  camera: `
    <path class="bg" d="M70 210c-8-84 66-150 164-156 104-6 192 46 204 128 12 86-64 146-170 150C162 336 78 290 70 210z"/>
    <path class="strip" d="M160 214c-40 6-62 30-84 58s-30 46-30 64"/>
    <path class="holes" d="M160 214c-40 6-62 30-84 58s-30 46-30 64"/>
    <path d="M226 244 176 334M230 244v90M234 244l52 90"/>
    <rect class="p" x="206" y="236" width="48" height="12" rx="3"/>
    <path d="M190 150 166 118M268 150l24-32"/>
    ${reel(184, 108, 38)}${reel(276, 108, 38)}
    <rect class="p" x="150" y="148" width="160" height="92" rx="10"/>
    <path class="p" d="M310 174l46-18v76l-46-18z"/>
    <path d="M356 150v88"/>
    <circle class="rf" cx="172" cy="170" r="7"/>
    <path d="M190 214h70"/>
    ${sparkle(398, 112)}${sparkle(116, 170, 5)}
  `,

  /** L'actualité : la une d'un journal et un micro. */
  journal: `
    <path class="bg" d="M58 188c-6-86 72-144 172-146 102-2 198 52 196 138-2 88-80 140-182 142C142 324 64 270 58 188z"/>
    <rect class="p" x="112" y="62" width="214" height="252" rx="6"/>
    <rect class="rf" x="134" y="86" width="116" height="16"/>
    <path d="M270 94h34M134 120h170"/>
    <rect class="p" x="134" y="138" width="86" height="72"/>
    <path d="M134 196l26-28 22 20 14-12 24 22"/>
    <circle class="yf" cx="200" cy="158" r="8"/>
    <path d="M238 144h66M238 162h66M238 180h48M238 198h60M134 232h170M134 250h170M134 268h120M134 286h150"/>
    <path d="M372 248v44M350 300h44M342 214a30 30 0 0 0 60 0"/>
    <rect class="p" x="350" y="136" width="44" height="88" rx="22"/>
    <path d="M350 168h44M350 186h44"/>
    <path class="r" d="M350 204h44"/>
    ${sparkle(86, 104)}${sparkle(420, 98, 5)}
  `,

  /** L'agenda : un calendrier et un billet de festival. */
  agenda: `
    <path class="bg" d="M66 198c-10-86 60-148 160-152 104-4 200 48 206 134 6 88-70 140-174 144C152 328 76 282 66 198z"/>
    <rect class="p" x="96" y="80" width="214" height="214" rx="8"/>
    <path class="rf" d="M104 80h198a8 8 0 0 1 8 8v40H96V88a8 8 0 0 1 8-8z"/>
    <path d="M96 128h214M140 64v32M266 64v32"/>
    <g class="dots">
      <circle cx="132" cy="166" r="4"/><circle cx="176" cy="166" r="4"/><circle cx="220" cy="166" r="4"/><circle cx="264" cy="166" r="4"/>
      <circle cx="132" cy="210" r="4"/><circle cx="176" cy="210" r="4"/><circle cx="264" cy="210" r="4"/>
      <circle cx="132" cy="254" r="4"/><circle cx="176" cy="254" r="4"/><circle cx="220" cy="254" r="4"/>
    </g>
    <circle class="r" cx="220" cy="210" r="18"/>
    <circle class="rf" cx="220" cy="210" r="4"/>
    <g transform="rotate(-12 340 230)">
      <path class="p" d="M262 196h156v22a12 12 0 0 0 0 24v22H262v-22a12 12 0 0 0 0-24z"/>
      <path stroke-dasharray="4 7" d="M302 200v60"/>
      <path d="M322 214h70M322 232h52M322 250h62"/>
      <path class="gf" d="M282.0 222.0 L284.4 228.2 L291.0 228.4 L285.8 232.6 L287.6 238.9 L282.0 235.3 L276.4 238.9 L278.2 232.6 L273.0 228.4 L279.6 228.2Z"/>
    </g>
    ${sparkle(400, 120)}${sparkle(70, 300, 5)}
  `,

  /** Les salles : un projecteur et son faisceau sur l'écran. */
  projecteur: `
    <path class="bg" d="M54 196c-8-82 66-146 168-150 104-4 210 46 214 132 4 88-78 144-184 146C146 326 62 278 54 196z"/>
    <path class="beam" d="M214 196 368 112v176l-154-62z"/>
    <path d="M90 166l12-36M168 166l-12-36"/>
    ${reel(104, 108, 32)}${reel(166, 108, 32)}
    <rect class="p" x="70" y="160" width="134" height="76" rx="8"/>
    <rect class="p" x="204" y="188" width="22" height="46" rx="3"/>
    <path d="M100 236l-18 64M176 236l18 64M70 300h150"/>
    <circle class="rf" cx="92" cy="182" r="6"/>
    <path d="M118 212h62"/>
    <rect class="p" x="368" y="94" width="70" height="210"/>
    <path class="rf" d="M368 94h70v18h-70z"/>
    <path class="r" d="M380 126v164M426 126v164"/>
    ${sparkle(300, 70)}${sparkle(276, 320, 5)}
  `,

  /** Le cadre légal : la balance et le texte de loi. */
  balance: `
    <path class="bg" d="M64 200c-8-86 64-148 166-152 104-4 200 50 204 136 4 86-74 138-178 140C150 326 72 282 64 200z"/>
    <rect class="p" x="318" y="226" width="96" height="96" rx="4"/>
    <path d="M334 250h64M334 266h64M334 282h44"/>
    <path class="r" d="M334 302h36"/>
    <path d="M240 96v196"/>
    <path class="p" d="M196 292h88l12 18H184z"/>
    <path d="M122 132l236-28"/>
    <circle class="rf" cx="240" cy="88" r="10"/>
    <path d="M122 132 92 206M122 132l30 74M358 104l-30 74M358 104l30 74"/>
    <path class="p" d="M84 206h76a38 26 0 0 1-76 0z"/>
    <path class="p" d="M320 178h76a38 26 0 0 1-76 0z"/>
    ${sparkle(160, 64, 6)}${sparkle(420, 120, 5)}
  `,

  /** Tourner au Sénégal : le baobab, le soleil et le repère de tournage. */
  carte: `
    <path class="bg" d="M60 194c-8-84 66-146 168-150 104-4 204 48 208 134 4 88-76 142-180 144C146 324 68 278 60 194z"/>
    <circle class="yf" cx="350" cy="102" r="32"/>
    <path d="M60 292c90-22 270-22 360 2"/>
    <path d="M200 172c-20-18-42-24-66-24M208 170c-4-26-12-46-26-62M222 170c8-26 22-40 46-48M232 174c22-10 46-10 68-4"/>
    <g class="gf">
      <circle cx="126" cy="144" r="13"/><circle cx="142" cy="136" r="11"/><circle cx="114" cy="154" r="9"/>
      <circle cx="178" cy="102" r="12"/><circle cx="192" cy="94" r="10"/>
      <circle cx="270" cy="118" r="13"/><circle cx="286" cy="112" r="10"/>
      <circle cx="302" cy="168" r="12"/><circle cx="314" cy="160" r="9"/>
    </g>
    <path class="p" d="M178 294c12-40 16-84 8-126h52c-6 42-2 86 14 126z"/>
    <path d="M206 200c-2 20 0 40 4 58"/>
    <path class="rf" d="M330 262c-20-26-30-40-30-56a30 30 0 0 1 60 0c0 16-10 30-30 56z"/>
    <circle class="p" cx="330" cy="206" r="10"/>
    <ellipse class="r" cx="330" cy="282" rx="18" ry="5"/>
    ${sparkle(92, 92, 6)}
  `,

  /** L'économie du secteur : croissance, recettes et billetterie. */
  economie: `
    <path class="bg" d="M62 196c-8-84 64-146 166-150 104-4 204 48 208 134 4 88-76 142-180 144C148 326 70 280 62 196z"/>
    <path d="M104 296h290"/>
    <rect class="p" x="150" y="232" width="40" height="64"/>
    <rect class="p" x="210" y="196" width="40" height="100"/>
    <rect class="p" x="270" y="158" width="40" height="138"/>
    <rect class="p" x="330" y="116" width="40" height="180"/>
    <path class="r" d="M140 214l64-40 58 14 96-92"/>
    <path class="r" d="M330 94h30v30"/>
    <g>
      <ellipse class="yf" cx="96" cy="278" rx="30" ry="10"/>
      <path class="yf" d="M66 278v-14a30 10 0 0 1 60 0v14"/>
      <ellipse class="yf" cx="96" cy="250" rx="30" ry="10"/>
      <path class="yf" d="M66 250v-14a30 10 0 0 1 60 0v14"/>
      <ellipse class="yf" cx="96" cy="222" rx="30" ry="10"/>
    </g>
    ${sparkle(410, 70, 6)}${sparkle(86, 150, 5)}
  `,

  /** L'adhésion : la carte de membre du RESPAC. */
  adhesion: `
    <path class="bg" d="M64 196c-8-84 66-146 168-150 104-4 204 48 208 134 4 88-76 142-180 144C150 326 72 280 64 196z"/>
    <rect class="p" x="92" y="96" width="270" height="176" rx="14"/>
    <path class="rf" d="M106 96h242a14 14 0 0 1 14 14v32H92v-32a14 14 0 0 1 14-14z"/>
    <rect class="p" x="296" y="108" width="44" height="24" stroke="none"/>
    <rect class="gf" x="300" y="112" width="12" height="16"/>
    <rect class="yf" x="312" y="112" width="12" height="16"/>
    <rect class="rf" x="324" y="112" width="12" height="16"/>
    <circle cx="156" cy="202" r="34"/>
    <circle cx="156" cy="192" r="11"/>
    <path d="M136 226a20 16 0 0 1 40 0"/>
    <path d="M210 184h120M210 208h90M210 232h60"/>
    <circle class="p" cx="364" cy="268" r="34"/>
    <circle class="r" cx="364" cy="268" r="26"/>
    <path class="r" d="M352 268l9 9 17-18"/>
    ${sparkle(110, 70, 6)}${sparkle(424, 180, 5)}
  `,

  /** Le contact : l'enveloppe, la bulle de dialogue et l'avion de papier. */
  contact: `
    <path class="bg" d="M62 198c-8-84 64-146 166-150 104-4 204 48 208 134 4 88-76 142-180 144C148 328 70 282 62 198z"/>
    <rect class="p" x="98" y="150" width="226" height="148" rx="6"/>
    <path d="M98 154l113 86 113-86M98 296l82-70M324 296l-82-70"/>
    <path class="p" d="M300 66h112a14 14 0 0 1 14 14v58a14 14 0 0 1-14 14h-58l-26 22v-22h-28a14 14 0 0 1-14-14V80a14 14 0 0 1 14-14z"/>
    <circle class="rf" cx="328" cy="110" r="6"/><circle class="rf" cx="356" cy="110" r="6"/><circle class="rf" cx="384" cy="110" r="6"/>
    <path class="p" d="M169 44l-31.5 90-18-40.5L79 75.5z"/>
    <path d="M169 44l-49.5 49.5"/>
    <path class="r" stroke-dasharray="2 10" d="M72 88c-22 16-30 38-22 62"/>
    ${sparkle(410, 230, 6)}
  `,
} as const;

export type IllustrationName = keyof typeof illustrations;
