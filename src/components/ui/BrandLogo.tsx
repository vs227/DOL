import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Infinite-resolution vector SVG matching the official Indus Origin octagonal emblem
 * with transparent exterior, warm ivory interior, metallic gold inner bevel,
 * deep forest green outer frame, 5-petal golden crown, and 3 curved field terraces.
 */
export function BrandLogo({ size = "md", className }: BrandLogoProps) {
  const sizeClass =
    size === "sm"
      ? "w-8 h-8"
      : size === "lg"
      ? "w-12 h-12"
      : "w-10 h-10";

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(sizeClass, "shrink-0 transition-transform duration-300", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldBevel" x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFC484" />
          <stop offset="35%" stopColor="#B98B32" />
          <stop offset="68%" stopColor="#E6CC8F" />
          <stop offset="100%" stopColor="#9A6D1B" />
        </linearGradient>
        <linearGradient id="crownGold" x1="60" y1="22" x2="60" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D6A647" />
          <stop offset="55%" stopColor="#C18923" />
          <stop offset="100%" stopColor="#9D6C16" />
        </linearGradient>
        <clipPath id="innerOctagonClip">
          <path d="M38.5 14H81.5L106 38.5V81.5L81.5 106H38.5L14 81.5V38.5L38.5 14Z" />
        </clipPath>
      </defs>

      {/* Outer Deep Forest Green Octagonal Frame with Warm Ivory Interior */}
      <path
        d="M35.5 6H84.5L114 35.5V84.5L84.5 114H35.5L6 84.5V35.5L35.5 6Z"
        fill="#FAF7F0"
        stroke="#0E261C"
        strokeWidth="5.2"
        strokeLinejoin="miter"
      />

      {/* Inner Metallic Gold Octagonal Bevel */}
      <path
        d="M38.5 13H81.5L107 38.5V81.5L81.5 107H38.5L13 81.5V38.5L38.5 13Z"
        stroke="url(#goldBevel)"
        strokeWidth="3.2"
        strokeLinejoin="miter"
      />

      {/* 5-Petal Golden Botanical Crown */}
      {/* Center Tall Petal */}
      <path
        d="M60 25C51.5 36.5 51.5 52.5 60 66.5C68.5 52.5 68.5 36.5 60 25Z"
        fill="url(#crownGold)"
      />
      {/* Inner Left Petal */}
      <path
        d="M37 36.5C37 49 44.5 60.5 56.8 66.8C54.5 53.5 47.8 42.5 37 36.5Z"
        fill="url(#crownGold)"
      />
      {/* Inner Right Petal */}
      <path
        d="M83 36.5C83 49 75.5 60.5 63.2 66.8C65.5 53.5 72.2 42.5 83 36.5Z"
        fill="url(#crownGold)"
      />
      {/* Outer Left Petal */}
      <path
        d="M23.5 54.5C30.5 63.8 41.5 69.2 53.8 69.5C45.5 61.2 34.8 56.5 23.5 54.5Z"
        fill="url(#crownGold)"
      />
      {/* Outer Right Petal */}
      <path
        d="M96.5 54.5C89.5 63.8 78.5 69.2 66.2 69.5C74.5 61.2 85.2 56.5 96.5 54.5Z"
        fill="url(#crownGold)"
      />

      {/* Curved Agricultural Terrace Bands (Clipped cleanly inside gold octagon) */}
      <g clipPath="url(#innerOctagonClip)" fill="#0E261C">
        <path d="M12 78.5C32 69 62 71 78 79.5C62 75.5 34 75.5 12 85.5Z" />
        <path d="M12 89.5C35 74 68 74 108 86.5L108 93.5C72 80 38 80 12 97.5Z" />
        <path d="M12 101C38 84 72 84 108 97.5L108 106.5C74 91 40 91 12 108Z" />
        <path d="M36 108C54 96.5 76 96.5 96 108Z" />
      </g>
    </svg>
  );
}
