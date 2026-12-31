import Link from "next/link";

import { GuideStep, guideMetadata } from "@/components/guide-step";
import { textHref } from "@/lib/routes";

const href = "/start/one-story/";

export const metadata = guideMetadata(href);

export default function OneStoryPage() {
  return (
    <GuideStep href={href}>
      <p>
        A man is giving away everything he owns as part of a ritual. His young son, Nachiketas, notices
        that the cows being given are old and worn out, with no milk left. If everything is to go, the
        boy wonders, what about me?
      </p>
      <p>
        “Who will you give me to?” he asks. He asks again, and then a third time. His father snaps: “I
        give you to Death.”
      </p>
      <p>
        So the boy goes. Death, whose name is Yama, is not at home. Nachiketas waits three nights at his
        house without food. When Yama returns, he is ashamed to have neglected a guest, and offers three
        wishes to make up for it.
      </p>
      <p>
        First, the boy asks that his father no longer be angry. Granted. Second, he asks to learn the
        fire ritual that leads to heaven. Granted. Then comes the third:
      </p>
      <p className="border-l-2 border-saffron pl-5 font-serif text-2xl leading-9 heading-text">
        When a person dies, some say they still exist and some say they do not. Which is true?
      </p>
      <p>
        Death does not want to answer. Ask for something else, he says: gold, horses, a kingdom, a life as
        long as you like. Nachiketas turns it all down. None of it lasts, he says, and you would still
        be waiting at the end.
      </p>
      <p>
        Only then does Death begin to teach. What is pleasant and what is good are not always the same,
        he says, and a wise person learns to tell them apart. And there is something in you, deeper than
        the body, that was never born and does not die.
      </p>
      <p>
        Many of the writings on this site work like this. Someone asks a question that matters, and won’t
        settle for an easy answer.
      </p>
      <p className="text-base text-ink-soft">
        This is a short retelling. You can{" "}
        <Link href={textHref("katha-upanishad")} className="text-saffron-deep underline underline-offset-4">
          read more about the Katha Upanishad
        </Link>{" "}
        now or come back to it later.
      </p>
    </GuideStep>
  );
}
