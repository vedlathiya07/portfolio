import type { ProjectId } from '../data/portfolio';

interface ProjectArtworkProps {
  id: ProjectId;
}

export function ProjectArtwork({ id }: ProjectArtworkProps) {
  switch (id) {
    case 'mafia':
      return <MafiaArtwork />;
    case 'driveease':
      return <DriveEaseArtwork />;
    case 'wanderlust':
      return <WanderlustArtwork />;
    case 'car-price':
      return <CarPriceArtwork />;
  }
}

/* --------------------------------------------------------------------------
   01. Mafia: After Dark — Cinematic noir playing cards & deduction symbolism
   Palette: #0D1116, #191E25, #D6B275, #F4EDE0
   -------------------------------------------------------------------------- */
function MafiaArtwork() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D1116] select-none">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(214, 178, 117, 0.16) 0%, rgba(25, 30, 37, 0.55) 52%, #0D1116 100%)',
        }}
      />

      <svg
        viewBox="0 0 640 400"
        className="relative h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        {/* Subtle atmospheric moon halo */}
        <circle cx="320" cy="176" r="136" stroke="#D6B275" strokeOpacity="0.14" strokeWidth="1" />
        <circle cx="320" cy="176" r="96" stroke="#D6B275" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 6" />
        <circle cx="320" cy="112" r="34" fill="#F4EDE0" fillOpacity="0.12" />
        <circle cx="332" cy="105" r="29" fill="#0D1116" />

        {/* Left concealed card */}
        <g className="origin-bottom transition-transform duration-500 ease-out group-hover:-rotate-2">
          <rect
            x="168"
            y="108"
            width="138"
            height="204"
            rx="10"
            transform="rotate(-14 168 108)"
            fill="#191E25"
            stroke="#D6B275"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          <rect
            x="180"
            y="120"
            width="114"
            height="180"
            rx="5"
            transform="rotate(-14 168 108)"
            stroke="#D6B275"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        </g>

        {/* Right concealed card */}
        <g className="origin-bottom transition-transform duration-500 ease-out group-hover:rotate-2">
          <rect
            x="336"
            y="74"
            width="138"
            height="204"
            rx="10"
            transform="rotate(13 336 74)"
            fill="#191E25"
            stroke="#D6B275"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
          <rect
            x="348"
            y="86"
            width="114"
            height="180"
            rx="5"
            transform="rotate(13 336 74)"
            stroke="#D6B275"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
        </g>

        {/* Center dominant role card */}
        <g className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
          <rect
            x="246"
            y="88"
            width="148"
            height="220"
            rx="11"
            fill="#131820"
            stroke="#D6B275"
            strokeWidth="1.6"
          />
          <rect
            x="258"
            y="100"
            width="124"
            height="196"
            rx="6"
            stroke="#D6B275"
            strokeOpacity="0.4"
            strokeWidth="1"
          />

          {/* Corner pips */}
          <path d="M273 116L278 123L273 130L268 123Z" fill="#D6B275" />
          <path d="M367 266L372 273L367 280L362 273Z" fill="#D6B275" />

          {/* Central deduction crest: eye / dagger / diamond */}
          <path
            d="M320 144L352 198L320 252L288 198L320 144Z"
            fill="#191E25"
            stroke="#D6B275"
            strokeWidth="1.5"
          />
          <path
            d="M296 198C304 184 312 178 320 178C328 178 336 184 344 198C336 212 328 218 320 218C312 218 304 212 296 198Z"
            fill="#0D1116"
            stroke="#F4EDE0"
            strokeOpacity="0.85"
            strokeWidth="1.3"
          />
          <circle cx="320" cy="198" r="6.5" fill="#D6B275" />
          <line x1="320" y1="126" x2="320" y2="144" stroke="#D6B275" strokeOpacity="0.65" strokeWidth="1.2" />
          <line x1="320" y1="252" x2="320" y2="270" stroke="#D6B275" strokeOpacity="0.65" strokeWidth="1.2" />
        </g>

        {/* Ground shadow */}
        <ellipse cx="320" cy="340" rx="165" ry="12" fill="#06080B" fillOpacity="0.8" />
      </svg>
    </div>
  );
}

