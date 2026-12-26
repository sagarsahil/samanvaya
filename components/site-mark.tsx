type SiteMarkProps = {
  className?: string;
};

export function SiteMark({ className = "h-8 w-8" }: SiteMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden
      focusable="false"
    >
      <rect width="64" height="64" rx="14" fill="#1e3a5f" />
      <text
        x="32"
        y="43"
        textAnchor="middle"
        fontSize="32"
        fill="#ffffff"
        fontFamily="Georgia, 'Times New Roman', serif"
      >
        स
      </text>
    </svg>
  );
}
