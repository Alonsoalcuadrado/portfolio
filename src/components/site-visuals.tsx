import Image from "next/image";

import type { LogoMark } from "@/data/site-content";
import type { SimpleIcon } from "simple-icons";
import {
  siCocacola,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siReact,
  siTypescript,
  siUnitedairlines
} from "simple-icons";

type LogoCollectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  marks: LogoMark[];
};

type HeroArtworkProps = {
  labels: [string, string];
  chips: [
    { title: string; detail: string },
    { title: string; detail: string },
    { title: string; detail: string }
  ];
};

function ProductPreview() {
  return (
    <svg
      aria-hidden="true"
      className="product-preview"
      viewBox="0 0 620 480"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="panelGlow" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#eef3f2" stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id="warmAccent" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#df8b67" />
          <stop offset="100%" stopColor="#d9704e" />
        </linearGradient>
        <linearGradient id="coolAccent" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#3d8a88" />
          <stop offset="100%" stopColor="#6aa6aa" />
        </linearGradient>
      </defs>

      <rect fill="#ecf1f0" height="480" rx="40" width="620" />
      <rect fill="url(#panelGlow)" height="392" rx="28" width="540" x="40" y="44" />
      <rect fill="#1b2731" height="20" opacity="0.08" rx="10" width="112" x="82" y="86" />
      <rect fill="#cfd8d8" height="16" opacity="0.75" rx="8" width="66" x="82" y="118" />
      <rect fill="#dce5e3" height="16" opacity="0.84" rx="8" width="180" x="82" y="146" />
      <rect fill="#dce5e3" height="16" opacity="0.68" rx="8" width="140" x="82" y="172" />

      <rect fill="#ffffff" height="146" rx="24" width="216" x="82" y="214" />
      <rect fill="#ffffff" height="146" rx="24" width="216" x="322" y="214" />

      <path
        d="M106 328c36-8 50-30 76-30 28 0 38 20 58 20 22 0 34-22 52-42"
        fill="none"
        opacity="0.95"
        stroke="url(#coolAccent)"
        strokeLinecap="round"
        strokeWidth="10"
      />
      <circle cx="107" cy="328" fill="#3d8a88" r="9" />
      <circle cx="183" cy="298" fill="#6aa6aa" r="9" />
      <circle cx="240" cy="318" fill="#3d8a88" r="9" />

      <rect fill="#f6ebe6" height="18" rx="9" width="72" x="348" y="248" />
      <rect fill="#edd9d1" height="18" rx="9" width="126" x="348" y="278" />
      <rect fill="#dbe6e4" height="18" rx="9" width="148" x="348" y="308" />
      <rect fill="#e6f0ef" height="56" rx="18" width="160" x="348" y="238" />
      <rect fill="#ffffff" height="92" opacity="0.86" rx="20" width="126" x="414" y="248" />
      <path
        d="M432 312c16-14 30-36 48-36 9 0 17 5 26 14 11 11 19 13 34-1"
        fill="none"
        stroke="url(#warmAccent)"
        strokeLinecap="round"
        strokeWidth="8"
      />

      <rect fill="#e5edec" height="62" rx="20" width="178" x="82" y="388" />
      <rect fill="#ffffff" height="62" opacity="0.88" rx="20" width="256" x="280" y="388" />
      <rect fill="#d3dddb" height="14" opacity="0.7" rx="7" width="88" x="106" y="412" />
      <rect fill="#d3dddb" height="14" opacity="0.5" rx="7" width="128" x="304" y="412" />
      <rect fill="#d3dddb" height="14" opacity="0.5" rx="7" width="74" x="304" y="434" />
      <rect fill="#d3dddb" height="14" opacity="0.75" rx="7" width="104" x="404" y="434" />
    </svg>
  );
}

const SIMPLE_ICON_MAP: Record<string, SimpleIcon> = {
  React: siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  "Node.js": siNodedotjs,
  Python: siPython,
  "United Airlines": siUnitedairlines,
  "Coca-Cola": siCocacola
};

const FILE_LOGO_MAP = {
  AWS: {
    height: 218,
    src: "/logos/brands/aws.svg",
    width: 580
  },
  Cinepolis: {
    height: 815,
    src: "/logos/brands/cinepolis.svg",
    width: 3000
  },
  Konfio: {
    height: 720,
    src: "/logos/brands/konfio.svg",
    width: 2408
  },
  "The Home Depot": {
    height: 228,
    src: "/logos/brands/the-home-depot.svg",
    width: 227
  },
  Walmart: {
    height: 190,
    src: "/logos/brands/walmart.svg",
    width: 1000
  }
} as const;

function MarkGlyph({ label }: { label: string }) {
  const simpleIcon = SIMPLE_ICON_MAP[label];

  if (simpleIcon) {
    return (
      <svg
        aria-hidden="true"
        className="mark-glyph"
        style={{ color: `#${simpleIcon.hex}` }}
        viewBox="0 0 24 24"
      >
        <path d={simpleIcon.path} fill="currentColor" />
      </svg>
    );
  }

  const fileLogo = FILE_LOGO_MAP[label as keyof typeof FILE_LOGO_MAP];

  if (fileLogo) {
    return (
      <Image
        alt={`${label} logo`}
        className="mark-image"
        height={fileLogo.height}
        src={fileLogo.src}
        width={fileLogo.width}
      />
    );
  }

  return <span className="logo-monogram">{label.slice(0, 2)}</span>;
}

function LogoTile({ mark }: { mark: LogoMark }) {
  return (
    <article className={`logo-tile tone-${mark.tone}`}>
      <div className="logo-mark">
        <MarkGlyph label={mark.label} />
      </div>
      <div className="logo-copy">
        <h3>{mark.label}</h3>
        <p>{mark.detail}</p>
      </div>
    </article>
  );
}

export function HeroArtwork({ labels, chips }: HeroArtworkProps) {
  return (
    <article className="hero-artwork">
      <div className="hero-artwork-topline">
        <span className="hero-artwork-label">{labels[0]}</span>
        <span className="hero-artwork-label">{labels[1]}</span>
      </div>

      <div className="hero-artwork-canvas">
        <ProductPreview />
        <div className="floating-chip floating-chip-primary">
          <span>{chips[0].title}</span>
          <small>{chips[0].detail}</small>
        </div>
        <div className="floating-chip floating-chip-secondary">
          <span>{chips[1].title}</span>
          <small>{chips[1].detail}</small>
        </div>
        <div className="floating-chip floating-chip-tertiary">
          <span>{chips[2].title}</span>
          <small>{chips[2].detail}</small>
        </div>
      </div>
    </article>
  );
}

export function LogoCollection({ eyebrow, title, description, marks }: LogoCollectionProps) {
  return (
    <article className="logo-collection">
      <div className="logo-collection-copy">
        <span className="section-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <div className="logo-grid">
        {marks.map((mark) => (
          <LogoTile key={mark.label} mark={mark} />
        ))}
      </div>
    </article>
  );
}