/* --------------------------------------------------------------------------
   02. DriveEase — Automotive editorial illustration on warm ivory
   Palette: #F1E9DD, #252525, #D65D2D, #B9AA94
   -------------------------------------------------------------------------- */
function DriveEaseArtwork() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1E9DD] select-none">
      <svg
        viewBox="0 0 640 400"
        className="relative h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        {/* Warm editorial sun arc */}
        <circle cx="485" cy="130" r="88" fill="#D65D2D" fillOpacity="0.12" />
        <circle cx="485" cy="130" r="54" fill="#D65D2D" fillOpacity="0.18" />

        {/* Architectural horizon & road geometry */}
        <line x1="36" y1="278" x2="604" y2="278" stroke="#B9AA94" strokeWidth="1.5" />
        <path
          d="M36 332C180 302 360 294 604 314"
          stroke="#B9AA94"
          strokeOpacity="0.7"
          strokeWidth="1.2"
          strokeDasharray="8 8"
        />
        <path
          d="M36 364C210 332 410 322 604 342"
          stroke="#252525"
          strokeOpacity="0.14"
          strokeWidth="1"
        />

        {/* Ground shadow under vehicle */}
        <ellipse cx="322" cy="279" rx="208" ry="11" fill="#252525" fillOpacity="0.16" />

        {/* Detailed Fastback / Touring Sedan Illustration */}
        <g className="transition-transform duration-500 ease-out group-hover:translate-x-2">
          {/* Main bodywork */}
          <path
            d="M118 242L134 202C140 192 152 186 172 184L228 176L278 140C298 128 328 124 368 126C414 128 450 144 484 176L534 188C548 192 556 202 556 218V246C556 254 548 258 536 258H494C494 226 468 202 436 202C404 202 378 226 378 258H246C246 226 220 202 188 202C156 202 130 226 130 258H116C106 258 102 252 104 244L118 242Z"
            fill="#252525"
          />

          {/* Lower sill & aerodynamic trim */}
          <path
            d="M244 248H380"
            stroke="#B9AA94"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Side character crease */}
          <path
            d="M150 204C236 196 364 196 492 204"
            stroke="#B9AA94"
            strokeOpacity="0.55"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          {/* Daylight opening (side windows) */}
          <path
            d="M244 174L284 145C302 134 328 132 362 134C398 136 428 148 454 174H244Z"
            fill="#F1E9DD"
          />
          {/* B-pillar */}
          <path d="M350 133L344 175" stroke="#252525" strokeWidth="5" />
          {/* Side mirror */}
          <rect x="424" y="170" width="16" height="9" rx="4" fill="#252525" />

          {/* Taillight & Headlight accents */}
          <path d="M126 198L148 195L142 206H122Z" fill="#D65D2D" />
          <path d="M532 194L552 202L546 210L526 204Z" fill="#D65D2D" />

          {/* Rear Wheel */}
          <circle cx="188" cy="252" r="36" fill="#252525" />
          <circle cx="188" cy="252" r="24" fill="#F1E9DD" stroke="#B9AA94" strokeWidth="2" />
          <circle cx="188" cy="252" r="10" fill="#252525" />
          <circle cx="188" cy="252" r="4" fill="#D65D2D" />
          <path d="M188 228V276M164 252H212M171 235L205 269M205 235L171 269" stroke="#252525" strokeWidth="1.5" />

          {/* Front Wheel */}
          <circle cx="436" cy="252" r="36" fill="#252525" />
          <circle cx="436" cy="252" r="24" fill="#F1E9DD" stroke="#B9AA94" strokeWidth="2" />
          <circle cx="436" cy="252" r="10" fill="#252525" />
          <circle cx="436" cy="252" r="4" fill="#D65D2D" />
          <path d="M436 228V276M412 252H460M419 235L453 269M453 235L419 269" stroke="#252525" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

/* --------------------------------------------------------------------------
   03. Wanderlust — Layered mountain travel poster
   Palette: #E5E8D8, #456653, #819B78, #F8F2DF
   -------------------------------------------------------------------------- */
