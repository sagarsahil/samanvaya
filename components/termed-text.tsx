import { TermTip } from "@/components/term-tip";
import type { TermSegment } from "@/lib/terms";

export function TermedText({ segments }: { segments: TermSegment[] }) {
  return segments.map((segment, index) =>
    typeof segment === "string" ? (
      segment
    ) : (
      <TermTip
        key={`${segment.entry.slug}-${index}`}
        text={segment.text}
        slug={segment.entry.slug}
        term={segment.entry.term}
        iast={segment.entry.iast}
        meaning={segment.entry.meaning}
      />
    ),
  );
}
