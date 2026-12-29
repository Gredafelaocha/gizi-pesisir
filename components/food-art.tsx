import type { FoodId } from "@/lib/foods/composition";
import { cn } from "@/lib/utils";

const leaf = "#4d9a4f";
const leafDark = "#2f6f3a";

/** Drawings on a 100 x 100 canvas; the ink outline is set by the parent <g>. */
const ART: Partial<Record<FoodId, React.ReactNode>> = {
  kembung: <Fish body="#5fb0bd" belly="#e6f3f2" />,
  layang: <Fish body="#3f8796" belly="#f7e3a8" />,
  bandeng: <Fish body="#a9c3c9" belly="#ffffff" />,
  tembang: <Fish body="#6d8fb3" belly="#eef3f8" />,
  teri: (
    <>
      {[26, 50, 74].map((y, i) => (
        <g key={y} transform={`translate(${i % 2 ? 6 : 0} 0)`}>
          <path d={`M72 ${y} L88 ${y - 9} V${y + 9} Z`} fill="#a9c3c9" />
          <path
            d={`M8 ${y} Q38 ${y - 17} 74 ${y} Q38 ${y + 17} 8 ${y} Z`}
            fill="#dbe8ea"
          />
          <circle cx="22" cy={y - 2} r="2" fill="currentColor" stroke="none" />
        </g>
      ))}
    </>
  ),
  udang: (
    <>
      <path d="M22 78 L8 70 M22 78 L10 88" />
      <path
        d="M20 80 C54 92 88 70 84 40 C82 20 58 10 40 20 C32 25 32 36 42 38 C56 36 62 46 54 56 C46 64 32 64 22 68 Z"
        fill="#f08a5d"
      />
      <path d="M62 14 Q58 28 60 38 M82 32 Q70 38 62 46 M82 56 Q68 56 56 56 M62 76 Q56 68 48 62" />
      <path d="M38 22 Q22 10 10 16 M36 28 Q20 24 10 32" />
      <circle cx="46" cy="27" r="3" fill="currentColor" stroke="none" />
    </>
  ),
  telur: (
    <>
      <path
        d="M50 10 C74 10 88 44 86 62 C84 80 68 90 50 90 C32 90 16 80 14 62 C12 44 26 10 50 10 Z"
        fill="#fffdf6"
      />
      <circle cx="50" cy="58" r="19" fill="#f6ad2e" />
    </>
  ),
  jagung: (
    <>
      <path
        d="M50 6 C70 14 74 44 66 76 H34 C26 44 30 14 50 6 Z"
        fill="#f9c846"
      />
      <path
        d="M42 14 V72 M50 8 V72 M58 14 V72 M32 30 H68 M30 44 H70 M31 58 H69"
        strokeWidth="2"
      />
      <path d="M50 94 C20 90 14 60 22 40 C32 56 42 70 50 94 Z" fill={leaf} />
      <path d="M50 94 C80 90 86 60 78 40 C68 56 58 70 50 94 Z" fill={leaf} />
    </>
  ),
  kelor: (
    <>
      <path d="M50 94 V14 M50 74 L24 62 M50 74 L76 62 M50 50 L24 38 M50 50 L76 38" />
      {[
        [50, 14],
        [22, 60],
        [78, 60],
        [22, 36],
        [78, 36],
        [36, 70],
        [64, 70],
        [36, 46],
        [64, 46],
      ].map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="9" ry="10" fill={leaf} />
      ))}
    </>
  ),
  kangkung: <Greens />,
  bayam: <Greens />,
  "kacang-panjang": (
    <>
      <path
        d="M16 24 Q50 4 84 30 Q88 38 80 38 Q50 18 20 34 Q12 32 16 24 Z"
        fill={leaf}
      />
      <path
        d="M12 52 Q50 34 88 56 Q92 64 84 66 Q50 48 18 62 Q8 60 12 52 Z"
        fill="#6db36b"
      />
      <path
        d="M18 80 Q50 62 82 82 Q86 90 78 92 Q50 76 24 90 Q14 88 18 80 Z"
        fill={leaf}
      />
    </>
  ),
  labu: (
    <>
      <path d="M50 26 Q48 12 60 8" strokeWidth="7" stroke={leafDark} />
      <ellipse cx="28" cy="58" rx="20" ry="30" fill="#ee9430" />
      <ellipse cx="72" cy="58" rx="20" ry="30" fill="#ee9430" />
      <ellipse cx="50" cy="58" rx="20" ry="34" fill="#f8a94a" />
    </>
  ),
  ubi: (
    <>
      <path
        d="M8 62 C16 34 48 20 74 28 C90 32 98 40 92 50 C84 74 44 88 22 78 C12 74 6 70 8 62 Z"
        fill="#b9573f"
      />
      <ellipse
        cx="76"
        cy="44"
        rx="15"
        ry="17"
        transform="rotate(24 76 44)"
        fill="#f9a03f"
      />
      <path d="M26 58 Q32 54 38 56 M40 70 Q46 66 52 68" />
    </>
  ),
  "rumput-laut": (
    <>
      <path d="M30 94 C14 74 42 62 28 42 C20 28 34 20 30 8" strokeWidth="15" />
      <path d="M54 94 C70 74 42 60 56 40 C64 26 52 18 56 6" strokeWidth="15" />
      <path d="M78 94 C66 78 90 66 78 50 C70 38 82 32 80 22" strokeWidth="15" />
      <g stroke="#3f8f6b" strokeWidth="8">
        <path d="M30 94 C14 74 42 62 28 42 C20 28 34 20 30 8" />
        <path
          d="M54 94 C70 74 42 60 56 40 C64 26 52 18 56 6"
          stroke="#5cab7c"
        />
        <path d="M78 94 C66 78 90 66 78 50 C70 38 82 32 80 22" />
      </g>
    </>
  ),
  pisang: (
    <>
      <path
        d="M22 10 L34 8 C34 44 54 66 90 68 C92 74 90 80 84 82 C44 92 12 58 22 10 Z"
        fill="#f9cf4a"
      />
      <path d="M30 20 C32 52 52 74 82 76" strokeWidth="2.5" />
    </>
  ),
  mangga: (
    <>
      <path d="M56 22 Q54 12 60 6" />
      <path d="M58 16 Q76 2 92 14 Q78 28 58 16 Z" fill={leaf} />
      <path
        d="M56 20 C84 22 94 50 80 72 C66 94 30 94 16 74 C4 54 28 18 56 20 Z"
        fill="#f6ad2e"
      />
      <path d="M24 66 Q30 80 46 82" stroke="#e8743b" />
    </>
  ),
  "kacang-hijau": (
    <>
      {[
        [30, 36],
        [58, 26],
        [78, 48],
        [48, 54],
        [24, 66],
        [66, 74],
        [42, 82],
      ].map(([x, y], i) => (
        <g key={`${x}-${y}`} transform={`rotate(${i * 37} ${x} ${y})`}>
          <ellipse
            cx={x}
            cy={y}
            rx="15"
            ry="11"
            fill={i % 2 ? "#6db36b" : leaf}
          />
          <path d={`M${x - 5} ${y} H${x + 5}`} stroke="#fffdf6" />
        </g>
      ))}
    </>
  ),
  santan: (
    <>
      <circle cx="50" cy="52" r="42" fill="#7a4a2b" />
      <circle cx="50" cy="52" r="33" fill="#fffdf6" />
      <circle cx="50" cy="52" r="20" fill="#e4ecec" />
    </>
  ),
  kuda: (
    <>
      <path
        d="M14 58 C8 30 38 12 62 18 C88 24 96 50 84 70 C70 90 22 88 14 58 Z"
        fill="#c4483a"
      />
      <path
        d="M34 52 C36 38 54 34 64 40 C74 48 66 62 52 62 C42 62 34 60 34 52 Z"
        fill="#f3d9c4"
      />
    </>
  ),
  tempe: (
    <>
      <path d="M8 40 L36 20 L92 34 L64 56 Z" fill="#f3e3c8" />
      <path d="M8 40 L64 56 V80 L8 64 Z" fill="#e0c18c" />
      <path d="M64 56 L92 34 V58 L64 80 Z" fill="#cda768" />
    </>
  ),
  tomat: (
    <>
      <circle cx="50" cy="56" r="36" fill="#e0533d" />
      <path d="M50 30 L30 24 L44 20 L50 6 L56 20 L70 24 Z" fill={leaf} />
    </>
  ),
};

