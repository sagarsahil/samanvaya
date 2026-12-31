import { GuideStep, guideMetadata } from "@/components/guide-step";
import { textGroups } from "@/data/text-groups";

const href = "/start/how-they-fit/";

export const metadata = guideMetadata(href);

const traditionLabel = { heard: "Heard", remembered: "Remembered" } as const;

export default function HowTheyFitPage() {
  return (
    <GuideStep href={href}>
      <ol className="space-y-6 border-l-2 border-teal/30 pl-6">
        {textGroups.map((group) => (
          <li key={group.id} className="relative">
            <span
              className="absolute -left-[1.95rem] top-2 h-3 w-3 rounded-full bg-teal ring-4 ring-white"
              aria-hidden
            />
            <h2 className="font-serif text-2xl heading-section">{group.title}</h2>
            <p className="text-sm text-ink-soft">
              {group.era}
              {group.tradition ? ` · ${traditionLabel[group.tradition]}` : ""}
            </p>
            <p className="mt-1 text-base leading-7 text-ink-soft">{group.plain}</p>
          </li>
        ))}
      </ol>
      <h2 className="pt-4 font-serif text-2xl heading-section">Heard and remembered</h2>
      <p>
        You will often see the writings sorted into two kinds. <strong>Shruti</strong> means “what was
        heard”: the Vedas and Upanishads, treated as received rather than written by an author.{" "}
        <strong>Smriti</strong> means “what was remembered”: the epics and Puranas, which retell and
        explain.
      </p>
      <p>
        The dates are rough and the groups overlap. The order matters more: ritual, then questions, then
        stories and arguments.
      </p>
    </GuideStep>
  );
}
