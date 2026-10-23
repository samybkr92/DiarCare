// components/landing/StairDivider.tsx — a stepped rule, the profile of the terraces
export function StairDivider() {
  return (
    <div className="mx-auto max-w-6xl px-6" aria-hidden="true">
      <svg viewBox="0 0 1200 48" preserveAspectRatio="none" className="h-8 w-full text-crimson-800/80">
        <path
          d="M0 47 H330 V35 H450 V23 H540 V11 H660 V23 H750 V35 H870 V47 H1200"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