function WanderlustArtwork() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5E8D8] select-none">
      <svg
        viewBox="0 0 640 400"
        className="relative h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        {/* Warm cream sun disc */}
        <circle
          cx="450"
          cy="126"
          r="56"
          fill="#F8F2DF"
          className="transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
        />
        <circle cx="450" cy="126" r="76" stroke="#F8F2DF" strokeOpacity="0.65" strokeWidth="1.5" />

        {/* Distant mist ridge */}
        <path
          d="M0 245L110 170L215 218L340 138L460 210L565 162L640 198V400H0V245Z"
          fill="#819B78"
          fillOpacity="0.45"
        />

        {/* Midground mountain range */}
        <path
          d="M0 278L88 214L190 264L305 168L418 254L525 186L640 248V400H0V278Z"
          fill="#819B78"
          className="transition-transform duration-500 ease-out group-hover:translate-x-1"
        />

        {/* Atmospheric cream valley band */}
        <path
          d="M0 308C140 282 280 318 420 294C510 278 585 288 640 302V400H0V308Z"
          fill="#F8F2DF"
          fillOpacity="0.72"
        />

        {/* Foreground deep sage peaks */}
        <path
          d="M0 330L135 248L255 314L388 232L512 318L640 266V400H0V330Z"
          fill="#456653"
        />

        {/* Winding valley river contour */}
        <path
          d="M280 400C295 362 338 352 356 332C374 312 342 296 368 278"
          stroke="#F8F2DF"
          strokeOpacity="0.85"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/* --------------------------------------------------------------------------
   04. Car Price Predictor — Conceptual regression geometry on muted blue
   Palette: #E8EDF4, #334B68, #7896B5, #FFFFFF
   -------------------------------------------------------------------------- */
function CarPriceArtwork() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8EDF4] select-none">
      <svg
        viewBox="0 0 640 400"
        className="relative h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        {/* Crisp white plotting canvas */}
        <rect x="44" y="38" width="552" height="324" rx="12" fill="#FFFFFF" />

        {/* Subtle mathematical grid */}
        <g stroke="#E8EDF4" strokeWidth="1.2">
          <line x1="96" y1="96" x2="544" y2="96" />
          <line x1="96" y1="154" x2="544" y2="154" />
          <line x1="96" y1="212" x2="544" y2="212" />
          <line x1="96" y1="270" x2="544" y2="270" />
          <line x1="168" y1="74" x2="168" y2="322" />
          <line x1="272" y1="74" x2="272" y2="322" />
          <line x1="376" y1="74" x2="376" y2="322" />
          <line x1="480" y1="74" x2="480" y2="322" />
        </g>

        {/* Coordinate axes */}
        <line x1="96" y1="74" x2="96" y2="322" stroke="#7896B5" strokeWidth="1.6" />
        <line x1="96" y1="322" x2="544" y2="322" stroke="#7896B5" strokeWidth="1.6" />

        {/* Conceptual confidence band */}
        <path
          d="M112 280C215 248 310 190 528 96L528 134C320 226 225 276 112 302Z"
          fill="#7896B5"
          fillOpacity="0.16"
        />

        {/* Regression curve */}
        <path
          d="M112 291C220 262 315 208 528 115"
          stroke="#334B68"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Conceptual scatter nodes */}
        <g className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <circle cx="142" cy="272" r="5" fill="#7896B5" />
          <circle cx="186" cy="278" r="4.5" fill="#334B68" />
          <circle cx="228" cy="236" r="5.5" fill="#7896B5" />
          <circle cx="274" cy="232" r="4.5" fill="#334B68" />
          <circle cx="322" cy="196" r="6" fill="#FFFFFF" stroke="#334B68" strokeWidth="2.5" />
          <circle cx="372" cy="186" r="5" fill="#7896B5" />
          <circle cx="424" cy="150" r="5.5" fill="#334B68" />
          <circle cx="468" cy="146" r="4.5" fill="#7896B5" />
          <circle cx="512" cy="118" r="6" fill="#FFFFFF" stroke="#334B68" strokeWidth="2.5" />
        </g>
      </svg>
    </div>
  );
}
