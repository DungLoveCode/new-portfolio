import { useId } from "react";

export function FlightTrail({
  path,
  dashes,
}: {
  path: string;
  dashes: string;
}) {
  const mask = useId();
  return (
    <>
      <defs>
        <mask id={mask} x="-10%" y="-10%" width="120%" height="120%">
          <path
            className="trail-ink"
            d={path}
            fill="none"
            pathLength="1"
            stroke="white"
            strokeWidth="6"
            strokeDasharray="1"
          />
        </mask>
      </defs>
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray={dashes}
        mask={`url(#${mask})`}
      />
    </>
  );
}
