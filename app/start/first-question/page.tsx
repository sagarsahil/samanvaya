import Link from "next/link";

import { GuideStep, guideMetadata } from "@/components/guide-step";
import { QuestionCard } from "@/components/question-card";
import { ideas } from "@/data/ideas";
import { journeyHref } from "@/lib/routes";

const href = "/start/first-question/";

export const metadata = guideMetadata(href);

export default function FirstQuestionPage() {
  return (
    <GuideStep href={href}>
      <p>
        Each question opens a journey: five short stops, each in a different writing. Go in order, and
        use the link to the next stop on each page.
      </p>
      <h2 className="pt-2 font-serif text-2xl heading-section">Good first journeys</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {ideas
          .filter((idea) => idea.goodFirst)
          .map((idea) => (
            <QuestionCard key={idea.slug} idea={idea} />
          ))}
      </div>
      <h2 className="pt-4 font-serif text-2xl heading-section">Or go straight to one of these</h2>
      <ul className="space-y-2">
        {ideas
          .filter((idea) => !idea.goodFirst)
          .map((idea) => (
            <li key={idea.slug}>
              <Link href={journeyHref(idea.slug)} className="text-teal underline-offset-4 hover:underline">
                {idea.question}
              </Link>
            </li>
          ))}
      </ul>
    </GuideStep>
  );
}
