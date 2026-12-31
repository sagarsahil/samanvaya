import { GuideStep, guideMetadata } from "@/components/guide-step";
import { TermedText } from "@/components/termed-text";
import { markTerms } from "@/lib/terms";

const href = "/start/";

export const metadata = guideMetadata(href);

const [tryIt] = markTerms([
  "You will meet some Sanskrit words. Any word with a dotted line under it, like dharma, will tell you what it means when you tap it.",
]);

export default function StartPage() {
  return (
    <GuideStep href={href}>
      <p>
        Over more than two thousand years, people in India made hymns, conversations, long stories and
        careful arguments. Many were spoken and memorized long before anyone wrote them down.
      </p>
      <p>
        They don’t all agree. Some speak of one God, some of many, and some of none. What they share is
        a handful of questions that people still ask:
      </p>
      <ul className="space-y-2 border-l-2 border-teal/40 pl-5 font-serif text-2xl leading-9 heading-journey">
        <li>What is the right thing to do?</li>
        <li>Who am I, really?</li>
        <li>What happens after death?</li>
      </ul>
      <p>
        <em>Samanvaya</em> means bringing different strands into harmony. That is what this site is for:
        setting these writings side by side, so you can see how they connect and where they disagree.
        You don’t need to know Sanskrit, hold any belief, or read things in order.
      </p>
      <p>
        <TermedText segments={tryIt} />
      </p>
    </GuideStep>
  );
}
