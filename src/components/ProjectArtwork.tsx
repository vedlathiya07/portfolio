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
   01. Mafia: After Dark — Cinematic noir, antique gold, deduction card geometry
   -------------------------------------------------------------------------- */
function MafiaArtwork() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D1116] text-[#F4EDE0] select-none">
      {/* Subtle radial atmospheric lighting */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 34%, rgba(214, 178, 117, 0.16) 0%, rgba(19, 24, 32, 0.55) 48%, #0D1116 100%)',
        }}
      />

      <svg
        viewBox="0 0 640 400"
        className="relative h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        {/* Outer editorial hairline frame */}
        <rect
          x="20"
          y="20"
          width="600"
          height="360"
          rx="4"
          stroke="#2F3643"
          strokeWidth="1"
        />

        {/* Crescent / eclipse arc */}
        <circle
          cx="450"
          cy="145"
          r="92"
          stroke="#D6B275"
          strokeOpacity="0.24"
          strokeWidth="1"
          strokeDasharray="3 5"
        />
        <circle cx="450" cy="145" r="56" fill="#131820" stroke="#D6B275" strokeOpacity="0.55" strokeWidth="1.2" />
        <circle cx="468" cy="137" r="44" fill="#0D1116" />

        {/* Layered Deduction Cards */}
        <g className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <rect
            x="338"
            y="142"
            width="132"
            height="184"
            rx="8"
            transform="rotate(-9 338 142)"
            fill="#131820"
            stroke="#2F3643"
            strokeWidth="1.2"
          />
          <rect
            x="390"
            y="118"
            width="142"
            height="198"
            rx="8"
            transform="rotate(4 390 118)"
            fill="#191E25"
            stroke="#D6B275"
            strokeWidth="1.4"
          />
          {/* Inner card border */}
          <rect
            x="401"
            y="129"
            width="120"
            height="176"
            rx="4"
            transform="rotate(4 390 118)"
            stroke="#D6B275"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          {/* Geometric diamond & dagger emblem */}
          <path
            d="M456 172L476 206L456 240L436 206L456 172Z"
            stroke="#D6B275"
            strokeWidth="1.4"
            fill="#0D1116"
          />
          <circle cx="456" cy="206" r="5" fill="#D6B275" />
          <line x1="456" y1="154" x2="456" y2="172" stroke="#D6B275" strokeOpacity="0.6" strokeWidth="1" />
          <line x1="456" y1="240" x2="456" y2="258" stroke="#D6B275" strokeOpacity="0.6" strokeWidth="1" />
        </g>

        {/* Left typographic composition */}
        <text
          x="48"
          y="72"
          fill="#D6B275"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="2.4"
        >
          NOIR · SOCIAL DEDUCTION
        </text>
        <text
          x="48"
          y="184"
          fill="#F4EDE0"
          fontSize="44"
          fontFamily="Instrument Serif, Georgia, serif"
          letterSpacing="-0.5"
        >
          Mafia:
        </text>
        <text
          x="48"
          y="230"
          fill="#D6B275"
          fontSize="44"
          fontStyle="italic"
          fontFamily="Instrument Serif, Georgia, serif"
          letterSpacing="-0.5"
        >
          After Dark
        </text>

        {/* Bottom coordinate rule */}
        <line x1="48" y1="336" x2="290" y2="336" stroke="#2F3643" strokeWidth="1" />
        <text
          x="48"
          y="356"
          fill="#BFC2C6"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.4"
        >
          ANDROID · SOCKET.IO · ZUSTAND
        </text>
      </svg>
    </div>
  );
}

/* --------------------------------------------------------------------------
   02. DriveEase — Automotive silhouette, route arc, warm sandstone & terracotta
   -------------------------------------------------------------------------- */
