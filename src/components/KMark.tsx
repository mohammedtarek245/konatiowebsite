export const K_CHEVRON_POINTS = "541.6,0.0 716.4,0.0 366.4,350.0 716.4,700.0 541.6,700.0 191.6,350.0";

interface KMarkProps {
  className?: string;
  barColor?: string;
  chevronRef?: React.Ref<SVGPolygonElement>;
}

export function KMark({ className, barColor = "#fff", chevronRef }: KMarkProps) {
  return (
    <svg className={className} viewBox="0 0 716 700" aria-hidden="true">
      <rect className="kb" width="123.6" height="700" fill={barColor} />
      <polygon ref={chevronRef} className="kc" points={K_CHEVRON_POINTS} fill="#E4572E" />
    </svg>
  );
}