function Fish({ body, belly }: { body: string; belly: string }) {
  return (
    <>
      <path d="M72 50 L94 28 Q88 50 94 72 Z" fill={body} />
      <path d="M36 28 Q50 12 62 32 Z" fill={body} />
      <path d="M6 52 Q38 14 78 50 Q38 88 6 52 Z" fill={body} />
      <path d="M10 56 Q42 64 74 52 Q40 84 10 56 Z" fill={belly} stroke="none" />
      <path d="M6 52 Q38 14 78 50 Q38 88 6 52 Z" />
      <path d="M34 36 Q42 50 34 66" />
      <circle cx="22" cy="46" r="3.5" fill="currentColor" stroke="none" />
    </>
  );
}

function Greens() {
  return (
    <>
      <path d="M50 94 C50 70 48 50 50 30 M50 78 Q34 66 26 56 M50 70 Q66 58 74 48" />
      <path d="M50 44 Q32 26 50 4 Q68 26 50 44 Z" fill={leaf} />
      <path d="M30 64 Q6 60 8 34 Q32 38 30 64 Z" fill={leaf} />
      <path d="M70 56 Q92 52 92 26 Q68 30 70 56 Z" fill="#6db36b" />
    </>
  );
}

const INK = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 3.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** One ingredient, drawn; decorative because its name is always written next to it. */
export function FoodIcon({
  food,
  className,
}: {
  food: FoodId;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden
      className={cn("text-ink", className)}
    >
      <g {...INK}>{ART[food]}</g>
    </svg>
  );
}