function DriveEaseArtwork() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#1B1917] text-[#F8F7F4] select-none">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 75% 75%, rgba(200, 74, 22, 0.22) 0%, rgba(27, 25, 23, 0.4) 55%, #141311 100%)',
        }}
      />

      <svg
        viewBox="0 0 640 400"
        className="relative h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="20"
          y="20"
          width="600"
          height="360"
          rx="4"
          stroke="#35312C"
          strokeWidth="1"
        />

        {/* Sweeping road / route horizon curves */}
        <path
          d="M20 310C160 280 310 265 620 295"
          stroke="#FF8350"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <path
          d="M20 326C190 302 350 290 620 318"
          stroke="#46403A"
          strokeWidth="1"
          strokeDasharray="6 6"
        />

        {/* Minimalist automotive side silhouette */}
        <g className="transition-transform duration-500 ease-out group-hover:translate-x-1.5">
          <path
            d="M196 264L224 222C236 206 254 198 282 198H394C424 198 446 210 468 230L522 240C536 243 546 252 546 266V274H182V268C182 265 188 264 196 264Z"
            fill="#24211E"
            stroke="#F5F4EF"
            strokeOpacity="0.82"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Cabin window line */}
          <path
            d="M242 228L264 208H382C402 208 420 216 436 228H242Z"
            stroke="#FF8350"
            strokeOpacity="0.7"
            strokeWidth="1.2"
            fill="#171513"
          />
          {/* Wheels */}
          <circle cx="256" cy="276" r="24" fill="#141311" stroke="#F5F4EF" strokeWidth="1.5" />
          <circle cx="256" cy="276" r="9" stroke="#FF8350" strokeWidth="1.3" />
          <circle cx="470" cy="276" r="24" fill="#141311" stroke="#F5F4EF" strokeWidth="1.5" />
          <circle cx="470" cy="276" r="9" stroke="#FF8350" strokeWidth="1.3" />
        </g>

        {/* Route waypoints */}
        <circle cx="110" cy="294" r="4" fill="#FF8350" />
        <circle cx="554" cy="290" r="4" stroke="#FF8350" strokeWidth="1.5" fill="#1B1917" />

        <text
          x="48"
          y="72"
          fill="#FF8350"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="2.4"
        >
          MOBILITY · FULL STACK MERN
        </text>
        <text
          x="48"
          y="132"
          fill="#F8F7F4"
          fontSize="44"
          fontFamily="Instrument Serif, Georgia, serif"
          letterSpacing="-0.5"
        >
          DriveEase
        </text>
        <text
          x="48"
          y="356"
          fill="#B5B6B0"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.4"
        >
          SEARCH · BOOKING · RAZORPAY
        </text>
      </svg>
    </div>
  );
}

/* --------------------------------------------------------------------------
   03. Wanderlust — Topographic contour lines, compass meridian, earthy slate
   -------------------------------------------------------------------------- */
