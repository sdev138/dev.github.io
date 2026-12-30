import type { CSSProperties } from "react";

export type ArrowDirection =
  | "up-right"
  | "right"
  | "down-right"
  | "down"
  | "down-left"
  | "left"
  | "up-left"
  | "up";

const ARROW_ROTATIONS: Record<ArrowDirection, number> = {
  "up-right": 0,
  right: 45,
  "down-right": 90,
  down: 135,
  "down-left": 180,
  left: 225,
  "up-left": 270,
  up: -45,
};

interface ArrowIconProps {
  direction?: ArrowDirection;
  size?: number;
  className?: string;
}

export function ArrowIcon({
  direction = "up-right",
  size = 12,
  className = "",
}: ArrowIconProps) {
  const rotation = ARROW_ROTATIONS[direction];
  const classes = className ? `arrow-icon ${className}` : "arrow-icon";

  return (
    <svg
      className={classes}
      width={size}
      height={size}
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      data-arrow-direction={direction}
      style={{ "--arrow-size": `${size}px` } as CSSProperties}
    >
      <g transform={rotation ? `rotate(${rotation} 6 6)` : undefined}>
        <path
          d="M8.4996 8.4996V3.5004H3.5004M8.4996 3.5004L3.5004 8.4996"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