const BASE: Partial<Record<FoodId, string>> = {
  jagung: "#f9d978",
  ubi: "#f7b264",
  "kacang-hijau": "#b7c98a",
};

/** The dish: porridge or rice in its colour, topped with the recipe's first drawable foods. */
export function DishArt({
  foods,
  vessel,
  className,
}: {
  foods: FoodId[];
  vessel: "mangkuk" | "piring";
  className?: string;
}) {
  const base = BASE[foods[0]] ?? "#fffdf6";
  const toppings = foods.filter((food) => ART[food]).slice(0, 3);
  // Two toppings sit side by side; a third stands behind them.
  const spots =
    vessel === "mangkuk"
      ? [
          "translate(48 30) scale(.72)",
          "translate(122 32) scale(.66)",
          "translate(90 2) scale(.6)",
        ]
      : [
          "translate(112 40) scale(.84)",
          "translate(42 70) scale(.62)",
          "translate(76 14) scale(.6)",
        ];
  return (
    <svg
      viewBox="0 0 240 180"
      aria-hidden
      className={cn("text-ink", className)}
    >
      <g {...INK}>
        {vessel === "mangkuk" ? (
          <ellipse cx="120" cy="92" rx="96" ry="24" fill={base} />
        ) : (
          <>
            <ellipse cx="120" cy="104" rx="112" ry="66" fill="#fff" />
            <ellipse cx="120" cy="102" rx="88" ry="49" fill="#e6f3f2" />
            <path
              d="M42 104 C40 74 62 58 84 60 C108 60 124 78 120 106 C100 122 60 122 42 104 Z"
              fill={base}
            />
          </>
        )}
        {[2, 0, 1].map((i) =>
          toppings[i] ? (
            <g key={i} transform={spots[i]}>
              {ART[toppings[i]]}
            </g>
          ) : null,
        )}
        {vessel === "mangkuk" ? (
          <>
            <path
              d="M24 92 C40 122 200 122 216 92 C214 138 178 166 120 166 C62 166 26 138 24 92 Z"
              fill="#1b6472"
            />
            <path
              d="M44 126 Q58 148 84 154"
              stroke="#fff"
              strokeOpacity=".45"
            />
            <path d="M88 166 H152 L146 174 H94 Z" fill="#1b6472" />
          </>
        ) : null}
      </g>
    </svg>
  );
}