function WanderlustArtwork() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#14201E] text-[#F2F4F0] select-none">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 68% 45%, rgba(111, 158, 144, 0.22) 0%, rgba(20, 32, 30, 0.5) 55%, #0F1816 100%)',
        }}
      />

      <svg
        viewBox="0 0 640 400"
        className="relative h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="20"
          y="20"
          width="600"
          height="360"
          rx="4"
          stroke="#283B37"
          strokeWidth="1"
        />

        {/* Topographic elevation contours */}
        <g className="transition-transform duration-500 ease-out group-hover:scale-[1.02] origin-center">
          <path
            d="M270 340C300 265 365 245 430 220C495 195 545 140 585 75"
            stroke="#6F9E90"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
          <path
            d="M315 350C345 280 405 262 465 240C525 218 570 175 600 125"
            stroke="#6F9E90"
            strokeOpacity="0.42"
            strokeWidth="1.2"
          />
          <path
            d="M365 360C395 298 448 282 505 262C560 242 592 210 612 175"
            stroke="#9AC4B7"
            strokeOpacity="0.55"
            strokeWidth="1.2"
          />
          <ellipse
            cx="470"
            cy="176"
            rx="68"
            ry="44"
            transform="rotate(-22 470 176)"
            stroke="#9AC4B7"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />
          <ellipse
            cx="470"
            cy="176"
            rx="36"
            ry="22"
            transform="rotate(-22 470 176)"
            stroke="#D6E6E0"
            strokeOpacity="0.7"
            strokeWidth="1.2"
          />
        </g>

        {/* Compass meridian crosshairs */}
        <circle cx="470" cy="176" r="3.5" fill="#D6E6E0" />
        <line x1="470" y1="86" x2="470" y2="266" stroke="#6F9E90" strokeOpacity="0.25" strokeDasharray="3 4" />
        <line x1="380" y1="176" x2="560" y2="176" stroke="#6F9E90" strokeOpacity="0.25" strokeDasharray="3 4" />

        <text
          x="48"
          y="72"
          fill="#9AC4B7"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="2.4"
        >
          TRAVEL · STAYS &amp; LISTINGS
        </text>
        <text
          x="48"
          y="196"
          fill="#F2F4F0"
          fontSize="44"
          fontFamily="Instrument Serif, Georgia, serif"
          letterSpacing="-0.5"
        >
          Wanderlust
        </text>
        <text
          x="48"
          y="356"
          fill="#A9BEB7"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.4"
        >
          NODE.JS · MONGODB · CLOUDINARY
        </text>
      </svg>
    </div>
  );
}

/* --------------------------------------------------------------------------
   04. Car Price Predictor — Abstract regression geometry & plotted coordinates
   -------------------------------------------------------------------------- */
function CarPriceArtwork() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#17191C] text-[#F4F5F6] select-none">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 40%, rgba(160, 176, 196, 0.14) 0%, rgba(23, 25, 28, 0.5) 55%, #111315 100%)',
        }}
      />

      <svg
        viewBox="0 0 640 400"
        className="relative h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="20"
          y="20"
          width="600"
          height="360"
          rx="4"
          stroke="#2A2E34"
          strokeWidth="1"
        />

        {/* Coordinate axes */}
        <line x1="300" y1="86" x2="300" y2="310" stroke="#363B42" strokeWidth="1" />
        <line x1="300" y1="310" x2="585" y2="310" stroke="#363B42" strokeWidth="1" />

        {/* Subtle geometric regression curve */}
        <path
          d="M310 292C375 262 435 208 575 112"
          stroke="#FF8350"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M310 292C375 262 435 208 575 112"
          stroke="#FF8350"
          strokeOpacity="0.22"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Abstract coordinate nodes */}
        <g className="transition-transform duration-500 ease-out group-hover:translate-y-[-3px]">
          <circle cx="342" cy="264" r="4" fill="#9AA4B2" />
          <circle cx="378" cy="248" r="3.5" fill="#F4F5F6" />
          <circle cx="408" cy="212" r="4" fill="#9AA4B2" />
          <circle cx="445" cy="198" r="4.5" fill="#FF8350" />
          <circle cx="486" cy="166" r="3.5" fill="#F4F5F6" />
          <circle cx="525" cy="154" r="4" fill="#9AA4B2" />
          <circle cx="558" cy="120" r="4.5" fill="#F4F5F6" />
        </g>

        <text
          x="48"
          y="72"
          fill="#9AA4B2"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="2.4"
        >
          REGRESSION · FLASK API
        </text>
        <text
          x="48"
          y="184"
          fill="#F4F5F6"
          fontSize="40"
          fontFamily="Instrument Serif, Georgia, serif"
          letterSpacing="-0.5"
        >
          Car Price
        </text>
        <text
          x="48"
          y="228"
          fill="#9AA4B2"
          fontSize="40"
          fontStyle="italic"
          fontFamily="Instrument Serif, Georgia, serif"
          letterSpacing="-0.5"
        >
          Predictor
        </text>
        <text
          x="48"
          y="356"
          fill="#9AA4B2"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.4"
        >
          PYTHON · SCIKIT-LEARN · PANDAS
        </text>
      </svg>
    </div>
  );
}
