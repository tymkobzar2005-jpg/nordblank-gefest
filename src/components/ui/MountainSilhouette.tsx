export default function MountainSilhouette({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M0 320L140 190L240 250L360 120L480 230L620 90L760 220L880 150L1000 260L1120 140L1260 240L1440 160V320H0Z"
        fill="url(#mountain-gradient-back)"
      />
      <path
        d="M0 320L180 240L320 280L460 190L600 270L760 170L920 270L1080 200L1220 280L1440 220V320H0Z"
        fill="url(#mountain-gradient-front)"
      />
      <defs>
        <linearGradient id="mountain-gradient-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a2214" />
          <stop offset="100%" stopColor="#161310" />
        </linearGradient>
        <linearGradient id="mountain-gradient-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#181511" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>
      </defs>
    </svg>
  );
}
