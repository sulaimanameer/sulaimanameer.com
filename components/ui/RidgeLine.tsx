/**
 * A mountain-ridge silhouette used as a quiet divider motif.
 * The fill is `currentColor`, so set it with a text-* class.
 */
export function RidgeLine({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 72"
      preserveAspectRatio="none"
      className={`block h-10 w-full sm:h-14 ${className}`}
    >
      <path
        fill="currentColor"
        d="M0 72V58l70-7 60 4 75-14 55 6 80-17 45 6 70-19 50 12 45-5 65 18 70-7 85 12 75-16 45 5 70-31 22 9 28 8 55-4 60 22 75-6 70 15 75-6 70 10 25 2V72Z"
      />
    </svg>
  );
}
